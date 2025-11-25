# 🍲 Flavorao – Open-Source приложение для кулинарных блогов

**Flavorao** — это бесплатное и открытое веб-приложение (Frontend + Backend), позволяющее вести собственный кулинарный блог: публиковать рецепты, делиться фото блюд, вести ленту событий, получать комментарии и вдохновляться идеями других поваров.  
Проект создан с упором на простоту, уютный дизайн и участие контрибьюторов.

> Flavorao — _“Feast Life And Variety Of Recipes Always Outstanding”_ 😉

---

## ✨ Возможности

- 📜 Публикация рецептов: фото, ингредиенты, пошаговые инструкции
- 🖼 Галерея блюд
- 💬 Комментарии и лайки
- 🏷 Теги и категории
- 🔍 Поиск по рецептам
- 👩‍🍳 Профили авторов
- 🌐 Поддержка i18n
- 📡 GraphQL API (Apollo)
- 🔐 Авторизация через JWT
- ⚡ Кэширование через Redis

---

## 🛠 Технологии

### Frontend

- React
- Vite
- Chakra UI
- Apollo Client
- Redux Toolkit
- React Router

### Backend

- NestJS
- GraphQL (Apollo Server)
- TypeORM
- PostgreSQL
- Redis
- Nodemailer
- JWT аутентификация

### Инфраструктура

- Docker + Docker Compose
- Netlify для деплоя фронтенда

---

## 🚀 Быстрый старт — Frontend + Backend

### 1. Клонируйте репозитории

```bash
git clone https://github.com/developer-yar/flavorao-frontend.git
git clone https://github.com/developer-yar/flavorao-backend.git
```

---

# 🔧 Настройка Backend

## 1. Перейдите в директорию backend

```bash
cd flavorao-backend
```

## 2. Установите зависимости

```bash
npm install
```

## 3. Создайте файл окружения `.env.local`

Файл должен находиться здесь:

```
/docker/.env.local
```

### Пример `.env.local`:

```env
# ================================
# 🌐 Общие настройки приложения
# ================================
VITE_DATA_API_URL=http://localhost:4000
PORT=4000

FRONTEND_URL=http://localhost:3000
BACKEND_URL=http://localhost:4000

# ================================
# 📧 Почтовая отправка
# ================================
MAIL_HOST=smtp.gmail.com
MAIL_PORT=587
MAIL_USER=app@gmail.com
MAIL_PASSWORD=xxxx xxxx xxxx xxxx
MAIL_FROM="Flavorao App <app@gmail.com>"

# ================================
# 📁 Хранение файлов
# ================================
FILES_PATH=public
FILES_PREFIX=/media

# ================================
# 🔐 JWT токены
# ================================
JWT_SECRET=secret
JWT_ACCESS_EXP_TIME=15s
JWT_REFRESH_EXP_TIME=7d

# ================================
# 🗄 PostgreSQL
# ================================
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
POSTGRES_USER=devuser
POSTGRES_PASSWORD=devpass
POSTGRES_DB=flavorao_db

# ================================
# ⚡ Redis
# ================================
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_CACHE_TTL=60

# ================================
# 🧪 GraphQL Playground
# ================================
GRAPHQL_PLAYGROUND=true
```

## 4. Запуск инфраструктуры (PostgreSQL + Redis)

```bash
npm run docker:infrastructure
```

## 5. Запуск Backend

```bash
npm run start:dev
```

Backend будет доступен по адресу:

```
http://localhost:4000/graphql
```

---

# 🎨 Настройка Frontend

## 1. Перейдите в каталог frontend

```bash
cd flavorao-frontend
```

## 2. Установка зависимостей

```bash
npm install
```

## 3. Создайте файл `.env.local`

```env
VITE_API_URL=http://localhost:4000/graphql
```

## 4. Запуск dev-сервера

```bash
npm run dev
```

Frontend будет доступен по адресу:

```
http://localhost:3000
```

---

# 📚 Как использовать

1. Зарегистрируйтесь или войдите в аккаунт
2. Нажмите «Создать рецепт»
3. Заполните название, ингредиенты, шаги
4. Загрузите фото блюда
5. Выберите теги и категорию
6. Опубликуйте и делитесь ссылкой

---

# 🤝 Участие в разработке

Мы будем рады любым контрибьюциям!

### Workflow:

1. Форк проекта
2. Создание ветки:

```bash
git checkout -b feature/my-feature
```

3. Коммиты с понятным описанием
4. Pull Request с описанием изменений

---

# 📜 Лицензия

Проект распространяется по лицензии **MIT**.

---

# 💌 Контакты

Если есть вопросы или предложения:  
📧 **hello@flavorao.dev**

---
