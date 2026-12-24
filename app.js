/**
 * منطق اصلی تقویم هجری شمسی آفلاین (PWA)
 * تهیه و تنظیم: حسین اسدی
 */

(() => {
  const C = CalendarConverter;

  // --- Today's date from system clock ---
  const now = new Date();
  const todayGreg = { gy: now.getFullYear(), gm: now.getMonth() + 1, gd: now.getDate() };
  const todayJdn = C.g2d(todayGreg.gy, todayGreg.gm, todayGreg.gd);
  const todayJalali = C.d2j(todayJdn);

  // --- App State ---
  let viewYear = todayJalali.jy;
  let viewMonth = todayJalali.jm;
  let selectedDate = { ...todayJalali };
  let intlOnly = false;
  let overviewYear = [1404, 1405, 1406].includes(todayJalali.jy) ? todayJalali.jy : 1405;
  let convMode = 'shamsi';
  let lastConvertedJalali = { ...todayJalali };
  let deferredInstallPrompt = null;

  // --- DOM Refs ---
  const $ = id => document.getElementById(id);
  const monthTitleEl = $('monthTitle');
  const rangeGregEl = $('rangeGreg');
  const rangeHijriEl = $('rangeHijri');
  const selShamsiNumEl = $('selShamsiNum');
  const selShamsiTextEl = $('selShamsiText');
  const selGregNumEl = $('selGregNum');
  const selGregTextEl = $('selGregText');
  const selHijriNumEl = $('selHijriNum');
  const selHijriTextEl = $('selHijriText');
  const todayBadgeEl = $('todayBadge');
  const daysGridEl = $('daysGrid');
  const occasionsTitleEl = $('occasionsTitle');
  const occasionsListEl = $('occasionsList');
  const intlFilterBtn = $('intlFilterBtn');
  const yearOverlay = $('yearOverlay');
  const yearOverlayTitle = $('yearOverlayTitle');
  const yearGrid12 = $('yearGrid12');
  const exitOverlay = $('exitOverlay');
  const installBanner = $('installBanner');
  const installBtn = $('installBtn');

  // Converter DOM
  const convDayEl = $('convDay');
  const convMonthEl = $('convMonth');
  const convYearEl = $('convYear');
  const convResShamsiEl = $('convResShamsi');
  const convResGregEl = $('convResGreg');
  const convResHijriEl = $('convResHijri');

  // --- Helper: build complete day info ---
  function getDayInfo(jy, jm, jd) {
    const jdn = C.j2d(jy, jm, jd);
    const greg = C.d2g(jdn);
    const hijri = C.jdnToHijri(jdn);
    const pWeekday = C.getPersianWeekdayFromJdn(jdn); // 0=ش .. 6=ج
    const weekdayName = C.getWeekdayNameFromJdn(jdn);
    const occasions = OccasionsData.getOccasionsForDate(
      jy, jm, jd, greg.gy, greg.gm, greg.gd, hijri.hy, hijri.hm, hijri.hd, pWeekday
    );
    const isFriday = pWeekday === 6;
    const isOfficialHoliday = occasions.some(o => o.holiday);
    const isHoliday = isFriday || isOfficialHoliday;
    const isToday = jdn === todayJdn;
    return {
      jy, jm, jd, jdn,
      ...greg, ...hijri,
      pWeekday, weekdayName,
      occasions,
      isFriday,
      isOfficialHoliday,
      isHoliday,
      isToday
    };
  }

  // --- Render Selected Day Header ---
  function renderSelectedHeader() {
    const info = getDayInfo(selectedDate.jy, selectedDate.jm, selectedDate.jd);
    selShamsiNumEl.textContent = `${C.toFa(info.jy)}/${C.toFa(C.pad2(info.jm))}/${C.toFa(C.pad2(info.jd))}`;
    selShamsiTextEl.textContent = `${info.weekdayName} ${C.toFa(info.jd)} ${C.JALALI_MONTHS[info.jm - 1]} ${C.toFa(info.jy)}`;
    todayBadgeEl.hidden = !info.isToday;

    selGregNumEl.textContent = `${info.gy}/${C.pad2(info.gm)}/${C.pad2(info.gd)}`;
    selGregTextEl.textContent = `${info.gd} ${C.GREGORIAN_MONTHS_FA[info.gm - 1]} ${info.gy}`;

    selHijriNumEl.textContent = `${C.toFa(info.hy)}/${C.toFa(C.pad2(info.hm))}/${C.toFa(C.pad2(info.hd))}`;
    selHijriTextEl.textContent = `${C.toFa(info.hd)} ${C.HIJRI_MONTHS[info.hm - 1]} ${C.toFa(info.hy)}`;
  }

  // --- Render Month Grid & Occasions ---
  function renderMonth() {
    monthTitleEl.textContent = `${C.JALALI_MONTHS[viewMonth - 1]} ${C.toFa(viewYear)}`;

    // Highlight active year overview button
    document.querySelectorAll('.year-btn').forEach(btn => {
      btn.classList.toggle('active-year', Number(btn.dataset.year) === viewYear);
    });

    const monthLen = C.jalaliMonthLength(viewYear, viewMonth);
    const firstInfo = getDayInfo(viewYear, viewMonth, 1);
    const lastInfo = getDayInfo(viewYear, viewMonth, monthLen);

    // Gregorian range text
    if (firstInfo.gm === lastInfo.gm) {
      rangeGregEl.textContent = `${C.GREGORIAN_MONTHS_FA[firstInfo.gm - 1]} ${firstInfo.gy}`;
    } else if (firstInfo.gy === lastInfo.gy) {
      rangeGregEl.textContent = `${C.GREGORIAN_MONTHS_FA[firstInfo.gm - 1]} - ${C.GREGORIAN_MONTHS_FA[lastInfo.gm - 1]} ${firstInfo.gy}`;
    } else {
      rangeGregEl.textContent = `${C.GREGORIAN_MONTHS_FA[firstInfo.gm - 1]} ${firstInfo.gy} - ${C.GREGORIAN_MONTHS_FA[lastInfo.gm - 1]} ${lastInfo.gy}`;
    }

    // Hijri range text
    if (firstInfo.hm === lastInfo.hm) {
      rangeHijriEl.textContent = `${C.HIJRI_MONTHS[firstInfo.hm - 1]} ${C.toFa(firstInfo.hy)}`;
    } else if (firstInfo.hy === lastInfo.hy) {
      rangeHijriEl.textContent = `${C.HIJRI_MONTHS[firstInfo.hm - 1]} - ${C.HIJRI_MONTHS[lastInfo.hm - 1]} ${C.toFa(firstInfo.hy)}`;
    } else {
      rangeHijriEl.textContent = `${C.HIJRI_MONTHS[firstInfo.hm - 1]} ${C.toFa(firstInfo.hy)} - ${C.HIJRI_MONTHS[lastInfo.hm - 1]} ${C.toFa(lastInfo.hy)}`;
    }

    daysGridEl.innerHTML = '';

    // Empty leading slots before day 1
    for (let i = 0; i < firstInfo.pWeekday; i++) {
      const emptyCell = document.createElement('div');
      emptyCell.className = 'day-cell empty';
      daysGridEl.appendChild(emptyCell);
    }

    const monthOccasions = [];

    for (let d = 1; d <= monthLen; d++) {
      const info = getDayInfo(viewYear, viewMonth, d);
      const cell = document.createElement('div');
      cell.className = 'day-cell';
      if (info.isHoliday) cell.classList.add('holiday');
      if (info.isToday) cell.classList.add('is-today');
      if (
        selectedDate.jy === viewYear &&
        selectedDate.jm === viewMonth &&
        selectedDate.jd === d &&
        !info.isToday
      ) {
        cell.classList.add('is-selected');
      }

      const relevantOcc = intlOnly
        ? info.occasions.filter(o => o.type === 'intl')
        : info.occasions;

      if (relevantOcc.length > 0) {
        const dot = document.createElement('span');
        dot.className = 'day-event-dot';
        if (intlOnly) {
          dot.classList.add('intl-only-dot');
        } else if (info.isOfficialHoliday) {
          dot.classList.add('holiday-dot');
        }
        cell.appendChild(dot);
      }

      const mainNum = document.createElement('div');
      mainNum.className = 'day-num-main';
      mainNum.textContent = C.toFa(d);
      cell.appendChild(mainNum);

      const subHijri = document.createElement('span');
      subHijri.className = 'day-sub-hijri';
      subHijri.textContent = C.toFa(info.hd);
      cell.appendChild(subHijri);

      const subGreg = document.createElement('span');
      subGreg.className = 'day-sub-greg';
      subGreg.textContent = String(info.gd);
      cell.appendChild(subGreg);

      cell.addEventListener('click', () => {
        selectedDate = { jy: viewYear, jm: viewMonth, jd: d };
        renderSelectedHeader();
        renderMonth();
      });

      daysGridEl.appendChild(cell);

      for (const o of relevantOcc) {
        monthOccasions.push({ day: d, ...o });
      }
    }

    // Render Occasions List below month
    const monthName = C.JALALI_MONTHS[viewMonth - 1];
    occasionsTitleEl.textContent = intlOnly
      ? `مناسبت‌های بین‌المللی ${monthName} ${C.toFa(viewYear)}`
      : `مناسبت‌های ${monthName} ${C.toFa(viewYear)}`;

    intlFilterBtn.classList.toggle('active', intlOnly);
    occasionsListEl.innerHTML = '';

    if (monthOccasions.length === 0) {
      const emptyMsg = document.createElement('div');
      emptyMsg.className = 'empty-occasions';
      emptyMsg.textContent = intlOnly
        ? 'مناسبت بین‌المللی ثبت‌شده‌ای برای این ماه وجود ندارد.'
        : 'مناسبتی برای این ماه ثبت نشده است.';
      occasionsListEl.appendChild(emptyMsg);
    } else {
      // Group all occasions of each day into a single row
      const groupedByDay = new Map();
      for (const occ of monthOccasions) {
        if (!groupedByDay.has(occ.day)) {
          groupedByDay.set(occ.day, []);
        }
        groupedByDay.get(occ.day).push(occ);
      }

      for (const [day, dayOccs] of groupedByDay.entries()) {
        const item = document.createElement('div');
        item.className = 'occasion-item';
        const hasHoliday = dayOccs.some(o => o.holiday);
        if (hasHoliday) item.classList.add('has-holiday-badge');
        if (
          selectedDate.jy === viewYear &&
          selectedDate.jm === viewMonth &&
          selectedDate.jd === day
        ) {
          item.classList.add('active-day');
        }

        const badge = document.createElement('div');
        badge.className = 'occasion-day-badge';
        badge.textContent = C.toFa(day);

        const text = document.createElement('div');
        text.className = 'occasion-text';

        dayOccs.forEach((occ, idx) => {
          if (idx > 0) {
            const sep = document.createElement('span');
            sep.className = 'occ-sep';
            sep.textContent = ' | ';
            text.appendChild(sep);
          }
          const part = document.createElement('span');
          part.className = `occ-part is-${occ.type}`;
          if (occ.holiday) part.classList.add('is-holiday');
          part.textContent = occ.title + (occ.holiday ? ' (تعطیل رسمی)' : '');
          text.appendChild(part);
        });

        item.appendChild(badge);
        item.appendChild(text);

        item.addEventListener('click', () => {
          selectedDate = { jy: viewYear, jm: viewMonth, jd: day };
          renderSelectedHeader();
          renderMonth();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });

        occasionsListEl.appendChild(item);
      }
    }
  }

  // --- Year Overview (12 months grouped by 4 seasons) ---
  function getSeasonClass(m) {
    if (m <= 3) return 'spring';
    if (m <= 6) return 'summer';
    if (m <= 9) return 'autumn';
    return 'winter';
  }

  function renderYearOverview(year) {
    overviewYear = year;
    yearOverlayTitle.textContent = `تقویم سال ${C.toFa(year)}`;

    document.querySelectorAll('.yo-year-btn').forEach(btn => {
      btn.classList.toggle('active', Number(btn.dataset.year) === year);
    });

    yearGrid12.innerHTML = '';

    for (let m = 1; m <= 12; m++) {
      const card = document.createElement('div');
      card.className = `mini-month-card ${getSeasonClass(m)}`;

      const title = document.createElement('div');
      title.className = 'mini-month-title';
      title.textContent = C.JALALI_MONTHS[m - 1];
      card.appendChild(title);

      const wkRow = document.createElement('div');
      wkRow.className = 'mini-weekdays';
      C.WEEKDAYS_SHORT_SAT.forEach(w => {
        const sp = document.createElement('span');
        sp.textContent = w;
        wkRow.appendChild(sp);
      });
      card.appendChild(wkRow);

      const daysWrap = document.createElement('div');
      daysWrap.className = 'mini-days';

      const len = C.jalaliMonthLength(year, m);
      const firstInfo = getDayInfo(year, m, 1);

      for (let i = 0; i < firstInfo.pWeekday; i++) {
        const empty = document.createElement('div');
        empty.className = 'mini-day empty';
        daysWrap.appendChild(empty);
      }

      for (let d = 1; d <= len; d++) {
        const info = getDayInfo(year, m, d);
        const dayEl = document.createElement('div');
        dayEl.className = 'mini-day';
        dayEl.textContent = C.toFa(d);

        if (info.isOfficialHoliday) {
          dayEl.classList.add('holiday');
        } else if (info.isFriday) {
          dayEl.classList.add('friday');
        }
        if (info.isToday) {
          dayEl.classList.add('is-today');
        }

        dayEl.addEventListener('click', () => {
          viewYear = year;
          viewMonth = m;
          selectedDate = { jy: year, jm: m, jd: d };
          yearOverlay.classList.remove('open');
          renderSelectedHeader();
          renderMonth();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });

        daysWrap.appendChild(dayEl);
      }

      card.appendChild(daysWrap);
      yearGrid12.appendChild(card);
    }

    yearOverlay.classList.add('open');
  }

  // --- Navigation Events ---
  $('prevMonthBtn').addEventListener('click', () => {
    viewMonth -= 1;
    if (viewMonth < 1) {
      viewMonth = 12;
      viewYear -= 1;
    }
    renderMonth();
  });

  $('nextMonthBtn').addEventListener('click', () => {
    viewMonth += 1;
    if (viewMonth > 12) {
      viewMonth = 1;
      viewYear += 1;
    }
    renderMonth();
  });

  $('todayBtn').addEventListener('click', () => {
    viewYear = todayJalali.jy;
    viewMonth = todayJalali.jm;
    selectedDate = { ...todayJalali };
    renderSelectedHeader();
    renderMonth();
  });

  intlFilterBtn.addEventListener('click', () => {
    intlOnly = !intlOnly;
    renderMonth();
  });

  document.querySelectorAll('.year-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      renderYearOverview(Number(btn.dataset.year));
    });
  });

  document.querySelectorAll('.yo-year-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      renderYearOverview(Number(btn.dataset.year));
    });
  });

  $('closeYearBtn').addEventListener('click', () => {
    yearOverlay.classList.remove('open');
  });


  // --- Fullscreen Toggle Button ---
  const fullscreenBtn = $('fullscreenBtn');
  if (fullscreenBtn) {
    fullscreenBtn.addEventListener('click', async () => {
      try {
        if (!document.fullscreenElement) {
          if (document.documentElement.requestFullscreen) {
            await document.documentElement.requestFullscreen({ navigationUI: 'hide' });
          } else if (document.documentElement.webkitRequestFullscreen) {
            document.documentElement.webkitRequestFullscreen();
          }
        } else {
          if (document.exitFullscreen) await document.exitFullscreen();
        }
      } catch (_) {}
    });
  }

  // --- Exit Button ---
  $('exitBtn').addEventListener('click', () => {
    exitOverlay.classList.add('open');
  });

  $('exitCancelBtn').addEventListener('click', () => {
    exitOverlay.classList.remove('open');
  });

  $('exitConfirmClose').addEventListener('click', () => {
    try {
      window.open('', '_self', '');
      window.close();
    } catch (_) {}
  });

  // --- Date Converter ---
  function populateConverterMonths(mode) {
    convMonthEl.innerHTML = '';
    const months =
      mode === 'shamsi' ? C.JALALI_MONTHS :
      mode === 'miladi' ? C.GREGORIAN_MONTHS_FA :
      C.HIJRI_MONTHS;

    months.forEach((name, idx) => {
      const opt = document.createElement('option');
      opt.value = String(idx + 1);
      opt.textContent = name;
      convMonthEl.appendChild(opt);
    });

    const curInfo = getDayInfo(selectedDate.jy, selectedDate.jm, selectedDate.jd);
    if (mode === 'shamsi') {
      convYearEl.value = curInfo.jy;
      convMonthEl.value = String(curInfo.jm);
      convDayEl.value = curInfo.jd;
    } else if (mode === 'miladi') {
      convYearEl.value = curInfo.gy;
      convMonthEl.value = String(curInfo.gm);
      convDayEl.value = curInfo.gd;
    } else {
      convYearEl.value = curInfo.hy;
      convMonthEl.value = String(curInfo.hm);
      convDayEl.value = curInfo.hd;
    }
  }

  function runConversion() {
    const y = parseInt(convYearEl.value, 10);
    const m = parseInt(convMonthEl.value, 10);
    let d = parseInt(convDayEl.value, 10);

    if (isNaN(y) || isNaN(m) || isNaN(d)) return;

    let jdn;
    if (convMode === 'shamsi') {
      const maxD = C.jalaliMonthLength(y, m);
      d = Math.min(Math.max(d, 1), maxD);
      convDayEl.value = d;
      jdn = C.j2d(y, m, d);
    } else if (convMode === 'miladi') {
      const maxD = C.gregorianMonthLength(y, m);
      d = Math.min(Math.max(d, 1), maxD);
      convDayEl.value = d;
      jdn = C.g2d(y, m, d);
    } else {
      const maxD = C.hijriMonthLength(y, m);
      d = Math.min(Math.max(d, 1), maxD);
      convDayEl.value = d;
      jdn = C.hijriToJdn(y, m, d);
    }

    const j = C.d2j(jdn);
    const g = C.d2g(jdn);
    const h = C.jdnToHijri(jdn);
    const wName = C.getWeekdayNameFromJdn(jdn);

    lastConvertedJalali = { jy: j.jy, jm: j.jm, jd: j.jd };

    convResShamsiEl.textContent = `${wName} ${C.toFa(j.jd)} ${C.JALALI_MONTHS[j.jm - 1]} ${C.toFa(j.jy)} (${C.toFa(j.jy)}/${C.toFa(C.pad2(j.jm))}/${C.toFa(C.pad2(j.jd))})`;
    convResGregEl.textContent = `${g.gy}/${C.pad2(g.gm)}/${C.pad2(g.gd)} (${g.gd} ${C.GREGORIAN_MONTHS_FA[g.gm - 1]})`;
    convResHijriEl.textContent = `${C.toFa(h.hd)} ${C.HIJRI_MONTHS[h.hm - 1]} ${C.toFa(h.hy)} (${C.toFa(h.hy)}/${C.toFa(C.pad2(h.hm))}/${C.toFa(C.pad2(h.hd))})`;
  }

  document.querySelectorAll('.conv-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.conv-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      convMode = tab.dataset.mode;
      populateConverterMonths(convMode);
      runConversion();
    });
  });

  $('convCalcBtn').addEventListener('click', runConversion);
  convDayEl.addEventListener('change', runConversion);
  convMonthEl.addEventListener('change', runConversion);
  convYearEl.addEventListener('change', runConversion);

  $('convJumpBtn').addEventListener('click', () => {
    runConversion();
    viewYear = lastConvertedJalali.jy;
    viewMonth = lastConvertedJalali.jm;
    selectedDate = { ...lastConvertedJalali };
    renderSelectedHeader();
    renderMonth();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // --- PWA Install Prompt & Service Worker ---
  window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault();
    deferredInstallPrompt = e;
    installBanner.classList.add('show');
  });

  installBtn.addEventListener('click', async () => {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    installBanner.classList.remove('show');
  });

  window.addEventListener('appinstalled', () => {
    installBanner.classList.remove('show');
  });

  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  // --- Initialize ---
  renderSelectedHeader();
  renderMonth();
  populateConverterMonths('shamsi');
  runConversion();
})();
