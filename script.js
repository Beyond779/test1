// Что такое API и зачем оно нужно?
// API (Application Programming Interface)Интерфейс программирования приложений — это интерфейс,
//  который позволяет программам взаимодействовать друг с другом.
// Какие существуют?
// SOAP API - Работает не только по HTTP, но и по другим протоколам (SMTP, TCP).
// GraphQL — это более гибкая альтернатива REST API, разработанная Facebook.Работает с одним эндпоинтом (/graphql).

// Так же делятся на открытые и закрытые 
// Public API (Открытый API) — любой разработчик может использовать (например, API Telegram, Twitter, Google Maps).
// Private API (Закрытый API) — используется внутри компании (например, API банковских систем).
// Работаем мы с 
// REST API (самый популярный) — использует HTTP-запросы (GET, POST, PUT, DELETE)и возвращает данные в формате JSON.

// это стиль архитектуры для создания веб-сервисов, который позволяет приложениям взаимодействовать между собой через HTTP-запросы
// Структура REST API (endpoints)
// Каждое API имеет эндпоинты (URL-адреса, к которым можно обращаться).
// Например, API для управления пользователями:
// GET    /users       → Получить всех пользователей
// GET    /users/1     → Получить пользователя с ID=1
// POST   /users       → Создать нового пользователя
// PUT    /users/1     → Обновить данные пользователя
// DELETE /users/1     → Удалить пользователя
// Get-Запрос
fetch('https://jsonplaceholder.typicode.com/users')
    .then(response => {
        if (!response.ok) { 
            throw new Error(`Ошибка HTTP: ${response.status}`); 
        }
        return response.json();
    })
    .then(data => console.log("Полученные данные:", data))
    .catch(error => console.error("Ошибка:", error))
    .finally(() => console.log("Запрос завершён")); 
// По умолчанию fetch() делает GET-запрос.
// Когда мы делаем запрос с fetch(), браузер отправляет запрос на сервер
// fetch() возвращает объект Promise, который может быть в трёх состояниях:

// fulfilled (успех) — запрос выполнен успешно, можно обработать ответ.
// rejected (ошибка) — запрос завершился с ошибкой.
// pending (ожидание) — запрос отправлен, но ответ ещё не получен.
// Первый .then()
// Если статус не 200-299
// Второй .then()
// Получает и выводит данные, если всё прошло успешно.
// .catch()
// Ловит любую ошибку (например, если сервер не найден или throw new Error() сработал).
// внутри .then() Мы пишем Callback
// Callback — это функция, передаваемая как аргумент в другую функцию и вызываемая позже.когда нужно
// Post - запрос
fetch('https://jsonplaceholder.typicode.com/users',{
    method: "POST",
    headers:{
        "Content-Type": "application/json"
    },
    body: JSON.stringify({
        title:"Мой первый пост", 
        body: "И его текст", 
        userId: 1
    })
})
.then(response => response.json())
.then(data => console.log(`Пост создан`,data))
.catch(error => console.error(`Ошибка: ${error}`))

// .Какие параметры есть у then?
// 2. headers – Заголовки запроса
// Передаёт заголовки, например Content-Type (тип данных) или Authorization (токен).
// 3.body – Тело запроса
// Используется для передачи данных в POST, PUT или PATCH.
// PUT-запрос
fetch('https://jsonplaceholder.typicode.com/posts/1', {
    method: "PUT",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify({
        title: "Обновленный пост",
        body: "Обновленный текст поста",
        userId: 1
    })
})
.then(response => response.json())
.then(data => console.log("Пост обновлён:", data))
.catch(error => console.error("Ошибка:", error));
// DELETE - запрос
function deletePost(postId) {
    fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`, {
        method: "DELETE"
    })
    .then(response => {
        if (response.ok) {
            console.log(`Пост с ID ${postId} удалён`);
        } else {
            console.error("Ошибка при удалении");
        }
    })
    .catch(error => console.error("Ошибка:", error));
}

deletePost(5);


// .........................Задача.............................
const API_URL = "https://jsonplaceholder.typicode.com/users";
const userContainer = document.getElementById("user-container");

// 🔹 Функция получения одного пользователя по ID
function getUser() {
    const userId = document.getElementById("userId").value;
    
    if (!userId) {  
        alert("Введите ID пользователя!");
        return;
    }

    fetch(`${API_URL}/${userId}`)
        .then(response => {
            if (!response.ok) {
                throw new Error("Пользователь не найден");
            }
            return response.json();
        })
        .then(user => {
            userContainer.innerHTML = `
                <h2>${user.name}</h2>
                <p>Email: ${user.email}</p>
                <p>Телефон: ${user.phone}</p>
                <p>Компания: ${user.company.name}</p>
                <p>Город: ${user.address.city}</p>
            `;
        })
        .catch(error => {
            userContainer.innerHTML = `<p style="color:red;">Ошибка: ${error.message}</p>`;
        });
}

// 🔹 Функция получения всех пользователей
function getAllUsers() {
    fetch(API_URL)
        .then(response => response.json())
        .then(users => {
            userContainer.innerHTML = "<h2>Список пользователей</h2>";
            users.forEach(user => {
                userContainer.innerHTML += `
                    <div style="border: 1px solid #ddd; padding: 10px; margin: 10px;">
                        <h3>${user.name}</h3>
                        <p>Email: ${user.email}</p>
                        <p>Город: ${user.address.city}</p>
                    </div>
                `;
            });
        })
        .catch(error => {
            userContainer.innerHTML = `<p style="color:red;">Ошибка: ${error.message}</p>`;
        });
}

