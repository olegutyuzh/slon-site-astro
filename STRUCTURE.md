# Структура проєкту slon.life на Astro

```text
slon-life/
├── astro.config.mjs              # Конфіг Astro
├── package.json
├── tsconfig.json
├── netlify.toml                  # Конфіг деплою
│
├── public/                       # Статичні файли (копіюються as-is)
│   ├── img/
│   │   ├── hero-portrait.jpg
│   │   ├── og-cover.jpg
│   │   ├── elephant.svg
│   │   ├── shield.svg
│   │   └── map.svg
│   ├── favicon.ico
│   └── robots.txt
│
├── src/
│   ├── content/                  # Контент через Content Collections
│   │   ├── config.ts             # Схеми контенту (типізація)
│   │   ├── memories/             # Спогади (Markdown)
│   │   │   ├── mama.md
│   │   │   ├── narechena.md
│   │   │   ├── pobratym-78.md
│   │   │   └── drug.md
│   │   ├── stories/              # Окремі історії
│   │   │   ├── maidan-2014.md
│   │   │   └── ato.md
│   │   └── biography/
│   │       ├── ua.md
│   │       └── en.md
│   │
│   ├── i18n/                     # Переклади UI-рядків
│   │   ├── ua.json
│   │   └── en.json
│   │
│   ├── layouts/                  # Базові шаблони сторінок
│   │   ├── BaseLayout.astro      # <html>, <head>, мета-теги
│   │   └── MemorialLayout.astro  # Шапка + футер
│   │
│   ├── components/               # Переюзовні компоненти
│   │   ├── Header.astro
│   │   ├── Footer.astro
│   │   ├── LanguageSwitcher.astro
│   │   ├── Hero.astro
│   │   ├── AboutSection.astro
│   │   ├── WarPath.astro
│   │   ├── LifeFragments.astro
│   │   ├── Symbols.astro
│   │   ├── Artifacts.astro
│   │   ├── MemoriesQuotes.astro
│   │   ├── CandleSection.astro   # Інтерактивний острів
│   │   ├── MemoryCard.astro
│   │   └── OptimizedImage.astro
│   │
│   ├── lib/                      # Утиліти
│   │   ├── candles.ts            # API-клієнт для свічок
│   │   └── i18n.ts               # Хелпери для перекладів
│   │
│   ├── styles/
│   │   ├── global.css
│   │   └── tokens.css            # Кольори, типографіка
│   │
│   └── pages/                    # Файлова маршрутизація
│       ├── index.astro           # / (UA-версія за замовчуванням)
│       ├── memories.astro        # /memories
│       ├── memory-new.astro      # /memory-new
│       ├── stories.astro         # /stories
│       ├── biography.astro       # /biography
│       ├── thanks.astro          # /thanks
│       └── en/                   # /en/* (англійська версія)
│           ├── index.astro
│           ├── memories.astro
│           ├── stories.astro
│           └── biography.astro
│
└── netlify/
    └── functions/                # Serverless-функції
        ├── light-candle.ts       # POST: запалити свічку
        └── get-candles.ts        # GET: кількість + останні
```

## Принципи розбиття

**`public/`** — те, що віддається браузеру без обробки: SVG-іконки символів,
favicon, OpenGraph картинка. Великі фото — НЕ сюди, їх треба через
`<Image>` компонент із src/assets/ для автоматичної оптимізації.

**`src/content/`** — Content Collections, фішка Astro. Тексти спогадів і
історій лежать у Markdown із frontmatter. Astro типізує їх через Zod-схему
і дає API для запитів — як міні-БД, але в Git.

**`src/components/`** — атомарні шматки UI. Кожна секція головної сторінки
винесена в окремий компонент. Так index.astro стає декларативним і коротким.

**`src/layouts/`** — обгортки. BaseLayout відповідає за `<head>` і мета-теги,
MemorialLayout додає шапку та футер. Сторінки наслідують їх.

**`netlify/functions/`** — єдина динамічна частина. Свічки звертаються до
БД (Supabase/Turso), сам сайт лишається статичним.
