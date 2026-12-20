# NoteHub

Застосунок для роботи з персональною колекцією нотаток. Підтримує перегляд, пошук, пагінацію, створення та видалення нотаток.

## Локальний запуск

Потрібен Node.js 20.19+ або 22.12+.

1. Встановіть залежності командою `npm ci`.
2. Скопіюйте `.env.example` у `.env.local` і вкажіть токен у `VITE_NOTEHUB_TOKEN`.
3. Запустіть `npm run dev`.

Токен можна отримати в [документації NoteHub API](https://notehub-public.goit.study/api/docs) через `POST /auth`.

**Важливо.** Змінні з префіксом `VITE_` потрапляють у клієнтську збірку. Відвідувачі можуть прочитати токен і отримати доступ до відповідної колекції. Для публічного використання з приватними даними потрібна інша архітектура доступу.

## Перевірки

- `npm run build` — перевірка TypeScript і збірка.
- `npm run format:check` — перевірка форматування.
- `npm run preview` — перегляд зібраного застосунку.

## Розгортання на Vercel

Імпортуйте репозиторій у Vercel, виберіть Vite та додайте `VITE_NOTEHUB_TOKEN` до змінних середовища перед збіркою. Команда збірки — `npm run build`, каталог результату — `dist`.

## Використані технології

React, TypeScript, Vite, TanStack Query, Axios, Formik, Yup, React Paginate, use-debounce, CSS Modules, modern-normalize і Prettier.

Стилі компонентів адаптовано з [goitacademy/react-notehub-styles](https://github.com/goitacademy/react-notehub-styles), гілка `hw-05`.
