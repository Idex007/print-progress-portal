# PrintProgress Portal

Сучасний портал для волонтерської команди 3D-друку: управління замовленнями, деталями та прогресом.

## Швидкий старт (локально на macOS)

1) Встановіть Node.js 18+ (рекомендовано через `nvm`) та Git.
2) Клон/розпакуйте проєкт. Перейдіть в папку:
```bash
cd print-progress-portal
```
3) Створіть `.env` на основі прикладу:
```bash
cp .env.example .env
# замініть AUTH_SECRET на випадковий рядок (наприклад: `openssl rand -base64 32`)
```
4) Встановіть залежності та підготуйте БД (SQLite):
```bash
npm install
npm run prisma:dev   # створить таблиці і внесе тестові дані
```
5) Запустіть dev-сервер:
```bash
npm run dev
```
Відкрийте http://localhost:3000

Логін (тестовий): 
- Email: `olena@example.com`
- Пароль: `changeme`

## Хостинг (Vercel) + База (Neon/Postgres)

1) Створіть безкоштовний акаунт на Vercel і Neon.
2) У Neon створіть нову Postgres БД. Скопіюйте рядок підключення, додайте `?sslmode=require`.
3) У Vercel створіть новий проєкт з цього репозиторію/папки.
4) У `Project Settings -> Environment Variables` додайте:
   - `DATABASE_URL` = ваш рядок Postgres (з `sslmode=require`)
   - `AUTH_SECRET` = довгий випадковий рядок
5) Запустіть **Vercel CLI** локально один раз для міграцій (або використайте GitHub Action):
```bash
# локально
DATABASE_URL="postgresql://..." npx prisma migrate deploy
DATABASE_URL="postgresql://..." npx prisma db seed
```
Або додайте у Vercel **Deployment Hook** і окремий крок з `prisma migrate deploy`.

## Сутності

- **User**: ім'я, email, пароль (хеш), роль.
- **Order**: номер, назва, опис, куди відправляти, власник.
- **OrderPart**: назва деталі, скільки потрібно/в процесі/готово.

Поля «Залишилось» та «Залишилось (з урахуванням процесу)» обчислюються на льоту у UI.

## Доступи

- Вхід через email+password (NextAuth Credentials).
- Усі користувачі бачать усі замовлення; редагувати частини може власник або адміністратор.

## Архітектура

- **Next.js App Router + TypeScript**
- **Prisma ORM**, локально **SQLite**, у проді — **Postgres**
- **TailwindCSS** для стилів
- **Recharts** для графіків
- API маршрути `/api/orders` та `/api/orders/[id]`

## Типові задачі

### Додавання нового користувача
- Додайте запис в БД (через Prisma Studio або окрему форму), пароль хешуйте `bcryptjs`.

### Оновлення кількостей по деталях
PATCH `/api/orders/:id` з тілом:
```json
{
  "parts": [
    { "id": "partId1", "qtyDone": 15, "qtyPrinting": 3 },
    { "id": "partId2", "qtyRequired": 40 }
  ]
}
```

### Перехід на Postgres локально (опціонально)
1) Запустіть Postgres (Docker або локально).
2) Оновіть `.env` на `postgresql://...`.
3) `npx prisma migrate dev`

## Нотатки з безпеки
- Задайте на проді надійний `AUTH_SECRET`.
- Увімкніть `Force SSL` на Neon.
- Для більших команд можна підключити OAuth-провайдери замість Credentials.

Успіхів у волонтерстві!
