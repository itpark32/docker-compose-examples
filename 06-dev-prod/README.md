# 06-dev-prod - Dev vs Prod (как в реальных проектах)

Идея:
- В DEV мы хотим быстрые правки - монтируем код (`./app:/app`) и используем dev-скрипт
- В PROD мы хотим стабильность - собираем образ и запускаем его без bind-mount

## Запуск DEV
cp .env.example .env
docker compose -f compose.yml -f compose.dev.yml up

## Запуск PROD
docker compose -f compose.yml -f compose.prod.yml up -d --build

## Остановить
docker compose -f compose.yml -f compose.prod.yml down
