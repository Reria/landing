# Requirements: Landing Page — Юрист в ОАЭ

**Defined:** 2026-03-11
**Core Value:** Посетитель понимает экспертизу юриста и оставляет заявку или пишет в мессенджер за консультацией.

## v1 Requirements

Requirements for initial release. Each maps to roadmap phases.

### Layout & Navigation

- [x] **LAYOUT-01**: Sticky header с навигацией по секциям через anchor-ссылки
- [x] **LAYOUT-02**: Mobile-first адаптивная верстка (десктоп + мобильные устройства)
- [x] **LAYOUT-03**: Профессиональный сдержанный дизайн, подходящий юридической тематике
- [x] **LAYOUT-04**: Бургер-меню на мобильных устройствах

### Hero Section

- [ ] **HERO-01**: Hero-секция с problem-focused заголовком и подзаголовком
- [ ] **HERO-02**: CTA-кнопка, ведущая к форме связи или мессенджерам

### Services

- [ ] **SERV-01**: Секция «Услуги» с 8 карточками направлений права
- [ ] **SERV-02**: Каждая карточка содержит название направления и краткое описание

### About

- [ ] **ABOUT-01**: Секция «О юристе» с фото-заглушкой и биографией
- [ ] **ABOUT-02**: Указание юрисдикций (РФ, Кипр, ОАЭ) и опыта (20+ лет)

### Why Me

- [ ] **WHY-01**: Секция «Почему я» с 3-5 преимуществами
- [ ] **WHY-02**: Акцент на русском языке, кросс-юрисдикционной экспертизе и личном подходе

### Contact & Conversion

- [ ] **CONT-01**: Форма обратной связи (имя, телефон/email, сообщение) — 3 поля
- [ ] **CONT-02**: Визуальное подтверждение отправки формы (stub, без бэкенда)
- [ ] **CONT-03**: Кнопки WhatsApp и Telegram с deep-link для прямой связи
- [ ] **CONT-04**: Кнопки мессенджеров доступны рядом с формой

### Footer

- [ ] **FOOT-01**: Футер с контактными данными (телефон, email, мессенджеры)

### Content

- [x] **TEXT-01**: Весь контент на русском языке (placeholder-текст)
- [x] **TEXT-02**: Контент вынесен в отдельный файл для удобной замены на реальный

## v2 Requirements

Deferred to future release. Tracked but not in current roadmap.

### Trust & Social Proof

- **TRUST-01**: Числовые индикаторы доверия (точные цифры дел, клиентов)
- **TRUST-02**: Отзывы клиентов (2-3 анонимизированных цитаты)
- **TRUST-03**: Реальное фото юриста вместо заглушки

### Internationalization

- **I18N-01**: Английская версия сайта

### Analytics & SEO

- **SEO-01**: SEO-оптимизация (meta-теги, Open Graph)
- **ANLT-01**: Yandex.Metrica / Google Analytics интеграция

## Out of Scope

| Feature | Reason |
|---------|--------|
| Бэкенд / отправка формы на сервер | Форма только на фронте в v1 |
| CMS / админ-панель | Контент правится в коде |
| Блог / статьи | Высокая сложность, не нужен для v1 |
| Live chat виджет | Мессенджеры решают ту же задачу без инфраструктуры |
| Cookie consent баннер | ОАЭ не в юрисдикции GDPR, нет трекинга |
| Сложные анимации / параллакс | Противоречит сдержанному юридическому стилю |
| OAuth / социальные сети | Нет аккаунтов пользователей |
| Мобильное приложение | Web-first |

## Traceability

| Requirement | Phase | Status |
|-------------|-------|--------|
| TEXT-01 | Phase 1 | Complete |
| TEXT-02 | Phase 1 | Complete |
| LAYOUT-03 | Phase 1 | Complete |
| LAYOUT-01 | Phase 2 | Complete |
| LAYOUT-02 | Phase 2 | Complete |
| LAYOUT-04 | Phase 2 | Complete |
| HERO-01 | Phase 3 | Pending |
| HERO-02 | Phase 3 | Pending |
| SERV-01 | Phase 3 | Pending |
| SERV-02 | Phase 3 | Pending |
| ABOUT-01 | Phase 3 | Pending |
| ABOUT-02 | Phase 3 | Pending |
| WHY-01 | Phase 3 | Pending |
| WHY-02 | Phase 3 | Pending |
| CONT-01 | Phase 3 | Pending |
| CONT-02 | Phase 3 | Pending |
| CONT-03 | Phase 3 | Pending |
| CONT-04 | Phase 3 | Pending |
| FOOT-01 | Phase 3 | Pending |

**Coverage:**
- v1 requirements: 19 total
- Mapped to phases: 19
- Unmapped: 0

---
*Requirements defined: 2026-03-11*
*Last updated: 2026-03-11 after 01-01 execution — TEXT-01, TEXT-02, LAYOUT-03 complete*
