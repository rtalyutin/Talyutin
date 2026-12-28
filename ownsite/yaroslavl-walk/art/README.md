# Лицейский сад в 1911 году

Исходники оформления для [прогулки по Стрелке](https://talyutin.ru/yaroslavl-walk?quality=ultra#lyceum-1911). Они читают опубликованный квартал и готовят дополнительный слой в [ultra](../ultra). Данные об исторических объектах, годах, размерах квартала, рельефе и препятствиях остаются в [атласе](../../docs/yaroslavl-walk.md). Для обычной сборки сайта нужны только готовые ресурсы.

## Повторная сборка

Выполняйте из `ownsite`. Версии для этой сцены — Blender 4.3.2, Python 3.12, NumPy 2.3.5, Pillow 13.0 и SciPy 1.17.0, Node.js 24. В Blender используется встроенный Python. Первые две строки ниже создают изолированное окружение в игнорируемом Git каталоге. Скрипт `sources.py` загружает 13 карт из [списка файлов](scans.json), проверяет SHA-256 и сохраняет их только в `work`.

```bash
python3 -m venv work/art
work/art/bin/python -m pip install numpy==2.3.5 Pillow==13.0.0 scipy==1.17.0
art=yaroslavl-walk/art
work/art/bin/python "$art/sources.py" work/scans
blender -b --factory-startup --python-exit-code 1 --python "$art/radiance.py" -- work/scans/sky.hdr
work/art/bin/python "$art/materials.py" work/scans
work/art/bin/python "$art/garden.py"
SIZE=2048 SAMPLES=48 blender -b --factory-startup --python-exit-code 1 --python "$art/bake.py"
work/art/bin/python "$art/build.py"
node --experimental-strip-types "$art/keys.mjs"
blender -b --factory-startup --python-exit-code 1 --python "$art/studio.py" -- work/scans
npm run walk:build
npm run walk:cards
npm run check
```

Команды с npm требуют предварительного `npm ci` и Chromium для Playwright. Параметр `SAVE_BLEND=1` у `bake.py` дополнительно сохраняет сцену расчёта освещения. Два шага с `keys.mjs` и `studio.py` создают редактируемый `work/garden/Strelka-1911.blend`. Для этого файла достаточно загрузить исходные карты и иметь готовый каталог `ultra`. В нём упакованы текстуры, есть группы Geometry Nodes и скелеты прохожих. Для сборок Blender с OpenImageDenoise можно передать `STUDIO_DENOISE=1` в команду со `studio.py`. Изображение в Cycles отличается от браузера по преломлению света, воде, движению листвы и цветокоррекции.

## Что согласовано с картой

- `garden.py` находит существующие посадки, строит силуэты крон, стволы и корни. `portico.py` определяет оси шести колонн по контурам препятствий. Рисунок штукатурки, фонарь и форма аканта — художественные детали. Ориентиром служит [снимок С. М. Прокудина-Горского](https://commons.wikimedia.org/wiki/File:Demidov_Juridical_Lyceum_01.jpg).
- `bake.py` рассчитывает в Cycles видимость солнца и рассеянный свет на земле. Веб-карта покрывает квадрат 128 × 128 м с северо-западным углом (704, 276). `groundcover.py` добавляет маску травы, клевер, гравий и полосу тропинки. Кривая общая для [прогулки](../src/tour.ts) и переднего плана.
- `people.py` и `gulls.py` строят модели для анимации в вершинах. Траектории прохожих определены в [visitors.ts](../src/visitors.ts). Птицы и прохожие служат для передачи масштаба и движения. Они не обозначают установленных исторических персонажей.
- В `ultra-garden.bin.gz` после распаковки идут длина таблицы (uint32 LE), её JSON в UTF-8 и буфер YW01. В таблице перечислены заменённые экземпляры, группы отрисовки и хеш выборки 1911 года. При обновлении базовой геометрии заново проверьте посадки, контуры, свет и маршрут до импорта нового выпуска.
- `garden.mp3` содержит 32 секунды фонового звука, паузу в полсекунды и 11 отдельных шагов. Ветер, птицы и шаги созданы с помощью Sound. Для замены звука [ambience.py](ambience.py) принимает два исходных стерео WAV (36 и 10 секунд, PCM 16 бит, одинаковая частота) и использует FFmpeg. При другой записи нужно уточнить метки ударов. В комплекте сайта хранится готовый звуковой банк.

## Материалы

Карты [Poly Haven](https://polyhaven.com/license) опубликованы под CC0. Для четырёх поверхностей используются цвет, нормали OpenGL и шероховатость размером 1024 × 1024. Панорама неба хранится отдельно от озеленения и геометрии.

| Материал | Авторы |
| --- | --- |
| [Bark Brown 02](https://polyhaven.com/a/bark_brown_02) и [White Plaster 02](https://polyhaven.com/a/white_plaster_02) | Rob Tuytel |
| [Gravelly Sand](https://polyhaven.com/a/gravelly_sand) | Dario Barresi |
| [Leafy Grass](https://polyhaven.com/a/leafy_grass) | Charlotte Baglioni |
| [Kloofendal 38d Partly Cloudy (Pure Sky)](https://polyhaven.com/a/kloofendal_38d_partly_cloudy_puresky) | Greg Zaal и Jarod Guest |

Права на геоданные, историческую модель и шрифты описаны в [документации прогулки](../../docs/yaroslavl-walk.md#источники-и-права).
