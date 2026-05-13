// script.js

// Используем строгий режим для предотвращения ошибок
'use strict'; // включаем строгий режим для предотвращения ошибок

// ждем полной загрузки DOM, чтобы убедиться, что элементы с id 'main-menu' и 'footer-menu' существуют
// Используем метод addEventListener для добавления обработчика события DOMContentLoaded
// добавляем обработчик события DOMContentLoaded, чтобы убедиться, что весь HTML-код загружен и доступен для манипуляций
document.addEventListener('DOMContentLoaded', function() {

    // Этот скрипт выполняется после полной загрузки DOM
    // получаем элементы главного меню и футера по их id
    // Используем метод getElementById для получения элементов по их id
    const mainMenu = document.getElementById('main-menu'); // получаем элемент главного меню
    const footerMenu = document.getElementById('footer-menu'); // получаем элемент футера
    // проверяем, существует ли элемент с id 'main-menu' и 'footer-menu'
    // если элемент с id 'main-menu' и 'footer-menu' существует, то копируем HTML-код главного меню в футер
    // Используем свойство innerHTML для копирования содержимого одного элемента в другой
    if (mainMenu && footerMenu) {
        footerMenu.innerHTML = mainMenu.innerHTML; // копируем HTML-код главного меню в футер
    }
    // Если элементы не найдены, выводим сообщение в консоль
    else {
        console.error('Main menu or footer menu not found'); // выводим сообщение в консоль, если элементы не найдены
    }

    const heroText = document.getElementById('hero-text'); // текст в секции hero
    const orderText = document.getElementById('order-text'); // текст в секции заказа
    // Проверяем, существует ли элемент с id 'hero-text' и 'order-text'
    // Если элемент с id 'hero-text' и 'order-text' существует, то добавляем текст в секцию hero и заказа
    if (heroText && orderText) {
        orderText.textContent = heroText.textContent;
    }
    // Если элементы не найдены, выводим сообщение в консоль
    else {
        console.error('Hero text or order text not found'); // выводим сообщение в консоль, если элементы не найдены
    }
    // Добавляем обработчик события клика на кнопку заказа
    // получаем кнопку заказа по id и добавляем обработчик события клика
    // const orderBtn = document.getElementById('orderBtn'); // получаем кнопку заказа по id
    // проверяем, существует ли кнопка заказа
    // если кнопка заказа существует, то добавляем обработчик события клика
    // если кнопка заказа не существует, то ничего не делаем
//     if (orderBtn) {
//         orderBtn.addEventListener('click', function() { // добавляем обработчик события клика на кнопку заказа
//             location.href = 'order.html'; // переход на страницу заказа
//         });
//     }

    const orderBtn = document.getElementById('orderBtn'); // кнопка заказа
    const modal = document.getElementById('modal'); // модальное окно
    const closeModal = document.getElementById('closeModal'); // кнопка закрытия модального окна

    // Добавляем обработчик события клика на кнопку "Заказать"
    if (orderBtn) {
        orderBtn.addEventListener('click', function() {
            modal.style.display = 'block'; // показываем модальное окно
        });
    }

    // Добавляем обработчик события клика на кнопку закрытия модального окна
    if (closeModal) {
        closeModal.addEventListener('click', function() {
            modal.style.display = 'none'; // скрываем модальное окно
        });
    }
    // Добавляем обработчик события клика на фон модального окна
    // Используем метод addEventListener для добавления обработчика события клика на весь документ
    window.addEventListener('click', function(event) {
        if (event.target === modal) {                         // если клик по фону
            modal.style.display = 'none';                       // скрыть модалку
    }
    });

}); // Закрываем обработчик события DOMContentLoaded