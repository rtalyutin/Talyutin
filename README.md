# Talyutin · ИИ-КОТ и портфолио Романа Талютина

Рабочее приложение находится в [ownsite](ownsite/README.md). Сервер Node.js формирует HTML без отдельной сборки фронтенда.

По умолчанию корень открывает портфолио «ТАЛЮТИН». Только `STUDIO_HOME=1` включает в корне новую страницу студии. Портфолио всегда доступно на `/portfolio`. Старые ссылки `/?work=…&mode=reveal#works` продолжают открывать разбор. Публикацией записей по-прежнему управляет `show`.

## Локальный запуск студии

Нужны Node.js 22.13+ и npm. Для повторения CI используйте Node.js 24 на Linux. Из корня чистого клона выполните в Bash

```bash
cd ownsite
npm ci
STUDIO_HOME=1 PORTFOLIO_DB=:memory: npm start
```

Откройте `http://localhost:4173/` на своей машине. В этом примере при отсутствии переменных удалённой базы используется временная SQLite. Остановите процесс через Ctrl+C. Для прежней главной запустите `npm start` без флага.

## Проверка и эксплуатация

Из `ownsite/` после `npm ci` выполните

```bash
npx playwright install --only-shell chromium
npm run check
```

- [Схема приложения, аналитика и откат](ownsite/docs/studio.md)
- [Условия и расчёты из модели](ownsite/docs/studio-contract.md)
- [Приёмка новой главной и снимки двух тем](ownsite/docs/studio-acceptance.md)
- [Портфолио, Tg-mcp, PHP2Shell и обе версии услуги по коду](ownsite/README.md)
- [Игра «Точки»](ownsite/public/tochki/)

Для Timeweb рабочий каталог — `ownsite`, порт — `4173`. [Dockerfile](ownsite/Dockerfile) требует `PORTFOLIO_API_URL` публичного API Tg-mcp. Новая главная работает при временном отказе этого API.
