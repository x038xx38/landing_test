# Vanger Landing

Одностраничный лендинг на Django с фото-слайдером и полноэкранной галереей. Слайды управляются через админку Django, изображения загружаются через `django-filer`, сортировка слайдов выполняется drag&drop (`django-admin-sortable2`). Клиентская часть построена на Bootstrap 5 и Slick Slider (режим синхронизации основного слайдера и миниатюр).

**Основной функционал**
- Главная страница `/` с секциями "Преимущества" и "Фотографии".
- Синхронизированный слайдер: большой кадр + миниатюры (Slick Slider, `Slider Syncing`).
- Полноэкранная галерея: клик по большой фотографии открывает модальное окно с листанием.
- Управление слайдами через админку Django.
- Сортировка слайдов drag&drop.
- Изображения хранятся через `django-filer`.

**Технологии**
- Python 3.12
- Django 5.2
- MySQL
- Bootstrap 5 (CDN)
- Slick Slider (CDN)

**Требования**
- Python 3.12
- MySQL 8.x (или совместимая версия)
- Виртуальное окружение (рекомендуется)

## Быстрый старт

1. Создать и активировать виртуальное окружение.
```bash
python3.12 -m venv venv
source venv/bin/activate
```

2. Установить зависимости из `req.pip`.
```bash
pip install -r req.pip
```

3. Подготовить базу данных MySQL.
```sql
CREATE DATABASE vanger_landing
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;
```

4. Настроить переменные окружения в `.env`.
```env
DB_NAME=vanger_landing
DB_USER=root
DB_PASSWORD=
DB_HOST=127.0.0.1
DB_PORT=3306
DEBUG=True
SECRET_KEY=django-insecure-landing-page-key-1234
```

5. Применить миграции и создать администратора.
```bash
python manage.py migrate
python manage.py createsuperuser
```

6. Запустить проект.
```bash
python manage.py runserver
```

После запуска:
- Главная страница: `http://127.0.0.1:8000/`
- Админка: `http://127.0.0.1:8000/admin/`

## Работа со слайдером

1. Открыть админку и перейти в раздел **"Слайды"**.
1. Добавить новые записи, указав `Название` и `Изображение` (загружается через `django-filer`).
1. Перетащить записи для сортировки (drag&drop).
1. Только активные (`Активен`) слайды отображаются на лендинге.

## Структура проекта

- `landing/` — приложение лендинга.
- `landing/models.py` — модель слайда `SliderItem`.
- `landing/admin.py` — отображение превью и сортировка в админке.
- `landing/templates/landing/index.html` — разметка страницы и модальное окно галереи.
- `landing/static/landing/js/slider.js` — инициализация Slick и полноэкранной галереи.
- `root_project/` — системные настройки Django.

## Примечания

- В `DEBUG=True` медиа-файлы отдаются Django через `MEDIA_URL`.
- Для продакшена необходимо настроить отдельную раздачу `static/` и `media/`.
- `requirements.txt` оставлен как справочный, актуальные зависимости находятся в `req.pip`.

## Проверки

1. Миграции на чистой БД.
```bash
python manage.py makemigrations
python manage.py migrate
```

2. Админка.
Проверить: добавление `SliderItem`, drag&drop сортировку, фильтр `Активен`.

3. Фронтенд.
Проверить: синхронизацию main+thumbs, работу prev/next, открытие fullscreen по клику, закрытие по ESC и клику вне модального окна.
