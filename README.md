# Ольга Кочева • Сайты, боты и автоматизация

Портфолио проектов 2026 года. Статический сайт на HTML, CSS и JavaScript. Для запуска достаточно открыть index.html. Сервер, сборка и установка библиотек не требуются.

## Страницы

- [Веб-сервисы, боты и работа с данными](index.html)
- [Для агентств и команд разработки](agency.html)
- [Интерактивная сверка](demo.html#compare), [конструктор программы](demo.html#program) и [мини-игра](demo.html#game)

## Восемь проектов

- [Календарь НКО](https://kocheva.github.io/portfolio/#calendar) и [карта проектных лидеров](https://kocheva.github.io/portfolio/#map)
- [Библиотека «Делай-саммит»](https://kocheva.github.io/portfolio/#summit) и [сверка актов](https://kocheva.github.io/portfolio/#reconcile)
- [Навигатор курсов](https://kocheva.github.io/portfolio/#courses) и [годовой отчёт](https://kocheva.github.io/portfolio/#report)
- [Мастерская образов](https://kocheva.github.io/portfolio/#workshop) и [Дримборд](https://kocheva.github.io/portfolio/#dreamboard)

Последние два кейса показывают два этапа работы с изображениями. На снимках вымышленные данные и учебные иллюстрации. Личная коллекция и исходный код приложений в этот репозиторий не входят.

## Публикация через GitHub Pages

1. Распакуйте архив. Поместите файлы и каталог assets в корень отдельного репозитория, например portfolio. В корне ветки main должен лежать index.html.
2. Выберите Settings / Pages / Build and deployment / Deploy from a branch.
3. Укажите ветку main и папку / (root), нажмите Save.
4. После завершения публикации откройте ссылку из раздела Pages. Проверьте кнопки Telegram и переход в карточку проекта.

[Документация GitHub Pages](https://docs.github.com/ru/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Состав проекта

- common.js управляет меню, фильтрами и карточками проектов.
- chart.js рисует интерактивную диаграмму. Данные отражают 511 проектов Перми из региональной выборки, зафиксированной в декабре 2026 года.
- demo.js содержит три локальные демонстрации на учебных данных.
- style.css задаёт оформление и правила для небольших экранов.
- В assets хранятся скриншоты и локальные шрифты. Лицензии OFL для Manrope, Inter и Lora приложены.

Личные контакты для связи находятся в HTML. Сайт не запрашивает пароль от библиотеки и не принимает документы пользователей.
