# 📦 Размещение на TinyHost (Только статические файлы)

TinyHost поддерживает только HTML, CSS, JS (статический хостинг). Backend нужно разместить отдельно.

## ✅ Что нужно сделать:

### 1. Разместить Backend на другом сервисе

Используйте бесплатный Node.js хостинг:
- **Render.com** (самый простой) - бесплатно
- **Railway.app** - бесплатно
- **Fly.io** - бесплатно
- **Heroku** - платно, но дешево

📖 **Подробная инструкция**: См. файл `BACKEND_HOSTING.md`

### 2. Настроить Frontend

1. Откройте файл `frontend/config.js`
2. Найдите строку с `API_URL`
3. Замените на URL вашего backend (например, с Render):
```javascript
API_URL: 'https://safelinker-backend.onrender.com/api/scan'
```

### 3. Загрузить на TinyHost

1. Загрузите **только** файлы из папки `frontend`:
   - `index.html`
   - `style.css`
   - `script.js`
   - `config.js` ← **Важно!**

2. Все файлы должны быть в одной папке

3. Откройте ваш TinyHost URL и протестируйте!

## 🚀 Быстрый старт (Render.com)

1. Зарегистрируйтесь на [render.com](https://render.com)

2. Создайте новый Web Service:
   - New + → Web Service
   - Загрузите папку `backend` (можно через GitHub или ZIP)

3. Настройки:
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `node dist/index.js`
   - **Environment**: Node

4. Дождитесь деплоя (2-3 минуты)

5. Получите URL: `https://your-app.onrender.com`

6. В `frontend/config.js` укажите этот URL

7. Загрузите frontend файлы на TinyHost

8. Готово! 🎉

## ⚠️ Важно:

- **Backend** → Render.com (или другой Node.js хостинг)
- **Frontend** → TinyHost (только HTML/CSS/JS)
- Не забудьте обновить `config.js` с URL backend!

## 🐛 Проблемы?

**CORS ошибки:**
- В Render добавьте Environment Variable:
  - Name: `CORS_ORIGIN`
  - Value: URL вашего TinyHost frontend

**Backend не отвечает:**
- Проверьте логи в Render
- Убедитесь что build прошел успешно
- Проверьте URL в `config.js`

**Медленный первый запрос:**
- На Render бесплатном тарифе сервер "засыпает" после 15 минут
- Первый запрос может занять 30-50 секунд (пробуждение)
- Это нормально для бесплатного тарифа

---

**Итого:**
- Backend: любой Node.js хостинг (Render рекомендую)
- Frontend: TinyHost (статический)
- Настройка: обновить `config.js` с URL backend

