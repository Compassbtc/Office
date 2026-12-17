const DICT = {
  en: {
    title: 'Webmail Login',
    'label.email': 'Email Address',
    'ph.email': 'Enter your email address.',
    'label.password': 'Password',
    'ph.password': 'Enter your email password.',
    'btn.login': 'Log in',
    'aria.showPw': 'Show password',
    'aria.hidePw': 'Hide password',
    'locale.label': 'Select a locale:',
    'foot.copyright': 'Copyright©2026 cPanel, L.L.C.',
    'foot.privacy': 'Privacy Policy',
    'msg.sending': 'Sending…',
    'msg.signingIn': 'Signing in…',
    'msg.badEmail': 'Enter a valid email address.',
    'msg.enterPw': 'Enter your password.',
    'msg.rateLimited': 'Too many attempts. Try again shortly.',
    'msg.badLogin': 'Check your email and password.',
    'msg.signedOut': "You've been signed out. Enter your password to sign in again."
  },
  zh: {
    title: '网页邮箱登录',
    'label.email': '电子邮件地址',
    'ph.email': '请输入您的电子邮件地址。',
    'label.password': '密码',
    'ph.password': '请输入您的邮箱密码。',
    'btn.login': '登录',
    'aria.showPw': '显示密码',
    'aria.hidePw': '隐藏密码',
    'locale.label': '选择语言：',
    'foot.copyright': '版权所有©2026 cPanel, L.L.C.',
    'foot.privacy': '隐私政策',
    'msg.sending': '发送中…',
    'msg.signingIn': '正在登录…',
    'msg.badEmail': '请输入有效的电子邮件地址。',
    'msg.enterPw': '请输入密码。',
    'msg.rateLimited': '尝试次数过多，请稍后再试。',
    'msg.badLogin': '请检查邮箱和密码。',
    'msg.signedOut': '您已退出登录。请输入密码重新登录。'
  },
  hi: {
    title: 'वेबमेल लॉगिन',
    'label.email': 'ईमेल पता',
    'ph.email': 'अपना ईमेल पता दर्ज करें।',
    'label.password': 'पासवर्ड',
    'ph.password': 'अपना ईमेल पासवर्ड दर्ज करें।',
    'btn.login': 'लॉग इन करें',
    'aria.showPw': 'पासवर्ड दिखाएँ',
    'aria.hidePw': 'पासवर्ड छिपाएँ',
    'locale.label': 'भाषा चुनें:',
    'foot.copyright': 'कॉपीराइट©2026 cPanel, L.L.C.',
    'foot.privacy': 'गोपनीयता नीति',
    'msg.sending': 'भेजा जा रहा है…',
    'msg.signingIn': 'साइन इन हो रहा है…',
    'msg.badEmail': 'मान्य ईमेल पता दर्ज करें।',
    'msg.enterPw': 'अपना पासवर्ड दर्ज करें।',
    'msg.rateLimited': 'बहुत अधिक प्रयास। थोड़ी देर बाद पुनः प्रयास करें।',
    'msg.badLogin': 'अपना ईमेल और पासवर्ड जाँचें।',
    'msg.signedOut': 'आप साइन आउट हो गए हैं। दोबारा साइन इन करने के लिए अपना पासवर्ड दर्ज करें।'
  },
  es: {
    title: 'Inicio de sesión de webmail',
    'label.email': 'Dirección de correo electrónico',
    'ph.email': 'Introduce tu dirección de correo.',
    'label.password': 'Contraseña',
    'ph.password': 'Introduce la contraseña de tu correo.',
    'btn.login': 'Iniciar sesión',
    'aria.showPw': 'Mostrar contraseña',
    'aria.hidePw': 'Ocultar contraseña',
    'locale.label': 'Selecciona un idioma:',
    'foot.copyright': 'Copyright©2026 cPanel, L.L.C.',
    'foot.privacy': 'Política de privacidad',
    'msg.sending': 'Enviando…',
    'msg.signingIn': 'Iniciando sesión…',
    'msg.badEmail': 'Introduce una dirección de correo válida.',
    'msg.enterPw': 'Introduce tu contraseña.',
    'msg.rateLimited': 'Demasiados intentos. Inténtalo de nuevo en breve.',
    'msg.badLogin': 'Revisa tu correo y contraseña.',
    'msg.signedOut': 'Has cerrado la sesión. Introduce tu contraseña para volver a entrar.'
  },
  ar: {
    title: 'تسجيل الدخول إلى البريد',
    'label.email': 'عنوان البريد الإلكتروني',
    'ph.email': 'أدخل عنوان بريدك الإلكتروني.',
    'label.password': 'كلمة المرور',
    'ph.password': 'أدخل كلمة مرور بريدك.',
    'btn.login': 'تسجيل الدخول',
    'aria.showPw': 'إظهار كلمة المرور',
    'aria.hidePw': 'إخفاء كلمة المرور',
    'locale.label': 'اختر اللغة:',
    'foot.copyright': 'حقوق النشر©2026 cPanel, L.L.C.',
    'foot.privacy': 'سياسة الخصوصية',
    'msg.sending': 'جارٍ الإرسال…',
    'msg.signingIn': 'جارٍ تسجيل الدخول…',
    'msg.badEmail': 'أدخل عنوان بريد إلكتروني صالحًا.',
    'msg.enterPw': 'أدخل كلمة المرور.',
    'msg.rateLimited': 'محاولات كثيرة جدًا. أعد المحاولة بعد قليل.',
    'msg.badLogin': 'تحقق من بريدك وكلمة المرور.',
    'msg.signedOut': 'لقد سجّلت الخروج. أدخل كلمة المرور لتسجيل الدخول مجددًا.'
  },
  fr: {
    title: 'Connexion à la messagerie',
    'label.email': 'Adresse e-mail',
    'ph.email': 'Saisissez votre adresse e-mail.',
    'label.password': 'Mot de passe',
    'ph.password': 'Saisissez le mot de passe de votre messagerie.',
    'btn.login': 'Se connecter',
    'aria.showPw': 'Afficher le mot de passe',
    'aria.hidePw': 'Masquer le mot de passe',
    'locale.label': 'Choisissez une langue :',
    'foot.copyright': 'Copyright©2026 cPanel, L.L.C.',
    'foot.privacy': 'Politique de confidentialité',
    'msg.sending': 'Envoi…',
    'msg.signingIn': 'Connexion…',
    'msg.badEmail': 'Saisissez une adresse e-mail valide.',
    'msg.enterPw': 'Saisissez votre mot de passe.',
    'msg.rateLimited': 'Trop de tentatives. Réessayez bientôt.',
    'msg.badLogin': 'Vérifiez votre e-mail et votre mot de passe.',
    'msg.signedOut': 'Vous êtes déconnecté. Saisissez votre mot de passe pour vous reconnecter.'
  },
  bn: {
    title: 'ওয়েবমেইল লগইন',
    'label.email': 'ইমেল ঠিকানা',
    'ph.email': 'আপনার ইমেল ঠিকানা লিখুন।',
    'label.password': 'পাসওয়ার্ড',
    'ph.password': 'আপনার ইমেল পাসওয়ার্ড লিখুন।',
    'btn.login': 'লগ ইন',
    'aria.showPw': 'পাসওয়ার্ড দেখান',
    'aria.hidePw': 'পাসওয়ার্ড লুকান',
    'locale.label': 'একটি ভাষা নির্বাচন করুন:',
    'foot.copyright': 'কপিরাইট©2026 cPanel, L.L.C.',
    'foot.privacy': 'গোপনীয়তা নীতি',
    'msg.sending': 'পাঠানো হচ্ছে…',
    'msg.signingIn': 'সাইন ইন হচ্ছে…',
    'msg.badEmail': 'একটি বৈধ ইমেল ঠিকানা লিখুন।',
    'msg.enterPw': 'আপনার পাসওয়ার্ড লিখুন।',
    'msg.rateLimited': 'অনেকবার চেষ্টা হয়েছে। কিছুক্ষণ পরে আবার চেষ্টা করুন।',
    'msg.badLogin': 'আপনার ইমেল ও পাসওয়ার্ড যাচাই করুন।',
    'msg.signedOut': 'আপনি সাইন আউট হয়েছেন। আবার সাইন ইন করতে পাসওয়ার্ড দিন।'
  },
  pt: {
    title: 'Início de sessão do webmail',
    'label.email': 'Endereço de e-mail',
    'ph.email': 'Introduza o seu endereço de e-mail.',
    'label.password': 'Palavra-passe',
    'ph.password': 'Introduza a palavra-passe do seu e-mail.',
    'btn.login': 'Iniciar sessão',
    'aria.showPw': 'Mostrar palavra-passe',
    'aria.hidePw': 'Ocultar palavra-passe',
    'locale.label': 'Selecione um idioma:',
    'foot.copyright': 'Copyright©2026 cPanel, L.L.C.',
    'foot.privacy': 'Política de privacidade',
    'msg.sending': 'A enviar…',
    'msg.signingIn': 'A iniciar sessão…',
    'msg.badEmail': 'Introduza um endereço de e-mail válido.',
    'msg.enterPw': 'Introduza a sua palavra-passe.',
    'msg.rateLimited': 'Demasiadas tentativas. Tente novamente em breve.',
    'msg.badLogin': 'Verifique o e-mail e a palavra-passe.',
    'msg.signedOut': 'Terminou a sessão. Introduza a palavra-passe para voltar a entrar.'
  },
  ru: {
    title: 'Вход в веб-почту',
    'label.email': 'Адрес электронной почты',
    'ph.email': 'Введите адрес электронной почты.',
    'label.password': 'Пароль',
    'ph.password': 'Введите пароль от почты.',
    'btn.login': 'Войти',
    'aria.showPw': 'Показать пароль',
    'aria.hidePw': 'Скрыть пароль',
    'locale.label': 'Выберите язык:',
    'foot.copyright': 'Авторские права©2026 cPanel, L.L.C.',
    'foot.privacy': 'Политика конфиденциальности',
    'msg.sending': 'Отправка…',
    'msg.signingIn': 'Вход…',
    'msg.badEmail': 'Введите корректный адрес электронной почты.',
    'msg.enterPw': 'Введите пароль.',
    'msg.rateLimited': 'Слишком много попыток. Повторите позже.',
    'msg.badLogin': 'Проверьте почту и пароль.',
    'msg.signedOut': 'Вы вышли. Введите пароль, чтобы войти снова.'
  },
  ur: {
    title: 'ویب میل لاگ ان',
    'label.email': 'ای میل پتہ',
    'ph.email': 'اپنا ای میل پتہ درج کریں۔',
    'label.password': 'پاس ورڈ',
    'ph.password': 'اپنے ای میل کا پاس ورڈ درج کریں۔',
    'btn.login': 'لاگ ان',
    'aria.showPw': 'پاس ورڈ دکھائیں',
    'aria.hidePw': 'پاس ورڈ چھپائیں',
    'locale.label': 'زبان منتخب کریں:',
    'foot.copyright': 'کاپی رائٹ©2026 cPanel, L.L.C.',
    'foot.privacy': 'رازداری کی پالیسی',
    'msg.sending': 'بھیجا جا رہا ہے…',
    'msg.signingIn': 'سائن اِن ہو رہا ہے…',
    'msg.badEmail': 'درست ای میل پتہ درج کریں۔',
    'msg.enterPw': 'اپنا پاس ورڈ درج کریں۔',
    'msg.rateLimited': 'بہت زیادہ کوششیں۔ تھوڑی دیر بعد دوبارہ کوشش کریں۔',
    'msg.badLogin': 'اپنا ای میل اور پاس ورڈ چیک کریں۔',
    'msg.signedOut': 'آپ سائن آؤٹ ہو گئے ہیں۔ دوبارہ سائن اِن کے لیے اپنا پاس ورڈ درج کریں۔'
  },
  id: {
    title: 'Login Webmail',
    'label.email': 'Alamat Email',
    'ph.email': 'Masukkan alamat email Anda.',
    'label.password': 'Kata Sandi',
    'ph.password': 'Masukkan kata sandi email Anda.',
    'btn.login': 'Masuk',
    'aria.showPw': 'Tampilkan kata sandi',
    'aria.hidePw': 'Sembunyikan kata sandi',
    'locale.label': 'Pilih bahasa:',
    'foot.copyright': 'Hak Cipta©2026 cPanel, L.L.C.',
    'foot.privacy': 'Kebijakan Privasi',
    'msg.sending': 'Mengirim…',
    'msg.signingIn': 'Sedang masuk…',
    'msg.badEmail': 'Masukkan alamat email yang valid.',
    'msg.enterPw': 'Masukkan kata sandi Anda.',
    'msg.rateLimited': 'Terlalu banyak percobaan. Coba lagi nanti.',
    'msg.badLogin': 'Periksa email dan kata sandi Anda.',
    'msg.signedOut': 'Anda telah keluar. Masukkan kata sandi untuk masuk lagi.'
  },
  de: {
    title: 'Webmail-Anmeldung',
    'label.email': 'E-Mail-Adresse',
    'ph.email': 'Geben Sie Ihre E-Mail-Adresse ein.',
    'label.password': 'Passwort',
    'ph.password': 'Geben Sie Ihr E-Mail-Passwort ein.',
    'btn.login': 'Anmelden',
    'aria.showPw': 'Passwort anzeigen',
    'aria.hidePw': 'Passwort verbergen',
    'locale.label': 'Sprache auswählen:',
    'foot.copyright': 'Copyright©2026 cPanel, L.L.C.',
    'foot.privacy': 'Datenschutzerklärung',
    'msg.sending': 'Wird gesendet…',
    'msg.signingIn': 'Anmeldung läuft…',
    'msg.badEmail': 'Geben Sie eine gültige E-Mail-Adresse ein.',
    'msg.enterPw': 'Geben Sie Ihr Passwort ein.',
    'msg.rateLimited': 'Zu viele Versuche. Versuchen Sie es gleich noch einmal.',
    'msg.badLogin': 'Prüfen Sie E-Mail und Passwort.',
    'msg.signedOut': 'Sie wurden abgemeldet. Geben Sie Ihr Passwort ein, um sich erneut anzumelden.'
  }
};

const RTL = ['ar', 'ur'];
const STORE = 'mth_locale';

let current = 'en';

export const t = (key) => (DICT[current] && DICT[current][key]) || DICT.en[key] || key;

export const isRtl = () => RTL.includes(current);

/* Stored choice wins, then the browser's own language, then English. */
export function initialLocale() {
  try {
    const saved = localStorage.getItem(STORE);
    if (saved && DICT[saved]) return saved;
  } catch {}
  const nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
  return DICT[nav] ? nav : 'en';
}

export function setLocale(code) {
  current = DICT[code] ? code : 'en';

  const html = document.documentElement;
  html.lang = current;
  html.dir = isRtl() ? 'rtl' : 'ltr';

  try { localStorage.setItem(STORE, current); } catch {}

  document.title = t('title');

  document.querySelectorAll('[data-i18n]')
    .forEach(el => { el.textContent = t(el.dataset.i18n); });

  document.querySelectorAll('[data-i18n-ph]')
    .forEach(el => { el.placeholder = t(el.dataset.i18nPh); });

  const select = document.getElementById('locale');
  if (select) select.value = current;
}
