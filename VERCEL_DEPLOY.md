# 🚀 Deploy to Vercel (Frontend + Backend)

## ✅ Что настроено:

1. **vercel.json** - конфигурация для статического сайта + Serverless Functions
2. **api/** - папка с backend функциями (Serverless Functions)
   - `api/scan.ts` - POST /api/scan
   - `api/health.ts` - GET /api/health
   - `api/scanner.ts` - логика сканирования
3. **package.json** - зависимости для backend и frontend
4. **tsconfig.json** - настройки TypeScript для Vercel Functions
5. **config.js** - настроен на использование `/api/scan` (относительный URL)

## 📦 Для деплоя на Vercel:

### Способ 1: Через веб-интерфейс (Рекомендуется)

1. Зайдите на [vercel.com](https://vercel.com) и войдите
2. Нажмите **"Add New Project"**
3. Импортируйте ваш репозиторий GitHub (или загрузите файлы)
4. **ВАЖНО**: В настройках проекта:
   - **Framework Preset**: Other
   - **Build Command**: (оставьте пустым - Vercel автоматически соберет)
   - **Output Directory**: . (точка)
   - **Install Command**: npm install (или оставьте пустым)
5. Нажмите **"Deploy"**

Vercel автоматически:
- ✅ Соберет TypeScript функции из папки `api/`
- ✅ Установит зависимости из `package.json`
- ✅ Задеплоит статические файлы и Serverless Functions

### Способ 2: Через Vercel CLI

```bash
npm i -g vercel
vercel
```

Следуйте инструкциям на экране.

## 🎉 После деплоя:

**Всё работает автоматически!**

- ✅ Frontend доступен на вашем домене
- ✅ Backend доступен на `/api/scan`
- ✅ Health check на `/api/health`

**Проверка:**
1. Откройте ваш Vercel URL
2. Введите любой URL (например: `google.com`)
3. Нажмите "Start Scan"
4. Должны появиться результаты!

## 📁 Структура проекта:

```
SafeLinker/
├── api/                    # Vercel Serverless Functions
│   ├── scan.ts            # POST /api/scan
│   ├── health.ts          # GET /api/health
│   └── scanner.ts         # Логика сканирования
├── index.html             # Frontend
├── style.css              # Стили
├── script.js              # Frontend JS
├── config.js              # Конфигурация (уже настроен на /api/scan)
├── package.json           # Зависимости
├── tsconfig.json          # TypeScript конфигурация
└── vercel.json            # Конфигурация Vercel
```

## 🔧 API Endpoints:

После деплоя доступны:

- **POST /api/scan** - Сканировать URL
  ```json
  {
    "url": "example.com"
  }
  ```

- **GET /api/health** - Проверка состояния
  ```json
  {
    "status": "ok"
  }
  ```

## ⚠️ Важно:

- ✅ Всё уже настроено - просто задеплойте!
- ✅ `config.js` автоматически использует `/api/scan`
- ✅ Backend и Frontend на одном домене
- ✅ Никаких дополнительных настроек не требуется

## 🐛 Если есть ошибки:

**TypeScript ошибки:**
- Убедитесь что `tsconfig.json` в корне проекта
- Проверьте что папка `api/` содержит `.ts` файлы

**Не работает API:**
- Проверьте логи в Vercel Dashboard → Functions
- Убедитесь что функции в папке `api/` заканчиваются на `.ts`

**CORS ошибки:**
- CORS уже настроен в `api/scan.ts` и `api/health.ts`
- Headers добавлены автоматически

---

**Всё готово для деплоя! Просто загрузите проект на Vercel и всё заработает! 🚀**

