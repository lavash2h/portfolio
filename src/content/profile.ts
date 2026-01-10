type ProfileLink = {
  label: string;
  href: string;
  icon?: string;
};

type ProfileLinkGroup = {
  title: string;
  links: ProfileLink[];
};

type ProfileCard = {
  title: string;
  description: string;
  bullets: string[];
  linkGroups?: ProfileLinkGroup[];
};

type Profile = {
  hero: {
    name: string;
    role: string;
    subtitle: string;
    badges: string[];
    cta: {
      primary: {
        label: string;
        href: string;
      };
      secondary: {
        label: string;
        href: string;
      };
    };
  };
  whatIDo: {
    title: string;
    intro: string;
    cards: ProfileCard[];
  };
};

export const profile: Profile = {
  hero: {
    name: "Салим Гараев",
    role: "Product/Project Manager",
    subtitle:
      "Помогаю запускать и развивать IT, AI и WEB 3.0 продукты\nот идеи до устойчивого роста и метрик",
    badges: ["Product Management", "Project Management", "IT", "AI", "WEB 3.0"],
    cta: {
      primary: {
        label: "Связаться в Telegram",
        href: "https://t.me/lavash2h",
      },
      secondary: {
        label: "Скачать резюме",
        href: "/resume.pdf",
      },
    },
  },
  whatIDo: {
    title: "Чем я занимаюсь",
    intro:
      "Работаю с цифровыми продуктами в разных средах от классических IT сервисов до AI и WEB 3.0 продуктов. Фокус на запуске продуктов, управлении развитием и принятии решений на основе данных и метрик.",
    cards: [
      {
        title: "Product Management",
        description:
          "Отвечаю за продукт как за систему\nот идеи и гипотез до роста и ключевых метрик",
        bullets: [
          "Формирование продуктового видения и roadmap",
          "Запуск MVP и развитие функциональности",
          "Управление бэклогом и приоритизацией",
          "Работа с продуктовыми метриками",
          "Поиск точек роста и масштабирование",
        ],
      },
      {
        title: "Project Management",
        description:
          "Управляю процессами и командами в рамках продуктовых задач",
        bullets: [
          "Планирование задач и релизов",
          "Координация разработки и стейкхолдеров",
          "Контроль сроков и качества",
          "Управление рисками и изменениями",
        ],
      },
      {
        title: "Crypto Analytics and Web3",
        description:
          "Аналитика crypto проектов и протоколов\nпоиск идей, возможностей и точек роста",
        bullets: [
          "Анализ crypto проектов и экосистем",
          "DeFi аналитика и разбор протоколов",
          "Работа с ончейн данными и метриками",
          "Исследование токеномики",
          "Подготовка аналитических материалов",
        ],
        linkGroups: [
          {
            title: "Видео и обзоры",
            links: [
              {
                label: "Обзор сервиса DropsTab",
                href: "https://youtu.be/gdxkvENSABk",
              },
              {
                label: "Обзор биржи OKX",
                href: "https://youtu.be/b9_kbwUGVO8",
                
              },
            ],
          },
          {
            title: "Статьи и аналитика",
            links: [
              {
                label: "Разбор проекта SUI",
                href: "https://lavash2h.notion.site/SUI-11e0b42a3add80b68014ce26676e50fc",
              },
              {
                label: "Разбор проекта Aster",
                href: "https://lavash2h.notion.site/1-Aster-2ca0b42a3add80a29dcdfa8ee497169f",
              },
            ],
          },
        ],
      },
    ],
  },
};
