Lozya Shop — готовий статичний сайт для GitHub Pages

Файли index.html, manifest.webmanifest, icon.svg і sw.js треба розмістити в корені репозиторію GitHub. Після ввімкнення GitHub Pages сайт матиме HTTPS-посилання, відкриватиметься на телефоні та підтримуватиме встановлення на головний екран.

Instagram ще не налаштований. В index.html знайди STORE і заміни instagramUrl:'https://www.instagram.com/bonyaa_9/' на адресу профілю магазину, наприклад:
const STORE={instagramUrl:'https://www.instagram.com/yourname/'};

Замовлення поки надсилаються вручну через Instagram Direct: сайт готує текст запиту, копіює його і відкриває профіль. Каталог навмисно порожній. Сайт не приймає оплату та не зберігає заявки на сервері.
