/**
 * مناسبت‌های رسمی شمسی، قمری و بین‌المللی تقویم ایران
 * type: 'shamsi' | 'qamari' | 'intl'
 * holiday: true (تعطیل رسمی - نمایش به رنگ قرمز)
 */

const OccasionsData = (() => {
  // مناسبت‌های شمسی (ماه شمسی، روز شمسی)
  const shamsi = [
    // فروردین
    { m: 1, d: 1, title: 'جشن نوروز / جشن سال نو', holiday: true },
    { m: 1, d: 2, title: 'عید نوروز', holiday: true },
    { m: 1, d: 3, title: 'عید نوروز', holiday: true },
    { m: 1, d: 4, title: 'عید نوروز', holiday: true },
    { m: 1, d: 6, title: 'روز امید و زادروز اَشو زرتشت', holiday: false },
    { m: 1, d: 7, title: 'روز هنرهای نمایشی', holiday: false },
    { m: 1, d: 12, title: 'روز جمهوری اسلامی ایران', holiday: true },
    { m: 1, d: 13, title: 'جشن سیزده به در / روز طبیعت', holiday: true },
    { m: 1, d: 17, title: 'روز فرهنگ پهلوانی و ورزش زورخانه‌ای', holiday: false },
    { m: 1, d: 19, title: 'جشن فروردینگان', holiday: false },
    { m: 1, d: 20, title: 'روز ملی فناوری هسته‌ای / روز هنر انقلاب اسلامی', holiday: false },
    { m: 1, d: 23, title: 'روز دندانپزشک', holiday: false },
    { m: 1, d: 25, title: 'روز بزرگداشت عطار نیشابوری', holiday: false },
    { m: 1, d: 29, title: 'روز ارتش جمهوری اسلامی ایران', holiday: false },
    { m: 1, d: 30, title: 'روز علوم آزمایشگاهی', holiday: false },
    // اردیبهشت
    { m: 2, d: 1, title: 'روز بزرگداشت سعدی / روز نثر فارسی', holiday: false },
    { m: 2, d: 2, title: 'تأسیس سپاه پاسداران / روز زمین پاک', holiday: false },
    { m: 2, d: 3, title: 'روز بزرگداشت شیخ بهایی / روز معماری', holiday: false },
    { m: 2, d: 9, title: 'روز شوراها / روز ملی روانشناس و مشاور', holiday: false },
    { m: 2, d: 10, title: 'روز ملی خلیج فارس', holiday: false },
    { m: 2, d: 12, title: 'روز معلم / شهادت استاد مطهری', holiday: false },
    { m: 2, d: 15, title: 'روز شیراز / جشن میانه بهار', holiday: false },
    { m: 2, d: 19, title: 'روز اسناد ملی و میراث مکتوب', holiday: false },
    { m: 2, d: 25, title: 'روز بزرگداشت فردوسی / پاسداشت زبان فارسی', holiday: false },
    { m: 2, d: 27, title: 'روز ارتباطات و روابط عمومی', holiday: false },
    { m: 2, d: 28, title: 'روز بزرگداشت حکیم عمر خیام', holiday: false },
    { m: 2, d: 30, title: 'روز ملی جمعیت', holiday: false },
    { m: 2, d: 31, title: 'روز اهدای عضو، اهدای زندگی', holiday: false },
    // خرداد
    { m: 3, d: 1, title: 'روز بهره‌وری / بزرگداشت ملاصدرا', holiday: false },
    { m: 3, d: 3, title: 'فتح خرمشهر / روز مقاومت، ایثار و پیروزی', holiday: false },
    { m: 3, d: 4, title: 'روز دزفول، روز مقاومت و پایداری', holiday: false },
    { m: 3, d: 6, title: 'جشن خردادگان', holiday: false },
    { m: 3, d: 14, title: 'رحلت حضرت امام خمینی (ره)', holiday: true },
    { m: 3, d: 15, title: 'قیام خونین ۱۵ خرداد', holiday: true },
    { m: 3, d: 25, title: 'روز ملی گل و گیاه', holiday: false },
    // تیر
    { m: 4, d: 1, title: 'روز اصناف / روز تبلیغ و اطلاع‌رسانی دینی', holiday: false },
    { m: 4, d: 7, title: 'روز قوه قضاییه', holiday: false },
    { m: 4, d: 8, title: 'روز مبارزه با سلاح‌های شیمیایی و میکروبی', holiday: false },
    { m: 4, d: 10, title: 'روز صنعت و معدن / بزرگداشت صائب تبریزی', holiday: false },
    { m: 4, d: 12, title: 'روز افشای حقوق بشر آمریکایی', holiday: false },
    { m: 4, d: 13, title: 'جشن تیرگان / بزرگداشت آرش کمانگیر', holiday: false },
    { m: 4, d: 14, title: 'روز قلم', holiday: false },
    { m: 4, d: 16, title: 'روز مالیات', holiday: false },
    { m: 4, d: 22, title: 'روز بزرگداشت خوارزمی / فناوری اطلاعات', holiday: false },
    { m: 4, d: 25, title: 'روز بهزیستی و تأمین اجتماعی', holiday: false },
    // مرداد
    { m: 5, d: 5, title: 'سالروز عملیات مرصاد', holiday: false },
    { m: 5, d: 6, title: 'روز ترویج آموزش‌های فنی و حرفه‌ای', holiday: false },
    { m: 5, d: 8, title: 'روز بزرگداشت شیخ شهاب‌الدین سهروردی', holiday: false },
    { m: 5, d: 9, title: 'روز اهدای خون', holiday: false },
    { m: 5, d: 10, title: 'جشن چله تابستان / بزرگداشت سلمان فارسی', holiday: false },
    { m: 5, d: 14, title: 'صدور فرمان مشروطیت / روز حقوق بشر اسلامی', holiday: false },
    { m: 5, d: 17, title: 'روز خبرنگار', holiday: false },
    { m: 5, d: 23, title: 'روز مقاومت اسلامی', holiday: false },
    { m: 5, d: 28, title: 'کودتای ۲۸ مرداد', holiday: false },
    { m: 5, d: 30, title: 'روز بزرگداشت علامه مجلسی', holiday: false },
    // شهریور
    { m: 6, d: 1, title: 'روز پزشک / بزرگداشت ابوعلی سینا', holiday: false },
    { m: 6, d: 2, title: 'آغاز هفته دولت', holiday: false },
    { m: 6, d: 4, title: 'روز کارمند', holiday: false },
    { m: 6, d: 5, title: 'روز داروسازی / بزرگداشت زکریای رازی', holiday: false },
    { m: 6, d: 8, title: 'روز مبارزه با تروریسم (شهادت رجایی و باهنر)', holiday: false },
    { m: 6, d: 11, title: 'روز صنعت چاپ', holiday: false },
    { m: 6, d: 12, title: 'روز مبارزه با استعمار انگلیس (رئیسعلی دلواری)', holiday: false },
    { m: 6, d: 13, title: 'روز بزرگداشت ابوریحان بیرونی / روز تعاون', holiday: false },
    { m: 6, d: 17, title: 'قیام ۱۷ شهریور', holiday: false },
    { m: 6, d: 21, title: 'روز سینما', holiday: false },
    { m: 6, d: 27, title: 'روز شعر و ادب فارسی / بزرگداشت شهریار', holiday: false },
    { m: 6, d: 31, title: 'آغاز هفته دفاع مقدس', holiday: false },
    // مهر
    { m: 7, d: 1, title: 'آغاز سال تحصیلی', holiday: false },
    { m: 7, d: 4, title: 'روز سرباز', holiday: false },
    { m: 7, d: 5, title: 'شکست حصر آبادان / روز گردشگری', holiday: false },
    { m: 7, d: 7, title: 'روز آتش‌نشانی و ایمنی / بزرگداشت شمس تبریزی', holiday: false },
    { m: 7, d: 8, title: 'روز بزرگداشت مولوی', holiday: false },
    { m: 7, d: 10, title: 'جشن مهرگان / روز نخبگان', holiday: false },
    { m: 7, d: 13, title: 'روز نیروی انتظامی', holiday: false },
    { m: 7, d: 14, title: 'روز دامپزشکی', holiday: false },
    { m: 7, d: 15, title: 'روز روستا و عشایر', holiday: false },
    { m: 7, d: 20, title: 'روز بزرگداشت حافظ', holiday: false },
    { m: 7, d: 24, title: 'روز ملی پارالمپیک', holiday: false },
    { m: 7, d: 26, title: 'روز تربیت بدنی و ورزش', holiday: false },
    { m: 7, d: 29, title: 'روز صادرات', holiday: false },
    // آبان
    { m: 8, d: 1, title: 'روز آمار و برنامه‌ریزی / بزرگداشت ابوالفضل بیهقی', holiday: false },
    { m: 8, d: 7, title: 'روز بزرگداشت کوروش بزرگ', holiday: false },
    { m: 8, d: 8, title: 'روز نوجوان و بسیج دانش‌آموزی', holiday: false },
    { m: 8, d: 10, title: 'جشن آبانگان', holiday: false },
    { m: 8, d: 13, title: 'روز دانش‌آموز / مبارزه با استکبار جهانی', holiday: false },
    { m: 8, d: 14, title: 'روز فرهنگ عمومی', holiday: false },
    { m: 8, d: 18, title: 'روز ملی کیفیت', holiday: false },
    { m: 8, d: 24, title: 'روز کتاب، کتابخوانی و کتابدار', holiday: false },
    // آذر
    { m: 9, d: 5, title: 'روز بسیج مستضعفان', holiday: false },
    { m: 9, d: 7, title: 'روز نیروی دریایی', holiday: false },
    { m: 9, d: 9, title: 'روز بزرگداشت شیخ مفید', holiday: false },
    { m: 9, d: 10, title: 'روز مجلس / شهادت آیت‌الله مدرس', holiday: false },
    { m: 9, d: 12, title: 'روز قانون اساسی', holiday: false },
    { m: 9, d: 13, title: 'روز بیمه', holiday: false },
    { m: 9, d: 15, title: 'روز حسابدار', holiday: false },
    { m: 9, d: 16, title: 'روز دانشجو', holiday: false },
    { m: 9, d: 25, title: 'روز پژوهش', holiday: false },
    { m: 9, d: 26, title: 'روز حمل و نقل و رانندگان', holiday: false },
    { m: 9, d: 27, title: 'روز وحدت حوزه و دانشگاه', holiday: false },
    { m: 9, d: 30, title: 'شب یلدا / جشن شب چله', holiday: false },
    // دی
    { m: 10, d: 1, title: 'روز میلاد خورشید / جشن خرم‌روز', holiday: false },
    { m: 10, d: 4, title: 'روز بزرگداشت رودکی', holiday: false },
    { m: 10, d: 5, title: 'روز ایمنی در برابر زلزله', holiday: false },
    { m: 10, d: 7, title: 'تشکیل نهضت سوادآموزی', holiday: false },
    { m: 10, d: 9, title: 'روز بصیرت و میثاق امت با ولایت', holiday: false },
    { m: 10, d: 13, title: 'سالروز شهادت سردار قاسم سلیمانی', holiday: false },
    { m: 10, d: 17, title: 'روز بزرگداشت خواجوی کرمانی', holiday: false },
    { m: 10, d: 19, title: 'قیام خونین مردم قم', holiday: false },
    { m: 10, d: 20, title: 'شهادت میرزا تقی‌خان امیرکبیر', holiday: false },
    { m: 10, d: 26, title: 'فرار شاه مخلوع از ایران', holiday: false },
    { m: 10, d: 29, title: 'روز معاینه فنی خودرو / روز غزه', holiday: false },
    // بهمن
    { m: 11, d: 1, title: 'زادروز فردوسی (به روایتی)', holiday: false },
    { m: 11, d: 2, title: 'جشن بهمنگان', holiday: false },
    { m: 11, d: 10, title: 'جشن سده', holiday: false },
    { m: 11, d: 12, title: 'بازگشت امام خمینی (ره) / آغاز دهه فجر', holiday: false },
    { m: 11, d: 14, title: 'روز فناوری فضایی', holiday: false },
    { m: 11, d: 19, title: 'روز نیروی هوایی', holiday: false },
    { m: 11, d: 22, title: 'پیروزی انقلاب اسلامی ایران', holiday: true },
    { m: 11, d: 29, title: 'قیام مردم تبریز / روز اقتصاد مقاومتی', holiday: false },
    // اسفند
    { m: 12, d: 5, title: 'روز مهندس / بزرگداشت خواجه نصیرالدین طوسی', holiday: false },
    { m: 12, d: 8, title: 'روز حمایت از بیماران نادر', holiday: false },
    { m: 12, d: 14, title: 'روز احسان و نیکوکاری', holiday: false },
    { m: 12, d: 15, title: 'روز درختکاری', holiday: false },
    { m: 12, d: 20, title: 'روز راهیان نور', holiday: false },
    { m: 12, d: 25, title: 'روز بزرگداشت پروین اعتصامی', holiday: false },
    { m: 12, d: 29, title: 'روز ملی شدن صنعت نفت ایران', holiday: true }
  ];

  // مناسبت‌های قمری (ماه قمری، روز قمری)
  const qamari = [
    // محرم
    { m: 1, d: 1, title: 'آغاز سال هجری قمری', holiday: false },
    { m: 1, d: 9, title: 'تاسوعای حسینی', holiday: true },
    { m: 1, d: 10, title: 'عاشورای حسینی', holiday: true },
    { m: 1, d: 12, title: 'شهادت امام سجاد (ع)', holiday: false },
    // صفر
    { m: 2, d: 7, title: 'ولادت امام موسی کاظم (ع)', holiday: false },
    { m: 2, d: 20, title: 'اربعین حسینی', holiday: true },
    { m: 2, d: 28, title: 'رحلت پیامبر اکرم (ص) و شهادت امام حسن مجتبی (ع)', holiday: true },
    { m: 2, d: 30, title: 'شهادت امام رضا (ع)', holiday: true },
    // ربیع‌الاول
    { m: 3, d: 8, title: 'شهادت امام حسن عسکری (ع)', holiday: true },
    { m: 3, d: 12, title: 'میلاد پیامبر اکرم (ص) (آغاز هفته وحدت)', holiday: false },
    { m: 3, d: 17, title: 'میلاد پیامبر اکرم (ص) و ولادت امام صادق (ع)', holiday: true },
    // ربیع‌الثانی
    { m: 4, d: 8, title: 'ولادت امام حسن عسکری (ع)', holiday: false },
    { m: 4, d: 10, title: 'وفات حضرت معصومه (س)', holiday: false },
    // جمادی‌الاول
    { m: 5, d: 5, title: 'ولادت حضرت زینب (س) / روز پرستار', holiday: false },
    // جمادی‌الثانی
    { m: 6, d: 3, title: 'شهادت حضرت فاطمه زهرا (س)', holiday: true },
    { m: 6, d: 20, title: 'ولادت حضرت فاطمه زهرا (س) / روز مادر', holiday: false },
    // رجب
    { m: 7, d: 1, title: 'ولادت امام محمد باقر (ع)', holiday: false },
    { m: 7, d: 3, title: 'شهادت امام هادی (ع)', holiday: false },
    { m: 7, d: 10, title: 'ولادت امام محمد تقی (ع)', holiday: false },
    { m: 7, d: 13, title: 'ولادت امام علی (ع) / روز پدر', holiday: true },
    { m: 7, d: 15, title: 'وفات حضرت زینب (س)', holiday: false },
    { m: 7, d: 25, title: 'شهادت امام موسی کاظم (ع)', holiday: false },
    { m: 7, d: 27, title: 'مبعث پیامبر اکرم (ص)', holiday: true },
    // شعبان
    { m: 8, d: 3, title: 'ولادت امام حسین (ع) / روز پاسدار', holiday: false },
    { m: 8, d: 4, title: 'ولادت حضرت ابوالفضل العباس (ع) / روز جانباز', holiday: false },
    { m: 8, d: 5, title: 'ولادت امام سجاد (ع)', holiday: false },
    { m: 8, d: 11, title: 'ولادت حضرت علی اکبر (ع) / روز جوان', holiday: false },
    { m: 8, d: 15, title: 'ولادت حضرت مهدی (عج) / نیمه شعبان', holiday: true },
    // رمضان
    { m: 9, d: 10, title: 'وفات حضرت خدیجه (س)', holiday: false },
    { m: 9, d: 15, title: 'ولادت امام حسن مجتبی (ع)', holiday: false },
    { m: 9, d: 18, title: 'شب قدر', holiday: false },
    { m: 9, d: 19, title: 'ضربت خوردن امام علی (ع)', holiday: false },
    { m: 9, d: 21, title: 'شهادت حضرت علی (ع)', holiday: true },
    { m: 9, d: 22, title: 'شب قدر', holiday: false },
    // شوال
    { m: 10, d: 1, title: 'عید سعید فطر', holiday: true },
    { m: 10, d: 2, title: 'تعطیل به مناسبت عید سعید فطر', holiday: true },
    { m: 10, d: 25, title: 'شهادت امام جعفر صادق (ع)', holiday: true },
    // ذی‌القعده
    { m: 11, d: 1, title: 'ولادت حضرت معصومه (س) / روز دختران', holiday: false },
    { m: 11, d: 11, title: 'ولادت امام رضا (ع)', holiday: false },
    { m: 11, d: 29, title: 'شهادت امام محمد تقی (ع)', holiday: false },
    // ذی‌الحجه
    { m: 12, d: 1, title: 'سالروز ازدواج امام علی (ع) و حضرت فاطمه (س)', holiday: false },
    { m: 12, d: 7, title: 'شهادت امام محمد باقر (ع)', holiday: false },
    { m: 12, d: 9, title: 'روز عرفه', holiday: false },
    { m: 12, d: 10, title: 'عید سعید قربان', holiday: true },
    { m: 12, d: 15, title: 'ولادت امام هادی (ع)', holiday: false },
    { m: 12, d: 18, title: 'عید سعید غدیر خم', holiday: true },
    { m: 12, d: 24, title: 'روز مباهله پیامبر اسلام (ص)', holiday: false }
  ];

  // مناسبت‌های بین‌المللی (ماه میلادی، روز میلادی)
  const intl = [
    { m: 1, d: 1, title: 'آغاز سال نو میلادی' },
    { m: 1, d: 4, title: 'روز جهانی بریل' },
    { m: 1, d: 24, title: 'روز جهانی آموزش' },
    { m: 1, d: 26, title: 'روز جهانی گمرک' },
    { m: 2, d: 2, title: 'روز جهانی تالاب‌ها' },
    { m: 2, d: 4, title: 'روز جهانی مبارزه با سرطان' },
    { m: 2, d: 10, title: 'روز جهانی حبوبات' },
    { m: 2, d: 11, title: 'روز جهانی زنان و دختران در علم' },
    { m: 2, d: 13, title: 'روز جهانی رادیو' },
    { m: 2, d: 20, title: 'روز جهانی عدالت اجتماعی' },
    { m: 2, d: 21, title: 'روز جهانی زبان مادری' },
    { m: 3, d: 3, title: 'روز جهانی حیات وحش' },
    { m: 3, d: 8, title: 'روز جهانی زن' },
    { m: 3, d: 14, title: 'روز جهانی عدد پی / ریاضیات' },
    { m: 3, d: 15, title: 'روز جهانی حقوق مصرف‌کننده' },
    { m: 3, d: 20, title: 'روز جهانی شادی' },
    { m: 3, d: 21, title: 'روز جهانی نوروز / روز جهانی جنگل‌ها / روز شعر' },
    { m: 3, d: 22, title: 'روز جهانی آب' },
    { m: 3, d: 23, title: 'روز جهانی هواشناسی' },
    { m: 3, d: 24, title: 'روز جهانی مبارزه با سل' },
    { m: 3, d: 27, title: 'روز جهانی تئاتر' },
    { m: 4, d: 2, title: 'روز جهانی کتاب کودک / اوتیسم' },
    { m: 4, d: 7, title: 'روز جهانی بهداشت' },
    { m: 4, d: 12, title: 'روز جهانی پرواز انسان به فضا' },
    { m: 4, d: 18, title: 'روز جهانی بناها و محوطه‌های تاریخی' },
    { m: 4, d: 22, title: 'روز جهانی زمین' },
    { m: 4, d: 23, title: 'روز جهانی کتاب و حق مولف' },
    { m: 4, d: 26, title: 'روز جهانی مالکیت فکری' },
    { m: 4, d: 27, title: 'روز جهانی طراحی و گرافیک' },
    { m: 4, d: 29, title: 'روز جهانی رقص / ایمنی' },
    { m: 5, d: 1, title: 'روز جهانی کارگر' },
    { m: 5, d: 3, title: 'روز جهانی آزادی مطبوعات' },
    { m: 5, d: 5, title: 'روز جهانی ماما' },
    { m: 5, d: 8, title: 'روز جهانی صلیب سرخ و هلال احمر' },
    { m: 5, d: 12, title: 'روز جهانی پرستار / زنان در ریاضیات' },
    { m: 5, d: 15, title: 'روز جهانی خانواده' },
    { m: 5, d: 17, title: 'روز جهانی مخابرات' },
    { m: 5, d: 18, title: 'روز جهانی موزه و میراث فرهنگی' },
    { m: 5, d: 20, title: 'روز جهانی زنبور' },
    { m: 5, d: 22, title: 'روز جهانی تنوع زیستی' },
    { m: 5, d: 31, title: 'روز جهانی بدون دخانیات' },
    { m: 6, d: 1, title: 'روز جهانی والدین / شیر' },
    { m: 6, d: 3, title: 'روز جهانی دوچرخه' },
    { m: 6, d: 5, title: 'روز جهانی محیط زیست' },
    { m: 6, d: 8, title: 'روز جهانی اقیانوس‌ها' },
    { m: 6, d: 10, title: 'روز جهانی صنایع دستی' },
    { m: 6, d: 12, title: 'روز جهانی مبارزه با کار کودکان' },
    { m: 6, d: 14, title: 'روز جهانی اهدای خون' },
    { m: 6, d: 17, title: 'روز جهانی بیابان‌زدایی' },
    { m: 6, d: 20, title: 'روز جهانی پناهندگان' },
    { m: 6, d: 21, title: 'روز جهانی یوگا / موسیقی' },
    { m: 6, d: 23, title: 'روز جهانی المپیک' },
    { m: 6, d: 26, title: 'روز جهانی مبارزه با مواد مخدر' },
    { m: 7, d: 2, title: 'روز جهانی یوفو / روزنامه‌نگاران ورزشی' },
    { m: 7, d: 7, title: 'روز جهانی شکلات / تعاون' },
    { m: 7, d: 11, title: 'روز جهانی جمعیت' },
    { m: 7, d: 15, title: 'روز جهانی مهارت جوانان' },
    { m: 7, d: 18, title: 'روز جهانی نلسون ماندلا' },
    { m: 7, d: 20, title: 'روز جهانی شطرنج / ماه' },
    { m: 7, d: 28, title: 'روز جهانی مبارزه با هپاتیت' },
    { m: 7, d: 30, title: 'روز جهانی دوستی' },
    { m: 8, d: 9, title: 'روز جهانی مردمان بومی' },
    { m: 8, d: 12, title: 'روز جهانی جوانان' },
    { m: 8, d: 13, title: 'روز جهانی چپ‌دست‌ها' },
    { m: 8, d: 19, title: 'روز جهانی عکاسی / بشردوستی' },
    { m: 8, d: 22, title: 'روز جهانی فولکلور' },
    { m: 9, d: 8, title: 'روز جهانی سوادآموزی' },
    { m: 9, d: 10, title: 'روز جهانی پیشگیری از خودکشی' },
    { m: 9, d: 15, title: 'روز جهانی دموکراسی' },
    { m: 9, d: 16, title: 'روز جهانی حفاظت از لایه ازن' },
    { m: 9, d: 21, title: 'روز جهانی صلح / آلزایمر' },
    { m: 9, d: 22, title: 'روز جهانی بدون خودرو' },
    { m: 9, d: 23, title: 'روز جهانی زبان اشاره' },
    { m: 9, d: 27, title: 'روز جهانی گردشگری' },
    { m: 9, d: 28, title: 'روز جهانی دسترسی به اطلاعات' },
    { m: 9, d: 29, title: 'روز جهانی قلب' },
    { m: 9, d: 30, title: 'روز جهانی ترجمه' },
    { m: 10, d: 1, title: 'روز جهانی سالمندان / قهوه' },
    { m: 10, d: 2, title: 'روز جهانی بدون خشونت' },
    { m: 10, d: 4, title: 'روز جهانی حیوانات / آغاز هفته فضا' },
    { m: 10, d: 5, title: 'روز جهانی معلم' },
    { m: 10, d: 8, title: 'روز جهانی کودک' },
    { m: 10, d: 9, title: 'روز جهانی پست' },
    { m: 10, d: 10, title: 'روز جهانی سلامت روان' },
    { m: 10, d: 11, title: 'روز جهانی دختر' },
    { m: 10, d: 14, title: 'روز جهانی استاندارد' },
    { m: 10, d: 15, title: 'روز جهانی عصای سفید' },
    { m: 10, d: 16, title: 'روز جهانی غذا' },
    { m: 10, d: 17, title: 'روز جهانی ریشه‌کنی فقر' },
    { m: 10, d: 20, title: 'روز جهانی آمار' },
    { m: 10, d: 24, title: 'روز جهانی سازمان ملل متحد' },
    { m: 11, d: 8, title: 'روز جهانی رادیولوژی' },
    { m: 11, d: 10, title: 'روز جهانی علم در خدمت صلح و توسعه' },
    { m: 11, d: 14, title: 'روز جهانی دیابت' },
    { m: 11, d: 16, title: 'روز جهانی مدارا' },
    { m: 11, d: 19, title: 'روز جهانی مرد' },
    { m: 11, d: 20, title: 'روز جهانی کودک (یونیسف)' },
    { m: 11, d: 21, title: 'روز جهانی تلویزیون' },
    { m: 11, d: 25, title: 'روز جهانی منع خشونت علیه زنان' },
    { m: 12, d: 1, title: 'روز جهانی مبارزه با ایدز' },
    { m: 12, d: 3, title: 'روز جهانی افراد دارای معلولیت' },
    { m: 12, d: 5, title: 'روز جهانی داوطلبان' },
    { m: 12, d: 7, title: 'روز جهانی هواپیمایی کشوری' },
    { m: 12, d: 10, title: 'روز جهانی حقوق بشر' },
    { m: 12, d: 11, title: 'روز جهانی کوهستان' },
    { m: 12, d: 18, title: 'روز جهانی مهاجران / زبان عربی' },
    { m: 12, d: 20, title: 'روز جهانی همبستگی انسانی' },
    { m: 12, d: 25, title: 'میلاد حضرت عیسی مسیح (ع) / کریسمس' },
    { m: 12, d: 31, title: 'شب سال نو میلادی' }
  ];

  function getOccasionsForDate(jy, jm, jd, gy, gm, gd, hy, hm, hd, pWeekday) {
    const list = [];

    for (const ev of shamsi) {
      if (ev.m === jm && ev.d === jd) {
        list.push({ type: 'shamsi', title: ev.title, holiday: !!ev.holiday });
      }
    }
    for (const ev of qamari) {
      if (ev.m === hm && ev.d === hd) {
        list.push({ type: 'qamari', title: ev.title, holiday: !!ev.holiday });
      }
    }
    // روز جهانی قدس: آخرین جمعه ماه رمضان
    if (hm === 9 && pWeekday === 6 && hd >= 23) {
      list.push({ type: 'qamari', title: 'روز جهانی قدس (آخرین جمعه ماه رمضان)', holiday: false });
    }
    for (const ev of intl) {
      if (ev.m === gm && ev.d === gd) {
        list.push({ type: 'intl', title: ev.title, holiday: false });
      }
    }
    return list;
  }

  return { getOccasionsForDate };
})();
