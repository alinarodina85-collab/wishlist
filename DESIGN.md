# DESIGN — Wishlist

## 1. Визуальная концепция

Тёплая, уютная палитра в стиле «терракота + шалфей». Минималистичный, чистый интерфейс без избыточной декоративности. Форма элементов — мягкие скруглённые углы (border-radius: 12px для карточек, 999px для кнопок-пилюль). Фоны — полупрозрачные акцентные подложки.

**Скриншоты (screenshots/):**

| Файл | Содержимое |
|------|------------|
| `01-empty.png` | Desktop: пустой список, сообщение «Добавьте первое» |
| `02-modal.png` | Desktop: модальное окно добавления желания |
| `03-list.png` | Desktop: список желаний с карточками |
| `04-mobile-empty.png` | Mobile: пустой список |
| `05-mobile-modal.png` | Mobile: модальное окно |
| `06-mobile-card.png` | Mobile: карточка желания |
| `07-modal-reopen.png` | Desktop: повторное открытие модалки с пустой формой |

## 2. Цветовая палитра

### CSS Custom Properties (index.css)

| Переменная | Значение | Использование |
|------------|----------|---------------|
| `--wish-bg-milk` | `#fbf7f4` | Фон `<body>` |
| `--wish-surface-beige` | `#f5ede5` | Фон карточек и модального окна |
| `--wish-accent-terracotta` | `#c96b50` | Основной акцент (кнопка «Сохранить», «Войти», «Добавить») |
| `--wish-accent-terracotta-dark` | `#b35a42` | Hover для акцентных кнопок, тёмная терракота |
| `--wish-text-dark-brown` | `#3e2a22` | Основной текст, заголовки |
| `--wish-text-muted` | `#6e564a` | Вторичный текст, описания, placeholder |
| `--wish-border` | `#e8dccf` | Границы карточек, инпутов |
| `--wish-status-done` | `#8fa38b` | Акцент статуса «Выполнено» |
| `--wish-status-done-text` | `#4f5d4d` | Текст выполненного желания |
| `--wish-status-want` | `#c96b50` | Акцент статуса «Хочу» |

### Mantine Color Scales (main.jsx — theme)

**Terracotta** (10 оттенков):
```
#FDECE8  (0) → #F9D9CF  (1) → #F3C6B7  (2) → #ECB29E  (3) → #E59F85  (4) →
#C96B50  (5) → #B35A42  (6) → #9D4933  (7) → #863825  (8) → #6F2817  (9)
```

**Sage** (10 оттенков):
```
#F1F4F0  (0) → #E2E8E2  (1) → #D3DCD2  (2) → #C4D0C3  (3) → #B5C4B4  (4) →
#8FA38B  (5) → #7A8C77  (6) → #647562  (7) → #4F5D4D  (8) → #3A4638  (9)
```

**primaryColor:** `terracotta`, **primaryShade:** `5` (`#C96B50`).

## 3. Типографика

### Семейство шрифтов

```css
font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
```

Одинаково для всего текста и заголовков.

| Элемент | Размер | Жирность | Межстрочный | Примечание |
|---------|--------|----------|-------------|------------|
| Заголовок H1 (title) | 24px (desktop) / 20px (mobile) | 600 | 1.3 | `.app-title`, `.login-title` |
| Подзаголовок (subtitle) | 13px | — | 1.4 | letter-spacing: 0.02em |
| Заголовок карточки | 16px | 500 | 1.4 | `.wish-card-title` |
| Описание карточки | 14px | — | 1.5 | `.wish-card-description` |
| Метка статуса | 13px | — | 1 | `.wish-card-status` |
| Заголовок модалки | 18px | 600 | — | `.wish-modal-title` |
| Пустое состояние | 14px | — | 1.5 | `.empty-state-text` |
| Подсказка входа | 13px | — | — | `.login-hint` |
| Email пользователя | 13px | — | — | `.header-user` |

## 4. Отступы и размеры

| Элемент | Параметр | Значение |
|---------|----------|----------|
| Контейнер `.app` | max-width | `800px` |
| Контейнер `.app` | padding (desktop / mobile) | `20px / 16px` |
| Контейнер `.login-container` | min-height | `100vh` |
| Карточка входа `.login-card` | max-width | `400px`, padding `32px`, border-radius `12px` |
| Список желаний | gap (между карточками) | `12px / 10px` (mobile) |
| Карточка `.wish-card` | padding | `16px` |
| Кнопка «Добавить» | height | `42px` |
| Кнопка «Добавить» | padding | `0 20px` |
| Кнопка «Добавить» | border-radius | `999px` (pill) |
| Статус-пилюля | height | `36px / 40px` (mobile) |
| Статус-пилюля | padding | `0 14px` |
| Статус-пилюля | border-radius | `999px` |
| Кнопка «Выйти» | height | `42px`, padding `0 16px`, border-radius `999px` |
| Кнопка входа `.login-submit` | height `42px`, width `100%`, border-radius `999px` |
| Модальное окно | overlay backgroundOpacity | `0.3` |
| Модальное окно | overlay blur | `0` (без размытия) |
| Модальное окно | radius | `md` |
| Иконка удаления | hover фон | `rgba(62, 42, 34, 0.06)` |

## 5. Компоненты Mantine

| Компонент | Где используется | Назначение |
|-----------|-------------------|------------|
| `MantineProvider` | `main.jsx` | Обёртка приложения, кастомная тема (цвета, шрифты, defaultRadius) |
| `Button` | `Header.jsx` | Кнопка «Добавить желание» |
| `Button` | `Header.jsx` | Кнопка «Выйти» (variant: subtle) |
| `Button` | `LoginForm.jsx` | Кнопка «Войти» (submit) |
| `Modal` | `AddWishModal.jsx` | Модальное окно добавления желания |
| `TextInput` | `AddWishModal.jsx` | Поле «Название» (с астериском) |
| `Textarea` | `AddWishModal.jsx` | Поле «Описание» (autosize, minRows: 3, maxRows: 6) |
| `Select` | `AddWishModal.jsx` | Поле «Категория» (с астериском, data: CATEGORIES) |
| `TextInput` | `LoginForm.jsx` | Поле «Email» (с астериском) |
| `TextInput` | `LoginForm.jsx` | Поле «Пароль» (type: password, с астериском) |
| `Badge` | `WishCard.jsx` | Отображение категории на карточке |
| `ActionIcon` | `WishCard.jsx` | Кнопка удаления (иконка корзины, variant: subtle) |
| `Group` | `AddWishModal.jsx` | Контейнер для кнопок «Отмена» и «Сохранить» |
| `Group` | `LoginForm.jsx` | Контейнер кнопки «Войти» |
| `Group` | `Header.jsx` | Контейнер для email, кнопки и выхода |
| `Stack` | `AddWishModal.jsx` | Вертикальный стек полей формы |
| `Stack` | `LoginForm.jsx` | Вертикальный стек полей формы |
| `Title` | `Header.jsx` | Заголовок H1 «Мой список желаний» |
| `Text` | `WishCard.jsx` | Текст описания карточки |
| `Text` | `Header.jsx` | Email пользователя |
| `Text` | `LoginForm.jsx` | Подсказка и сообщение об ошибках |

**Параметры MantineProvider:**
- `defaultColorScheme`: `'light'`
- `primaryColor`: `'terracotta'`
- `primaryShade`: `5`
- `defaultRadius`: `'md'`
- `fontFamily`: system-ui стек
- `headings.fontWeight`: `'600'`

## 6. SVG-иконки

Собственные инлаймовые компоненты (`Icons.jsx`):

| Компонент | SVG | Размер по умолчанию | Использование |
|-----------|-----|---------------------|---------------|
| `HeartIcon` | outline сердце, stroke-width: 1.6 | 38px | Лого в шапке |
| `PlusIcon` | плюс, stroke-width: 2 | 16px | Иконка кнопки «Добавить» |
| `CheckIcon` | галочка, stroke-width: 2 | 11px (в статусе) / 18px | Статус «Выполнено» |
| `TrashIcon` | корзина, stroke-width: 2 | 18px | Кнопка удаления |
| `UndoIcon` | стрелка назад, stroke-width: 2 | 18px | Не используется (запасная) |

Все имеют `aria-hidden="true"`, `viewBox="0 0 24 24"`.

## 7. Адаптивная вёрстка

**Breakpoint:** `max-width: 639px`

| Элемент | Desktop | Mobile (≤639px) |
|---------|---------|------------------|
| Контейнер `.app` padding | `20px` | `16px` |
| Header flex-direction | `row` | `column` |
| Header alignment | `space-between` | `stretch` |
| Кнопка «Добавить» width | `auto` | `100%` |
| H1 size | `24px` | `20px` |
| Gap между карточками | `12px` | `10px` |
| Padding карточки | `16px` | `14px` |
| Высота статус-пилюли | `36px` | `40px` |

## 8. Стили формы входа

| Класс | Свойство | Значение |
|-------|----------|----------|
| `.login-container` | display | `flex, flex-direction: column, align-items: center, justify-content: center` |
| `.login-container` | min-height | `100vh` |
| `.login-container` | padding | `20px` |
| `.login-card` | background-color | `var(--wish-surface-beige)` |
| `.login-card` | border | `1px solid var(--wish-border)` |
| `.login-card` | border-radius | `12px` |
| `.login-card` | padding | `32px` |
| `.login-card` | max-width | `400px` |
| `.login-title` | font-size | `24px`, font-weight `600`, color `var(--wish-text-dark-brown)` |
| `.login-hint` | font-size | `13px`, color `var(--wish-text-muted)` |
| `.login-error` | color | `var(--wish-accent-terracotta)` |
| `.login-submit` | border-radius | `999px`, width `100%`, height `42px`, background `var(--wish-accent-terracotta)` |
| `.logout-button` | border-radius | `999px`, height `42px`, padding `0 16px` |
| `.header-user` | color | `var(--wish-text-muted)`, white-space `nowrap` |

**Стили инпутов формы входа** — наследуют общую палитру из App.css (класс `.login-container .mantine-Input-input`):

| Свойство | Значение |
|----------|----------|
| background-color | `var(--wish-bg-milk)` |
| border-color | `var(--wish-border)` |
| color | `var(--wish-text-dark-brown)` |
| focus border-color | `var(--wish-accent-terracotta)` |
| placeholder color | `var(--wish-text-muted)` |

## 9. Состояния UI

### Форма входа

| Состояние | Визуал |
|-----------|--------|
| Пустая форма | Два поля с астерисками, подсказка «Демо: введите любой email и пароль (мин. 4 символа)», кнопка «Войти» |
| Ошибка валидации | Красное сообщение под полем (`color: var(--wish-accent-terracotta)`), сводное сообщение под полями |

### Авторизованное состояние

| Элемент | Визуал |
|---------|--------|
| Email пользователя | Серый текст справа в шапке (`.header-user`) |
| Кнопка «Выйти» | `variant="subtle"`, pill-стиль, справа от кнопки «Добавить желание» |

### Статус карточки

| Состояние | Визуал |
|-----------|--------|
| `want` (Хочу) | Текст тёмно-коричневый, белый чекбокс-кружок без содержимого |
| `done` (Выполнено) | Зачёркнутый заголовок, зелёный чекбокс-кружок с галочкой, приглушённое описание |

### Hover-эффекты

| Элемент | Effect |
|---------|--------|
| Кнопка «Добавить» | `background-color: --wish-accent-terracotta-dark` |
| Статус-пилюля | `background-color: rgba(62, 42, 34, 0.05)` |
| Статус-пилюля done | `background-color: rgba(143, 163, 139, 0.3)` |
| Кнопка удаления | `color: --wish-accent-terracotta-dark` |
| Инпуты | `border-color: --wish-accent-terracotta` при фокусе |
