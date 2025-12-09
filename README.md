# Trump Billionaires Game Waitlist

Одностраничный сайт-лендинг для сбора email-адресов пользователей, желающих попасть в waitlist мобильной игры про карикатурного президента-миллиардера.

## Технологии

- **Next.js 14** - React фреймворк с App Router
- **TypeScript** - Типобезопасность
- **Tailwind CSS** - Стилизация
- **Framer Motion** - Анимации
- **Solana Wallet Adapter** - Интеграция с кошельками Phantom и Solflare

## Установка

```bash
npm install
```

## Запуск в режиме разработки

```bash
npm run dev
```

Откройте [http://localhost:3000](http://localhost:3000) в браузере.

## Структура проекта

```
├── app/
│   ├── api/waitlist/     # API endpoint для отправки email
│   ├── layout.tsx        # Корневой layout
│   ├── page.tsx          # Главная страница
│   └── globals.css       # Глобальные стили
├── components/
│   ├── Navigation.tsx    # Навигационная панель
│   ├── Hero.tsx          # Первый экран с формой
│   ├── EmailForm.tsx     # Компонент формы email
│   ├── PresidentStyles.tsx # Галерея стилей президента
│   ├── AboutGame.tsx     # Блок "О игре"
│   ├── HowItWorks.tsx    # Блок "Как это работает"
│   ├── WhyJoinNow.tsx    # Блок "Почему присоединиться"
│   ├── FinalCTA.tsx      # Финальный призыв к действию
│   ├── Footer.tsx        # Футер
│   └── WalletProvider.tsx # Провайдер Solana кошельков
└── constants/
    └── texts.ts          # Все тексты и конфигурация
```

## Настройка

### Twitter URL

Обновите URL Twitter в `constants/texts.ts`:

```typescript
export const config = {
  twitterUrl: 'https://twitter.com/yourhandle',
  // ...
}
```

### API Endpoint

По умолчанию форма отправляет данные на `/api/waitlist`. Вы можете изменить это в `constants/texts.ts` или интегрировать с внешним API в `app/api/waitlist/route.ts`.

## Особенности

- ✅ Адаптивный дизайн (десктоп, планшет, мобильный)
- ✅ Интеграция с Solana кошельками (Phantom, Solflare)
- ✅ Валидация email форм
- ✅ Анимации и hover-эффекты
- ✅ Темная тема с градиентами
- ✅ Структурированные тексты для легкой локализации

## Следующие шаги

1. ✅ Добавить реальные изображения президента в разных стилях (сейчас используются эмодзи-заглушки)
2. Интегрировать с реальным бэкендом/CRM для хранения email (сейчас данные логируются в консоль)
3. Настроить аналитику (Google Analytics, etc.)
4. ✅ Страницы Privacy Policy и Terms of Use уже добавлены
5. Оптимизировать изображения и производительность

## Лицензия

Private project

