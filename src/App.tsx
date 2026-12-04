import { useEffect, useMemo, useRef, useState } from 'react';
import type { FormEvent, MouseEvent, Ref } from 'react';

type Theme = 'light' | 'dark';
type ContactStatus = 'idle' | 'sending' | 'success' | 'error';
type Language = 'en' | 'fa' | 'ru';
type IconName = 'menu' | 'close' | 'sun' | 'moon' | 'globe' | 'arrow' | 'external' | 'github' | 'mail' | 'spark';
type CatPose =
  | 'sleep'
  | 'wake-02'
  | 'wake-03'
  | 'idle'
  | 'walking'
  | 'catching'
  | 'returning';
type CatPoint = {
  x: number;
  y: number;
};


type Copy = {
  nav: { home: string; about: string; projects: string; products: string; blog: string; contact: string; menu: string };
  hero: { eyebrow: string; line1: string; line2: string; description: string; primary: string; secondary: string; scroll: string };
  about: { eyebrow: string; title: string; body: string; note: string; photo: string };
  work: { eyebrow: string; title: string; intro: string; projects: string; products: string; projectTag: string; productTag: string; itemTitle: string; itemDescription: string; view: string; replace: string };
  skills: { eyebrow: string; title: string; intro: string; categories: string[] };
  journey: { eyebrow: string; title: string; education: string; experience: string; achievement: string; placeholder: string };
  blog: { eyebrow: string; title: string; intro: string; empty: string };
  contact: {
    eyebrow: string;
    title: string;
    intro: string;
    email: string;
    availability: string;
    cta: string;
    sending: string;
    success: string;
    error: string;
  };
  footer: { note: string; rights: string };
  ui: { light: string; dark: string; language: string; close: string; openMenu: string };
};

const copy: Record<Language, Copy> = {
  en: {
    nav: { home: 'Home', about: 'About', projects: 'Projects', products: 'Products', blog: 'Blog', contact: 'Contact', menu: 'Explore' },
    hero: {
      eyebrow: 'COMPUTER ENGINEERING · SOFTWARE DEVELOPMENT',
      line1: 'Curiosity into',
      line2: 'things that work.',
      description: 'I explore ideas, write code, and build thoughtful digital experiences — one experiment at a time.',
      primary: 'Explore my work', secondary: 'Get in touch', scroll: 'SCROLL TO EXPLORE',
    },
    about: {
      eyebrow: 'A LITTLE INTRODUCTION', title: 'The person behind the keyboard.',
      body: 'I’m a computer engineering student interested in software development, the web, and the craft of turning an idea into something useful. This space will grow with the things I learn, build, and discover.',
      note: 'A work in progress — just like every good developer.', photo: 'Personal portrait',
    },
    work: {
      eyebrow: 'SELECTED WORK', title: 'Things I make.', intro: 'A growing collection of experiments, engineering projects, and useful digital products.',
      projects: 'Projects', products: 'Products', projectTag: 'ENGINEERING / LEARNING', productTag: 'TOOLS / DIGITAL PRODUCTS',
      itemTitle: 'Your next project', itemDescription: 'Replace this card with a real project, a short explanation, and the technologies you used.', view: 'View details', replace: 'EDIT THIS PLACEHOLDER',
    },
    skills: {
      eyebrow: 'MY TOOLKIT', title: 'Tools of the trade.', intro: 'A flexible snapshot of the technologies and skills I work with. Add or remove items as your toolkit evolves.',
      categories: ['Languages', 'Frontend', 'Backend & data', 'Tools'],
    },
    journey: {
      eyebrow: 'THE ROAD SO FAR', title: 'Learning is part of the journey.', education: 'Education', experience: 'Experience', achievement: 'Highlights', placeholder: 'Add your real details here when you are ready. No invented credentials or filler needed.',
    },
    blog: { eyebrow: 'NOTES & IDEAS', title: 'Things worth sharing.', intro: 'Technical notes, experiments, and lessons learned along the way.', empty: 'Your first article can live here. This section is ready when you are.' },
    contact: {
      sending: 'Sending...',
      success: 'Your message has been sent successfully.',
      error: 'Something went wrong. Please try again.', eyebrow: 'HAVE A GOOD IDEA?', title: 'Let’s make something useful.', intro: 'Have a project, a question, or an interesting opportunity? The best conversations often start with a simple hello.', email: 'mrm4n1pr0gr4mm@gmail.com', availability: 'Open to thoughtful conversations', cta: 'Write an email'
    },
    footer: { note: 'Built with curiosity and a little too much coffee.', rights: 'Designed to grow over time.' },
    ui: { light: 'Switch to light mode', dark: 'Switch to dark mode', language: 'Choose language', close: 'Close menu', openMenu: 'Open menu' },
  },
  fa: {
    nav: { home: 'خانه', about: 'درباره من', projects: 'پروژه‌ها', products: 'محصولات', blog: 'وبلاگ', contact: 'تماس', menu: 'بیشتر' },
    hero: {
      eyebrow: 'مهندسی کامپیوتر · توسعه نرم‌افزار',
      line1: 'کنجکاوی را به',
      line2: 'چیزهای کاربردی تبدیل می‌کنم.',
      description: 'ایده‌ها را بررسی می‌کنم، کد می‌نویسم و تجربه‌های دیجیتال هدفمند می‌سازم؛ آزمایش به آزمایش.',
      primary: 'دیدن پروژه‌ها', secondary: 'ارتباط با من', scroll: 'برای کشف بیشتر اسکرول کنید',
    },
    about: {
      eyebrow: 'آشنایی کوتاه', title: 'کسی که پشت این کیبورد است.',
      body: 'من دانشجوی مهندسی کامپیوتر هستم و به توسعه نرم‌افزار، دنیای وب و تبدیل ایده‌ها به ابزارهای کاربردی علاقه دارم. این فضا همراه با چیزهایی که یاد می‌گیرم، می‌سازم و کشف می‌کنم رشد خواهد کرد.',
      note: 'این مسیر هنوز در حال ساخته‌شدن است؛ درست مثل مسیر هر برنامه‌نویس.', photo: 'تصویر پرتره شخصی',
    },
    work: {
      eyebrow: 'نمونه‌کارهای منتخب', title: 'چیزهایی که می‌سازم.', intro: 'مجموعه‌ای رو به رشد از آزمایش‌ها، پروژه‌های مهندسی و محصولات دیجیتال کاربردی.',
      projects: 'پروژه‌ها', products: 'محصولات', projectTag: 'مهندسی / یادگیری', productTag: 'ابزار / محصول دیجیتال',
      itemTitle: 'پروژه بعدی شما', itemDescription: 'این کارت را با یک پروژه واقعی، توضیح کوتاه و فناوری‌های استفاده‌شده جایگزین کنید.', view: 'مشاهده جزئیات', replace: 'محتوای نمونه را ویرایش کنید',
    },
    skills: {
      eyebrow: 'جعبه‌ابزار من', title: 'ابزارهای کار.', intro: 'نمایی منعطف از فناوری‌ها و مهارت‌هایی که با آن‌ها کار می‌کنم. با رشد ابزارهایتان، این بخش را به‌روزرسانی کنید.',
      categories: ['زبان‌ها', 'فرانت‌اند', 'بک‌اند و داده', 'ابزارها'],
    },
    journey: {
      eyebrow: 'مسیر تا امروز', title: 'یادگیری بخشی از مسیر است.', education: 'تحصیلات', experience: 'تجربه', achievement: 'دستاوردها', placeholder: 'هر زمان آماده بودید، اطلاعات واقعی خود را اینجا اضافه کنید. نیازی به مدرک یا سابقه ساختگی نیست.',
    },
    blog: { eyebrow: 'یادداشت‌ها و ایده‌ها', title: 'چیزهایی برای به‌اشتراک‌گذاشتن.', intro: 'یادداشت‌های فنی، آزمایش‌ها و آموخته‌های مسیر.', empty: 'اولین مقاله‌تان می‌تواند اینجا قرار بگیرد. این بخش برای زمان آماده‌شدن شما مهیاست.' },
    contact: {
      sending: 'در حال ارسال پیام...',
      success: 'پیام شما با موفقیت ارسال شد.',
      error: 'ارسال پیام ناموفق بود. لطفاً دوباره تلاش کنید.', eyebrow: 'ایده خوبی دارید؟', title: 'بیایید چیزی کاربردی بسازیم.', intro: 'پروژه‌ای در ذهن دارید، سؤالی دارید یا فرصت همکاری جالبی سراغ دارید؟ بسیاری از گفت‌وگوهای خوب با یک سلام ساده شروع می‌شوند.', email: 'mrm4n1pr0gr4mm@gmail.com', availability: 'آماده گفت‌وگوهای سازنده', cta: 'ارسال ایمیل'
    },
    footer: { note: 'ساخته‌شده با کنجکاوی و کمی قهوه بیشتر از حد نیاز.', rights: 'طراحی‌شده برای رشد در طول زمان.' },
    ui: { light: 'تغییر به حالت روشن', dark: 'تغییر به حالت تاریک', language: 'انتخاب زبان', close: 'بستن منو', openMenu: 'باز کردن منو' },
  },
  ru: {
    nav: { home: 'Главная', about: 'Обо мне', projects: 'Проекты', products: 'Продукты', blog: 'Блог', contact: 'Контакты', menu: 'Разделы' },
    hero: {
      eyebrow: 'КОМПЬЮТЕРНАЯ ИНЖЕНЕРИЯ · РАЗРАБОТКА ПО',
      line1: 'Превращаю любопытство',
      line2: 'в работающие идеи.',
      description: 'Изучаю идеи, пишу код и создаю продуманные цифровые решения — эксперимент за экспериментом.',
      primary: 'Мои работы', secondary: 'Связаться', scroll: 'ПРОКРУТИТЕ ВНИЗ',
    },
    about: {
      eyebrow: 'КОРОТКО ОБО МНЕ', title: 'Человек по другую сторону клавиатуры.',
      body: 'Я студент компьютерной инженерии. Меня интересуют разработка программного обеспечения, веб-технологии и превращение идей в полезные инструменты. Это пространство будет расти вместе с моими знаниями и проектами.',
      note: 'Путь продолжается — как и развитие любого разработчика.', photo: 'Личный портрет',
    },
    work: {
      eyebrow: 'ИЗБРАННЫЕ РАБОТЫ', title: 'То, что я создаю.', intro: 'Растущая коллекция экспериментов, инженерных проектов и полезных цифровых продуктов.',
      projects: 'Проекты', products: 'Продукты', projectTag: 'ИНЖЕНЕРИЯ / ОБУЧЕНИЕ', productTag: 'ИНСТРУМЕНТЫ / ПРОДУКТЫ',
      itemTitle: 'Ваш следующий проект', itemDescription: 'Замените эту карточку реальным проектом, кратким описанием и используемыми технологиями.', view: 'Подробнее', replace: 'ЗАМЕНИТЕ ПРИМЕР',
    },
    skills: {
      eyebrow: 'МОЙ ИНСТРУМЕНТАРИЙ', title: 'Рабочие инструменты.', intro: 'Краткий обзор технологий и навыков, с которыми я работаю. Обновляйте список по мере развития.',
      categories: ['Языки', 'Фронтенд', 'Бэкенд и данные', 'Инструменты'],
    },
    journey: {
      eyebrow: 'ПРОЙДЕННЫЙ ПУТЬ', title: 'Обучение — часть пути.', education: 'Образование', experience: 'Опыт', achievement: 'Достижения', placeholder: 'Добавьте сюда реальные сведения, когда будете готовы. Не нужно придумывать опыт или дипломы.',
    },
    blog: { eyebrow: 'ЗАМЕТКИ И ИДЕИ', title: 'Идеи, которыми стоит делиться.', intro: 'Технические заметки, эксперименты и полученный опыт.', empty: 'Здесь может появиться ваша первая статья. Раздел готов к заполнению.' },
    contact: {
      sending: 'Отправка...',
      success: 'Ваше сообщение успешно отправлено.',
      error: 'Не удалось отправить сообщение. Попробуйте ещё раз.', eyebrow: 'ЕСТЬ ХОРОШАЯ ИДЕЯ?', title: 'Давайте создадим что-то полезное.', intro: 'Есть проект, вопрос или интересное предложение? Хороший разговор часто начинается с простого приветствия.', email: 'mrm4n1pr0gr4mm@gmail.com', availability: 'Открыт к интересному общению', cta: 'Написать письмо'
    },
    footer: { note: 'Создано с любопытством и немного лишним кофе.', rights: 'Дизайн, который развивается со временем.' },
    ui: { light: 'Переключить на светлую тему', dark: 'Переключить на тёмную тему', language: 'Выбрать язык', close: 'Закрыть меню', openMenu: 'Открыть меню' },
  },
};

const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  const common = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true as const };
  switch (name) {
    case 'menu': return <svg {...common}><path d="M4 7h16M4 12h16M4 17h16" /></svg>;
    case 'close': return <svg {...common}><path d="m6 6 12 12M18 6 6 18" /></svg>;
    case 'sun': return <svg {...common}><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" /></svg>;
    case 'moon': return <svg {...common}><path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5 8.6 8.6 0 1 0 20.5 14.2Z" /></svg>;
    case 'globe': return <svg {...common}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></svg>;
    case 'arrow': return <svg {...common}><path d="M5 12h14m-6-6 6 6-6 6" /></svg>;
    case 'external': return <svg {...common}><path d="M14 4h6v6m-11 5L20 4" /><path d="M18 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5" /></svg>;
    case 'github': return <svg {...common}><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 6v-3.9c0-1.1.1-1.6-.5-2.2 3.2-.4 6.5-1.6 6.5-7.1A5.5 5.5 0 0 0 19.5 5 5.1 5.1 0 0 0 19.4 1S18.2.6 15 2.7a13.5 13.5 0 0 0-7 0C4.8.6 3.6 1 3.6 1A5.1 5.1 0 0 0 3.5 5 5.5 5.5 0 0 0 2 8.8c0 5.5 3.3 6.7 6.5 7.1-.6.6-.6 1.2-.5 2.2V22" /></svg>;
    case 'mail': return <svg {...common}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>;
    case 'spark': return <svg {...common}><path d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3Z" /><path d="m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z" /></svg>;
  }
}

function SkyBackground({ theme }: { theme: Theme }) {
  const stars = useMemo(() => Array.from({ length: 96 }, (_, index) => {
    const x = (index * 37.17 + 11) % 100;
    const y = (index * 61.73 + 7) % 100;
    const delay = (index % 13) * -0.47;
    const size = index % 9 === 0 ? 2.3 : index % 4 === 0 ? 1.8 : 1.2;
    return { x, y, delay, size, key: index };
  }), []);

  return (
    <div className={`sky sky-${theme}`} aria-hidden="true">
      {theme === 'dark' ? (
        <div className="star-field">
          {stars.map((star) => <i key={star.key} className="star" style={{ left: `${star.x}%`, top: `${star.y}%`, width: star.size, height: star.size, animationDelay: `${star.delay}s` }} />)}
          <i className="shooting-star shooting-one" />
          <i className="shooting-star shooting-two" />
        </div>
      ) : (
        <div className="cloud-field">
          <div className="cloud cloud-one"><span /></div>
          <div className="cloud cloud-two"><span /></div>
          <div className="cloud cloud-three"><span /></div>
          <div className="cloud cloud-four"><span /></div>
          <div className="cloud cloud-five"><span /></div>
          <div className="cloud cloud-six"><span /></div>
          <div className="cloud cloud-seven"><span /></div>
          <div className="cloud cloud-eight"><span /></div>
          <div className="cloud cloud-nine"><span /></div>
          <div className="cloud cloud-ten"><span /></div>
          <div className="cloud cloud-eleven"><span /></div>
          <div className="cloud cloud-twelve"><span /></div>
        </div>
      )}
    </div>
  );
}

function AboutPortrait({ alt }: { alt: string }) {
  return (
    <div className="about-portrait-wrap">
      <img
        className="about-portrait"
        src={asset('about-me.png')}
        alt={alt}
        loading="lazy"
        decoding="async"
        draggable={false}
      />
    </div>
  );
}

function SleepingCat({
  pose,
  elementRef,
}: {
  pose: CatPose;
  elementRef: Ref<HTMLDivElement>;
}) {
  const catImages: Record<Exclude<CatPose, 'walking'>, string> = {
    sleep: asset('cat-assets/cat-sleep.png'),
    'wake-02': asset('cat-assets/cat-wake-02.png'),
    'wake-03': asset('cat-assets/cat-wake-03.png'),
    idle: asset('cat-assets/cat-idle.png'),
    catching: asset('cat-assets/cat-catch-02.png'),
    returning: asset('cat-assets/cat-return-01.png'),
  };

  return (
    <div
      ref={elementRef}
      className={`hero-cat ${pose === 'walking' ? 'is-walking' : ''}`}
      aria-hidden="true"
    >
      {pose === 'walking' ? (
        <>
          {(['01', '02', '03', '04'] as const).map((frame, index) => (
            <img
              key={frame}
              className={`cat-walk-frame cat-walk-frame-${index + 1}`}
              src={asset(`cat-assets/cat-walk-${frame}.png`)}
              alt=""
              draggable={false}
            />
          ))}
        </>
      ) : (
        <img
          src={catImages[pose]}
          alt=""
          draggable={false}
        />
      )}
    </div>
  );
}

function App() {
  const [theme, setTheme] = useState<Theme>(() => (localStorage.getItem('portfolio-theme') as Theme) || 'light');
  const [language, setLanguage] = useState<Language>(() => (localStorage.getItem('portfolio-language') as Language) || 'en');
  const [menuOpen, setMenuOpen] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);
  const [catPose, setCatPose] = useState<CatPose>('sleep');
  const [catIsChasing, setCatIsChasing] = useState(false);
  const [contactStatus, setContactStatus] = useState<ContactStatus>('idle');

  const cursorRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const catRef = useRef<HTMLDivElement>(null);
  const homePositionRef = useRef<CatPoint | null>(null);
  const catPositionRef = useRef<CatPoint | null>(null);
  const [catIsReturning, setCatIsReturning] = useState(false);

  const pointerPositionRef = useRef<CatPoint | null>(null);
  const catChasingRef = useRef(false);
  const startCatMotionRef = useRef<(() => void) | null>(null);
  const t = copy[language];
  const isRTL = language === 'fa';

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.lang = language;
    document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
    localStorage.setItem('portfolio-theme', theme);
    localStorage.setItem('portfolio-language', language);
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#211b1d' : '#FFFBFE');
  }, [theme, language, isRTL]);

  useEffect(() => {
    if (catPose !== 'wake-02' && catPose !== 'wake-03') {
      return;
    }

    const nextPose: CatPose =
      catPose === 'wake-02' ? 'wake-03' : 'idle';

    const timer = window.setTimeout(() => {
      setCatPose(nextPose);

      if (catPose === 'wake-03') {
        setCatIsChasing(true);
      }
    }, 240);

    return () => window.clearTimeout(timer);
  }, [catPose]);

  useEffect(() => {
    if (!catIsChasing) return;

    const hero = heroRef.current;
    const cat = catRef.current;

    if (!hero || !cat) return;

    // Get the cat's original position inside Hero.
    const heroRect = hero.getBoundingClientRect();
    const catRect = cat.getBoundingClientRect();

    const homeX = catRect.left - heroRect.left;
    const homeY = catRect.top - heroRect.top;
    homePositionRef.current = {
      x: homeX,
      y: homeY,
    };

    catPositionRef.current = {
      x: homeX,
      y: homeY,
    };

    let currentX = homeX;
    let currentY = homeY;

    const catWidth = catRect.width;
    const catHeight = catRect.height;

    // Convert the cat's CSS position into explicit coordinates.

    let animationFrameId: number | null = null;
    let lastFrameTime = 0;
    let displayedPose: 'idle' | 'walking' | 'catching' = 'idle';

    const updatePose = (
      nextPose: 'idle' | 'walking' | 'catching'
    ) => {
      if (displayedPose === nextPose) return;

      displayedPose = nextPose;
      setCatPose(nextPose);
    };

    const animate = (time: number) => {
      animationFrameId = null;

      const pointer = pointerPositionRef.current;

      if (!pointer) {
        updatePose('idle');
        return;
      }

      const deltaTime =
        lastFrameTime === 0
          ? 0
          : Math.min((time - lastFrameTime) / 1000, 0.05);

      lastFrameTime = time;

      // Keep the cat inside the Hero boundaries.
      const minX = 8;
      const minY = 8;

      const maxX = Math.max(
        minX,
        hero.clientWidth - catWidth - 8
      );

      const maxY = Math.max(
        minY,
        hero.clientHeight - catHeight - 8
      );

      // Aim the cat's center at the pointer.
      const targetX = Math.min(
        Math.max(pointer.x - catWidth / 2, minX),
        maxX
      );

      const targetY = Math.min(
        Math.max(pointer.y - catHeight / 2, minY),
        maxY
      );

      const deltaX = targetX - currentX;
      const deltaY = targetY - currentY;

      const distance = Math.hypot(deltaX, deltaY);

      // Stop when the cat gets close enough.
      if (distance <= 8) {
        // Stop chasing the cursor.
        catChasingRef.current = false;
        startCatMotionRef.current = null;

        // Play the sitting animation.
        updatePose('catching');

        return;
      }

      // Move at a consistent speed, regardless of frame rate.
      if (deltaTime > 0) {
        const speed = 190;
        const movement = Math.min(distance, speed * deltaTime);

        currentX += (deltaX / distance) * movement;
        currentY += (deltaY / distance) * movement;

        cat.style.transform =
          `translate3d(${currentX - homeX}px, ${currentY - homeY}px, 0)`;
        catPositionRef.current = {
          x: currentX,
          y: currentY,
        };

        // Walking assets face right by default.
        if (Math.abs(deltaX) > 1) {
          cat.classList.toggle('is-facing-left', deltaX < 0);
        }

        updatePose('walking');
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    // Start the animation only when needed.
    const startMotion = () => {
      if (animationFrameId !== null) return;

      lastFrameTime = 0;
      animationFrameId = requestAnimationFrame(animate);
    };

    catChasingRef.current = true;
    startCatMotionRef.current = startMotion;

    // Start chasing the last known pointer position.
    startMotion();

    return () => {
      catChasingRef.current = false;
      startCatMotionRef.current = null;

      if (animationFrameId !== null) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, [catIsChasing]);

  useEffect(() => {
    if (catPose !== 'catching') return;

    const timer = window.setTimeout(() => {
      setCatPose('returning');
    }, 900);

    return () => window.clearTimeout(timer);
  }, [catPose]);

  useEffect(() => {
    if (catPose !== 'returning') return;

    const timer = window.setTimeout(() => {
      setCatPose('walking');
      setCatIsReturning(true);
    }, 320);

    return () => window.clearTimeout(timer);
  }, [catPose]);

  useEffect(() => {
    if (!catIsReturning) return;

    const cat = catRef.current;
    const home = homePositionRef.current;
    const current = catPositionRef.current;

    if (!cat || !home || !current) {
      setCatIsReturning(false);
      setCatIsChasing(false);
      setCatPose('sleep');
      return;
    }

    let currentX = current.x;
    let currentY = current.y;

    let lastFrameTime = 0;
    let animationFrameId: number | null = null;

    const animateReturn = (time: number) => {
      animationFrameId = null;

      const deltaTime =
        lastFrameTime === 0
          ? 0
          : Math.min((time - lastFrameTime) / 1000, 0.05);

      lastFrameTime = time;

      const deltaX = home.x - currentX;
      const deltaY = home.y - currentY;

      const distance = Math.hypot(deltaX, deltaY);

      // Check whether the cat has reached home.
      if (distance <= 6) {
        cat.style.transform = 'translate3d(0, 0, 0)';

        cat.classList.remove('is-facing-left');

        catPositionRef.current = {
          x: home.x,
          y: home.y,
        };

        setCatIsReturning(false);
        setCatIsChasing(false);
        setCatPose('sleep');

        return;
      }

      if (deltaTime > 0) {
        const speed = 240;
        const movement = Math.min(distance, speed * deltaTime);

        currentX += (deltaX / distance) * movement;
        currentY += (deltaY / distance) * movement;

        cat.style.transform =
          `translate3d(${currentX - home.x}px, ${currentY - home.y}px, 0)`;

        catPositionRef.current = {
          x: currentX,
          y: currentY,
        };

        // Adjust the walking direction.
        if (Math.abs(deltaX) > 1) {
          cat.classList.toggle('is-facing-left', deltaX < 0);
        }
      }

      animationFrameId = requestAnimationFrame(animateReturn);
    };

    animationFrameId = requestAnimationFrame(animateReturn);

    return () => {
      if (animationFrameId !== null) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, [catIsReturning]);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        setLanguageOpen(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const navItems = [
    { href: '#home', label: t.nav.home },
    { href: '#about', label: t.nav.about },
    { href: '#projects', label: t.nav.projects },
    { href: '#products', label: t.nav.products },
    { href: '#blog', label: t.nav.blog },
    { href: '#contact', label: t.nav.contact },
  ];

  const closeMenus = () => { setMenuOpen(false); setLanguageOpen(false); };

  const toggleTheme = () => setTheme((current) => current === 'light' ? 'dark' : 'light');


  const handleContact = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (contactStatus === 'sending') return;

    const form = event.currentTarget;
    const formData = new FormData(form);

    formData.append(
      'access_key',
      '37d7bb43-685f-4a55-b7ad-f763c1c0f7df'
    );

    setContactStatus('sending');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      });

      const data: { success?: boolean; message?: string } =
        await response.json();

      if (!response.ok || data.success !== true) {
        throw new Error(data.message || 'Form submission failed');
      }

      setContactStatus('success');
      form.reset();

    } catch (error) {
      console.error('Contact form submission failed:', error);
      setContactStatus('error');
    }
  };


  const handleHeroClick = (event: MouseEvent<HTMLElement>) => {
    const target = event.target;

    // Ignore clicks on interactive elements.
    if (
      target instanceof Element &&
      target.closest('a, button, input, textarea, select')
    ) {
      return;
    }

    // First click: wake the sleeping cat.
    if (catPose === 'sleep') {
      const rect = event.currentTarget.getBoundingClientRect();

      pointerPositionRef.current = {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
      };

      setCatPose('wake-02');
      return;
    }

    // Second click: immediately start returning home.
    if (
      (catIsChasing || catPose === 'catching') &&
      !catIsReturning
    ) {
      setCatIsChasing(false);
      setCatPose('returning');
    }
  };

  const moveCatCursor = (event: MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    // Save the latest pointer position for the chasing cat.
    pointerPositionRef.current = { x, y };

    if (cursorRef.current) {
      cursorRef.current.style.transform =
        `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;

      // Let CSS handle cursor visibility.
      cursorRef.current.style.opacity = '';
    }

    // Restart movement when the pointer moves.
    if (catChasingRef.current) {
      startCatMotionRef.current?.();
    }
  };

  return (
    <>
      <SkyBackground theme={theme} />
      <div className={`site site-${theme} ${isRTL ? 'site-rtl' : 'site-ltr'}`} dir={isRTL ? 'rtl' : 'ltr'}>
        <header className="site-header">
          <div className="navbar glass-panel">
            <a className="brand" href="#home" aria-label="Go to homepage" onClick={closeMenus}>
              <img className="brand-logo" src={asset('logo.png')} alt="Logo" />
            </a>

            <nav className="desktop-links" aria-label="Main navigation">
              {navItems.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
            </nav>

            <div className="nav-actions">
              <div className="language-wrap">
                <button className="nav-icon-button language-button" type="button" aria-label={t.ui.language} aria-expanded={languageOpen} onClick={() => { setLanguageOpen((open) => !open); setMenuOpen(false); }}>
                  <Icon name="globe" size={16} /><span>{language.toUpperCase()}</span>
                </button>
                {languageOpen && (
                  <div className="language-popover glass-panel">
                    {(['en', 'fa', 'ru'] as Language[]).map((code) => (
                      <button key={code} type="button" className={language === code ? 'selected' : ''} onClick={() => { setLanguage(code); setLanguageOpen(false); }}>
                        <span>{code === 'en' ? 'English' : code === 'fa' ? 'فارسی' : 'Русский'}</span><small>{code.toUpperCase()}</small>
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <button className="nav-icon-button theme-button" type="button" onClick={toggleTheme} aria-label={theme === 'light' ? t.ui.dark : t.ui.light} title={theme === 'light' ? t.ui.dark : t.ui.light}>
                <Icon name={theme === 'light' ? 'moon' : 'sun'} size={17} />
              </button>
              <button className={`nav-icon-button hamburger-button ${menuOpen ? 'is-open' : ''}`} type="button" aria-label={menuOpen ? t.ui.close : t.ui.openMenu} aria-expanded={menuOpen} onClick={() => { setMenuOpen((open) => !open); setLanguageOpen(false); }}>
                <Icon name={menuOpen ? 'close' : 'menu'} size={19} />
              </button>
            </div>
          </div>
        </header>

        {menuOpen && <button className="drawer-scrim" aria-label={t.ui.close} onClick={() => setMenuOpen(false)} />}
        <aside className={`menu-drawer glass-panel ${menuOpen ? 'drawer-open' : ''} ${isRTL ? 'drawer-rtl' : ''}`} aria-hidden={!menuOpen}>
          <div className="drawer-heading"><span>{t.nav.menu}</span><Icon name="spark" /></div>
          {navItems.map((item, index) => (
            <a key={item.href} href={item.href} tabIndex={menuOpen ? 0 : -1} onClick={closeMenus}>
              <small>0{index + 1}</small><span>{item.label}</span><Icon name="arrow" size={16} />
            </a>
          ))}
        </aside>

        <main>
          <section
            ref={heroRef}
            id="home"
            className={`hero-section ${catPose !== 'sleep' ? 'cat-awake' : ''}`}
            onClick={handleHeroClick}
            onMouseMove={moveCatCursor}
            onMouseLeave={() => {
              if (cursorRef.current) {
                cursorRef.current.style.opacity = '0';
              }
            }}
          >
            <div className="hero-content section-shell">
              <div className="hero-copy">
                <div className="eyebrow"><span className="eyebrow-dot" />{t.hero.eyebrow}</div>
                <h1 className="display-heading"><span>{t.hero.line1}</span><em>{t.hero.line2}</em></h1>
                <p className="hero-description">{t.hero.description}</p>
                <div className="hero-actions">
                  <a className="button button-primary" href="#projects">{t.hero.primary}<Icon name="arrow" size={17} /></a>
                  <a className="button button-secondary" href="#contact">{t.hero.secondary}</a>
                </div>
              </div>
              <a className="scroll-cue" href="#about"><span>{t.hero.scroll}</span><i /></a>
            </div>
            <div
              ref={cursorRef}
              className="cat-cursor"
              aria-hidden="true"
            >
              <img
                src={asset('cat-assets/cat-cursor.png')}
                alt=""
                draggable={false}
              />
            </div>
            <SleepingCat
              pose={catPose}
              elementRef={catRef}
            />
            <div className="hero-bottom-fade" />
          </section>

          <section id="about" className="section section-about section-shell">
            <div className="section-kicker"><span>01</span><i />{t.about.eyebrow}</div>
            <div className="about-grid">
              <div className="about-visual"><AboutPortrait alt={t.about.photo} />
                <span className="visual-caption">PERSONAL PROFILE / 2026</span></div>
              <div className="about-copy">
                <h2 className="section-heading">{t.about.title}</h2>
                <p className="large-copy">{t.about.body}</p>
                <div className="about-note"><Icon name="spark" size={17} /><span>{t.about.note}</span></div>
                <a className="text-link" href="#contact">{t.hero.secondary}<Icon name="arrow" size={16} /></a>
              </div>
            </div>
          </section>

          <section id="projects" className="section section-work section-shell">
            <div className="section-topline">
              <div><div className="section-kicker"><span>02</span><i />{t.work.eyebrow}</div><h2 className="section-heading">{t.work.title}</h2></div>
              <p className="section-intro">{t.work.intro}</p>
            </div>
            <div className="work-category-heading"><span>{t.work.projects}</span><i /><small>01 — 02</small></div>
            <div className="work-grid">
              {[0, 1].map((item) => <article className={`work-card project-card project-card-${item + 1}`} key={`project-${item}`}>
                <div className="work-art project-art"><div className="art-window"><div className="art-window-top"><i /><i /><i /><span>project-preview</span></div><div className="art-code"><b /><b /><b /><b /><b /><b /></div></div><span className="art-number">P.0{item + 1}</span></div>
                <div className="work-card-body"><div className="work-meta"><span>{t.work.projectTag}</span><span>{t.work.replace}</span></div><h3>{t.work.itemTitle} {item + 1}</h3><p>{t.work.itemDescription}</p><a href="#contact" className="text-link">{t.work.view}<Icon name="arrow" size={15} /></a></div>
              </article>)}
            </div>

            <div id="products" className="work-category-heading product-heading"><span>{t.work.products}</span><i /><small>03 — 04</small></div>
            <div className="work-grid">
              {[0, 1].map((item) => <article className={`work-card product-card product-card-${item + 1}`} key={`product-${item}`}>
                <div className="work-art product-art"><div className="product-orbit product-orbit-one" /><div className="product-orbit product-orbit-two" /><div className="product-core"><Icon name="spark" size={36} /></div><span className="art-number">D.0{item + 1}</span></div>
                <div className="work-card-body"><div className="work-meta"><span>{t.work.productTag}</span><span>{t.work.replace}</span></div><h3>{t.work.itemTitle} {item + 1}</h3><p>{t.work.itemDescription}</p><a href="#contact" className="text-link">{t.work.view}<Icon name="arrow" size={15} /></a></div>
              </article>)}
            </div>
          </section>

          <section id="skills" className="section section-skills section-shell">
            <div className="section-kicker"><span>03</span><i />{t.skills.eyebrow}</div>
            <div className="section-topline skills-topline"><h2 className="section-heading">{t.skills.title}</h2><p className="section-intro">{t.skills.intro}</p></div>
            <div className="skills-grid">
              {t.skills.categories.map((category, index) => {
                const skills = [['C', 'C++', 'C#', 'JavaScript', 'TypeScript'], ['HTML', 'CSS', 'React', 'Responsive UI'], ['Node.js', 'REST APIs', 'SQL', 'JSON'], ['Git', 'GitHub', 'VS Code', 'Figma']][index];
                return <div className="skill-group" key={category}><div className="skill-group-top"><span>0{index + 1}</span><h3>{category}</h3></div><div className="skill-chips">{skills.map((skill) => <span key={skill}>{skill}</span>)}</div></div>;
              })}
            </div>
          </section>

          <section id="journey" className="section section-journey section-shell">
            <div className="section-kicker"><span>04</span><i />{t.journey.eyebrow}</div>
            <h2 className="section-heading">{t.journey.title}</h2>
            <div className="journey-grid">
              {[t.journey.education, t.journey.experience, t.journey.achievement].map((item, index) => <article className="journey-card" key={item}>
                <div className="journey-card-top"><span>0{index + 1}</span><Icon name={index === 0 ? 'spark' : index === 1 ? 'arrow' : 'external'} size={18} /></div>
                <h3>{item}</h3><p>{t.journey.placeholder}</p><span className="journey-line" />
              </article>)}
            </div>
          </section>

          <section id="blog" className="section section-blog section-shell">
            <div className="section-kicker"><span>05</span><i />{t.blog.eyebrow}</div>
            <div className="blog-panel"><div><h2 className="section-heading">{t.blog.title}</h2><p className="section-intro">{t.blog.intro}</p></div><div className="blog-empty"><Icon name="spark" size={22} /><p>{t.blog.empty}</p></div></div>
          </section>

          <section id="contact" className="section section-contact section-shell">
            <div className="contact-panel">
              <div className="section-kicker"><span>06</span><i />{t.contact.eyebrow}</div>
              <div className="contact-content"><div><h2 className="section-heading">{t.contact.title}</h2><p className="section-intro">{t.contact.intro}</p></div><div className="contact-action"><span className="availability"><i />{t.contact.availability}</span><a className="button button-primary" href={`mailto:${t.contact.email}`}>{t.contact.cta}<Icon name="mail" size={17} /></a><small>{t.contact.email}</small></div></div>
              <form className="contact-form" onSubmit={handleContact}>
                <label><span>{language === 'fa' ? 'نام' : language === 'ru' ? 'Имя' : 'Name'}</span><input name="name" required placeholder={language === 'fa' ? 'نام شما' : language === 'ru' ? 'Ваше имя' : 'Your name'} /></label>
                <label><span>{language === 'fa' ? 'ایمیل' : language === 'ru' ? 'Эл. почта' : 'Email'}</span><input name="email" type="email" required placeholder="you@example.com" /></label>
                <label><span>{language === 'fa' ? 'موضوع' : language === 'ru' ? 'Тема' : 'Subject'}</span><input name="subject" required placeholder={language === 'fa' ? 'موضوع پیام' : language === 'ru' ? 'Тема сообщения' : 'Message subject'} /></label>
                <label className="message-label"><span>{language === 'fa' ? 'پیام' : language === 'ru' ? 'Сообщение' : 'Message'}</span><textarea name="message" rows={3} required placeholder={language === 'fa' ? 'پیام شما...' : language === 'ru' ? 'Ваше сообщение...' : 'Write your message...'} /></label>
                <button
                  type="submit"
                  className="button button-secondary form-submit"
                  disabled={contactStatus === 'sending'}
                >
                  {contactStatus === 'sending'
                    ? t.contact.sending
                    : language === 'fa'
                      ? 'ارسال پیام'
                      : language === 'ru'
                        ? 'Отправить сообщение'
                        : 'Send message'}

                  <Icon name="arrow" size={16} />
                </button>
                {contactStatus !== 'idle' && (
                  <p
                    className="form-status"
                    data-status={contactStatus}
                    role="status"
                    aria-live="polite"
                  >
                    {t.contact[contactStatus]}
                  </p>
                )}
              </form>
            </div>
          </section>
        </main>

        <footer className="site-footer section-shell">
          <div className="footer-brand"><img className="brand-logo" src={asset('logo.png')} alt="Logo" /></div>
          <p>{t.footer.note}</p>
          <small>© {new Date().getFullYear()} · {t.footer.rights}</small>
          <a href="#home" className="back-top" aria-label="Back to top">↑</a>
        </footer>
      </div>
    </>
  );
}

export default App;
