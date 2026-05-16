# ADS Group — инженерная сантехника · 3D/WebGL B2B website

Премиальный промышленный сайт ТОО «ADS Group»: трубы PEX-a, фитинги,
коллекторы и арматура ONE PLUS / IVANCI, поставка и монтаж инженерных сетей.
Next.js 16 · React 19 · TypeScript · Tailwind v4 · React Three Fiber · GSAP ·
Framer Motion · Lenis.

Главная страница построена вокруг **единой scroll-driven 3D-сцены**: один
оптимизированный WebGL-canvas закреплён за контентом, а камера ведётся
скроллом через 8 стадий (см. ниже).

## Запуск

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # продакшен-сборка
npm run start    # запуск собранного приложения
npm run lint     # ESLint
```

### Если порт 3000 занят

Порт можно задать явно — посторонние процессы не трогаем:

```bash
npm run dev -- -p 3001
```

(или `-p 3002` и т.д.)

## Где что менять

| Что | Файл |
|---|---|
| Контакты, телефоны, адрес, e-mail | `src/config/site.ts` |
| Номер WhatsApp | `src/config/site.ts` → `whatsapp` |
| Категории каталога (15 шт.) | `src/data/catalog.ts` |
| Объекты / проекты | `src/data/projects.ts` |
| Технические документы | `src/data/documents.ts` |
| Показатели (счётчики) | `src/data/stats.ts` |
| Навигация | `src/data/navigation.ts` |

Все контакты берутся **только** из `src/config/site.ts` — не дублируйте
телефоны в компонентах.

## Где размещать реальные ассеты

| Ассет | Папка | Инструкция |
|---|---|---|
| Фото продукции | `public/products/` | `public/products/README.md` |
| Фото объектов | `public/projects/` | `public/projects/README.md` |
| PDF-документы | `public/docs/` | `public/docs/README.md` |
| GLB-модели | `public/models/` | `public/models/README.md` |
| Сертификаты | `public/certificates/` | `public/certificates/README.md` |

Пока файла нет — показывается премиальный технический плейсхолдер
(CAD-схема), а не «битая картинка». Имена файлов перечислены в README
соответствующей папки; при совпадении имени фото подхватывается автоматически.

PDF-документы помечены как заглушки (`available: false`). Реальные файлы —
в `public/docs/`, затем в `src/data/documents.ts` укажите `file` и
`available: true`.

## Глобальная 3D-сцена (стадии скролла)

`GlobalIndustrialScene` → `GlobalSceneCanvas` → `IndustrialScrollWorld` —
один canvas, камера ведётся `IndustrialCameraRig` по прогрессу скролла:

1. Герой — сборка инженерной системы
2. Показатели — приближение к узлу
3. Каталог — облёт сборки (шоурум)
4. Инженерные сети — вид сверху на сеть труб
5. Технология — срез трубы PEX-a со слоями
6. Объекты — отъезд камеры, силуэты зданий
7. Документация — обзорный план
8. Контакты — спокойный финальный кадр

## QA-режим

- `/` — обычный режим
- `/?qa=1` — заморозка анимаций и 3D-сцены
- `/?motion=off` — отключить анимации интерфейса
- `/?scene=freeze` — остановить 3D-сцену
- `/visual-qa` — страница превью компонентов

Подробно — в `README_VISUAL_QA.md`.

## Деплой на Vercel

1. Запушьте репозиторий на GitHub.
2. На vercel.com → New Project → импортируйте репозиторий.
3. Framework Next.js определится автоматически; настройки по умолчанию.
4. Deploy. Переменные окружения не требуются.

## Стек и ограничения

- Без backend: форма заявки формирует сообщение в WhatsApp / e-mail.
- Без внешних API, БД, платежей и сторонних рантайм-ассетов.
- 3D — процедурные модели; реальные GLB подключаются опционально.
- `prefers-reduced-motion` и QA-режим отключают анимации.
