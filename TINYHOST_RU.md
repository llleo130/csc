
# 🎯 Быстрая инструкция для TinyHost

TinyHost поддерживает **только статические файлы** (HTML, CSS, JS). Backend нужно разместить отдельно.

## ✅ Решение:

### Шаг 1: Разместите Backend на Render.com (Бесплатно)

1. Зайдите на [render.com](https://render.com) и зарегистрируйтесь (бесплатно)

2. Нажмите **"New +"** → **"Web Service"**

3. Загрузите папку `backend`:
   - Можно через GitHub (если есть репозиторий)
   - Или через "Manual Deploy" - загрузите ZIP файл с папкой backend

4. В настройках укажите:
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `node dist/index.js`
   - **Environment**: Node

5. Нажмите **"Create Web Service"** и подождите 2-3 минуты

6. Скопируйте ваш URL: `https://ваш-проект.onrender.com`

### Шаг 2: Настройте Frontend

1. Откройте файл `frontend/config.js`

2. Найдите строку 14 и замените на ваш URL:
```javascript
API_URL: 'https://ваш-проект.onrender.com/api/scan'
```

3. Сохраните файл

### Шаг 3: Загрузите Frontend на TinyHost

1. Загрузите **все файлы** из папки `frontend`:
   - `index.html`
   - `style.css`
   - `script.js`
   - `config.js` ← **Важно!**

2. Все файлы должны быть в одной папке

3. Откройте ваш TinyHost URL и протестируйте!

## 🎉 Готово!

Теперь у вас:
- **Frontend** → TinyHost (статический хостинг)
- **Backend** → Render.com (Node.js хостинг)
- Всё работает вместе!

## ⚠️ Важно:

1. **Не забудьте обновить `config.js`** с URL вашего backend!
2. Первый запрос на Render может быть медленным (30-50 сек) - это нормально для бесплатного тарифа
3. Если возникают CORS ошибки, добавьте в Render Environment Variables:
   - Name: `CORS_ORIGIN`
   - Value: URL вашего TinyHost frontend

## 🐛 Проблемы?

**CORS ошибка:**
- Добавьте в Render → Environment → `CORS_ORIGIN` = ваш TinyHost URL

**Backend не отвечает:**
- Проверьте логи в Render (вкладка Logs)
- Убедитесь что URL в `config.js` правильный

**Frontend не работает:**
- Убедитесь что все 4 файла загружены
- Проверьте что `config.js` подключен в `index.html`

---

**Альтернативы Render.com:**
- Railway.app (railway.app) - тоже бесплатно
- Fly.io (fly.io) - бесплатно
- Heroku - платно

Но Render.com - самый простой! 👍

