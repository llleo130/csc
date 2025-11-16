# 🚀 Быстрый старт SafeLinker

## Установка и запуск

### 1. Backend

```bash
cd backend
npm install
npm run dev
```

Backend будет доступен на `http://localhost:3001`

### 2. Frontend

Откройте файл `frontend/index.html` в браузере, или запустите локальный сервер:

```bash
cd frontend
# Python 3
python -m http.server 8080

# Или Node.js
npx http-server -p 8080
```

Затем откройте `http://localhost:8080` в браузере.

## Использование

1. Введите URL в поле (например: `google.com` или `https://example.com`)
2. Нажмите "Проверить"
3. Дождитесь результатов анализа

## Примечания

- Убедитесь, что backend запущен перед использованием frontend
- Если backend запущен на другом порту, измените `API_URL` в `frontend/script.js`
- Проверка может занять несколько секунд в зависимости от сайта

