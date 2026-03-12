export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface ContentSchema {
  brand: string;
  brandTagline: string;
  nav: {
    links: Array<{ label: string; href: string }>;
  };
  hero: {
    headline: string;
    subheadline: string;
    cta: string;
    imageAlt: string;
  };
  about: {
    heading: string;
    bio: string;
    experience: string;
    jurisdictions: string[];
    statsYears: string;
    statsJurisdictions: string;
    imageAlt: string;
  };
  services: {
    heading: string;
    subheading: string;
    items: ServiceItem[];
  };
  whyMe: {
    heading: string;
    points: string[];
  };
  contact: {
    heading: string;
    subheading: string;
    fields: {
      name: string;
      contact: string;
      message: string;
      submit: string;
    };
    confirmation: string;
    messengerHeading: string;
    whatsappLabel: string;
    telegramLabel: string;
  };
  footer: {
    phone: string;
    email: string;
    copyright: string;
  };
}

export const contentRu: ContentSchema = {
  brand: 'Ольга Шевчук',
  brandTagline: 'Международная юридическая практика',
  nav: {
    links: [
      { label: 'Обо мне', href: '#about' },
      { label: 'Услуги', href: '#services' },
      { label: 'Преимущества', href: '#why-me' },
      { label: 'Контакты', href: '#contact' },
    ],
  },
  hero: {
    headline: 'Юридическая помощь в ОАЭ для русскоязычных предпринимателей и экспатов',
    subheadline:
      'Более 20 лет опыта в международном праве. Налоговое, корпоративное, миграционное право — консультирую и сопровождаю в России, на Кипре и в Эмиратах.',
    cta: 'Получить консультацию',
    imageAlt: 'Ольга Шевчук — международная юридическая практика',
  },
  about: {
    heading: 'Обо мне',
    bio: 'Я, Ольга Шевчук — юрист с международной практикой, специализируюсь на правовом сопровождении бизнеса и частных лиц в ОАЭ. Помогаю предпринимателям выстраивать структуры в Эмиратах, защищать активы и работать в соответствии с местным законодательством.',
    experience: 'Более 20 лет опыта в международном праве',
    jurisdictions: ['Россия', 'Кипр', 'ОАЭ'],
    statsYears: 'лет опыта',
    statsJurisdictions: 'юрисдикции',
    imageAlt: 'Адвокат',
  },
  services: {
    heading: 'Услуги',
    subheading: 'Полный спектр юридических услуг для бизнеса и частных лиц в ОАЭ',
    items: [
      {
        id: 'tax',
        icon: '📊',
        title: 'Налоговое право',
        description:
          'Консультирование по налоговому законодательству ОАЭ, налоговое планирование для бизнеса и частных лиц, сопровождение при взаимодействии с налоговыми органами.',
      },
      {
        id: 'corporate',
        icon: '🏢',
        title: 'Корпоративное право',
        description:
          'Регистрация и структурирование компаний в ОАЭ, разработка корпоративных документов, сопровождение сделок M&A и реструктуризации бизнеса.',
      },
      {
        id: 'ip',
        icon: '💡',
        title: 'Интеллектуальная собственность',
        description:
          'Регистрация товарных знаков и патентов в ОАЭ, защита авторских прав, сопровождение лицензионных соглашений и споров в сфере IP.',
      },
      {
        id: 'real-estate',
        icon: '🏠',
        title: 'Недвижимость',
        description:
          'Юридическое сопровождение сделок с недвижимостью в ОАЭ, проверка объектов, структурирование покупки через компанию или напрямую.',
      },
      {
        id: 'inheritance',
        icon: '📜',
        title: 'Наследственное право',
        description:
          'Оформление наследства в ОАЭ, планирование передачи активов, составление завещаний с учётом шариатского права и международных норм.',
      },
      {
        id: 'migration',
        icon: '✈️',
        title: 'Миграционное право',
        description:
          'Получение резидентской визы ОАЭ, визы «золотого» инвестора, помощь в переезде и оформлении документов для всей семьи.',
      },
      {
        id: 'government',
        icon: '🏛️',
        title: 'Взаимодействие с госорганами',
        description:
          'Представление интересов клиентов в государственных органах ОАЭ, помощь в получении лицензий и разрешений, разрешение административных вопросов.',
      },
      {
        id: 'benefits',
        icon: '⚖️',
        title: 'Льготы и преференции',
        description:
          'Анализ доступных налоговых льгот и преференций для бизнеса в ОАЭ, оптимизация корпоративных структур для использования льготных режимов.',
      },
      {
        id: 'disputes',
        icon: '🛡️',
        title: 'Разрешение споров',
        description:
          'Представление интересов в судах и арбитражных центрах ОАЭ (DIAC, ADCCAC), досудебное урегулирование и медиация коммерческих споров.',
      },
    ],
  },
  whyMe: {
    heading: 'Преимущества',
    points: [
      '20+ лет практики в международном праве — Россия, Кипр, ОАЭ',
      'Работаю на русском и английском языках — без языкового барьера и переводчиков',
      'Комплексный подход: от налогов до защиты активов в одном месте',
      'Профессиональная команда до 10 специалистов, работающих над вашим проектом',
      'Понимаю реалии русскоязычного бизнеса и специфику работы не только в РФ, но и на Кипре и в Эмиратах',
      'Опыт реализации уникальных проектов международного масштаба — конфиденциальность каждого дела гарантирована',
    ],
  },
  contact: {
    heading: 'Связаться со мной',
    subheading:
      'Оставьте заявку или напишите в мессенджер — отвечу в течение рабочего дня.',
    fields: {
      name: 'Ваше имя',
      contact: 'Телефон или email',
      message: 'Опишите вашу ситуацию',
      submit: 'Отправить заявку',
    },
    confirmation:
      'Спасибо! Ваша заявка получена. Я свяжусь с вами в течение рабочего дня.',
    messengerHeading: 'Или напишите напрямую:',
    whatsappLabel: 'Написать в WhatsApp',
    telegramLabel: 'Написать в Telegram',
  },
  footer: {
    phone: '+7 (XXX) XXX-XX-XX',
    email: 'info@example.com',
    copyright: '© 2025 Ольга Шевчук. Юридические услуги в ОАЭ. Все права защищены.',
  },
};

export const contentEn: ContentSchema = {
  brand: 'Olga Shevchuk',
  brandTagline: 'International Legal Practice',
  nav: {
    links: [
      { label: 'About', href: '#about' },
      { label: 'Services', href: '#services' },
      { label: 'Why Me', href: '#why-me' },
      { label: 'Contact', href: '#contact' },
    ],
  },
  hero: {
    headline: 'Legal Assistance in the UAE for Entrepreneurs and Expats',
    subheadline:
      'Over 20 years of experience in international law. Tax, corporate, and immigration law — consulting and support in Russia, Cyprus, and the UAE.',
    cta: 'Get a Consultation',
    imageAlt: 'Olga Shevchuk — International Legal Practice',
  },
  about: {
    heading: 'About Me',
    bio: 'I am Olga Shevchuk — an attorney with international practice, specializing in legal support for businesses and individuals in the UAE. I help entrepreneurs build structures in the Emirates, protect assets, and operate in compliance with local legislation.',
    experience: 'Over 20 years of experience in international law',
    jurisdictions: ['Russia', 'Cyprus', 'UAE'],
    statsYears: 'years of experience',
    statsJurisdictions: 'jurisdictions',
    imageAlt: 'Attorney',
  },
  services: {
    heading: 'Services',
    subheading: 'Full range of legal services for businesses and individuals in the UAE',
    items: [
      {
        id: 'tax',
        icon: '📊',
        title: 'Tax Law',
        description:
          'Consulting on UAE tax legislation, tax planning for businesses and individuals, support in dealings with tax authorities.',
      },
      {
        id: 'corporate',
        icon: '🏢',
        title: 'Corporate Law',
        description:
          'Company registration and structuring in the UAE, corporate document drafting, M&A transaction support and business restructuring.',
      },
      {
        id: 'ip',
        icon: '💡',
        title: 'Intellectual Property',
        description:
          'Trademark and patent registration in the UAE, copyright protection, licensing agreements and IP dispute support.',
      },
      {
        id: 'real-estate',
        icon: '🏠',
        title: 'Real Estate',
        description:
          'Legal support for real estate transactions in the UAE, property due diligence, structuring purchases through a company or directly.',
      },
      {
        id: 'inheritance',
        icon: '📜',
        title: 'Inheritance Law',
        description:
          'Estate administration in the UAE, asset transfer planning, will drafting considering Sharia law and international standards.',
      },
      {
        id: 'migration',
        icon: '✈️',
        title: 'Immigration Law',
        description:
          'UAE residence visa, Golden Investor visa, relocation assistance and document processing for the whole family.',
      },
      {
        id: 'government',
        icon: '🏛️',
        title: 'Government Relations',
        description:
          'Representing client interests with UAE government bodies, assistance in obtaining licenses and permits, resolving administrative matters.',
      },
      {
        id: 'benefits',
        icon: '⚖️',
        title: 'Tax Incentives & Benefits',
        description:
          'Analysis of available tax incentives and benefits for businesses in the UAE, optimization of corporate structures to leverage preferential regimes.',
      },
      {
        id: 'disputes',
        icon: '🛡️',
        title: 'Dispute Resolution',
        description:
          'Representation in UAE courts and arbitration centers (DIAC, ADCCAC), pre-trial settlement and mediation of commercial disputes.',
      },
    ],
  },
  whyMe: {
    heading: 'Why Choose Me',
    points: [
      '20+ years of practice in international law — Russia, Cyprus, UAE',
      'Fluent in Russian and English — no language barriers or interpreters needed',
      'Comprehensive approach: from taxes to asset protection, all in one place',
      'A professional team of up to 10 specialists working on your project',
      'Deep understanding of Russian-speaking business realities and the specifics of working in Russia, Cyprus, and the UAE',
      'Experience delivering unique international-scale projects — full confidentiality guaranteed',
    ],
  },
  contact: {
    heading: 'Get in Touch',
    subheading:
      'Leave a request or message me directly — I will respond within one business day.',
    fields: {
      name: 'Your name',
      contact: 'Phone or email',
      message: 'Describe your situation',
      submit: 'Send Request',
    },
    confirmation:
      'Thank you! Your request has been received. I will get back to you within one business day.',
    messengerHeading: 'Or message me directly:',
    whatsappLabel: 'Message on WhatsApp',
    telegramLabel: 'Message on Telegram',
  },
  footer: {
    phone: '+7 (XXX) XXX-XX-XX',
    email: 'info@example.com',
    copyright: '© 2025 Olga Shevchuk. Legal Services in the UAE. All rights reserved.',
  },
};

/** @deprecated Use useContent() hook instead */
export const content = contentRu;
