# 01-web-db-postgres - Backend + Postgres

Представленный пример показывает:
- 2 сервиса в Compose: приложение + база (node и postgres)
- переменные окружения через `.env`
- `volume`, чтобы данные Postgres не пропадали
- `healthcheck`, чтобы app стартовал после готовности БД
