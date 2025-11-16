# 🚀 Инструкция по размещению на TinyHost

## ✅ Что уже сделано:

1. ✅ Весь backend переведен на английский язык
2. ✅ Все ответы API на английском
3. ✅ Настроен CORS для production
4. ✅ Готова конфигурация для хостинга

## 📦 Вариант 1: Отдельные домены (Проще)

### Backend (Node.js):

1. Загрузите папку `backend` на TinyHost Node.js хостинг
2. TinyHost автоматически установит зависимости и запустит
3. Ваш backend будет доступен: `https://your-backend.tinyhost.com`

### Frontend (Статический хостинг):

1. Откройте файл `frontend/script.js`
2. Найдите строки 3-5 и замените на:
```javascript
const API_URL = 'https://your-backend.tinyhost.com/api/scan';
```
(Замените `your-backend.tinyhost.com` на ваш реальный домен backend)

3. Загрузите все файлы из папки `frontend` на статический хостинг TinyHost
4. Откройте ваш frontend URL и протестируйте!

## 🔗 Вариант 2: Один домен (Backend раздает Frontend)

1. Загрузите **обе папки** `backend` и `frontend` вместе
2. Откройте `backend/src/index.ts`
3. Найдите строки 21-22 и раскомментируйте их (уберите `//`):
```typescript
const frontendPath = path.join(process.cwd(), '../frontend');
app.use(express.static(frontendPath));
```
4. Переместите эти строки **ПЕРЕД** API роутами (перед `app.post('/api/scan'...)`)
5. В `frontend/script.js` оставьте относительный URL:
```javascript
const API_URL = '/api/scan';
```
6. Загрузите на TinyHost - всё будет работать с одного домена!

## 🔧 Настройка CORS (если используете разные домены)

В папке `backend` создайте файл `.env`:
```env
CORS_ORIGIN=https://your-frontend.tinyhost.com
```

## ✅ Проверка работы

1. **Backend**: Откройте `https://your-backend.tinyhost.com/health`
   - Должно вернуть: `{"status": "ok"}`

2. **Frontend**: Откройте ваш frontend URL
   - Введите любой URL (например: `google.com`)
   - Нажмите "Start Scan"
   - Должны появиться результаты на английском языке!

## 🐛 Если что-то не работает:

1. **CORS ошибки**: Проверьте что frontend домен добавлен в CORS_ORIGIN
2. **404 на frontend**: Убедитесь что все файлы в одной папке
3. **Backend не запускается**: Проверьте логи TinyHost, убедитесь что `npm install` прошел успешно
4. **API не отвечает**: Проверьте URL в `frontend/script.js` - он должен точно совпадать с backend доменом

## 📝 Важно:

- Все сообщения в ответах теперь на **английском языке**
- Backend автоматически определяет порт через `process.env.PORT`
- Frontend автоматически определяет API URL (localhost для разработки, относительный для production)

Удачи с размещением! 🎉

