export function content(t) {
  const platforms = [
    {
      id: 'android',
      name: t('اندروید', 'Android'),
      req: t('اندروید ۸ به بالا', 'Android 8.0 or newer'),
      primary: 'arm',
      type: 'APK',
      variants: [
        ['arm', t('بیشتر گوشی‌ها', 'Most phones'), 'ARM64'],
        ['universal', t('اگه مدل پردازنده رو نمی‌دونی', 'Unsure which chip you have?'), 'Universal'],
        ['x86', t('شبیه‌ساز و بعضی کروم‌بوک‌ها', 'Emulators and some Chromebooks'), 'x86_64'],
      ],
      install: t(
        'فایل APK رو باز کن. اگه اندروید اجازه خواست، نصب از همین مرورگر یا فایل‌منیجر رو تأیید کن و «نصب» رو بزن. نسخهٔ Universal هر دو معماری بالا رو داره.',
        'Open the APK. If Android asks, allow installs from the browser or file manager you used and tap Install. The Universal APK includes both architectures.',
      ),
    },
    {
      id: 'windows',
      name: t('ویندوز', 'Windows'),
      req: t('ویندوز ۶۴ بیتی', '64-bit Windows'),
      primary: 'setup',
      type: 'EXE',
      variants: [
        ['setup', t('نسخهٔ نصبی', 'Installer'), 'EXE'],
        ['portable', t('نسخهٔ پرتابل، بدون نصب', 'Portable, no installation'), 'ZIP'],
      ],
      install: t(
        'فایل EXE رو اجرا کن و مراحل نصب رو ادامه بده تا سرویس فاکسی هم نصب بشه. برای نسخهٔ پرتابل، فایل ZIP رو از حالت فشرده دربیار و foxy.exe رو اجرا کن. در این نسخه، هر بار که برنامه رو باز می‌کنی، اتصال اول دسترسی ادمین می‌خواد.',
        'Run the EXE and follow the installer to set up Foxy and its Windows service. For portable mode, unzip the archive and run foxy.exe. The first connection of each portable session needs administrator permission.',
      ),
    },
    {
      id: 'linux',
      name: t('لینوکس', 'Linux'),
      req: 'Linux x86_64',
      primary: 'appimage',
      type: 'AppImage',
      variants: [
        ['appimage', t('اجرا بدون نصب', 'Run without installing'), 'AppImage'],
        ['deb', 'Ubuntu 24.04+ / Debian 13+', 'DEB'],
        ['rpm', 'Fedora 40+', 'RPM'],
      ],
      install: t(
        'به glibc 2.39 یا جدیدتر نیاز داری. فایل DEB یا RPM رو با مدیر بسته باز و نصب کن. برای AppImage توی تنظیمات فایل اجازهٔ اجرا بده، بعد بازش کن. اولین اتصال در هر اجرا دسترسی روت می‌خواد. بستهٔ آرچ هم با اسم foxy-bin توی AUR هست.',
        'You need glibc 2.39 or newer. Open the DEB or RPM with your package manager. For AppImage, allow execution in the file properties and run it. The first connection in each session needs root access. Arch users can install foxy-bin from the AUR.',
      ),
    },
  ];
  const steps = [
    [
      t('فاکسی رو نصب کن', 'Install Foxy'),
      t(
        'از بخش دانلود، نسخهٔ مناسب دستگاهت رو بگیر. اگه نمی‌دونی کدوم فایل رو باز کنی، «راهنمای نصب» زیر اسم دستگاه رو ببین. بعد برنامه رو باز کن و «افزودن» (+) رو بزن.',
        'Pick your device in Downloads. Open the install guide under its name if you need help choosing a file. Launch Foxy and tap Add (+).',
      ),
    ],
    [
      t('کانفیگ یا لینک ساب رو اضافه کن', 'Add your config or subscription'),
      t(
        'لینک رو کپی کن و توی «چسباندن لینک»، «چسباندن از کلیپ‌بورد» رو بزن. برای کد QR گزینهٔ «اسکن کد QR» رو بزن. فایل تنظیمات داری؟ از «وارد کردن فایل» بازش کن.',
        'Copy the link, choose Paste a link, then Paste from clipboard. For a QR code, choose Scan a QR code. If you received a config file, choose Import a file.',
      ),
    ],
    [
      t('پیش‌نمایش رو چک کن', 'Check the preview'),
      t(
        'اسم سرور یا آدرس اشتراک رو با چیزی که گرفتی مطابقت بده. اگه درسته، «افزودن سرور» یا «افزودن اشتراک» رو بزن. تا تأیید نکنی چیزی ذخیره نمی‌شه.',
        'Match the server name or subscription address to the one you received. Choose Add server or Add subscription to save it. Nothing is saved until you confirm.',
      ),
    ],
    [
      t('سرور رو انتخاب کن و وصل شو', 'Pick a server and connect'),
      t(
        'از لیست، یه سرور انتخاب کن و دکمهٔ پاور رو بزن. بار اول توی اندروید اجازهٔ اتصال VPN رو تأیید کن. وقتی وضعیت سبز شد و «متصل» رو دیدی، وصل شدی.',
        'Select a server from the list and tap the power button. On Android, accept the VPN permission the first time. Look for the green Connected status.',
      ),
    ],
  ];
  const features = [
    [
      'gauge',
      t('تست پینگ و سرعت', 'Ping and speed tests'),
      t(
        'از لیست سرورها پینگ بگیر و بر اساس تأخیر مرتبشون کن. بعد از اتصال هم می‌تونی سرعت دانلود و آپلود رو بسنجی.',
        'Test a group of servers and sort them by latency. Once connected, measure download and upload speeds.',
      ),
    ],
    [
      'route',
      t('انتخاب مسیر ترافیک', 'Split routing'),
      t(
        'برای هر برنامه، دامنه یا محدودهٔ IP تعیین کن ترافیکش مستقیم بره، از پروکسی رد بشه یا مسدود بشه. تنظیمات DNS هم دست خودته.',
        'Send an app, domain or IP range through the proxy, connect directly or block it. Choose your own DNS settings, too.',
      ),
    ],
    [
      'refresh-cw',
      t('آپدیت خودکار ساب', 'Subscription updates'),
      t(
        'وقتی سرویس‌دهنده سرور جدید اضافه کنه، با آپدیت ساب توی لیستت میاد. اگه پنل حجم و تاریخ انقضا رو بفرسته، همون‌جا می‌بینیشون.',
        'New servers appear when your subscription refreshes. You can see remaining data and expiry when your provider includes them.',
      ),
    ],
    [
      'shield-check',
      t('کنترل اتصال روی کامپیوتر', 'Desktop connection modes'),
      t(
        'روی ویندوز و لینوکس بین TUN، پروکسی سیستم و پروکسی محلی انتخاب کن. با Kill Switch اگه اتصال قطع بشه، ترافیک هم متوقف می‌شه.',
        'Switch between TUN, system proxy and local proxy on Windows and Linux. Enable the kill switch to block traffic if the tunnel drops.',
      ),
    ],
  ];
  const faq = [
    [
      'servers',
      t('فاکسی خودش سرور یا کانفیگ رایگان داره؟', 'Does Foxy include free VPN servers?'),
      t(
        'نه. خود برنامه رایگان و متن‌بازه. برای اتصال به کانفیگ سرور خودت یا اشتراکی که از سرویس‌دهنده گرفتی نیاز داری. هزینهٔ اشتراک رو سرویس‌دهنده تعیین می‌کنه.',
        'Foxy is a free, open-source client. Bring a config from your own server or a subscription from a provider. Your provider sets any subscription fees.',
      ),
    ],
    [
      'v2ray',
      t('کانفیگ V2Ray رو کجا وارد کنم؟', 'Where do I paste a V2Ray config?'),
      t(
        'لینک VLESS یا VMess رو کپی کن. توی فاکسی «افزودن» و بعد «چسباندن لینک» رو بزن. پیش‌نمایش رو ببین و سرور رو اضافه کن. فایل JSON ایکس‌ری رو هم می‌تونی از «وارد کردن فایل» باز کنی.',
        'Copy your VLESS or VMess link. In Foxy, choose Add, then Paste a link. Check the preview and add the server. For an Xray JSON file, choose Import a file.',
      ),
    ],
    [
      'subscription',
      t(
        'لینک ساب چیه؟ با کانفیگ تکی چه فرقی داره؟',
        'How is a subscription link different from a single config?',
      ),
      t(
        'کانفیگ تکی معمولاً تنظیمات یه سروره. لینک ساب یا سابسکریپشن آدرس فهرست سرورهای اشتراکته. وقتی این فهرست عوض می‌شه، با آپدیت ساب تغییرها رو می‌گیری. لینک ساب رو مثل رمز عبور خصوصی نگه دار.',
        'A single config usually describes one server. A subscription URL points to a list your provider can update. Foxy picks up changes on refresh. Keep that URL private, like a password.',
      ),
    ],
    [
      'wireguard-openvpn',
      t('فایل وایرگارد یا OpenVPN رو چطور باز کنم؟', 'Can I import WireGuard or OpenVPN files?'),
      t(
        'توی «افزودن»، «وارد کردن فایل» رو بزن. برای وایرگارد فایل .conf و برای اوپن‌وی‌پی‌ان فایل .ovpn رو انتخاب کن. پیش‌نمایش رو بررسی کن و «افزودن سرور» رو بزن.',
        'Use Add, then Import a file. Pick your .conf file for WireGuard or .ovpn for OpenVPN. Review the preview and choose Add server.',
      ),
    ],
    [
      'transfer',
      t(
        'چطور کانفیگ رو از گوشی به کامپیوتر بفرستم؟',
        'How can I send a config from my phone to my computer?',
      ),
      t(
        'هر دو دستگاه رو به یه شبکه وصل کن. روی کامپیوتر، از «افزودن» گزینهٔ «دریافت از دستگاه دیگر» رو بزن. روی گوشی از منوی اشتراک‌گذاری سرور، «فرستادن به یک دستگاه» رو انتخاب کن، کد هشت‌رقمی کامپیوتر رو وارد کن و روی کامپیوتر دریافت رو تأیید کن.',
        'Connect both devices to the same local network. On your computer, open Add and choose Receive from another device. On your phone, choose Send to a device from the server’s share menu. Enter the eight-digit code and confirm on the computer.',
      ),
    ],
    [
      'ping',
      t('پینگ دارم ولی چیزی باز نمی‌شه. چی رو چک کنم؟', 'Why do I get a ping but pages won’t load?'),
      t(
        'اول حجم و تاریخ اشتراکت رو چک کن. یه سرور دیگه رو امتحان کن. اگه فقط یه برنامه وصل نمی‌شه، قوانین مسیریابی و حالت ترافیک رو ببین. برای بررسی بیشتر، از پایین صفحهٔ اصلی گزارش اتصال رو باز کن. قبل از فرستادن گزارش، اطلاعات شخصی رو حذف کن.',
        'Check your data allowance and expiry, then try a different server. If only one app fails, review the routing rules and traffic mode. Open the connection logs at the bottom of the home screen. Remove any personal details before sharing logs.',
      ),
    ],
    [
      'telegram',
      t(
        'چرا مرورگر وصله ولی تلگرام روی کامپیوتر وصل نمی‌شه؟',
        'Why does my browser work but Telegram on desktop doesn’t?',
      ),
      t(
        'بعضی برنامه‌ها از پروکسی سیستم استفاده نمی‌کنن. برای عبور ترافیک کل سیستم، حالت TUN رو انتخاب کن. اگه برای اون برنامه قانون اتصال مستقیم گذاشتی، اون رو هم بررسی کن.',
        'Some apps ignore the system proxy. Select TUN for device-wide routing and check whether the app has a direct routing rule.',
      ),
    ],
    [
      'iphone-mac',
      t('نسخهٔ آیفون یا مک هم داره؟', 'Is there an iPhone or Mac version?'),
      t(
        'فعلاً نسخه‌های رسمی فاکسی برای اندروید، ویندوز و لینوکس منتشر شدن. فایل APK روی آیفون نصب نمی‌شه.',
        'The official releases currently cover Android, Windows and Linux. Android APKs won’t install on an iPhone.',
      ),
    ],
    [
      'privacy',
      t('فاکسی چه اطلاعاتی می‌فرسته؟', 'What does Foxy send over the network?'),
      t(
        'فاکسی برای خودش حساب کاربری نمی‌خواد و دادهٔ آماری استفاده از برنامه نمی‌فرسته. برای اتصال، آپدیت اشتراک، تست‌ها و نمایش IP عمومی درخواست شبکه می‌فرسته. سیاست ثبت اطلاعات روی سرور به سرویس‌دهنده‌ات بستگی داره.',
        'Foxy doesn’t require a Foxy account or collect usage telemetry. It makes network requests to connect, refresh subscriptions, run tests and check your public IP. Your provider has its own logging policy.',
      ),
    ],
  ];

  const title = t(
    'دانلود فاکسی (Foxy) | کلاینت VPN اندروید، ویندوز و لینوکس',
    'Download Foxy | VPN client for Android, Windows and Linux',
  );
  const description = t(
    'دانلود مستقیم فاکسی، کلاینت رایگان و متن‌باز VPN برای اندروید، ویندوز و لینوکس. راهنمای نصب، وارد کردن کانفیگ V2Ray و وایرگارد، لینک ساب و مستندات USUB.',
    'Get the free, open-source Foxy VPN client. Install on Android, Windows or Linux, import VLESS and WireGuard configs, or add USUB support to your panel.',
  );
  const intro = t(
    'فاکسی (Foxy) یه کلاینت رایگان و متن‌باز VPN برای اندروید، ویندوز و لینوکسه. لینک ساب یا کانفیگ خودت رو اضافه کن و وصل شو.',
    'Foxy is a free, open-source VPN client for Android, Windows and Linux. Add your own config or subscription link and connect.',
  );
  const needsConfig = t(
    'فاکسی سرور آماده نداره. برای اتصال به کانفیگ یا اشتراک خودت نیاز داری.',
    'Foxy doesn’t include servers. You’ll need your own config or subscription to connect.',
  );
  const core = t(
    'هستهٔ مشترک فاکسی با Rust نوشته شده. لینک‌ها، لیست Base64، فایل‌های Xray JSON و SIP008 رو می‌خونه، قوانین مسیریابی رو اعمال می‌کنه و تنظیمات موتورهایی مثل Xray-core و sing-box رو می‌سازه.',
    'The shared Rust core reads links, Base64 lists, Xray JSON and SIP008. It applies routing rules and builds configurations for engines including Xray-core and sing-box.',
  );
  const usub = t(
    'با قالب باز USUB می‌تونی تنظیمات هر سرور، حجم مصرفی، تاریخ انقضا، DNS و قوانین مسیریابی رو یکجا به کلاینت بدی. خروجی پنل می‌تونه JSON یا Protobuf باشه.',
    'USUB is an open subscription format for server settings, data usage, expiry, DNS and routing rules. Serve one JSON or Protobuf response from your panel.',
  );
  const integration = [
    t(
      'برای هر سرور یه شناسهٔ ثابت و یکتا بذار. توی هر آیتم فقط تنظیمات یک پروتکل رو بنویس. شناسهٔ سرور با شناسهٔ کاربر فرق داره.',
      'Give each server a stable, unique ID. Set exactly one protocol config per server. Keep the server ID separate from the user ID.',
    ),
    t(
      'لینک اشتراک رو روی HTTPS بده. اگه کلاینت توی هدر Accept فرمت USUB خواست، یکی از فرمت‌های درخواستی رو با Content-Type مطابق برگردون. برای کلاینت‌های قدیمی همون خروجی قبلی رو نگه دار.',
      'Serve the subscription over HTTPS. When Accept requests USUB, return a supported requested format with the matching Content-Type. Keep the existing response for older clients.',
    ),
    t(
      'لینک رو توی فاکسی اضافه کن. پیش‌نمایش و حجم رو ببین. بعد از تغییر حجم، ساب رو به‌روز کن و چک کن انتخاب سرور حفظ شده باشه.',
      'Add the URL in Foxy and check the preview and quota. Update usage in the panel and refresh the subscription. Verify that your selected server stays the same.',
    ),
  ];
  return { title, description, intro, needsConfig, platforms, steps, features, faq, core, usub, integration };
}
