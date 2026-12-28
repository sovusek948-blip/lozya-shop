LOZYA SHOP — налаштування магазину й панелі керівника

Публічний сайт: https://sovusek948-blip.github.io/lozya-shop/
Панель керівника: https://sovusek948-blip.github.io/lozya-shop/admin.html

ПІДКЛЮЧЕННЯ SUPABASE (потрібно один раз)
1. Створи проєкт Supabase і відкрий SQL Editor.
2. Виконай файл supabase/schema.sql.
3. У Authentication створи користувача керівника з email і паролем.
4. У SQL Editor виконай, підставивши UUID цього користувача з Authentication → Users:
   insert into public.store_managers(user_id) values ('UUID-КЕРІВНИКА');
5. Візьми Project URL та publishable/anon key у Project Settings → API Keys.
6. Впиши їх у supabase-config.js у поля url та anonKey і опублікуй оновлені файли в GitHub.
   Не додавай service_role або secret key у сайт чи GitHub.
7. Відкрий /admin.html на телефоні, увійди email і паролем. Товари та статуси заявок
   синхронізуються через Supabase. Покупцям показуються лише активні товари.

ДОДАТИ НА ГОЛОВНИЙ ЕКРАН IPHONE
Відкрий сайт у Safari → натисни «Поділитися» (квадрат зі стрілкою вгору) →
«На початковий екран» → «Додати». Іконка Lozya Shop з’явиться поруч із додатками.
Панель керівника можна зберегти окремою закладкою/іконкою, відкривши адресу /admin.html.

ЗАЯВКИ
Покупець заповнює ім’я та текст запиту. Після підключення Supabase вони зберігаються
для магазину та видимі тільки керівнику; покупець також може продовжити листування в Instagram.
