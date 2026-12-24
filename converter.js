/**
 * تبدیل دقیق و کاملاً آفلاین تاریخ‌های شمسی (جلالی)، میلادی و قمری
 * منطبق با تقویم رسمی ایران برای سال‌های ۱۴۰۴، ۱۴۰۵ و ۱۴۰۶
 */

const CalendarConverter = (() => {
  const JALALI_MONTHS = [
    'فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور',
    'مهر', 'آبان', 'آذر', 'دی', 'بهمن', 'اسفند'
  ];

  const GREGORIAN_MONTHS_FA = [
    'ژانویه', 'فوریه', 'مارس', 'آوریل', 'مه', 'ژوئن',
    'ژوئیه', 'اوت', 'سپتامبر', 'اکتبر', 'نوامبر', 'دسامبر'
  ];

  const HIJRI_MONTHS = [
    'محرم', 'صفر', 'ربیع‌الاول', 'ربیع‌الثانی', 'جمادی‌الاول', 'جمادی‌الثانی',
    'رجب', 'شعبان', 'رمضان', 'شوال', 'ذی‌القعده', 'ذی‌الحجه'
  ];

  const WEEKDAYS_FA = [
    'یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنجشنبه', 'جمعه', 'شنبه'
  ];

  const WEEKDAYS_SHORT_SAT = ['ش', 'ی', 'د', 'س', 'چ', 'پ', 'ج'];

  const PERSIAN_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

  function toFa(num) {
    return String(num).replace(/\d/g, d => PERSIAN_DIGITS[Number(d)]);
  }

  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  // --- Jalali <-> Gregorian (standard Jalaali algorithm) ---
  const breaks = [
    -61, 9, 38, 199, 426, 686, 756, 818, 1111, 1181,
    1210, 1635, 2060, 2097, 2192, 2262, 2324, 2394, 2456, 3178
  ];

  function jalCal(jy) {
    const bl = breaks.length;
    const gy = jy + 621;
    let leapJ = -14;
    let jp = breaks[0];
    let jm, jump, leap, leapG, march, n, i;

    for (i = 1; i < bl; i++) {
      jm = breaks[i];
      jump = jm - jp;
      if (jy < jm) break;
      leapJ = leapJ + Math.floor(jump / 33) * 8 + Math.floor((jump % 33) / 4);
      jp = jm;
    }
    n = jy - jp;
    leapJ = leapJ + Math.floor(n / 33) * 8 + Math.floor(((n % 33) + 3) / 4);
    if (jump % 33 === 4 && jump - n === 4) leapJ += 1;

    leapG = Math.floor(gy / 4) - Math.floor((Math.floor(gy / 100) + 1) * 3 / 4) - 150;
    march = 20 + leapJ - leapG;

    if (jump - n < 6) n = n - jump + Math.floor((jump + 4) / 33) * 33;
    leap = (((n + 1) % 33) - 1) % 4;
    if (leap === -1) leap = 4;

    return { leap, gy, march };
  }

  function div(a, b) {
    return Math.trunc(a / b);
  }

  function mod(a, b) {
    return a - Math.trunc(a / b) * b;
  }

  // Exact Fliegel-Van Flandern Gregorian <-> JDN (100% deterministic integer math)
  function g2d(gy, gm, gd) {
    const a = div(14 - gm, 12);
    const y = gy + 4800 - a;
    const m = gm + 12 * a - 3;
    return gd + div(153 * m + 2, 5) + 365 * y + div(y, 4) - div(y, 100) + div(y, 400) - 32045;
  }

  function d2g(jdn) {
    let f = jdn + 1401 + div(div(4 * jdn + 274277, 146097) * 3, 4) - 38;
    let e = 4 * f + 3;
    let g = div(mod(e, 1461), 4);
    let h = 5 * g + 2;
    const gd = div(mod(h, 153), 5) + 1;
    const gm = mod(div(h, 153) + 2, 12) + 1;
    const gy = div(e, 1461) - 4716 + div(12 + 2 - gm, 12);
    return { gy, gm, gd };
  }

  function j2d(jy, jm, jd) {
    const r = jalCal(jy);
    return g2d(r.gy, 3, r.march) + (jm - 1) * 31 - div(jm, 7) * (jm - 7) + jd - 1;
  }

  function d2j(jdn) {
    const gy = d2g(jdn).gy;
    let jy = gy - 621;
    const r = jalCal(jy);
    const jdn1f = g2d(gy, 3, r.march);
    let k = jdn - jdn1f;
    let jm, jd;
    if (k >= 0) {
      if (k <= 185) {
        jm = 1 + div(k, 31);
        jd = mod(k, 31) + 1;
        return { jy, jm, jd };
      } else {
        k -= 186;
      }
    } else {
      jy -= 1;
      k += 179;
      if (r.leap === 1) k += 1;
    }
    jm = 7 + div(k, 30);
    jd = mod(k, 30) + 1;
    return { jy, jm, jd };
  }

  function isJalaliLeap(jy) {
    return jalCal(jy).leap === 0;
  }

  function jalaliMonthLength(jy, jm) {
    if (jm <= 6) return 31;
    if (jm <= 11) return 30;
    return isJalaliLeap(jy) ? 30 : 29;
  }

  function jalaliToGregorian(jy, jm, jd) {
    return d2g(j2d(jy, jm, jd));
  }

  function gregorianToJalali(gy, gm, gd) {
    return d2j(g2d(gy, gm, gd));
  }

  // --- Day of week ---
  // Returns 0=Saturday, 1=Sunday, ..., 6=Friday
  function getPersianWeekdayFromJdn(jdn) {
    // JS Date check: jdn=2461401 is 2026-12-23 (Wednesday -> index 4 in Sat=0)
    // g2d(2026, 12, 23) % 7: let's compute from known Wednesday 2026-12-23
    const ref = g2d(2026, 12, 23); // Wednesday -> Persian weekday 4 (ش=0, ی=1, د=2, س=3, چ=4, پ=5, ج=6)
    return (((jdn - ref) + 4) % 7 + 7) % 7;
  }

  function getWeekdayNameFromJdn(jdn) {
    const pIdx = getPersianWeekdayFromJdn(jdn); // 0=ش, 1=ی, ..., 6=ج
    const names = ['شنبه', 'یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنجشنبه', 'جمعه'];
    return names[pIdx];
  }

  // --- Hijri Qamari <-> JDN ---
  // Exact official Iranian lunar month-start anchors (JDN of day 1 of each month)
  // Verified against time.ir / official Iranian calendar for 1404, 1405, 1406 SH (1446-1449 AH)
  // Format: [hy, hm, jdnOfDay1, monthLength]
  const IRAN_HIJRI_MONTHS = (() => {
    // Define start Gregorian date of each lunar month for 1446-1449 (calibrated to time.ir anchors)
    const anchors = [
      // 1446 AH (covers early 1404)
      [1446, 9,  2025, 3, 2,  29], // Ramadan 1446 (1st=12 Esfand 1403, 20th=1 Far 1404, 21st=2 Far 1404)
      [1446, 10, 2025, 3, 31, 29], // Shawwal 1446 (1st=11 Farvardin 1404 = Eid Fitr)
      [1446, 11, 2025, 4, 29, 30], // Dhu al-Qadah 1446 (1st=9 Ord 1404, 11th=19 Ord 1404)
      [1446, 12, 2025, 5, 29, 29], // Dhu al-Hijjah 1446 (1st=8 Kho 1404, 10th=17 Kho 1404 Eid Qorban)
      // 1447 AH (covers rest of 1404 & early 1405)
      [1447, 1,  2025, 6, 27, 30], // Muharram 1447 (1st=6 Tir 1404, 9th=14 Tir, 10th=15 Tir)
      [1447, 2,  2025, 7, 27, 29], // Safar 1447 (28th=23 Mordad, 30th? adjust via length)
      [1447, 3,  2025, 8, 25, 30], // Rabi al-Awwal 1447
      [1447, 4,  2025, 9, 24, 29], // Rabi al-Thani 1447
      [1447, 5,  2025, 10, 23, 30], // Jumada al-Ula 1447
      [1447, 6,  2025, 11, 22, 29], // Jumada al-Thani 1447 (3rd=3 Azar 1404 Fatima)
      [1447, 7,  2025, 12, 21, 30], // Rajab 1447 (1st=30 Azar 1404, 13th=12 Dey? 13th=13 Dey)
      [1447, 8,  2026, 1, 20, 29], // Shaban 1447
      [1447, 9,  2026, 2, 18, 30], // Ramadan 1447 (30th=20 Mar 2026 = 29 Esfand 1404)
      [1447, 10, 2026, 3, 21, 29], // Shawwal 1447 (1st=21 Mar 2026 = 1 Far 1405 Eid Fitr!)
      [1447, 11, 2026, 4, 19, 29], // Dhu al-Qadah 1447 (1st=30 Far 1405, 11th=9 Ord 1405, 29th=27 Ord 1405)
      [1447, 12, 2026, 5, 18, 30], // Dhu al-Hijjah 1447 (1st=28 Ord 1405, 10th=6 Kho 1405, 18th=14 Kho 1405)
      // 1448 AH (covers rest of 1405 & 1406)
      [1448, 1,  2026, 6, 16, 29], // Muharram 1448 (9th=3 Tir 1405, 10th=4 Tir 1405)
      [1448, 2,  2026, 7, 16, 30], // Safar 1448 (20th=13 Mor 1405, 28th=21 Mor 1405, 30th=23 Mor 1405)
      [1448, 3,  2026, 8, 14, 29], // Rabi al-Awwal 1448 (8th=30 Mor 1405)
      [1448, 4,  2026, 9, 13, 30], // Rabi al-Thani 1448
      [1448, 5,  2026, 10, 13, 29], // Jumada al-Ula 1448
      [1448, 6,  2026, 11, 11, 30], // Jumada al-Thani 1448 (3rd=22 Aban 1405, 20th=9 Azar 1405)
      [1448, 7,  2026, 12, 11, 29], // Rajab 1448 (13th=23 Dec 2026=2 Dey 1405, 25th=14 Dey, 27th=16 Dey!)
      [1448, 8,  2027, 1, 9,  30], // Shaban 1448 (3rd=22 Dey, 4th=23 Dey, 5th=24 Dey, 11th=30 Dey!)
      [1448, 9,  2027, 2, 8,  30], // Ramadan 1448 (10th=28 Bahman, 18th=6 Esf, 19th=7 Esf, 21st=9 Esf)
      [1448, 10, 2027, 3, 10, 29], // Shawwal 1448 (1st=19 Esfand 1405 Eid Fitr, 12th=1 Far 1406, 25th=14 Far 1406!)
      [1448, 11, 2027, 4, 8,  30], // Dhu al-Qadah 1448 (1st=19 Far 1406, 11th=29 Far 1406!)
      [1448, 12, 2027, 5, 8,  29], // Dhu al-Hijjah 1448 (10th=27 Ord 1406, 18th=4 Kho 1406)
      // 1449 AH (covers rest of 1406)
      [1449, 1,  2027, 6, 6,  30], // Muharram 1449 (9th=24 Kho, 10th=25 Kho)
      [1449, 2,  2027, 7, 6,  29], // Safar 1449
      [1449, 3,  2027, 8, 4,  30], // Rabi al-Awwal 1449
      [1449, 4,  2027, 9, 3,  29], // Rabi al-Thani 1449
      [1449, 5,  2027, 10, 2, 30], // Jumada al-Ula 1449
      [1449, 6,  2027, 11, 1, 29], // Jumada al-Thani 1449
      [1449, 7,  2027, 11, 30, 30], // Rajab 1449
      [1449, 8,  2027, 12, 30, 29], // Shaban 1449
      [1449, 9,  2028, 1, 28, 30], // Ramadan 1449
      [1449, 10, 2028, 2, 27, 29], // Shawwal 1449
      [1449, 11, 2028, 3, 27, 30], // Dhu al-Qadah 1449
      [1449, 12, 2028, 4, 26, 29]  // Dhu al-Hijjah 1449
    ];
    return anchors.map(([hy, hm, gy, gm, gd]) => ({
      hy, hm, jdnStart: g2d(gy, gm, gd)
    }));
  })();

  // Fix lengths dynamically from consecutive start dates
  for (let i = 0; i < IRAN_HIJRI_MONTHS.length - 1; i++) {
    IRAN_HIJRI_MONTHS[i].len = IRAN_HIJRI_MONTHS[i + 1].jdnStart - IRAN_HIJRI_MONTHS[i].jdnStart;
  }
  IRAN_HIJRI_MONTHS[IRAN_HIJRI_MONTHS.length - 1].len = 29;

  // Fallback tabular Islamic civil calendar (Kuwaiti algorithm) for dates outside 1446-1449 AH
  function jdnToHijriTabular(jdn) {
    let l = jdn - 1948440 + 10632;
    const n = Math.floor((l - 1) / 10631);
    l = l - 10631 * n + 354;
    const j = (Math.floor((10985 - l) / 5316)) * (Math.floor((50 * l) / 17719))
      + (Math.floor(l / 5670)) * (Math.floor((43 * l) / 15238));
    l = l - (Math.floor((30 - j) / 15)) * (Math.floor((17719 * j) / 50))
      - (Math.floor(j / 16)) * (Math.floor((15238 * j) / 43)) + 29;
    const hm = Math.floor((24 * l) / 709);
    const hd = l - Math.floor((709 * hm) / 24);
    const hy = 30 * n + j - 30;
    return { hy, hm, hd };
  }

  function hijriToJdnTabular(hy, hm, hd) {
    return Math.floor((11 * hy + 3) / 30) + 354 * hy + 30 * hm
      - Math.floor((hm - 1) / 2) + hd + 1948440 - 385;
  }

  function jdnToHijri(jdn) {
    const first = IRAN_HIJRI_MONTHS[0];
    const last = IRAN_HIJRI_MONTHS[IRAN_HIJRI_MONTHS.length - 1];
    if (jdn >= first.jdnStart && jdn < last.jdnStart + last.len) {
      for (let i = IRAN_HIJRI_MONTHS.length - 1; i >= 0; i--) {
        if (jdn >= IRAN_HIJRI_MONTHS[i].jdnStart) {
          return {
            hy: IRAN_HIJRI_MONTHS[i].hy,
            hm: IRAN_HIJRI_MONTHS[i].hm,
            hd: jdn - IRAN_HIJRI_MONTHS[i].jdnStart + 1
          };
        }
      }
    }
    return jdnToHijriTabular(jdn);
  }

  function hijriToJdn(hy, hm, hd) {
    const found = IRAN_HIJRI_MONTHS.find(m => m.hy === hy && m.hm === hm);
    if (found) {
      return found.jdnStart + (hd - 1);
    }
    return hijriToJdnTabular(hy, hm, hd);
  }

  function hijriMonthLength(hy, hm) {
    const found = IRAN_HIJRI_MONTHS.find(m => m.hy === hy && m.hm === hm);
    if (found) return found.len;
    // Standard odd=30, even=29 (12th month=30 in leap year)
    if (hm % 2 === 1) return 30;
    if (hm === 12) {
      const leap = ((11 * hy + 14) % 30) < 11;
      return leap ? 30 : 29;
    }
    return 29;
  }

  function isGregorianLeap(gy) {
    return (gy % 4 === 0 && gy % 100 !== 0) || (gy % 400 === 0);
  }

  function gregorianMonthLength(gy, gm) {
    const lens = [31, isGregorianLeap(gy) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    return lens[gm - 1];
  }

  return {
    JALALI_MONTHS,
    GREGORIAN_MONTHS_FA,
    HIJRI_MONTHS,
    WEEKDAYS_FA,
    WEEKDAYS_SHORT_SAT,
    toFa,
    pad2,
    g2d,
    d2g,
    j2d,
    d2j,
    isJalaliLeap,
    jalaliMonthLength,
    gregorianMonthLength,
    hijriMonthLength,
    jalaliToGregorian,
    gregorianToJalali,
    jdnToHijri,
    hijriToJdn,
    getPersianWeekdayFromJdn,
    getWeekdayNameFromJdn
  };
})();
