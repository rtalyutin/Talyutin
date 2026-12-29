# Talyutin · ИИ-КОТ и портфолио Романа Талютина

Рабочее приложение находится в [ownsite](ownsite/README.md). Сервер Node.js формирует HTML без отдельной сборки фронтенда.

По умолчанию на `/` открывается студия ИИ-КОТ. Переменную `STUDIO_HOME` можно не задавать. Портфолио всегда доступно на `/portfolio`. Старые ссылки `/?work=…&mode=reveal#works` продолжают открывать разбор. Публикацией записей по-прежнему управляет `show`.

## Локальный запуск студии

Нужны Node.js 22.13+ и npm. Для повторения CI используйте Node.js 24 на Linux. Из корня чистого клона выполните в Bash

```bash
cd ownsite
npm ci
PORTFOLIO_DB=:memory: npm start
```

Откройте `http://localhost:4173/` на своей машине. В этом примере при отсутствии переменных удалённой базы используется временная SQLite. Остановите процесс через Ctrl+C. Чтобы вернуть портфолио на главную, запустите `STUDIO_HOME=0 PORTFOLIO_DB=:memory: npm start`.

## Проверка и эксплуатация

Из `ownsite/` после `npm ci` выполните

```bash
npx playwright install --only-shell chromium
npm run check
```

- [Схема приложения, аналитика и откат](ownsite/docs/studio.md)
- [Условия и расчёты из модели](ownsite/docs/studio-contract.md)
- [Приёмка новой главной и снимки двух тем](ownsite/docs/studio-acceptance.md)
- [Время Сумрака, расчёты и справочник](ownsite/docs/sumrak.md)
- [Лаборатория поведения ИИКота](ownsite/docs/cat-modeler.md)
- [Портфолио, Tg-mcp, PHP2Shell и обе версии услуги по коду](ownsite/README.md)
- [«Песни двух рифов» на /simworld](ownsite/docs/simworld.md)
- [Игра «Точки»](ownsite/public/tochki/)
- [Атлас Переславля, публикация и проверка](ownsite/docs/pereslavl.md)
- [Историческая 3D-карта Ярославля, сады и улицы](ownsite/docs/yaroslavl.md)
- [Прогулка по Стрелке с 1010 по 2026 год](ownsite/docs/yaroslavl-walk.md)
- [Стрелка в 1911 году, две камеры и 12 зон](ownsite/docs/strelka-1911.md) · [36 решений](ownsite/docs/strelka-1911-results.md)

Для Timeweb рабочий каталог — `ownsite`, порт — `4173`. [Dockerfile](ownsite/Dockerfile) требует `PORTFOLIO_API_URL` публичного API Tg-mcp. Новая главная работает при временном отказе этого API.
