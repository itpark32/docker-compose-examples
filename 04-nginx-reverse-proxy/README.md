# 04-nginx-reverse-proxy - Nginx перед API и Frontend

Представленный пример показывает:
- Один публичный вход (Nginx). Внутри два сервиса (API + Frontend)
- Роутинг по путям: `/api/*` уходит в API, всё остальное - во фронтенд

## Запуск
1) `.env.example` - `.env`
2) создайте папки `api/`, `frontend/`, `nginx/` рядом с `compose.yml`
3) запуск: docker compose up -d

## Минимальный фронтенд
npm create vite@latest . -- --template vanilla
npm i
