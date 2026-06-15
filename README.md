# TutorKZ

Казахстанская платформа поиска репетиторов (вдохновлена Preply). Соединяет
учеников и репетиторов по всему Казахстану — онлайн и офлайн, на казахском и
русском языках.

## Стек

| Слой      | Технологии                                            |
|-----------|-------------------------------------------------------|
| Backend   | Django 5 · Django REST Framework · SimpleJWT          |
| Кэш       | Redis (django-redis: кэш справочников + сессии)       |
| БД        | PostgreSQL (SQLite как fallback для локалки)          |
| Frontend  | React 18 · Vite · Tailwind CSS · React Router · Axios |
| Инфра     | Docker · docker-compose                               |

## Возможности

- Поиск репетиторов с фильтрами: предмет, цель (ЕНТ / олимпиады / школа),
  город, цена, язык обучения (kk/ru), формат (онлайн/офлайн), верификация.
- Сортировка по рейтингу, цене, опыту; полнотекстовый поиск.
- Регистрация ученика или репетитора, JWT-авторизация с авто-refresh.
- Профиль репетитора, отзывы и рейтинги.
- Бронирование занятий, подтверждение репетитором, ссылка на видеозвонок
  (`room_url`) для онлайн-формата.

## Быстрый старт через Docker

```bash
cp .env.example .env
docker compose up --build
# backend  → http://localhost:8000
# frontend → http://localhost:5173
```

Заполнить демо-данными (в отдельном терминале):

```bash
docker compose exec backend python manage.py seed
docker compose exec backend python manage.py createsuperuser
```

## Локальный запуск без Docker

### Backend

```bash
cd backend
python3 -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py seed          # демо-репетиторы, города, предметы
python manage.py runserver
```

> Без переменных `POSTGRES_*` используется SQLite, без запущенного Redis кэш
> молча отключается (`IGNORE_EXCEPTIONS`).

### Frontend

```bash
cd frontend
npm install
npm run dev          # http://localhost:5173
```

## API (основное)

| Метод | Эндпоинт                       | Назначение                          |
|-------|--------------------------------|-------------------------------------|
| POST  | `/api/auth/register/`          | регистрация                         |
| POST  | `/api/auth/token/`             | получить JWT (access + refresh)     |
| GET   | `/api/auth/me/`                | текущий пользователь                |
| GET   | `/api/tutors/`                 | список репетиторов + фильтры        |
| GET   | `/api/tutors/{id}/`            | профиль репетитора                  |
| GET   | `/api/subjects/` `/cities/` `/goals/` | справочники (кэш Redis)      |
| GET/POST | `/api/reviews/`             | отзывы                              |
| GET/POST | `/api/bookings/`            | бронирования                        |
| POST  | `/api/bookings/{id}/confirm/`  | подтверждение занятия репетитором   |

### Примеры фильтров

```
/api/tutors/?subject=математика&city=2&max_price=4000&language=ru&verified=true&ordering=-rating
```

## Демо-аккаунты (после `seed`)

- Репетиторы: `tutor1 … tutor24` / `demo12345`
- Ученики: `student1 … student6` / `demo12345`

## Что дальше (TODO)

- Полноценный WebRTC-видеозвонок (сейчас генерируется `room_id`/`room_url`).
- Загрузка аватаров и документов для верификации.
- Чат ученик ↔ репетитор.
- i18n: переключение интерфейса kk/ru.
