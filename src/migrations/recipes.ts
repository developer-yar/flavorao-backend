import { MigrationInterface, QueryRunner } from 'typeorm';

export class ImportRecipesFromJsonAsSQL20251030 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`-- Insert recipe 'Курица «Пикассо»'
          INSERT INTO recipes (user_id, title, slug, description, image_url, portions, time_minutes, is_draft) VALUES
          ((SELECT id FROM users WHERE surname = 'Горохова' AND name = 'Ангелина'), 'Курица «Пикассо»', 'chicken-pikasso', 'Яркое блюдо из курицы получило свое название благодаря разноцветным овощам, которые используются в его приготовлении.', '5bf17972-3d5f-4538-b488-c9c873b49428.jpg', NULL, 45, false);
          -- Ingredient: Куриная грудка (4 шт) for recipe 'Курица «Пикассо»'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count) VALUES
          ((SELECT id FROM measure_units WHERE title = 'штуки'), (SELECT id FROM recipes WHERE slug = 'chicken-pikasso'), 'Куриная грудка', 4);
          -- Ingredient: Лук (2 шт) for recipe 'Курица «Пикассо»'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count) VALUES
          ((SELECT id FROM measure_units WHERE title = 'штуки'), (SELECT id FROM recipes WHERE slug = 'chicken-pikasso'), 'Лук', 2);
          -- Ingredient: Сладкий перец (3 шт) for recipe 'Курица «Пикассо»'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count) VALUES
          ((SELECT id FROM measure_units WHERE title = 'штуки'), (SELECT id FROM recipes WHERE slug = 'chicken-pikasso'), 'Сладкий перец', 3);
          -- Ingredient: Чеснок (3 зубчика) for recipe 'Курица «Пикассо»'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count) VALUES
          ((SELECT id FROM measure_units WHERE title = 'штуки'), (SELECT id FROM recipes WHERE slug = 'chicken-pikasso'), 'Чеснок', 3);
          -- Ingredient: Помидоры (4 шт) for recipe 'Курица «Пикассо»'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count) VALUES
          ((SELECT id FROM measure_units WHERE title = 'штуки'), (SELECT id FROM recipes WHERE slug = 'chicken-pikasso'), 'Помидоры', 4);
          -- Ingredient: Овощной бульонный кубик (1 шт) for recipe 'Курица «Пикассо»'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count) VALUES
          ((SELECT id FROM measure_units WHERE title = 'штуки'), (SELECT id FROM recipes WHERE slug = 'chicken-pikasso'), 'Овощной бульонный кубик', 1);
          -- Ingredient: Сыр (100 г) for recipe 'Курица «Пикассо»'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count) VALUES
          ((SELECT id FROM measure_units WHERE title = 'граммы'), (SELECT id FROM recipes WHERE slug = 'chicken-pikasso'), 'Сыр', 100);
          -- Ingredient: Смесь итальянских трав (1 ст.л.) for recipe 'Курица «Пикассо»'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count) VALUES
          ((SELECT id FROM measure_units WHERE title = 'столовые ложки'), (SELECT id FROM recipes WHERE slug = 'chicken-pikasso'), 'Смесь итальянских трав', 1);
          -- Ingredient: Вода (200 мл) for recipe 'Курица «Пикассо»'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count) VALUES
          ((SELECT id FROM measure_units WHERE title = 'миллилитры'), (SELECT id FROM recipes WHERE slug = 'chicken-pikasso'), 'Вода', 200);
          -- Ingredient: Сливки (200 мл) for recipe 'Курица «Пикассо»'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count) VALUES
          ((SELECT id FROM measure_units WHERE title = 'миллилитры'), (SELECT id FROM recipes WHERE slug = 'chicken-pikasso'), 'Сливки', 200);
          -- Ingredient: Оливковое масло (2 ст.л.) for recipe 'Курица «Пикассо»'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count) VALUES
          ((SELECT id FROM measure_units WHERE title = 'столовые ложки'), (SELECT id FROM recipes WHERE slug = 'chicken-pikasso'), 'Оливковое масло', 2);
          -- Ingredient: Мускатный орех (1 шепотка) for recipe 'Курица «Пикассо»'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count) VALUES
          ((SELECT id FROM measure_units WHERE title = 'щепотки'), (SELECT id FROM recipes WHERE slug = 'chicken-pikasso'), 'Мускатный орех', 1);
          -- Step 1 for recipe 'Курица «Пикассо»'
          INSERT INTO steps (recipe_id, step_number, description, image_url) VALUES
          ((SELECT id FROM recipes WHERE slug = 'chicken-pikasso'), 1, 'Нарезать куриную грудку крупными кусками, посолить, поперчить и обжарить до золотистой корочки на оливковом масле.', NULL);
          -- Step 2 for recipe 'Курица «Пикассо»'
          INSERT INTO steps (recipe_id, step_number, description, image_url) VALUES
          ((SELECT id FROM recipes WHERE slug = 'chicken-pikasso'), 2, 'Добавить нарезанный лук и чеснок, обжаривать еще 3–4 минуты до мягкости лука.', NULL);
          -- Step 3 for recipe 'Курица «Пикассо»'
          INSERT INTO steps (recipe_id, step_number, description, image_url) VALUES
          ((SELECT id FROM recipes WHERE slug = 'chicken-pikasso'), 3, 'Добавить сладкий перец и помидоры, тушить 5 минут до полумягкости овощей.', NULL);
          -- Step 4 for recipe 'Курица «Пикассо»'
          INSERT INTO steps (recipe_id, step_number, description, image_url) VALUES
          ((SELECT id FROM recipes WHERE slug = 'chicken-pikasso'), 4, 'Растворить овощной бульонный кубик в воде, добавить к овощам, добавить смесь итальянских трав, соль, перец, щепотку мускатного ореха. Влить полстакана сливок, перемешать.', 'd3c24e98-0468-49b7-b2f4-4972e9cc6be6.webp');
          -- Step 5 for recipe 'Курица «Пикассо»'
          INSERT INTO steps (recipe_id, step_number, description, image_url) VALUES
          ((SELECT id FROM recipes WHERE slug = 'chicken-pikasso'), 5, 'Варить соус 5 минут на медленном огне. Залить им курицу с овощами. Закрыть фольгой, отправить в духовку при температуре 200 градусов на 30 минут.', '05ebe65e-02c8-4365-8325-f1e3304c8ff9.webp');
          -- Step 6 for recipe 'Курица «Пикассо»'
          INSERT INTO steps (recipe_id, step_number, description, image_url) VALUES
          ((SELECT id FROM recipes WHERE slug = 'chicken-pikasso'), 6, 'Достать, посыпать натертым на терке сыром, поместить курицу обратно в духовку, но уже без фольги, еще на 15 минут, пока сыр не расплавится.', 'a9a48c73-eaa7-4e0e-88cf-7d8739f51693.webp');
          -- Nutrition for recipe 'Курица «Пикассо»'
          INSERT INTO nutrition_values (recipe_id, proteins, fats, carbohydrates) VALUES
          ((SELECT id FROM recipes WHERE slug = 'chicken-pikasso'), 25.0, 15.0, 5.0);
          -- Link recipe 'Курица «Пикассо» to subcategory 'vegetables''
          INSERT INTO subcategories_recipes (subcategory_id, recipe_id) VALUES
          ((SELECT id FROM subcategories WHERE slug = 'vegetables'), (SELECT id FROM recipes WHERE slug = 'chicken-pikasso'));

          -- Insert recipe 'Салат овощной'
          INSERT INTO recipes (user_id, title, slug, description, image_url, portions, time_minutes, is_draft) VALUES
          ((SELECT id FROM users WHERE surname = 'Андреев' AND name = 'Никита'), 'Салат овощной', 'vegetable-salad', 'Легкий и свежий овощной салат с сезонными овощами и нежной заправкой.', NULL, NULL, 15, false);
          -- Ingredient: Помидоры (2 шт) for recipe 'Салат овощной'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count) VALUES
          ((SELECT id FROM measure_units WHERE title = 'штуки'), (SELECT id FROM recipes WHERE slug = 'vegetable-salad'), 'Помидоры', 2);
          -- Ingredient: Огурцы (2 шт) for recipe 'Салат овощной'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count) VALUES
          ((SELECT id FROM measure_units WHERE title = 'штуки'), (SELECT id FROM recipes WHERE slug = 'vegetable-salad'), 'Огурцы', 2);
          -- Ingredient: Листья салата (1 пучка) for recipe 'Салат овощной'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count) VALUES
          ((SELECT id FROM measure_units WHERE title = 'пучки'), (SELECT id FROM recipes WHERE slug = 'vegetable-salad'), 'Листья салата', 1);
          -- Ingredient: Оливковое масло (1 ст.л.) for recipe 'Салат овощной'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count) VALUES
          ((SELECT id FROM measure_units WHERE title = 'столовые ложки'), (SELECT id FROM recipes WHERE slug = 'vegetable-salad'), 'Оливковое масло', 1);
          -- Ingredient: Соль (щепотка) for recipe 'Салат овощной'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count) VALUES
          ((SELECT id FROM measure_units WHERE title = 'щепотки'), (SELECT id FROM recipes WHERE slug = 'vegetable-salad'), 'Соль', 1);
          -- Step 1 for recipe 'Салат овощной'
          INSERT INTO steps (recipe_id, step_number, description, image_url) VALUES
          ((SELECT id FROM recipes WHERE slug = 'vegetable-salad'), 1, 'Нарезать помидоры и огурцы, выложить на листья салата.', NULL);
          -- Step 2 for recipe 'Салат овощной'
          INSERT INTO steps (recipe_id, step_number, description, image_url) VALUES
          ((SELECT id FROM recipes WHERE slug = 'vegetable-salad'), 2, 'Полить оливковым маслом, посолить по вкусу и аккуратно перемешать.', NULL);
          -- Nutrition for recipe 'Салат овощной'
          INSERT INTO nutrition_values (recipe_id, proteins, fats, carbohydrates) VALUES
          ((SELECT id FROM recipes WHERE slug = 'vegetable-salad'), 3.0, 5.0, 8.0);
          -- Link recipe 'Салат овощной to subcategory 'vegetables-salads''
          INSERT INTO subcategories_recipes (subcategory_id, recipe_id) VALUES
          ((SELECT id FROM subcategories WHERE slug = 'vegetables-salads'), (SELECT id FROM recipes WHERE slug = 'vegetable-salad'));

          -- Insert recipe 'Классический борщ'
          INSERT INTO recipes (user_id, title, slug, description, image_url, portions, time_minutes, is_draft) VALUES
          ((SELECT id FROM users WHERE surname = 'Владимиров' AND name = 'Влад'), 'Классический борщ', 'classic-borscht', 'Классический насыщенный борщ с мясом и свеклой, подается со сметаной.', NULL, NULL, 90, false);
          -- Ingredient: Говядина (500 г) for recipe 'Классический борщ'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count) VALUES
          ((SELECT id FROM measure_units WHERE title = 'граммы'), (SELECT id FROM recipes WHERE slug = 'classic-borscht'), 'Говядина', 500);
          -- Ingredient: Свекла (3 шт) for recipe 'Классический борщ'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count) VALUES
          ((SELECT id FROM measure_units WHERE title = 'штуки'), (SELECT id FROM recipes WHERE slug = 'classic-borscht'), 'Свекла', 3);
          -- Ingredient: Капуста (300 г) for recipe 'Классический борщ'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count) VALUES
          ((SELECT id FROM measure_units WHERE title = 'граммы'), (SELECT id FROM recipes WHERE slug = 'classic-borscht'), 'Капуста', 300);
          -- Ingredient: Морковь (2 шт) for recipe 'Классический борщ'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count) VALUES
          ((SELECT id FROM measure_units WHERE title = 'штуки'), (SELECT id FROM recipes WHERE slug = 'classic-borscht'), 'Морковь', 2);
          -- Step 1 for recipe 'Классический борщ'
          INSERT INTO steps (recipe_id, step_number, description, image_url) VALUES
          ((SELECT id FROM recipes WHERE slug = 'classic-borscht'), 1, 'Отварить говядину до готовности, вынуть мясо и нарезать.', NULL);
          -- Step 2 for recipe 'Классический борщ'
          INSERT INTO steps (recipe_id, step_number, description, image_url) VALUES
          ((SELECT id FROM recipes WHERE slug = 'classic-borscht'), 2, 'Обжарить свеклу и морковь, добавить к бульону вместе с капустой, потушить до мягкости.', NULL);
          -- Nutrition for recipe 'Классический борщ'
          INSERT INTO nutrition_values (recipe_id, proteins, fats, carbohydrates) VALUES
          ((SELECT id FROM recipes WHERE slug = 'classic-borscht'), 8.0, 6.0, 12.0);
          -- Link recipe 'Классический борщ to subcategory 'meat-soups''
          INSERT INTO subcategories_recipes (subcategory_id, recipe_id) VALUES
          ((SELECT id FROM subcategories WHERE slug = 'meat-soups'), (SELECT id FROM recipes WHERE slug = 'classic-borscht'));

          -- Insert recipe 'Шашлык из свинины'
          INSERT INTO recipes (user_id, title, slug, description, image_url, portions, time_minutes, is_draft) VALUES
          ((SELECT id FROM users WHERE surname = 'Петров' AND name = 'Сергей'), 'Шашлык из свинины', 'pork-kebab', 'Сочный шашлык из свинины, маринованный и приготовленный на открытом огне.', NULL, NULL, 120, false);
          -- Ingredient: Свинина (1000 г) for recipe 'Шашлык из свинины'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count) VALUES
          ((SELECT id FROM measure_units WHERE title = 'граммы'), (SELECT id FROM recipes WHERE slug = 'pork-kebab'), 'Свинина', 1000);
          -- Ingredient: Лук (3 шт) for recipe 'Шашлык из свинины'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count) VALUES
          ((SELECT id FROM measure_units WHERE title = 'штуки'), (SELECT id FROM recipes WHERE slug = 'pork-kebab'), 'Лук', 3);
          -- Ingredient: Уксус (2 ст.л.) for recipe 'Шашлык из свинины'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count) VALUES
          ((SELECT id FROM measure_units WHERE title = 'столовые ложки'), (SELECT id FROM recipes WHERE slug = 'pork-kebab'), 'Уксус', 2);
          -- Step 1 for recipe 'Шашлык из свинины'
          INSERT INTO steps (recipe_id, step_number, description, image_url) VALUES
          ((SELECT id FROM recipes WHERE slug = 'pork-kebab'), 1, 'Нарезать свинину кубиками, замариновать в луке, уксусе и специях минимум на 4 часа.', NULL);
          -- Step 2 for recipe 'Шашлык из свинины'
          INSERT INTO steps (recipe_id, step_number, description, image_url) VALUES
          ((SELECT id FROM recipes WHERE slug = 'pork-kebab'), 2, 'Нанизать на шампуры и готовить на углях, периодически переворачивая.', NULL);
          -- Nutrition for recipe 'Шашлык из свинины'
          INSERT INTO nutrition_values (recipe_id, proteins, fats, carbohydrates) VALUES
          ((SELECT id FROM recipes WHERE slug = 'pork-kebab'), 25.0, 20.0, 5.0);
          -- Link recipe 'Шашлык из свинины to subcategory 'grilled-pork''
          INSERT INTO subcategories_recipes (subcategory_id, recipe_id) VALUES
          ((SELECT id FROM subcategories WHERE slug = 'grilled-pork'), (SELECT id FROM recipes WHERE slug = 'pork-kebab'));

          -- Insert recipe 'Пицца Маргарита'
          INSERT INTO recipes (user_id, title, slug, description, image_url, portions, time_minutes, is_draft) VALUES
          ((SELECT id FROM users WHERE surname = 'Романова' AND name = 'Екатерина'), 'Пицца Маргарита', 'margherita-pizza', 'Классическая пицца Маргарита с томатным соусом и моцареллой.', NULL, NULL, 30, false);
          -- Ingredient: Тесто (1 шт) for recipe 'Пицца Маргарита'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count) VALUES
          ((SELECT id FROM measure_units WHERE title = 'штуки'), (SELECT id FROM recipes WHERE slug = 'margherita-pizza'), 'Тесто', 1);
          -- Ingredient: Томатный соус (150 г) for recipe 'Пицца Маргарита'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count) VALUES
          ((SELECT id FROM measure_units WHERE title = 'граммы'), (SELECT id FROM recipes WHERE slug = 'margherita-pizza'), 'Томатный соус', 150);
          -- Ingredient: Моцарелла (150 г) for recipe 'Пицца Маргарита'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count) VALUES
          ((SELECT id FROM measure_units WHERE title = 'граммы'), (SELECT id FROM recipes WHERE slug = 'margherita-pizza'), 'Моцарелла', 150);
          -- Step 1 for recipe 'Пицца Маргарита'
          INSERT INTO steps (recipe_id, step_number, description, image_url) VALUES
          ((SELECT id FROM recipes WHERE slug = 'margherita-pizza'), 1, 'Раскатать тесто до нужного диаметра, смазать томатным соусом.', NULL);
          -- Step 2 for recipe 'Пицца Маргарита'
          INSERT INTO steps (recipe_id, step_number, description, image_url) VALUES
          ((SELECT id FROM recipes WHERE slug = 'margherita-pizza'), 2, 'Выложить моцареллу и запекать в разогретой духовке до готовности корки.', NULL);
          -- Nutrition for recipe 'Пицца Маргарита'
          INSERT INTO nutrition_values (recipe_id, proteins, fats, carbohydrates) VALUES
          ((SELECT id FROM recipes WHERE slug = 'margherita-pizza'), 10.0, 12.0, 50.0);
          -- Link recipe 'Пицца Маргарита to subcategory 'pizza''
          INSERT INTO subcategories_recipes (subcategory_id, recipe_id) VALUES
          ((SELECT id FROM subcategories WHERE slug = 'pizza'), (SELECT id FROM recipes WHERE slug = 'margherita-pizza'));

          -- Insert recipe 'Тирамису'
          INSERT INTO recipes (user_id, title, slug, description, image_url, portions, time_minutes, is_draft) VALUES
          ((SELECT id FROM users WHERE surname = 'Иванов' AND name = 'Дмитрий'), 'Тирамису', 'tiramisu', 'Легкий итальянский десерт на основе сыра маскарпоне и пропитанных кофе бисквитов.', NULL, NULL, 240, false);
          -- Ingredient: Маскарпоне (250 г) for recipe 'Тирамису'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count) VALUES
          ((SELECT id FROM measure_units WHERE title = 'граммы'), (SELECT id FROM recipes WHERE slug = 'tiramisu'), 'Маскарпоне', 250);
          -- Ingredient: Печенье савоярди (200 г) for recipe 'Тирамису'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count) VALUES
          ((SELECT id FROM measure_units WHERE title = 'граммы'), (SELECT id FROM recipes WHERE slug = 'tiramisu'), 'Печенье савоярди', 200);
          -- Ingredient: Кофе (200 мл) for recipe 'Тирамису'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count) VALUES
          ((SELECT id FROM measure_units WHERE title = 'миллилитры'), (SELECT id FROM recipes WHERE slug = 'tiramisu'), 'Кофе', 200);
          -- Step 1 for recipe 'Тирамису'
          INSERT INTO steps (recipe_id, step_number, description, image_url) VALUES
          ((SELECT id FROM recipes WHERE slug = 'tiramisu'), 1, 'Приготовить крепкий кофе и остудить, окунуть печенье в кофе и выкладывать слоями с маскарпоне.', NULL);
          -- Nutrition for recipe 'Тирамису'
          INSERT INTO nutrition_values (recipe_id, proteins, fats, carbohydrates) VALUES
          ((SELECT id FROM recipes WHERE slug = 'tiramisu'), 4.0, 15.0, 40.0);
          -- Link recipe 'Тирамису to subcategory 'pies''
          INSERT INTO subcategories_recipes (subcategory_id, recipe_id) VALUES
          ((SELECT id FROM subcategories WHERE slug = 'pies'), (SELECT id FROM recipes WHERE slug = 'tiramisu'));

          -- Insert recipe 'Гречневая каша с грибами'
          INSERT INTO recipes (user_id, title, slug, description, image_url, portions, time_minutes, is_draft) VALUES
          ((SELECT id FROM users WHERE surname = 'Смирнова' AND name = 'Елена'), 'Гречневая каша с грибами', 'buckwheat-with-mushrooms', 'Сытная и простая гречневая каша с обжаренными грибами и луком.', NULL, NULL, 35, false);
          -- Ingredient: Гречка (200 г) for recipe 'Гречневая каша с грибами'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count) VALUES
          ((SELECT id FROM measure_units WHERE title = 'граммы'), (SELECT id FROM recipes WHERE slug = 'buckwheat-with-mushrooms'), 'Гречка', 200);
          -- Ingredient: Грибы (200 г) for recipe 'Гречневая каша с грибами'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count) VALUES
          ((SELECT id FROM measure_units WHERE title = 'граммы'), (SELECT id FROM recipes WHERE slug = 'buckwheat-with-mushrooms'), 'Грибы', 200);
          -- Step 1 for recipe 'Гречневая каша с грибами'
          INSERT INTO steps (recipe_id, step_number, description, image_url) VALUES
          ((SELECT id FROM recipes WHERE slug = 'buckwheat-with-mushrooms'), 1, 'Промыть гречку, отварить до готовности.', NULL);
          -- Step 2 for recipe 'Гречневая каша с грибами'
          INSERT INTO steps (recipe_id, step_number, description, image_url) VALUES
          ((SELECT id FROM recipes WHERE slug = 'buckwheat-with-mushrooms'), 2, 'Обжарить грибы с луком и перемешать с кашей перед подачей.', NULL);
          -- Nutrition for recipe 'Гречневая каша с грибами'
          INSERT INTO nutrition_values (recipe_id, proteins, fats, carbohydrates) VALUES
          ((SELECT id FROM recipes WHERE slug = 'buckwheat-with-mushrooms'), 10.0, 8.0, 40.0);
          -- Link recipe 'Гречневая каша с грибами to subcategory 'flour-side-dishes''
          INSERT INTO subcategories_recipes (subcategory_id, recipe_id) VALUES
          ((SELECT id FROM subcategories WHERE slug = 'flour-side-dishes'), (SELECT id FROM recipes WHERE slug = 'buckwheat-with-mushrooms'));

          -- Insert recipe 'Сырники домашние'
          INSERT INTO recipes (user_id, title, slug, description, image_url, portions, time_minutes, is_draft) VALUES
          ((SELECT id FROM users WHERE surname = 'Кириллова' AND name = 'Оксана'), 'Сырники домашние', 'cottage-cheese-pancakes', 'Нежные сырники из творога с золотистой корочкой.', NULL, NULL, 25, false);
          -- Ingredient: Творог (400 г) for recipe 'Сырники домашние'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count) VALUES
          ((SELECT id FROM measure_units WHERE title = 'граммы'), (SELECT id FROM recipes WHERE slug = 'cottage-cheese-pancakes'), 'Творог', 400);
          -- Ingredient: Яйцо (1 шт) for recipe 'Сырники домашние'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count) VALUES
          ((SELECT id FROM measure_units WHERE title = 'штуки'), (SELECT id FROM recipes WHERE slug = 'cottage-cheese-pancakes'), 'Яйцо', 1);
          -- Step 1 for recipe 'Сырники домашние'
          INSERT INTO steps (recipe_id, step_number, description, image_url) VALUES
          ((SELECT id FROM recipes WHERE slug = 'cottage-cheese-pancakes'), 1, 'Смешать творог с яйцом и небольшим количеством муки, сформировать котлетки.', NULL);
          -- Step 2 for recipe 'Сырники домашние'
          INSERT INTO steps (recipe_id, step_number, description, image_url) VALUES
          ((SELECT id FROM recipes WHERE slug = 'cottage-cheese-pancakes'), 2, 'Обжаривать на сковороде с маслом до румяной корочки с двух сторон.', NULL);
          -- Nutrition for recipe 'Сырники домашние'
          INSERT INTO nutrition_values (recipe_id, proteins, fats, carbohydrates) VALUES
          ((SELECT id FROM recipes WHERE slug = 'cottage-cheese-pancakes'), 8.0, 10.0, 25.0);
          -- Link recipe 'Сырники домашние to subcategory 'cottage-cheese-pancakes''
          INSERT INTO subcategories_recipes (subcategory_id, recipe_id) VALUES
          ((SELECT id FROM subcategories WHERE slug = 'cottage-cheese-pancakes'), (SELECT id FROM recipes WHERE slug = 'cottage-cheese-pancakes'));

          -- Insert recipe 'Овощи на грилле'
          INSERT INTO recipes (user_id, title, slug, description, image_url, portions, time_minutes, is_draft) VALUES
          ((SELECT id FROM users WHERE surname = 'Александров' AND name = 'Алексей'), 'Овощи на грилле', 'grilled-vegetables', 'Простое и полезное блюдо — овощи, приготовленные на гриле до лёгкой карамелизации.', NULL, NULL, 20, false);
          -- Ingredient: Баклажан (2 шт) for recipe 'Овощи на грилле'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count) VALUES
          ((SELECT id FROM measure_units WHERE title = 'штуки'), (SELECT id FROM recipes WHERE slug = 'grilled-vegetables'), 'Баклажан', 2);
          -- Ingredient: Кабачок (2 шт) for recipe 'Овощи на грилле'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count) VALUES
          ((SELECT id FROM measure_units WHERE title = 'штуки'), (SELECT id FROM recipes WHERE slug = 'grilled-vegetables'), 'Кабачок', 2);
          -- Ingredient: Помидоры (3 шт) for recipe 'Овощи на грилле'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count) VALUES
          ((SELECT id FROM measure_units WHERE title = 'штуки'), (SELECT id FROM recipes WHERE slug = 'grilled-vegetables'), 'Помидоры', 3);
          -- Step 1 for recipe 'Овощи на грилле'
          INSERT INTO steps (recipe_id, step_number, description, image_url) VALUES
          ((SELECT id FROM recipes WHERE slug = 'grilled-vegetables'), 1, 'Нарезать овощи пластинами, сбрызнуть маслом и слегка посолить.', NULL);
          -- Step 2 for recipe 'Овощи на грилле'
          INSERT INTO steps (recipe_id, step_number, description, image_url) VALUES
          ((SELECT id FROM recipes WHERE slug = 'grilled-vegetables'), 2, 'Поместить на гриль и готовить до появления румяных полос и мягкости.', NULL);
          -- Nutrition for recipe 'Овощи на грилле'
          INSERT INTO nutrition_values (recipe_id, proteins, fats, carbohydrates) VALUES
          ((SELECT id FROM recipes WHERE slug = 'grilled-vegetables'), 6.0, 8.0, 10.0);
          -- Link recipe 'Овощи на грилле to subcategory 'grilled-vegetables''
          INSERT INTO subcategories_recipes (subcategory_id, recipe_id) VALUES
          ((SELECT id FROM subcategories WHERE slug = 'grilled-vegetables'), (SELECT id FROM recipes WHERE slug = 'grilled-vegetables'));

          -- Insert recipe 'Куриные крылышки'
          INSERT INTO recipes (user_id, title, slug, description, image_url, portions, time_minutes, is_draft) VALUES
          ((SELECT id FROM users WHERE surname = 'Васильева' AND name = 'Марина'), 'Куриные крылышки', 'chicken-wings', 'Хрустящие куриные крылышки с пикантным соусом — отличная закуска.', NULL, NULL, 40, false);
          -- Ingredient: Куриные крылышки (12 шт) for recipe 'Куриные крылышки'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count) VALUES
          ((SELECT id FROM measure_units WHERE title = 'штуки'), (SELECT id FROM recipes WHERE slug = 'chicken-wings'), 'Куриные крылышки', 12);
          -- Ingredient: Соль (1 щепотка) for recipe 'Куриные крылышки'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count) VALUES
          ((SELECT id FROM measure_units WHERE title = 'щепотки'), (SELECT id FROM recipes WHERE slug = 'chicken-wings'), 'Соль', 1);
          -- Step 1 for recipe 'Куриные крылышки'
          INSERT INTO steps (recipe_id, step_number, description, image_url) VALUES
          ((SELECT id FROM recipes WHERE slug = 'chicken-wings'), 1, 'Приправить крылышки солью и специями, запечь или обжарить до готовности.', NULL);
          -- Nutrition for recipe 'Куриные крылышки'
          INSERT INTO nutrition_values (recipe_id, proteins, fats, carbohydrates) VALUES
          ((SELECT id FROM recipes WHERE slug = 'chicken-wings'), 25.0, 20.0, 5.0);
          -- Link recipe 'Куриные крылышки to subcategory 'meat''
          INSERT INTO subcategories_recipes (subcategory_id, recipe_id) VALUES
          ((SELECT id FROM subcategories WHERE slug = 'meat'), (SELECT id FROM recipes WHERE slug = 'chicken-wings'));

          -- Insert recipe 'Салат Оливье'
          INSERT INTO recipes (user_id, title, slug, description, image_url, portions, time_minutes, is_draft) VALUES
          ((SELECT id FROM users WHERE surname = 'Козлова' AND name = 'Ирина'), 'Салат Оливье', 'olivier-salad', 'Классический салат Оливье с варёными овощами, колбасой и майонезом.', NULL, 6, 30, false);
          -- Ingredients for 'Салат Оливье'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count) VALUES
          ((SELECT id FROM measure_units WHERE title = 'граммы'), (SELECT id FROM recipes WHERE slug = 'olivier-salad'), 'Картофель (варёный)', 400);
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count) VALUES
          ((SELECT id FROM measure_units WHERE title = 'граммы'), (SELECT id FROM recipes WHERE slug = 'olivier-salad'), 'Морковь (варёная)', 150);
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count) VALUES
          ((SELECT id FROM measure_units WHERE title = 'штуки'), (SELECT id FROM recipes WHERE slug = 'olivier-salad'), 'Яйца (варёные)', 4);
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count) VALUES
          ((SELECT id FROM measure_units WHERE title = 'граммы'), (SELECT id FROM recipes WHERE slug = 'olivier-salad'), 'Колбаса варёная', 200);
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count) VALUES
          ((SELECT id FROM measure_units WHERE title = 'граммы'), (SELECT id FROM recipes WHERE slug = 'olivier-salad'), 'Маринованные огурцы', 100);
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count) VALUES
          ((SELECT id FROM measure_units WHERE title = 'столовые ложки'), (SELECT id FROM recipes WHERE slug = 'olivier-salad'), 'Майонез', 4);
          -- Steps for 'Салат Оливье'
          INSERT INTO steps (recipe_id, step_number, description, image_url) VALUES
          ((SELECT id FROM recipes WHERE slug = 'olivier-salad'), 1, 'Нарезать все ингредиенты кубиками.', NULL);
          INSERT INTO steps (recipe_id, step_number, description, image_url) VALUES
          ((SELECT id FROM recipes WHERE slug = 'olivier-salad'), 2, 'Смешать с майонезом, посолить по вкусу и охладить перед подачей.', NULL);
          -- Nutrition for 'Салат Оливье'
          INSERT INTO nutrition_values (recipe_id, proteins, fats, carbohydrates) VALUES
          ((SELECT id FROM recipes WHERE slug = 'olivier-salad'), 10.0, 30.0, 20.0);
          -- Link to subcategory 'vegetable-salads'
          INSERT INTO subcategories_recipes (subcategory_id, recipe_id) VALUES
          ((SELECT id FROM subcategories WHERE slug = 'vegetables-salads'), (SELECT id FROM recipes WHERE slug = 'olivier-salad'));

          -- Insert recipe 'Бефстроганов'
          INSERT INTO recipes (user_id, title, slug, description, image_url, portions, time_minutes, is_draft) VALUES
          ((SELECT id FROM users WHERE surname = 'Николаев' AND name = 'Андрей'), 'Бефстроганов', 'beef-stroganoff', 'Классическое блюдо из говядины в сливочном соусе с луком и грибами.', NULL, 4, 40, false);
          -- Ingredients for 'Бефстроганов'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count) VALUES
          ((SELECT id FROM measure_units WHERE title = 'граммы'), (SELECT id FROM recipes WHERE slug = 'beef-stroganoff'), 'Говядина (филе)', 500);
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count) VALUES
          ((SELECT id FROM measure_units WHERE title = 'штуки'), (SELECT id FROM recipes WHERE slug = 'beef-stroganoff'), 'Лук', 1);
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count) VALUES
          ((SELECT id FROM measure_units WHERE title = 'граммы'), (SELECT id FROM recipes WHERE slug = 'beef-stroganoff'), 'Грибы', 200);
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count) VALUES
          ((SELECT id FROM measure_units WHERE title = 'миллилитры'), (SELECT id FROM recipes WHERE slug = 'beef-stroganoff'), 'Сливки 20%', 200);
          -- Steps for 'Бефстроганов'
          INSERT INTO steps (recipe_id, step_number, description, image_url) VALUES
          ((SELECT id FROM recipes WHERE slug = 'beef-stroganoff'), 1, 'Нарезать говядину тонкими полосками, обжарить на сильном огне и отложить.', NULL);
          INSERT INTO steps (recipe_id, step_number, description, image_url) VALUES
          ((SELECT id FROM recipes WHERE slug = 'beef-stroganoff'), 2, 'Обжарить лук и грибы, вернуть мясо, добавить сливки и тушить до готовности.', NULL);
          -- Nutrition for 'Бефстроганов'
          INSERT INTO nutrition_values (recipe_id, proteins, fats, carbohydrates) VALUES
          ((SELECT id FROM recipes WHERE slug = 'beef-stroganoff'), 28.0, 22.0, 8.0);
          -- Link to subcategory 'meat'
          INSERT INTO subcategories_recipes (subcategory_id, recipe_id) VALUES
          ((SELECT id FROM subcategories WHERE slug = 'meat'), (SELECT id FROM recipes WHERE slug = 'beef-stroganoff'));

          -- Insert recipe 'Лазанья'
          INSERT INTO recipes (user_id, title, slug, description, image_url, portions, time_minutes, is_draft) VALUES
          ((SELECT id FROM users WHERE surname = 'Малышев' AND name = 'Игорь'), 'Лазанья', 'lasagna', 'Слойная итальянская запеканка с мясным соусом и сыром.', NULL, 8, 90, false);
          -- Ingredients for 'Лазанья'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count) VALUES
          ((SELECT id FROM measure_units WHERE title = 'штуки'), (SELECT id FROM recipes WHERE slug = 'lasagna'), 'Листы лазаньи', 12);
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count) VALUES
          ((SELECT id FROM measure_units WHERE title = 'граммы'), (SELECT id FROM recipes WHERE slug = 'lasagna'), 'Фарш говяжий', 500);
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count) VALUES
          ((SELECT id FROM measure_units WHERE title = 'граммы'), (SELECT id FROM recipes WHERE slug = 'lasagna'), 'Томатный соус', 400);
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count) VALUES
          ((SELECT id FROM measure_units WHERE title = 'граммы'), (SELECT id FROM recipes WHERE slug = 'lasagna'), 'Моцарелла', 300);
          -- Steps for 'Лазанья'
          INSERT INTO steps (recipe_id, step_number, description, image_url) VALUES
          ((SELECT id FROM recipes WHERE slug = 'lasagna'), 1, 'Приготовить мясный соус: обжарить фарш, добавить томатный соус и тушить.', NULL);
          INSERT INTO steps (recipe_id, step_number, description, image_url) VALUES
          ((SELECT id FROM recipes WHERE slug = 'lasagna'), 2, 'Собирать слоями: листы лазаньи — соус — сыр. Запекать 35–40 минут.', NULL);
          -- Nutrition for 'Лазанья'
          INSERT INTO nutrition_values (recipe_id, proteins, fats, carbohydrates) VALUES
          ((SELECT id FROM recipes WHERE slug = 'lasagna'), 20.0, 25.0, 45.0);
          -- Link to subcategory 'baked-dishes'
          INSERT INTO subcategories_recipes (subcategory_id, recipe_id) VALUES
          ((SELECT id FROM subcategories WHERE slug = 'baked-dishes'), (SELECT id FROM recipes WHERE slug = 'lasagna'));

          -- Insert recipe 'Хачапури по-аджарски'
          INSERT INTO recipes (user_id, title, slug, description, image_url, portions, time_minutes, is_draft) VALUES
          ((SELECT id FROM users WHERE surname = 'Богданова' AND name = 'Ольга'), 'Хачапури по-аджарски', 'adjarian-khachapuri', 'Грузинское тесто с большим количеством сыра и яйцом в центре.', NULL, 4, 60, false);
          -- Ingredients for 'Хачапури по-аджарски'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count) VALUES
          ((SELECT id FROM measure_units WHERE title = 'штуки'), (SELECT id FROM recipes WHERE slug = 'adjarian-khachapuri'), 'Хачапури (порций)', 4);
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count) VALUES
          ((SELECT id FROM measure_units WHERE title = 'граммы'), (SELECT id FROM recipes WHERE slug = 'adjarian-khachapuri'), 'Сыр сулугуни', 500);
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count) VALUES
          ((SELECT id FROM measure_units WHERE title = 'штуки'), (SELECT id FROM recipes WHERE slug = 'adjarian-khachapuri'), 'Яйца', 4);
          -- Steps for 'Хачапури по-аджарски'
          INSERT INTO steps (recipe_id, step_number, description, image_url) VALUES
          ((SELECT id FROM recipes WHERE slug = 'adjarian-khachapuri'), 1, 'Приготовить тесто, сформировать лодочки, наполнить тёртым сыром и выпекать.', NULL);
          INSERT INTO steps (recipe_id, step_number, description, image_url) VALUES
          ((SELECT id FROM recipes WHERE slug = 'adjarian-khachapuri'), 2, 'В конце запекания вбить яйцо в центр и выпекать до готовности белка.', NULL);
          -- Nutrition for 'Хачапури по-аджарски'
          INSERT INTO nutrition_values (recipe_id, proteins, fats, carbohydrates) VALUES
          ((SELECT id FROM recipes WHERE slug = 'adjarian-khachapuri'), 18.0, 35.0, 40.0);
          -- Link to subcategory 'baked-dishes'
          INSERT INTO subcategories_recipes (subcategory_id, recipe_id) VALUES
          ((SELECT id FROM subcategories WHERE slug = 'baked-dishes'), (SELECT id FROM recipes WHERE slug = 'adjarian-khachapuri'));

          -- Insert recipe 'Драники картофельные'
          INSERT INTO recipes (user_id, title, slug, description, image_url, portions, time_minutes, is_draft) VALUES
          ((SELECT id FROM users WHERE surname = 'Федоров' AND name = 'Максим'), 'Драники картофельные', 'potato-pancakes', 'Хрустящие драники из тёртого картофеля, подаются со сметаной.', NULL, 4, 30, false);
          -- Ingredients for 'Драники картофельные'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count) VALUES
          ((SELECT id FROM measure_units WHERE title = 'граммы'), (SELECT id FROM recipes WHERE slug = 'potato-pancakes'), 'Картофель', 800);
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count) VALUES
          ((SELECT id FROM measure_units WHERE title = 'штуки'), (SELECT id FROM recipes WHERE slug = 'potato-pancakes'), 'Яйцо', 1);
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count) VALUES
          ((SELECT id FROM measure_units WHERE title = 'столовые ложки'), (SELECT id FROM recipes WHERE slug = 'potato-pancakes'), 'Мука', 2);
          -- Steps for 'Драники картофельные'
          INSERT INTO steps (recipe_id, step_number, description, image_url) VALUES
          ((SELECT id FROM recipes WHERE slug = 'potato-pancakes'), 1, 'Натереть картофель, отжать лишнюю влагу, добавить яйцо и муку, сформировать котлеты.', NULL);
          INSERT INTO steps (recipe_id, step_number, description, image_url) VALUES
          ((SELECT id FROM recipes WHERE slug = 'potato-pancakes'), 2, 'Обжарить на растительном масле до золотистого цвета с обеих сторон.', NULL);
          -- Nutrition for 'Драники картофельные'
          INSERT INTO nutrition_values (recipe_id, proteins, fats, carbohydrates) VALUES
          ((SELECT id FROM recipes WHERE slug = 'potato-pancakes'), 6.0, 18.0, 45.0);
          -- Link to subcategory 'side-dishes'
          INSERT INTO subcategories_recipes (subcategory_id, recipe_id) VALUES
          ((SELECT id FROM subcategories WHERE slug = 'side-dishes'), (SELECT id FROM recipes WHERE slug = 'potato-pancakes'));

          -- Insert recipe 'Форель запечённая с лимоном'
          INSERT INTO recipes (user_id, title, slug, description, image_url, portions, time_minutes, is_draft) VALUES
          ((SELECT id FROM users WHERE surname = 'Громов' AND name = 'Павел'), 'Форель запечённая с лимоном', 'baked-trout-with-lemon', 'Нежная форель, запечённая с лимоном и травами — легкое и диетическое блюдо.', NULL, 4, 25, false);
          -- Ingredients for 'Форель запечённая с лимоном'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count) VALUES
          ((SELECT id FROM measure_units WHERE title = 'граммы'), (SELECT id FROM recipes WHERE slug = 'baked-trout-with-lemon'), 'Форель (целая)', 800);
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count) VALUES
          ((SELECT id FROM measure_units WHERE title = 'штуки'), (SELECT id FROM recipes WHERE slug = 'baked-trout-with-lemon'), 'Лимон', 1);
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count) VALUES
          ((SELECT id FROM measure_units WHERE title = 'столовые ложки'), (SELECT id FROM recipes WHERE slug = 'baked-trout-with-lemon'), 'Оливковое масло', 1);
          -- Steps for 'Форель запечённая с лимоном'
          INSERT INTO steps (recipe_id, step_number, description, image_url) VALUES
          ((SELECT id FROM recipes WHERE slug = 'baked-trout-with-lemon'), 1, 'Натереть рыбу солью и перцем, положить в брюшко дольки лимона и травы, смазать маслом.', NULL);
          INSERT INTO steps (recipe_id, step_number, description, image_url) VALUES
          ((SELECT id FROM recipes WHERE slug = 'baked-trout-with-lemon'), 2, 'Запекать в духовке при 180°C ~20 минут до готовности.', NULL);
          -- Nutrition for 'Форель запечённая с лимоном'
          INSERT INTO nutrition_values (recipe_id, proteins, fats, carbohydrates) VALUES
          ((SELECT id FROM recipes WHERE slug = 'baked-trout-with-lemon'), 30.0, 12.0, 1.0);
          -- Link to subcategory 'fish-dishes'
          INSERT INTO subcategories_recipes (subcategory_id, recipe_id) VALUES
          ((SELECT id FROM subcategories WHERE slug = 'fish-dishes'), (SELECT id FROM recipes WHERE slug = 'baked-trout-with-lemon'));

          -- Insert recipe 'Шоколадный торт'
          INSERT INTO recipes (user_id, title, slug, description, image_url, portions, time_minutes, is_draft) VALUES
          ((SELECT id FROM users WHERE surname = 'Соловьёв' AND name = 'Роман'), 'Шоколадный торт', 'chocolate-cake', 'Насыщенный шоколадный торт с шоколадным кремом — праздничный десерт.', NULL, 10, 120, false);
          -- Ingredients for 'Шоколадный торт'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count) VALUES
          ((SELECT id FROM measure_units WHERE title = 'граммы'), (SELECT id FROM recipes WHERE slug = 'chocolate-cake'), 'Мука', 250);
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count) VALUES
          ((SELECT id FROM measure_units WHERE title = 'граммы'), (SELECT id FROM recipes WHERE slug = 'chocolate-cake'), 'Какао-порошок', 50);
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count) VALUES
          ((SELECT id FROM measure_units WHERE title = 'граммы'), (SELECT id FROM recipes WHERE slug = 'chocolate-cake'), 'Сахар', 200);
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count) VALUES
          ((SELECT id FROM measure_units WHERE title = 'штуки'), (SELECT id FROM recipes WHERE slug = 'chocolate-cake'), 'Яйца', 3);
          -- Steps for 'Шоколадный торт'
          INSERT INTO steps (recipe_id, step_number, description, image_url) VALUES
          ((SELECT id FROM recipes WHERE slug = 'chocolate-cake'), 1, 'Приготовить тесто, выпечь коржи и остудить.', NULL);
          INSERT INTO steps (recipe_id, step_number, description, image_url) VALUES
          ((SELECT id FROM recipes WHERE slug = 'chocolate-cake'), 2, 'Приготовить крем, собрать торт и дать пропитаться.', NULL);
          -- Nutrition for 'Шоколадный торт'
          INSERT INTO nutrition_values (recipe_id, proteins, fats, carbohydrates) VALUES
          ((SELECT id FROM recipes WHERE slug = 'chocolate-cake'), 6.0, 18.0, 60.0);
          -- Link to subcategory 'cakes'
          INSERT INTO subcategories_recipes (subcategory_id, recipe_id) VALUES
          ((SELECT id FROM subcategories WHERE slug = 'cakes'), (SELECT id FROM recipes WHERE slug = 'chocolate-cake'));

          -- Insert recipe 'Минестроне'
          INSERT INTO recipes (user_id, title, slug, description, image_url, portions, time_minutes, is_draft) VALUES
          ((SELECT id FROM users WHERE surname = 'Белова' AND name = 'Татьяна'), 'Минестроне', 'minestrone', 'Итальянский овощной суп с пастой и бобовыми, насыщенный и полезный.', NULL, 6, 60, false);
          -- Ingredients for 'Минестроне'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count) VALUES
          ((SELECT id FROM measure_units WHERE title = 'граммы'), (SELECT id FROM recipes WHERE slug = 'minestrone'), 'Ассорти овощей', 500);
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count) VALUES
          ((SELECT id FROM measure_units WHERE title = 'граммы'), (SELECT id FROM recipes WHERE slug = 'minestrone'), 'Паста (маленькая)', 100);
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count) VALUES
          ((SELECT id FROM measure_units WHERE title = 'граммы'), (SELECT id FROM recipes WHERE slug = 'minestrone'), 'Бобовые (фасоль/нут)', 150);
          -- Steps for 'Минестроне'
          INSERT INTO steps (recipe_id, step_number, description, image_url) VALUES
          ((SELECT id FROM recipes WHERE slug = 'minestrone'), 1, 'Отварить бобовые до мягкости, отдельно обжарить овощи, соединить с бульоном и добавить пасту.', NULL);
          -- Nutrition for 'Минестроне'
          INSERT INTO nutrition_values (recipe_id, proteins, fats, carbohydrates) VALUES
          ((SELECT id FROM recipes WHERE slug = 'minestrone'), 10.0, 6.0, 30.0);
          -- Link to subcategory 'vegetable-soups'
          INSERT INTO subcategories_recipes (subcategory_id, recipe_id) VALUES
          ((SELECT id FROM subcategories WHERE slug = 'vegetable-soups'), (SELECT id FROM recipes WHERE slug = 'minestrone'));

          -- Insert recipe 'Крем-суп из тыквы'
          INSERT INTO recipes (user_id, title, slug, description, image_url, portions, time_minutes, is_draft) VALUES
          ((SELECT id FROM users WHERE surname = 'Лебедева' AND name = 'Елена'), 'Крем-суп из тыквы', 'pumpkin-cream-soup', 'Нежный крем-суп из тыквы с пряностями и сливками.', NULL, 4, 40, false);
          -- Ingredients for 'Крем-суп из тыквы'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count) VALUES
          ((SELECT id FROM measure_units WHERE title = 'граммы'), (SELECT id FROM recipes WHERE slug = 'pumpkin-cream-soup'), 'Тыква', 600);
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count) VALUES
          ((SELECT id FROM measure_units WHERE title = 'миллилитры'), (SELECT id FROM recipes WHERE slug = 'pumpkin-cream-soup'), 'Сливки', 200);
          -- Steps for 'Крем-суп из тыквы'
          INSERT INTO steps (recipe_id, step_number, description, image_url) VALUES
          ((SELECT id FROM recipes WHERE slug = 'pumpkin-cream-soup'), 1, 'Отварить тыкву до мягкости, пробить блендером с бульоном, добавить сливки и специи.', NULL);
          -- Nutrition for 'Крем-суп из тыквы'
          INSERT INTO nutrition_values (recipe_id, proteins, fats, carbohydrates) VALUES
          ((SELECT id FROM recipes WHERE slug = 'pumpkin-cream-soup'), 4.0, 10.0, 20.0);
          -- Link to subcategory 'cream-soups'
          INSERT INTO subcategories_recipes (subcategory_id, recipe_id) VALUES
          ((SELECT id FROM subcategories WHERE slug = 'cream-soups'), (SELECT id FROM recipes WHERE slug = 'pumpkin-cream-soup'));

          -- Insert recipe 'Мусака'
          INSERT INTO recipes (user_id, title, slug, description, image_url, portions, time_minutes, is_draft) VALUES
          ((SELECT id FROM users WHERE surname = 'Зайцева' AND name = 'Вера'), 'Мусака', 'moussaka', 'Греческая мусака из баклажанов и мясного соуса, запечённая с соусом бешамель.', NULL, 6, 90, false);
          -- Ingredients for 'Мусака'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count) VALUES
          ((SELECT id FROM measure_units WHERE title = 'граммы'), (SELECT id FROM recipes WHERE slug = 'moussaka'), 'Баклажаны', 500);
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count) VALUES
          ((SELECT id FROM measure_units WHERE title = 'граммы'), (SELECT id FROM recipes WHERE slug = 'moussaka'), 'Фарш (говядина/свинина)', 500);
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count) VALUES
          ((SELECT id FROM measure_units WHERE title = 'миллилитры'), (SELECT id FROM recipes WHERE slug = 'moussaka'), 'Молоко для бешамеля', 400);
          -- Steps for 'Мусака'
          INSERT INTO steps (recipe_id, step_number, description, image_url) VALUES
          ((SELECT id FROM recipes WHERE slug = 'moussaka'), 1, 'Обжарить баклажаны и отложить.', NULL);
          INSERT INTO steps (recipe_id, step_number, description, image_url) VALUES
          ((SELECT id FROM recipes WHERE slug = 'moussaka'), 2, 'Приготовить мясной соус, затем соединить в форме с баклажанами и залить бешамелем, запечь.', NULL);
          -- Nutrition for 'Мусака'
          INSERT INTO nutrition_values (recipe_id, proteins, fats, carbohydrates) VALUES
          ((SELECT id FROM recipes WHERE slug = 'moussaka'), 18.0, 28.0, 20.0);
          -- Link to subcategory 'baked-dishes'
          INSERT INTO subcategories_recipes (subcategory_id, recipe_id) VALUES
          ((SELECT id FROM subcategories WHERE slug = 'baked-dishes'), (SELECT id FROM recipes WHERE slug = 'moussaka'));

          -- Insert recipe 'Хачапури по-аджарски'
          INSERT INTO recipes (user_id, title, slug, description, image_url, portions, time_minutes, is_draft)
          SELECT (SELECT id FROM users WHERE surname = 'Александров' AND name = 'Алексей'), 'Хачапури по-аджарски', 'khachapuri-po-adzharski', 'Традиционное грузинское блюдо, состоящее из теста, сыра и яйца, запеченное в форме лодочки.', '5e0164c1-1b56-4ecf-b9f3-558357e13d8c.jpg', NULL, 60, false
          WHERE NOT EXISTS (SELECT 1 FROM recipes WHERE slug = 'khachapuri-po-adzharski');

          -- Ingredient: Мука (500 г) for recipe 'Хачапури по-аджарски'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count)
          SELECT (SELECT id FROM measure_units WHERE title = 'граммы'), (SELECT id FROM recipes WHERE slug = 'khachapuri-po-adzharski'), 'Мука', 500
          WHERE NOT EXISTS (SELECT 1 FROM ingredients WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'khachapuri-po-adzharski') AND title = 'Мука');

          -- Ingredient: Теплая вода (250 мл) for recipe 'Хачапури по-аджарски'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count)
          SELECT (SELECT id FROM measure_units WHERE title = 'миллилитры'), (SELECT id FROM recipes WHERE slug = 'khachapuri-po-adzharski'), 'Теплая вода', 250
          WHERE NOT EXISTS (SELECT 1 FROM ingredients WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'khachapuri-po-adzharski') AND title = 'Теплая вода');

          -- Ingredient: Дрожжи (10 г) for recipe 'Хачапури по-аджарски'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count)
          SELECT (SELECT id FROM measure_units WHERE title = 'граммы'), (SELECT id FROM recipes WHERE slug = 'khachapuri-po-adzharski'), 'Дрожжи', 10
          WHERE NOT EXISTS (SELECT 1 FROM ingredients WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'khachapuri-po-adzharski') AND title = 'Дрожжи');

          -- Ingredient: Сахар (1 ч.л.) for recipe 'Хачапури по-аджарски'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count)
          SELECT (SELECT id FROM measure_units WHERE title = 'чайные ложки'), (SELECT id FROM recipes WHERE slug = 'khachapuri-po-adzharski'), 'Сахар', 1
          WHERE NOT EXISTS (SELECT 1 FROM ingredients WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'khachapuri-po-adzharski') AND title = 'Сахар');

          -- Ingredient: Соль (по вкусу) for recipe 'Хачапури по-аджарски'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count)
          SELECT (SELECT id FROM measure_units WHERE title = 'штуки'), (SELECT id FROM recipes WHERE slug = 'khachapuri-po-adzharski'), 'Соль', NULL
          WHERE NOT EXISTS (SELECT 1 FROM ingredients WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'khachapuri-po-adzharski') AND title = 'Соль');

          -- Ingredient: Растительное масло (2 ст.л.) for recipe 'Хачапури по-аджарски'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count)
          SELECT (SELECT id FROM measure_units WHERE title = 'столовые ложки'), (SELECT id FROM recipes WHERE slug = 'khachapuri-po-adzharski'), 'Растительное масло', 2
          WHERE NOT EXISTS (SELECT 1 FROM ingredients WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'khachapuri-po-adzharski') AND title = 'Растительное масло');

          -- Ingredient: Сулугуни (200 г) for recipe 'Хачапури по-аджарски'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count)
          SELECT (SELECT id FROM measure_units WHERE title = 'граммы'), (SELECT id FROM recipes WHERE slug = 'khachapuri-po-adzharski'), 'Сулугуни', 200
          WHERE NOT EXISTS (SELECT 1 FROM ingredients WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'khachapuri-po-adzharski') AND title = 'Сулугуни');

          -- Ingredient: Моцарелла (200 г) for recipe 'Хачапури по-аджарски'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count)
          SELECT (SELECT id FROM measure_units WHERE title = 'граммы'), (SELECT id FROM recipes WHERE slug = 'khachapuri-po-adzharski'), 'Моцарелла', 200
          WHERE NOT EXISTS (SELECT 1 FROM ingredients WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'khachapuri-po-adzharski') AND title = 'Моцарелла');

          -- Ingredient: Яйцо (4 шт.) for recipe 'Хачапури по-аджарски'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count)
          SELECT (SELECT id FROM measure_units WHERE title = 'штуки'), (SELECT id FROM recipes WHERE slug = 'khachapuri-po-adzharski'), 'Яйцо', 4
          WHERE NOT EXISTS (SELECT 1 FROM ingredients WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'khachapuri-po-adzharski') AND title = 'Яйцо');

          -- Ingredient: Масло сливочное (30 г) for recipe 'Хачапури по-аджарски'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count)
          SELECT (SELECT id FROM measure_units WHERE title = 'граммы'), (SELECT id FROM recipes WHERE slug = 'khachapuri-po-adzharski'), 'Масло сливочное', 30
          WHERE NOT EXISTS (SELECT 1 FROM ingredients WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'khachapuri-po-adzharski') AND title = 'Масло сливочное');

          -- Step 1 for recipe 'Хачапури по-аджарски'
          INSERT INTO steps (recipe_id, step_number, description, image_url)
          SELECT (SELECT id FROM recipes WHERE slug = 'khachapuri-po-adzharski'), 1, 'Просеять муку, добавить дрожжи, сахар, соль и тёплую воду, замесить тесто.', NULL
          WHERE NOT EXISTS (SELECT 1 FROM steps WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'khachapuri-po-adzharski') AND step_number = 1);

          -- Step 2 for recipe 'Хачапури по-аджарски'
          INSERT INTO steps (recipe_id, step_number, description, image_url)
          SELECT (SELECT id FROM recipes WHERE slug = 'khachapuri-po-adzharski'), 2, 'Оставить тесто подходить в тёплом месте на 1 час.', NULL
          WHERE NOT EXISTS (SELECT 1 FROM steps WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'khachapuri-po-adzharski') AND step_number = 2);

          -- Step 3 for recipe 'Хачапури по-аджарски'
          INSERT INTO steps (recipe_id, step_number, description, image_url)
          SELECT (SELECT id FROM recipes WHERE slug = 'khachapuri-po-adzharski'), 3, 'Разделить тесто на порции, сформировать лодочки и посыпать тёртым сыром.', NULL
          WHERE NOT EXISTS (SELECT 1 FROM steps WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'khachapuri-po-adzharski') AND step_number = 3);

          -- Step 4 for recipe 'Хачапури по-аджарски'
          INSERT INTO steps (recipe_id, step_number, description, image_url)
          SELECT (SELECT id FROM recipes WHERE slug = 'khachapuri-po-adzharski'), 4, 'Выпекать в разогретой до 220°C духовке 15-20 минут до золотистой корочки.', NULL
          WHERE NOT EXISTS (SELECT 1 FROM steps WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'khachapuri-po-adzharski') AND step_number = 4);

          -- Step 5 for recipe 'Хачапури по-аджарски'
          INSERT INTO steps (recipe_id, step_number, description, image_url)
          SELECT (SELECT id FROM recipes WHERE slug = 'khachapuri-po-adzharski'), 5, 'После выпекания в центре каждого хачапури сделайте углубление и вбейте по одному яйцу. Запекайте еще 3-5 минут, пока яйцо не схватится.', NULL
          WHERE NOT EXISTS (SELECT 1 FROM steps WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'khachapuri-po-adzharski') AND step_number = 5);

          -- Nutrition for recipe 'Хачапури по-аджарски'
          INSERT INTO nutrition_values (recipe_id, proteins, fats, carbohydrates)
          SELECT (SELECT id FROM recipes WHERE slug = 'khachapuri-po-adzharski'), 18.0, 35.0, 40.0
          WHERE NOT EXISTS (SELECT 1 FROM nutrition_values WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'khachapuri-po-adzharski'));

          -- Link recipe 'Хачапури по-аджарски' to subcategory 'baked-dishes'
          INSERT INTO subcategories_recipes (subcategory_id, recipe_id)
          SELECT (SELECT id FROM subcategories WHERE slug = 'baked-dishes'), (SELECT id FROM recipes WHERE slug = 'khachapuri-po-adzharski')
          WHERE NOT EXISTS (SELECT 1 FROM subcategories_recipes WHERE subcategory_id = (SELECT id FROM subcategories WHERE slug = 'baked-dishes') AND recipe_id = (SELECT id FROM recipes WHERE slug = 'khachapuri-po-adzharski'));

          -- Insert recipe 'Паста Карбонара'
          INSERT INTO recipes (user_id, title, slug, description, image_url, portions, time_minutes, is_draft)
          SELECT (SELECT id FROM users WHERE surname = 'Горохова' AND name = 'Ангелина'), 'Паста Карбонара', 'pasta-carbonara', 'Классическая итальянская паста карбонара с беконом, яйцом и сыром.', NULL, NULL, 25, false
          WHERE NOT EXISTS (SELECT 1 FROM recipes WHERE slug = 'pasta-carbonara');

          -- Ingredient: Паста (200 г) for recipe 'Паста Карбонара'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count)
          SELECT (SELECT id FROM measure_units WHERE title = 'граммы'), (SELECT id FROM recipes WHERE slug = 'pasta-carbonara'), 'Паста', 200
          WHERE NOT EXISTS (SELECT 1 FROM ingredients WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'pasta-carbonara') AND title = 'Паста');

          -- Ingredient: Бекон (100 г) for recipe 'Паста Карбонара'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count)
          SELECT (SELECT id FROM measure_units WHERE title = 'граммы'), (SELECT id FROM recipes WHERE slug = 'pasta-carbonara'), 'Бекон', 100
          WHERE NOT EXISTS (SELECT 1 FROM ingredients WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'pasta-carbonara') AND title = 'Бекон');

          -- Ingredient: Яйца (2 шт) for recipe 'Паста Карбонара'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count)
          SELECT (SELECT id FROM measure_units WHERE title = 'штуки'), (SELECT id FROM recipes WHERE slug = 'pasta-carbonara'), 'Яйца', 2
          WHERE NOT EXISTS (SELECT 1 FROM ingredients WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'pasta-carbonara') AND title = 'Яйца');

          -- Ingredient: Пармезан (50 г) for recipe 'Паста Карбонара'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count)
          SELECT (SELECT id FROM measure_units WHERE title = 'граммы'), (SELECT id FROM recipes WHERE slug = 'pasta-carbonara'), 'Пармезан', 50
          WHERE NOT EXISTS (SELECT 1 FROM ingredients WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'pasta-carbonara') AND title = 'Пармезан');

          -- Step 1 for recipe 'Паста Карбонара'
          INSERT INTO steps (recipe_id, step_number, description, image_url)
          SELECT (SELECT id FROM recipes WHERE slug = 'pasta-carbonara'), 1, 'Отварить пасту до состояния аль денте.', NULL
          WHERE NOT EXISTS (SELECT 1 FROM steps WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'pasta-carbonara') AND step_number = 1);

          -- Step 2 for recipe 'Паста Карбонара'
          INSERT INTO steps (recipe_id, step_number, description, image_url)
          SELECT (SELECT id FROM recipes WHERE slug = 'pasta-carbonara'), 2, 'Обжарить бекон, смешать с пастой, добавить взбитые яйца и сыр, быстро перемешать на слабом огне.', NULL
          WHERE NOT EXISTS (SELECT 1 FROM steps WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'pasta-carbonara') AND step_number = 2);

          -- Nutrition for recipe 'Паста Карбонара'
          INSERT INTO nutrition_values (recipe_id, proteins, fats, carbohydrates)
          SELECT (SELECT id FROM recipes WHERE slug = 'pasta-carbonara'), 15.0, 20.0, 60.0
          WHERE NOT EXISTS (SELECT 1 FROM nutrition_values WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'pasta-carbonara'));

          -- Link recipe 'Паста Карбонара' to subcategory 'second-dish'
          INSERT INTO subcategories_recipes (subcategory_id, recipe_id)
          SELECT (SELECT id FROM subcategories WHERE slug = 'second-dish'), (SELECT id FROM recipes WHERE slug = 'pasta-carbonara')
          WHERE NOT EXISTS (SELECT 1 FROM subcategories_recipes WHERE subcategory_id = (SELECT id FROM subcategories WHERE slug = 'second-dish') AND recipe_id = (SELECT id FROM recipes WHERE slug = 'pasta-carbonara'));

          -- Insert recipe 'Паэлья с морепродуктами'
          INSERT INTO recipes (user_id, title, slug, description, image_url, portions, time_minutes, is_draft)
          SELECT (SELECT id FROM users WHERE surname = 'Владимиров' AND name = 'Влад'), 'Паэлья с морепродуктами', 'paella-with-seafood', 'Испанская паэлья с рисом и ассорти морепродуктов.', NULL, NULL, 60, false
          WHERE NOT EXISTS (SELECT 1 FROM recipes WHERE slug = 'paella-with-seafood');

          -- Ingredient: Рис (300 г) for recipe 'Паэлья с морепродуктами'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count)
          SELECT (SELECT id FROM measure_units WHERE title = 'граммы'), (SELECT id FROM recipes WHERE slug = 'paella-with-seafood'), 'Рис', 300
          WHERE NOT EXISTS (SELECT 1 FROM ingredients WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'paella-with-seafood') AND title = 'Рис');

          -- Ingredient: Морепродукты (500 г) for recipe 'Паэлья с морепродуктами'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count)
          SELECT (SELECT id FROM measure_units WHERE title = 'граммы'), (SELECT id FROM recipes WHERE slug = 'paella-with-seafood'), 'Морепродукты', 500
          WHERE NOT EXISTS (SELECT 1 FROM ingredients WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'paella-with-seafood') AND title = 'Морепродукты');

          -- Step 1 for recipe 'Паэлья с морепродуктами'
          INSERT INTO steps (recipe_id, step_number, description, image_url)
          SELECT (SELECT id FROM recipes WHERE slug = 'paella-with-seafood'), 1, 'Обжарить овощи, добавить рис и залить бульоном, варить до полуготовности.', NULL
          WHERE NOT EXISTS (SELECT 1 FROM steps WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'paella-with-seafood') AND step_number = 1);

          -- Step 2 for recipe 'Паэлья с морепродуктами'
          INSERT INTO steps (recipe_id, step_number, description, image_url)
          SELECT (SELECT id FROM recipes WHERE slug = 'paella-with-seafood'), 2, 'Добавить морепродукты и довести до готовности на среднем огне.', NULL
          WHERE NOT EXISTS (SELECT 1 FROM steps WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'paella-with-seafood') AND step_number = 2);

          -- Nutrition for recipe 'Паэлья с морепродуктами'
          INSERT INTO nutrition_values (recipe_id, proteins, fats, carbohydrates)
          SELECT (SELECT id FROM recipes WHERE slug = 'paella-with-seafood'), 22.0, 8.0, 55.0
          WHERE NOT EXISTS (SELECT 1 FROM nutrition_values WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'paella-with-seafood'));

          -- Link recipe 'Паэлья с морепродуктами' to subcategory 'second-dish'
          INSERT INTO subcategories_recipes (subcategory_id, recipe_id)
          SELECT (SELECT id FROM subcategories WHERE slug = 'second-dish'), (SELECT id FROM recipes WHERE slug = 'paella-with-seafood')
          WHERE NOT EXISTS (SELECT 1 FROM subcategories_recipes WHERE subcategory_id = (SELECT id FROM subcategories WHERE slug = 'second-dish') AND recipe_id = (SELECT id FROM recipes WHERE slug = 'paella-with-seafood'));

          -- Insert recipe 'Курица по-кавказски с овощами'
          INSERT INTO recipes (user_id, title, slug, description, image_url, portions, time_minutes, is_draft)
          SELECT (SELECT id FROM users WHERE surname = 'Петров' AND name = 'Сергей'), 'Курица по-кавказски с овощами', 'kavkaz-style-chicken-with-vegetables', 'Курица, приготовленная в кавказском стиле с обилием овощей и пряностей.', NULL, NULL, 80, false
          WHERE NOT EXISTS (SELECT 1 FROM recipes WHERE slug = 'kavkaz-style-chicken-with-vegetables');

          -- Ingredient: Курица (1 кг) for recipe 'Курица по-кавказски с овощами'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count)
          SELECT (SELECT id FROM measure_units WHERE title = 'граммы'), (SELECT id FROM recipes WHERE slug = 'kavkaz-style-chicken-with-vegetables'), 'Курица', 1000
          WHERE NOT EXISTS (SELECT 1 FROM ingredients WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'kavkaz-style-chicken-with-vegetables') AND title = 'Курица');

          -- Ingredient: Овощи (ассорти, 500 г) for recipe 'Курица по-кавказски с овощами'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count)
          SELECT (SELECT id FROM measure_units WHERE title = 'граммы'), (SELECT id FROM recipes WHERE slug = 'kavkaz-style-chicken-with-vegetables'), 'Овощи (ассорти)', 500
          WHERE NOT EXISTS (SELECT 1 FROM ingredients WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'kavkaz-style-chicken-with-vegetables') AND title = 'Овощи (ассорти)');

          -- Step 1 for recipe 'Курица по-кавказски с овощами'
          INSERT INTO steps (recipe_id, step_number, description, image_url)
          SELECT (SELECT id FROM recipes WHERE slug = 'kavkaz-style-chicken-with-vegetables'), 1, 'Мариновать курицу с пряностями и луком, затем тушить вместе с овощами.', NULL
          WHERE NOT EXISTS (SELECT 1 FROM steps WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'kavkaz-style-chicken-with-vegetables') AND step_number = 1);

          -- Nutrition for recipe 'Курица по-кавказски с овощами'
          INSERT INTO nutrition_values (recipe_id, proteins, fats, carbohydrates)
          SELECT (SELECT id FROM recipes WHERE slug = 'kavkaz-style-chicken-with-vegetables'), 28.0, 15.0, 12.0
          WHERE NOT EXISTS (SELECT 1 FROM nutrition_values WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'kavkaz-style-chicken-with-vegetables'));

          -- Link recipe 'Курица по-кавказски с овощами' to subcategory 'second-dish'
          INSERT INTO subcategories_recipes (subcategory_id, recipe_id)
          SELECT (SELECT id FROM subcategories WHERE slug = 'second-dish'), (SELECT id FROM recipes WHERE slug = 'kavkaz-style-chicken-with-vegetables')
          WHERE NOT EXISTS (SELECT 1 FROM subcategories_recipes WHERE subcategory_id = (SELECT id FROM subcategories WHERE slug = 'second-dish') AND recipe_id = (SELECT id FROM recipes WHERE slug = 'kavkaz-style-chicken-with-vegetables'));

          -- Insert recipe 'Тако с говядиной и овощами'
          INSERT INTO recipes (user_id, title, slug, description, image_url, portions, time_minutes, is_draft)
          SELECT (SELECT id FROM users WHERE surname = 'Иванов' AND name = 'Дмитрий'), 'Тако с говядиной и овощами', 'tacos-with-beef-and-vegetables', 'Тако с рубленой говядиной, свежими овощами и пикантной заправкой.', NULL, NULL, 30, false
          WHERE NOT EXISTS (SELECT 1 FROM recipes WHERE slug = 'tacos-with-beef-and-vegetables');

          -- Ingredient: Лепешки (8 шт) for recipe 'Тако с говядиной и овощами'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count)
          SELECT (SELECT id FROM measure_units WHERE title = 'штуки'), (SELECT id FROM recipes WHERE slug = 'tacos-with-beef-and-vegetables'), 'Лепешки', 8
          WHERE NOT EXISTS (SELECT 1 FROM ingredients WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'tacos-with-beef-and-vegetables') AND title = 'Лепешки');

          -- Ingredient: Говядина (300 г) for recipe 'Тако с говядиной и овощами'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count)
          SELECT (SELECT id FROM measure_units WHERE title = 'граммы'), (SELECT id FROM recipes WHERE slug = 'tacos-with-beef-and-vegetables'), 'Говядина', 300
          WHERE NOT EXISTS (SELECT 1 FROM ingredients WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'tacos-with-beef-and-vegetables') AND title = 'Говядина');

          -- Step 1 for recipe 'Тако с говядиной и овощами'
          INSERT INTO steps (recipe_id, step_number, description, image_url)
          SELECT (SELECT id FROM recipes WHERE slug = 'tacos-with-beef-and-vegetables'), 1, 'Обжарить говядину с приправами, подготовить овощи и соус.', NULL
          WHERE NOT EXISTS (SELECT 1 FROM steps WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'tacos-with-beef-and-vegetables') AND step_number = 1);

          -- Step 2 for recipe 'Тако с говядиной и овощами'
          INSERT INTO steps (recipe_id, step_number, description, image_url)
          SELECT (SELECT id FROM recipes WHERE slug = 'tacos-with-beef-and-vegetables'), 2, 'Собирать тако: лепешка — мясо — овощи — соус.', NULL
          WHERE NOT EXISTS (SELECT 1 FROM steps WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'tacos-with-beef-and-vegetables') AND step_number = 2);

          -- Nutrition for recipe 'Тако с говядиной и овощами'
          INSERT INTO nutrition_values (recipe_id, proteins, fats, carbohydrates)
          SELECT (SELECT id FROM recipes WHERE slug = 'tacos-with-beef-and-vegetables'), 20.0, 15.0, 30.0
          WHERE NOT EXISTS (SELECT 1 FROM nutrition_values WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'tacos-with-beef-and-vegetables'));

          -- Link recipe 'Тако с говядиной и овощами' to subcategory 'sandwiches'
          INSERT INTO subcategories_recipes (subcategory_id, recipe_id)
          SELECT (SELECT id FROM subcategories WHERE slug = 'sandwiches'), (SELECT id FROM recipes WHERE slug = 'tacos-with-beef-and-vegetables')
          WHERE NOT EXISTS (SELECT 1 FROM subcategories_recipes WHERE subcategory_id = (SELECT id FROM subcategories WHERE slug = 'sandwiches') AND recipe_id = (SELECT id FROM recipes WHERE slug = 'tacos-with-beef-and-vegetables'));

          -- Insert recipe 'Борщ'
          INSERT INTO recipes (user_id, title, slug, description, image_url, portions, time_minutes, is_draft)
          SELECT (SELECT id FROM users WHERE surname = 'Смирнова' AND name = 'Елена'), 'Борщ', 'borscht', 'Насыщенный борщ с мясом и свеклой, подается со сметаной.', NULL, NULL, 90, false
          WHERE NOT EXISTS (SELECT 1 FROM recipes WHERE slug = 'borscht');

          -- Ingredient: Говядина (500 г) for recipe 'Борщ'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count)
          SELECT (SELECT id FROM measure_units WHERE title = 'граммы'), (SELECT id FROM recipes WHERE slug = 'borscht'), 'Говядина', 500
          WHERE NOT EXISTS (SELECT 1 FROM ingredients WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'borscht') AND title = 'Говядина');

          -- Ingredient: Свекла (3 шт) for recipe 'Борщ'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count)
          SELECT (SELECT id FROM measure_units WHERE title = 'штуки'), (SELECT id FROM recipes WHERE slug = 'borscht'), 'Свекла', 3
          WHERE NOT EXISTS (SELECT 1 FROM ingredients WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'borscht') AND title = 'Свекла');

          -- Step 1 for recipe 'Борщ'
          INSERT INTO steps (recipe_id, step_number, description, image_url)
          SELECT (SELECT id FROM recipes WHERE slug = 'borscht'), 1, 'Отварить мясо до готовности, вынуть, нарезать и вернуть в бульон.', NULL
          WHERE NOT EXISTS (SELECT 1 FROM steps WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'borscht') AND step_number = 1);

          -- Step 2 for recipe 'Борщ'
          INSERT INTO steps (recipe_id, step_number, description, image_url)
          SELECT (SELECT id FROM recipes WHERE slug = 'borscht'), 2, 'Добавить обжаренные свеклу и морковь, капусту и тушить до мягкости.', NULL
          WHERE NOT EXISTS (SELECT 1 FROM steps WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'borscht') AND step_number = 2);

          -- Nutrition for recipe 'Борщ'
          INSERT INTO nutrition_values (recipe_id, proteins, fats, carbohydrates)
          SELECT (SELECT id FROM recipes WHERE slug = 'borscht'), 8.0, 6.0, 12.0
          WHERE NOT EXISTS (SELECT 1 FROM nutrition_values WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'borscht'));

          -- Link recipe 'Борщ' to subcategory 'meat-soups'
          INSERT INTO subcategories_recipes (subcategory_id, recipe_id)
          SELECT (SELECT id FROM subcategories WHERE slug = 'meat-soups'), (SELECT id FROM recipes WHERE slug = 'borscht')
          WHERE NOT EXISTS (SELECT 1 FROM subcategories_recipes WHERE subcategory_id = (SELECT id FROM subcategories WHERE slug = 'meat-soups') AND recipe_id = (SELECT id FROM recipes WHERE slug = 'borscht'));

          -- Insert recipe 'Кебаб из баранины'
          INSERT INTO recipes (user_id, title, slug, description, image_url, portions, time_minutes, is_draft)
          SELECT (SELECT id FROM users WHERE surname = 'Кириллова' AND name = 'Оксана'), 'Кебаб из баранины', 'lamb-kebab', 'Кебаб из сочной баранины, маринованной в специях и приготовленной на шампуре.', NULL, NULL, 90, false
          WHERE NOT EXISTS (SELECT 1 FROM recipes WHERE slug = 'lamb-kebab');

          -- Ingredient: Баранина (600 г) for recipe 'Кебаб из баранины'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count)
          SELECT (SELECT id FROM measure_units WHERE title = 'граммы'), (SELECT id FROM recipes WHERE slug = 'lamb-kebab'), 'Баранина', 600
          WHERE NOT EXISTS (SELECT 1 FROM ingredients WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'lamb-kebab') AND title = 'Баранина');

          -- Step 1 for recipe 'Кебаб из баранины'
          INSERT INTO steps (recipe_id, step_number, description, image_url)
          SELECT (SELECT id FROM recipes WHERE slug = 'lamb-kebab'), 1, 'Нарезать баранину, замариновать с луком, чесноком и специями на несколько часов.', NULL
          WHERE NOT EXISTS (SELECT 1 FROM steps WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'lamb-kebab') AND step_number = 1);

          -- Step 2 for recipe 'Кебаб из баранины'
          INSERT INTO steps (recipe_id, step_number, description, image_url)
          SELECT (SELECT id FROM recipes WHERE slug = 'lamb-kebab'), 2, 'Нанизать на шампуры и жарить на открытом огне до готовности.', NULL
          WHERE NOT EXISTS (SELECT 1 FROM steps WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'lamb-kebab') AND step_number = 2);

          -- Nutrition for recipe 'Кебаб из баранины'
          INSERT INTO nutrition_values (recipe_id, proteins, fats, carbohydrates)
          SELECT (SELECT id FROM recipes WHERE slug = 'lamb-kebab'), 26.0, 22.0, 5.0
          WHERE NOT EXISTS (SELECT 1 FROM nutrition_values WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'lamb-kebab'));

          -- Link recipe 'Кебаб из баранины' to subcategory 'meat'
          INSERT INTO subcategories_recipes (subcategory_id, recipe_id)
          SELECT (SELECT id FROM subcategories WHERE slug = 'meat'), (SELECT id FROM recipes WHERE slug = 'lamb-kebab')
          WHERE NOT EXISTS (SELECT 1 FROM subcategories_recipes WHERE subcategory_id = (SELECT id FROM subcategories WHERE slug = 'meat') AND recipe_id = (SELECT id FROM recipes WHERE slug = 'lamb-kebab'));

          -- Insert recipe 'Киш Лорен'
          INSERT INTO recipes (user_id, title, slug, description, image_url, portions, time_minutes, is_draft)
          SELECT (SELECT id FROM users WHERE surname = 'Малышев' AND name = 'Игорь'), 'Киш Лорен', 'quiche-lorraine', 'Французский открытый пирог с беконом, сыром и сливочным яйцом.', NULL, NULL, 70, false
          WHERE NOT EXISTS (SELECT 1 FROM recipes WHERE slug = 'quiche-lorraine');

          -- Ingredient: Тесто (1 шт) for recipe 'Киш Лорен'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count)
          SELECT (SELECT id FROM measure_units WHERE title = 'штуки'), (SELECT id FROM recipes WHERE slug = 'quiche-lorraine'), 'Тесто', 1
          WHERE NOT EXISTS (SELECT 1 FROM ingredients WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'quiche-lorraine') AND title = 'Тесто');

          -- Ingredient: Бекон (150 г) for recipe 'Киш Лорен'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count)
          SELECT (SELECT id FROM measure_units WHERE title = 'граммы'), (SELECT id FROM recipes WHERE slug = 'quiche-lorraine'), 'Бекон', 150
          WHERE NOT EXISTS (SELECT 1 FROM ingredients WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'quiche-lorraine') AND title = 'Бекон');

          -- Step 1 for recipe 'Киш Лорен'
          INSERT INTO steps (recipe_id, step_number, description, image_url)
          SELECT (SELECT id FROM recipes WHERE slug = 'quiche-lorraine'), 1, 'Выпечь основу из теста, приготовить начинку из бекона, яиц и сливок и запечь.', NULL
          WHERE NOT EXISTS (SELECT 1 FROM steps WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'quiche-lorraine') AND step_number = 1);

          -- Nutrition for recipe 'Киш Лорен'
          INSERT INTO nutrition_values (recipe_id, proteins, fats, carbohydrates)
          SELECT (SELECT id FROM recipes WHERE slug = 'quiche-lorraine'), 12.0, 25.0, 30.0
          WHERE NOT EXISTS (SELECT 1 FROM nutrition_values WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'quiche-lorraine'));

          -- Link recipe 'Киш Лорен' to subcategory 'pies'
          INSERT INTO subcategories_recipes (subcategory_id, recipe_id)
          SELECT (SELECT id FROM subcategories WHERE slug = 'pies'), (SELECT id FROM recipes WHERE slug = 'quiche-lorraine')
          WHERE NOT EXISTS (SELECT 1 FROM subcategories_recipes WHERE subcategory_id = (SELECT id FROM subcategories WHERE slug = 'pies') AND recipe_id = (SELECT id FROM recipes WHERE slug = 'quiche-lorraine'));

          -- Insert recipe 'Шведские фрикадельки (Köttbullar)'
          INSERT INTO recipes (user_id, title, slug, description, image_url, portions, time_minutes, is_draft)
          SELECT (SELECT id FROM users WHERE surname = 'Федоров' AND name = 'Максим'), 'Шведские фрикадельки (Köttbullar)', 'swedish-meatballs-kottbullar', 'Классические шведские фрикадельки с соусом.', NULL, NULL, 45, false
          WHERE NOT EXISTS (SELECT 1 FROM recipes WHERE slug = 'swedish-meatballs-kottbullar');

          -- Ingredient: Фарш (500 г) for recipe 'Шведские фрикадельки (Köttbullar)'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count)
          SELECT (SELECT id FROM measure_units WHERE title = 'граммы'), (SELECT id FROM recipes WHERE slug = 'swedish-meatballs-kottbullar'), 'Фарш', 500
          WHERE NOT EXISTS (SELECT 1 FROM ingredients WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'swedish-meatballs-kottbullar') AND title = 'Фарш');

          -- Step 1 for recipe 'Шведские фрикадельки (Köttbullar)'
          INSERT INTO steps (recipe_id, step_number, description, image_url)
          SELECT (SELECT id FROM recipes WHERE slug = 'swedish-meatballs-kottbullar'), 1, 'Смешать фарш с приправами и сформировать фрикадельки, обжарить до готовности.', NULL
          WHERE NOT EXISTS (SELECT 1 FROM steps WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'swedish-meatballs-kottbullar') AND step_number = 1);

          -- Nutrition for recipe 'Шведские фрикадельки (Köttbullar)'
          INSERT INTO nutrition_values (recipe_id, proteins, fats, carbohydrates)
          SELECT (SELECT id FROM recipes WHERE slug = 'swedish-meatballs-kottbullar'), 22.0, 18.0, 8.0
          WHERE NOT EXISTS (SELECT 1 FROM nutrition_values WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'swedish-meatballs-kottbullar'));

          -- Link recipe 'Шведские фрикадельки (Köttbullar)' to subcategory 'meat'
          INSERT INTO subcategories_recipes (subcategory_id, recipe_id)
          SELECT (SELECT id FROM subcategories WHERE slug = 'meat'), (SELECT id FROM recipes WHERE slug = 'swedish-meatballs-kottbullar')
          WHERE NOT EXISTS (SELECT 1 FROM subcategories_recipes WHERE subcategory_id = (SELECT id FROM subcategories WHERE slug = 'meat') AND recipe_id = (SELECT id FROM recipes WHERE slug = 'swedish-meatballs-kottbullar'));

          -- Insert recipe 'Рамен с курицей'
          INSERT INTO recipes (user_id, title, slug, description, image_url, portions, time_minutes, is_draft)
          SELECT (SELECT id FROM users WHERE surname = 'Грекова' AND name = 'Маргарита'), 'Рамен с курицей', 'chicken-ramen', 'Тёплый японский рамен с курицей и ароматным бульоном.', NULL, NULL, 50, false
          WHERE NOT EXISTS (SELECT 1 FROM recipes WHERE slug = 'chicken-ramen');

          -- Ingredient: Лапша (200 г) for recipe 'Рамен с курицей'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count)
          SELECT (SELECT id FROM measure_units WHERE title = 'граммы'), (SELECT id FROM recipes WHERE slug = 'chicken-ramen'), 'Лапша', 200
          WHERE NOT EXISTS (SELECT 1 FROM ingredients WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'chicken-ramen') AND title = 'Лапша');

          -- Ingredient: Курица (300 г) for recipe 'Рамен с курицей'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count)
          SELECT (SELECT id FROM measure_units WHERE title = 'граммы'), (SELECT id FROM recipes WHERE slug = 'chicken-ramen'), 'Курица', 300
          WHERE NOT EXISTS (SELECT 1 FROM ingredients WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'chicken-ramen') AND title = 'Курица');

          -- Step 1 for recipe 'Рамен с курицей'
          INSERT INTO steps (recipe_id, step_number, description, image_url)
          SELECT (SELECT id FROM recipes WHERE slug = 'chicken-ramen'), 1, 'Приготовить бульон, отварить лапшу и курицу, собрать рамен со свежими овощами.', NULL
          WHERE NOT EXISTS (SELECT 1 FROM steps WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'chicken-ramen') AND step_number = 1);

          -- Nutrition for recipe 'Рамен с курицей'
          INSERT INTO nutrition_values (recipe_id, proteins, fats, carbohydrates)
          SELECT (SELECT id FROM recipes WHERE slug = 'chicken-ramen'), 20.0, 8.0, 50.0
          WHERE NOT EXISTS (SELECT 1 FROM nutrition_values WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'chicken-ramen'));

          -- Link recipe 'Рамен с курицей' to subcategory 'vegetable-soups'
          INSERT INTO subcategories_recipes (subcategory_id, recipe_id)
          SELECT (SELECT id FROM subcategories WHERE slug = 'vegetable-soups'), (SELECT id FROM recipes WHERE slug = 'chicken-ramen')
          WHERE NOT EXISTS (SELECT 1 FROM subcategories_recipes WHERE subcategory_id = (SELECT id FROM subcategories WHERE slug = 'vegetable-soups') AND recipe_id = (SELECT id FROM recipes WHERE slug = 'chicken-ramen'));

          -- Insert recipe 'Тайский красный карри с овощами'
          INSERT INTO recipes (user_id, title, slug, description, image_url, portions, time_minutes, is_draft)
          SELECT (SELECT id FROM users WHERE surname = 'Самсонова' AND name = 'Арина'), 'Тайский красный карри с овощами', 'thai-red-curry-with-vegetables', 'Ароматный тайский карри на кокосовом молоке с овощами.', NULL, NULL, 40, false
          WHERE NOT EXISTS (SELECT 1 FROM recipes WHERE slug = 'thai-red-curry-with-vegetables');

          -- Ingredient: Овощи (500 г) for recipe 'Тайский красный карри с овощами'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count)
          SELECT (SELECT id FROM measure_units WHERE title = 'граммы'), (SELECT id FROM recipes WHERE slug = 'thai-red-curry-with-vegetables'), 'Овощи', 500
          WHERE NOT EXISTS (SELECT 1 FROM ingredients WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'thai-red-curry-with-vegetables') AND title = 'Овощи');

          -- Step 1 for recipe 'Тайский красный карри с овощами'
          INSERT INTO steps (recipe_id, step_number, description, image_url)
          SELECT (SELECT id FROM recipes WHERE slug = 'thai-red-curry-with-vegetables'), 1, 'Обжарить пасту карри, добавить овощи и кокосовое молоко, тушить до готовности.', NULL
          WHERE NOT EXISTS (SELECT 1 FROM steps WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'thai-red-curry-with-vegetables') AND step_number = 1);

          -- Nutrition for recipe 'Тайский красный карри с овощами'
          INSERT INTO nutrition_values (recipe_id, proteins, fats, carbohydrates)
          SELECT (SELECT id FROM recipes WHERE slug = 'thai-red-curry-with-vegetables'), 6.0, 12.0, 25.0
          WHERE NOT EXISTS (SELECT 1 FROM nutrition_values WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'thai-red-curry-with-vegetables'));

          -- Link recipe 'Тайский красный карри с овощами' to subcategory 'vegetables'
          INSERT INTO subcategories_recipes (subcategory_id, recipe_id)
          SELECT (SELECT id FROM subcategories WHERE slug = 'vegetables'), (SELECT id FROM recipes WHERE slug = 'thai-red-curry-with-vegetables')
          WHERE NOT EXISTS (SELECT 1 FROM subcategories_recipes WHERE subcategory_id = (SELECT id FROM subcategories WHERE slug = 'vegetables') AND recipe_id = (SELECT id FROM recipes WHERE slug = 'thai-red-curry-with-vegetables'));

          -- Insert recipe 'Огурцы в собственном соку на зиму'
          INSERT INTO recipes (user_id, title, slug, description, image_url, portions, time_minutes, is_draft)
          SELECT (SELECT id FROM users WHERE surname = 'Лебедева' AND name = 'Лиза'), 'Огурцы в собственном соку на зиму', 'pickled-cucumbers-in-their-juice', 'Заготовка огурцов в собственном соку для хранения зимой.', NULL, NULL, 120, false
          WHERE NOT EXISTS (SELECT 1 FROM recipes WHERE slug = 'pickled-cucumbers-in-their-juice');

          -- Ingredient: Огурцы (2 кг) for recipe 'Огурцы в собственном соку на зиму'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count)
          SELECT (SELECT id FROM measure_units WHERE title = 'граммы'), (SELECT id FROM recipes WHERE slug = 'pickled-cucumbers-in-their-juice'), 'Огурцы', 2000
          WHERE NOT EXISTS (SELECT 1 FROM ingredients WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'pickled-cucumbers-in-their-juice') AND title = 'Огурцы');

          -- Step 1 for recipe 'Огурцы в собственном соку на зиму'
          INSERT INTO steps (recipe_id, step_number, description, image_url)
          SELECT (SELECT id FROM recipes WHERE slug = 'pickled-cucumbers-in-their-juice'), 1, 'Подготовить банки, помыть огурцы, уложить специи и залить рассолом.', NULL
          WHERE NOT EXISTS (SELECT 1 FROM steps WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'pickled-cucumbers-in-their-juice') AND step_number = 1);

          -- Nutrition for recipe 'Огурцы в собственном соку на зиму'
          INSERT INTO nutrition_values (recipe_id, proteins, fats, carbohydrates)
          SELECT (SELECT id FROM recipes WHERE slug = 'pickled-cucumbers-in-their-juice'), 1.0, 0.0, 3.0
          WHERE NOT EXISTS (SELECT 1 FROM nutrition_values WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'pickled-cucumbers-in-their-juice'));

          -- Link recipe 'Огурцы в собственном соку на зиму' to subcategory 'preserves'
          INSERT INTO subcategories_recipes (subcategory_id, recipe_id)
          SELECT (SELECT id FROM subcategories WHERE slug = 'preserves'), (SELECT id FROM recipes WHERE slug = 'pickled-cucumbers-in-their-juice')
          WHERE NOT EXISTS (SELECT 1 FROM subcategories_recipes WHERE subcategory_id = (SELECT id FROM subcategories WHERE slug = 'preserves') AND recipe_id = (SELECT id FROM recipes WHERE slug = 'pickled-cucumbers-in-their-juice'));

          -- Insert recipe 'Заготовка грибов замороженных на зиму'
          INSERT INTO recipes (user_id, title, slug, description, image_url, portions, time_minutes, is_draft)
          SELECT (SELECT id FROM users WHERE surname = 'Николаева' AND name = 'Ольга'), 'Заготовка грибов замороженных на зиму', 'frozen-mushrooms-prep-for-winter', 'Как подготовить грибы и заморозить их для дальнейшего использования зимой.', NULL, NULL, 90, false
          WHERE NOT EXISTS (SELECT 1 FROM recipes WHERE slug = 'frozen-mushrooms-prep-for-winter');

          -- Ingredient: Грибы (1 кг) for recipe 'Заготовка грибов замороженных на зиму'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count)
          SELECT (SELECT id FROM measure_units WHERE title = 'граммы'), (SELECT id FROM recipes WHERE slug = 'frozen-mushrooms-prep-for-winter'), 'Грибы', 1000
          WHERE NOT EXISTS (SELECT 1 FROM ingredients WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'frozen-mushrooms-prep-for-winter') AND title = 'Грибы');

          -- Step 1 for recipe 'Заготовка грибов замороженных на зиму'
          INSERT INTO steps (recipe_id, step_number, description, image_url)
          SELECT (SELECT id FROM recipes WHERE slug = 'frozen-mushrooms-prep-for-winter'), 1, 'Очистить грибы, обжарить до испарения жидкости и разложить по пакетам для заморозки.', NULL
          WHERE NOT EXISTS (SELECT 1 FROM steps WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'frozen-mushrooms-prep-for-winter') AND step_number = 1);

          -- Nutrition for recipe 'Заготовка грибов замороженных на зиму'
          INSERT INTO nutrition_values (recipe_id, proteins, fats, carbohydrates)
          SELECT (SELECT id FROM recipes WHERE slug = 'frozen-mushrooms-prep-for-winter'), 4.0, 2.0, 3.0
          WHERE NOT EXISTS (SELECT 1 FROM nutrition_values WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'frozen-mushrooms-prep-for-winter'));

          -- Link recipe 'Заготовка грибов замороженных на зиму' to subcategory 'preserves'
          INSERT INTO subcategories_recipes (subcategory_id, recipe_id)
          SELECT (SELECT id FROM subcategories WHERE slug = 'preserves'), (SELECT id FROM recipes WHERE slug = 'frozen-mushrooms-prep-for-winter')
          WHERE NOT EXISTS (SELECT 1 FROM subcategories_recipes WHERE subcategory_id = (SELECT id FROM subcategories WHERE slug = 'preserves') AND recipe_id = (SELECT id FROM recipes WHERE slug = 'frozen-mushrooms-prep-for-winter'));

          -- Insert recipe 'Картошка с фаршем и помидорами в духовке'
          INSERT INTO recipes (user_id, title, slug, description, image_url, portions, time_minutes, is_draft)
          SELECT (SELECT id FROM users WHERE surname = 'Михайлов' AND name = 'Михаил'), 'Картошка с фаршем и помидорами в духовке', 'potatoes-with-minced-meat-and-tomatoes-baked', 'Запеченная картошка с фаршем и помидорами — простое и сытное блюдо.', NULL, NULL, 60, false
          WHERE NOT EXISTS (SELECT 1 FROM recipes WHERE slug = 'potatoes-with-minced-meat-and-tomatoes-baked');

          -- Ingredient: Картофель (1 кг) for recipe 'Картошка с фаршем и помидорами в духовке'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count)
          SELECT (SELECT id FROM measure_units WHERE title = 'граммы'), (SELECT id FROM recipes WHERE slug = 'potatoes-with-minced-meat-and-tomatoes-baked'), 'Картофель', 1000
          WHERE NOT EXISTS (SELECT 1 FROM ingredients WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'potatoes-with-minced-meat-and-tomatoes-baked') AND title = 'Картофель');

          -- Ingredient: Фарш (500 г) for recipe 'Картошка с фаршем и помидорами в духовке'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count)
          SELECT (SELECT id FROM measure_units WHERE title = 'граммы'), (SELECT id FROM recipes WHERE slug = 'potatoes-with-minced-meat-and-tomatoes-baked'), 'Фарш', 500
          WHERE NOT EXISTS (SELECT 1 FROM ingredients WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'potatoes-with-minced-meat-and-tomatoes-baked') AND title = 'Фарш');

          -- Step 1 for recipe 'Картошка с фаршем и помидорами в духовке'
          INSERT INTO steps (recipe_id, step_number, description, image_url)
          SELECT (SELECT id FROM recipes WHERE slug = 'potatoes-with-minced-meat-and-tomatoes-baked'), 1, 'Нарезать картофель, смешать фарш с помидорами и специями, выкладывать слоями в форму и запекать.', NULL
          WHERE NOT EXISTS (SELECT 1 FROM steps WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'potatoes-with-minced-meat-and-tomatoes-baked') AND step_number = 1);

          -- Nutrition for recipe 'Картошка с фаршем и помидорами в духовке'
          INSERT INTO nutrition_values (recipe_id, proteins, fats, carbohydrates)
          SELECT (SELECT id FROM recipes WHERE slug = 'potatoes-with-minced-meat-and-tomatoes-baked'), 18.0, 20.0, 40.0
          WHERE NOT EXISTS (SELECT 1 FROM nutrition_values WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'potatoes-with-minced-meat-and-tomatoes-baked'));

          -- Link recipe 'Картошка с фаршем и помидорами в духовке' to subcategory 'baked-dishes'
          INSERT INTO subcategories_recipes (subcategory_id, recipe_id)
          SELECT (SELECT id FROM subcategories WHERE slug = 'baked-dishes'), (SELECT id FROM recipes WHERE slug = 'potatoes-with-minced-meat-and-tomatoes-baked')
          WHERE NOT EXISTS (SELECT 1 FROM subcategories_recipes WHERE subcategory_id = (SELECT id FROM subcategories WHERE slug = 'baked-dishes') AND recipe_id = (SELECT id FROM recipes WHERE slug = 'potatoes-with-minced-meat-and-tomatoes-baked'));

          -- Insert recipe 'Сырники из творога'
          INSERT INTO recipes (user_id, title, slug, description, image_url, portions, time_minutes, is_draft)
          SELECT (SELECT id FROM users WHERE surname = 'Романова' AND name = 'Екатерина'), 'Сырники из творога', 'cottage-cheese-patties', 'Классические сырники из творога с золотистой корочкой.', NULL, NULL, 25, false
          WHERE NOT EXISTS (SELECT 1 FROM recipes WHERE slug = 'cottage-cheese-patties');

          -- Ingredient: Творог (400 г) for recipe 'Сырники из творога'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count)
          SELECT (SELECT id FROM measure_units WHERE title = 'граммы'), (SELECT id FROM recipes WHERE slug = 'cottage-cheese-patties'), 'Творог', 400
          WHERE NOT EXISTS (SELECT 1 FROM ingredients WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'cottage-cheese-patties') AND title = 'Творог');

          -- Step 1 for recipe 'Сырники из творога'
          INSERT INTO steps (recipe_id, step_number, description, image_url)
          SELECT (SELECT id FROM recipes WHERE slug = 'cottage-cheese-patties'), 1, 'Смешать творог с яйцом и небольшим количеством муки, сформировать котлетки и обжарить.', NULL
          WHERE NOT EXISTS (SELECT 1 FROM steps WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'cottage-cheese-patties') AND step_number = 1);

          -- Nutrition for recipe 'Сырники из творога'
          INSERT INTO nutrition_values (recipe_id, proteins, fats, carbohydrates)
          SELECT (SELECT id FROM recipes WHERE slug = 'cottage-cheese-patties'), 8.0, 10.0, 25.0
          WHERE NOT EXISTS (SELECT 1 FROM nutrition_values WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'cottage-cheese-patties'));

          -- Link recipe 'Сырники из творога' to subcategory 'cottage-cheese-pancakes'
          INSERT INTO subcategories_recipes (subcategory_id, recipe_id)
          SELECT (SELECT id FROM subcategories WHERE slug = 'cottage-cheese-pancakes'), (SELECT id FROM recipes WHERE slug = 'cottage-cheese-patties')
          WHERE NOT EXISTS (SELECT 1 FROM subcategories_recipes WHERE subcategory_id = (SELECT id FROM subcategories WHERE slug = 'cottage-cheese-pancakes') AND recipe_id = (SELECT id FROM recipes WHERE slug = 'cottage-cheese-patties'));

          -- Insert recipe 'Смузи овощной'
          INSERT INTO recipes (user_id, title, slug, description, image_url, portions, time_minutes, is_draft)
          SELECT (SELECT id FROM users WHERE surname = 'Васильева' AND name = 'Марина'), 'Смузи овощной', 'vegetable-smoothie', 'Полезный овощной смузи из сезонных овощей и зелени.', NULL, NULL, 10, false
          WHERE NOT EXISTS (SELECT 1 FROM recipes WHERE slug = 'vegetable-smoothie');

          -- Ingredient: Овощи (300 г) for recipe 'Смузи овощной'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count)
          SELECT (SELECT id FROM measure_units WHERE title = 'граммы'), (SELECT id FROM recipes WHERE slug = 'vegetable-smoothie'), 'Овощи', 300
          WHERE NOT EXISTS (SELECT 1 FROM ingredients WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'vegetable-smoothie') AND title = 'Овощи');

          -- Step 1 for recipe 'Смузи овощной'
          INSERT INTO steps (recipe_id, step_number, description, image_url)
          SELECT (SELECT id FROM recipes WHERE slug = 'vegetable-smoothie'), 1, 'Сложить овощи и воду/йогурт в блендер и перебить до однородной массы.', NULL
          WHERE NOT EXISTS (SELECT 1 FROM steps WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'vegetable-smoothie') AND step_number = 1);

          -- Nutrition for recipe 'Смузи овощной'
          INSERT INTO nutrition_values (recipe_id, proteins, fats, carbohydrates)
          SELECT (SELECT id FROM recipes WHERE slug = 'vegetable-smoothie'), 3.0, 1.0, 10.0
          WHERE NOT EXISTS (SELECT 1 FROM nutrition_values WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'vegetable-smoothie'));

          -- Link recipe 'Смузи овощной' to subcategory 'vegan'
          INSERT INTO subcategories_recipes (subcategory_id, recipe_id)
          SELECT (SELECT id FROM subcategories WHERE slug = 'vegan'), (SELECT id FROM recipes WHERE slug = 'vegetable-smoothie')
          WHERE NOT EXISTS (SELECT 1 FROM subcategories_recipes WHERE subcategory_id = (SELECT id FROM subcategories WHERE slug = 'vegan') AND recipe_id = (SELECT id FROM recipes WHERE slug = 'vegetable-smoothie'));

          -- Insert recipe 'Капустные котлеты'
          INSERT INTO recipes (user_id, title, slug, description, image_url, portions, time_minutes, is_draft)
          SELECT (SELECT id FROM users WHERE surname = 'Андреев' AND name = 'Никита'), 'Капустные котлеты', 'cabbage-cutlets', 'Котлеты из капусты — лёгкая и экономная вегетарианская альтернатива мясным котлетам.', NULL, NULL, 35, false
          WHERE NOT EXISTS (SELECT 1 FROM recipes WHERE slug = 'cabbage-cutlets');

          -- Ingredient: Капуста (500 г) for recipe 'Капустные котлеты'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count)
          SELECT (SELECT id FROM measure_units WHERE title = 'граммы'), (SELECT id FROM recipes WHERE slug = 'cabbage-cutlets'), 'Капуста', 500
          WHERE NOT EXISTS (SELECT 1 FROM ingredients WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'cabbage-cutlets') AND title = 'Капуста');

          -- Step 1 for recipe 'Капустные котлеты'
          INSERT INTO steps (recipe_id, step_number, description, image_url)
          SELECT (SELECT id FROM recipes WHERE slug = 'cabbage-cutlets'), 1, 'Отварить капусту, измельчить, добавить яйцо и панировочные сухари, сформовать котлеты и обжарить.', NULL
          WHERE NOT EXISTS (SELECT 1 FROM steps WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'cabbage-cutlets') AND step_number = 1);

          -- Nutrition for recipe 'Капустные котлеты'
          INSERT INTO nutrition_values (recipe_id, proteins, fats, carbohydrates)
          SELECT (SELECT id FROM recipes WHERE slug = 'cabbage-cutlets'), 6.0, 8.0, 20.0
          WHERE NOT EXISTS (SELECT 1 FROM nutrition_values WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'cabbage-cutlets'));

          -- Link recipe 'Капустные котлеты' to subcategory 'vegetables'
          INSERT INTO subcategories_recipes (subcategory_id, recipe_id)
          SELECT (SELECT id FROM subcategories WHERE slug = 'vegetables'), (SELECT id FROM recipes WHERE slug = 'cabbage-cutlets')
          WHERE NOT EXISTS (SELECT 1 FROM subcategories_recipes WHERE subcategory_id = (SELECT id FROM subcategories WHERE slug = 'vegetables') AND recipe_id = (SELECT id FROM recipes WHERE slug = 'cabbage-cutlets'));

          -- Insert recipe 'Лапша с курицей и шафраном'
          INSERT INTO recipes (user_id, title, slug, description, image_url, portions, time_minutes, is_draft)
          SELECT (SELECT id FROM users WHERE surname = 'Козлова' AND name = 'Ирина'), 'Лапша с курицей и шафраном', 'noodles-with-chicken-and-saffron', 'Ароматная лапша с курицей и шафраном — восточное блюдо с насыщенным вкусом.', NULL, NULL, 40, false
          WHERE NOT EXISTS (SELECT 1 FROM recipes WHERE slug = 'noodles-with-chicken-and-saffron');

          -- Ingredient: Лапша (200 г) for recipe 'Лапша с курицей и шафраном'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count)
          SELECT (SELECT id FROM measure_units WHERE title = 'граммы'), (SELECT id FROM recipes WHERE slug = 'noodles-with-chicken-and-saffron'), 'Лапша', 200
          WHERE NOT EXISTS (SELECT 1 FROM ingredients WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'noodles-with-chicken-and-saffron') AND title = 'Лапша');

          -- Step 1 for recipe 'Лапша с курицей и шафраном'
          INSERT INTO steps (recipe_id, step_number, description, image_url)
          SELECT (SELECT id FROM recipes WHERE slug = 'noodles-with-chicken-and-saffron'), 1, 'Отварить лапшу, обжарить курицу с луком, добавить шафран и смешать с лапшой.', NULL
          WHERE NOT EXISTS (SELECT 1 FROM steps WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'noodles-with-chicken-and-saffron') AND step_number = 1);

          -- Nutrition for recipe 'Лапша с курицей и шафраном'
          INSERT INTO nutrition_values (recipe_id, proteins, fats, carbohydrates)
          SELECT (SELECT id FROM recipes WHERE slug = 'noodles-with-chicken-and-saffron'), 18.0, 8.0, 55.0
          WHERE NOT EXISTS (SELECT 1 FROM nutrition_values WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'noodles-with-chicken-and-saffron'));

          -- Link recipe 'Лапша с курицей и шафраном' to subcategory 'second-dish'
          INSERT INTO subcategories_recipes (subcategory_id, recipe_id)
          SELECT (SELECT id FROM subcategories WHERE slug = 'second-dish'), (SELECT id FROM recipes WHERE slug = 'noodles-with-chicken-and-saffron')
          WHERE NOT EXISTS (SELECT 1 FROM subcategories_recipes WHERE subcategory_id = (SELECT id FROM subcategories WHERE slug = 'second-dish') AND recipe_id = (SELECT id FROM recipes WHERE slug = 'noodles-with-chicken-and-saffron'));

          -- Insert recipe 'Заготовка для борща'
          INSERT INTO recipes (user_id, title, slug, description, image_url, portions, time_minutes, is_draft)
          SELECT (SELECT id FROM users WHERE surname = 'Соловьёв' AND name = 'Роман'), 'Заготовка для борща', 'borscht-prep-for-winter', 'Набор заготовок (свекла, морковь, капуста) для быстрого приготовления борща зимой.', NULL, NULL, 90, false
          WHERE NOT EXISTS (SELECT 1 FROM recipes WHERE slug = 'borscht-prep-for-winter');

          -- Ingredient: Свекла (2 кг) for recipe 'Заготовка для борща'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count)
          SELECT (SELECT id FROM measure_units WHERE title = 'граммы'), (SELECT id FROM recipes WHERE slug = 'borscht-prep-for-winter'), 'Свекла', 2000
          WHERE NOT EXISTS (SELECT 1 FROM ingredients WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'borscht-prep-for-winter') AND title = 'Свекла');

          -- Step 1 for recipe 'Заготовка для борща'
          INSERT INTO steps (recipe_id, step_number, description, image_url)
          SELECT (SELECT id FROM recipes WHERE slug = 'borscht-prep-for-winter'), 1, 'Натереть овощи и упаковать в контейнеры/пакеты для хранения в морозильнике.', NULL
          WHERE NOT EXISTS (SELECT 1 FROM steps WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'borscht-prep-for-winter') AND step_number = 1);

          -- Nutrition for recipe 'Заготовка для борща'
          INSERT INTO nutrition_values (recipe_id, proteins, fats, carbohydrates)
          SELECT (SELECT id FROM recipes WHERE slug = 'borscht-prep-for-winter'), 2.0, 0.5, 12.0
          WHERE NOT EXISTS (SELECT 1 FROM nutrition_values WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'borscht-prep-for-winter'));

          -- Link recipe 'Заготовка для борща' to subcategory 'preserves'
          INSERT INTO subcategories_recipes (subcategory_id, recipe_id)
          SELECT (SELECT id FROM subcategories WHERE slug = 'preserves'), (SELECT id FROM recipes WHERE slug = 'borscht-prep-for-winter')
          WHERE NOT EXISTS (SELECT 1 FROM subcategories_recipes WHERE subcategory_id = (SELECT id FROM subcategories WHERE slug = 'preserves') AND recipe_id = (SELECT id FROM recipes WHERE slug = 'borscht-prep-for-winter'));

          -- Insert recipe 'Сырные корзинки (тарталетки)'
          INSERT INTO recipes (user_id, title, slug, description, image_url, portions, time_minutes, is_draft)
          SELECT (SELECT id FROM users WHERE surname = 'Богданова' AND name = 'Ольга'), 'Сырные корзинки (тарталетки)', 'cheese-tartlets', 'Хрустящие тарталетки с сырной начинкой — отличная закуска для фуршета.', NULL, NULL, 45, false
          WHERE NOT EXISTS (SELECT 1 FROM recipes WHERE slug = 'cheese-tartlets');

          -- Ingredient: Тарталетки (20 шт) for recipe 'Сырные корзинки (тарталетки)'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count)
          SELECT (SELECT id FROM measure_units WHERE title = 'штуки'), (SELECT id FROM recipes WHERE slug = 'cheese-tartlets'), 'Тарталетки', 20
          WHERE NOT EXISTS (SELECT 1 FROM ingredients WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'cheese-tartlets') AND title = 'Тарталетки');

          -- Step 1 for recipe 'Сырные корзинки (тарталетки)'
          INSERT INTO steps (recipe_id, step_number, description, image_url)
          SELECT (SELECT id FROM recipes WHERE slug = 'cheese-tartlets'), 1, 'Наполнить тарталетки сырной смесью и запечь до лёгкой золотистости.', NULL
          WHERE NOT EXISTS (SELECT 1 FROM steps WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'cheese-tartlets') AND step_number = 1);

          -- Nutrition for recipe 'Сырные корзинки (тарталетки)'
          INSERT INTO nutrition_values (recipe_id, proteins, fats, carbohydrates)
          SELECT (SELECT id FROM recipes WHERE slug = 'cheese-tartlets'), 6.0, 12.0, 15.0
          WHERE NOT EXISTS (SELECT 1 FROM nutrition_values WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'cheese-tartlets'));

          -- Link recipe 'Сырные корзинки (тарталетки)' to subcategory 'snacks'
          INSERT INTO subcategories_recipes (subcategory_id, recipe_id)
          SELECT (SELECT id FROM subcategories WHERE slug = 'snacks'), (SELECT id FROM recipes WHERE slug = 'cheese-tartlets')
          WHERE NOT EXISTS (SELECT 1 FROM subcategories_recipes WHERE subcategory_id = (SELECT id FROM subcategories WHERE slug = 'snacks') AND recipe_id = (SELECT id FROM recipes WHERE slug = 'cheese-tartlets'));

          -- Insert recipe 'Салат из молодой капусты с курицей и сухариками'
          INSERT INTO recipes (user_id, title, slug, description, image_url, portions, time_minutes, is_draft)
          SELECT (SELECT id FROM users WHERE surname = 'Александров' AND name = 'Алексей'), 'Салат из молодой капусты с курицей и сухариками', 'young-cabbage-salad-with-chicken-and-croutons', 'Свежий салат из молодой капусты с кусочками курицы и хрустящими сухариками.', NULL, NULL, 20, false
          WHERE NOT EXISTS (SELECT 1 FROM recipes WHERE slug = 'young-cabbage-salad-with-chicken-and-croutons');

          -- Ingredient: Молодая капуста (300 г) for recipe 'Салат из молодой капусты с курицей и сухариками'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count)
          SELECT (SELECT id FROM measure_units WHERE title = 'граммы'), (SELECT id FROM recipes WHERE slug = 'young-cabbage-salad-with-chicken-and-croutons'), 'Молодая капуста', 300
          WHERE NOT EXISTS (SELECT 1 FROM ingredients WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'young-cabbage-salad-with-chicken-and-croutons') AND title = 'Молодая капуста');

          -- Step 1 for recipe 'Салат из молодой капусты с курицей и сухариками'
          INSERT INTO steps (recipe_id, step_number, description, image_url)
          SELECT (SELECT id FROM recipes WHERE slug = 'young-cabbage-salad-with-chicken-and-croutons'), 1, 'Порезать капусту, добавить отваренную или жареную курицу и сухарики, заправить по вкусу.', NULL
          WHERE NOT EXISTS (SELECT 1 FROM steps WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'young-cabbage-salad-with-chicken-and-croutons') AND step_number = 1);

          -- Nutrition for recipe 'Салат из молодой капусты с курицей и сухариками'
          INSERT INTO nutrition_values (recipe_id, proteins, fats, carbohydrates)
          SELECT (SELECT id FROM recipes WHERE slug = 'young-cabbage-salad-with-chicken-and-croutons'), 12.0, 8.0, 10.0
          WHERE NOT EXISTS (SELECT 1 FROM nutrition_values WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'young-cabbage-salad-with-chicken-and-croutons'));

          -- Link recipe 'Салат из молодой капусты с курицей и сухариками' to subcategory 'vegetables-salads'
          INSERT INTO subcategories_recipes (subcategory_id, recipe_id)
          SELECT (SELECT id FROM subcategories WHERE slug = 'vegetables-salads'), (SELECT id FROM recipes WHERE slug = 'young-cabbage-salad-with-chicken-and-croutons')
          WHERE NOT EXISTS (SELECT 1 FROM subcategories_recipes WHERE subcategory_id = (SELECT id FROM subcategories WHERE slug = 'vegetables-salads') AND recipe_id = (SELECT id FROM recipes WHERE slug = 'young-cabbage-salad-with-chicken-and-croutons'));

          -- Insert recipe 'Отцовский завтрак'
          INSERT INTO recipes (user_id, title, slug, description, image_url, portions, time_minutes, is_draft)
          SELECT (SELECT id FROM users WHERE surname = 'Грекова' AND name = 'Маргарита'), 'Отцовский завтрак', 'fathers-breakfast', 'Сытный набор для "отцовского" завтрака: яйца, бекон, тосты и овощи.', NULL, NULL, 25, false
          WHERE NOT EXISTS (SELECT 1 FROM recipes WHERE slug = 'fathers-breakfast');

          -- Ingredient: Яйца (3 шт) for recipe 'Отцовский завтрак'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count)
          SELECT (SELECT id FROM measure_units WHERE title = 'штуки'), (SELECT id FROM recipes WHERE slug = 'fathers-breakfast'), 'Яйца', 3
          WHERE NOT EXISTS (SELECT 1 FROM ingredients WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'fathers-breakfast') AND title = 'Яйца');

          -- Step 1 for recipe 'Отцовский завтрак'
          INSERT INTO steps (recipe_id, step_number, description, image_url)
          SELECT (SELECT id FROM recipes WHERE slug = 'fathers-breakfast'), 1, 'Обжарить яйца и бекон, подать с тостами и свежими овощами.', NULL
          WHERE NOT EXISTS (SELECT 1 FROM steps WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'fathers-breakfast') AND step_number = 1);

          -- Nutrition for recipe 'Отцовский завтрак'
          INSERT INTO nutrition_values (recipe_id, proteins, fats, carbohydrates)
          SELECT (SELECT id FROM recipes WHERE slug = 'fathers-breakfast'), 25.0, 30.0, 20.0
          WHERE NOT EXISTS (SELECT 1 FROM nutrition_values WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'fathers-breakfast'));

          -- Link recipe 'Отцовский завтрак' to subcategory 'snacks'
          INSERT INTO subcategories_recipes (subcategory_id, recipe_id)
          SELECT (SELECT id FROM subcategories WHERE slug = 'snacks'), (SELECT id FROM recipes WHERE slug = 'fathers-breakfast')
          WHERE NOT EXISTS (SELECT 1 FROM subcategories_recipes WHERE subcategory_id = (SELECT id FROM subcategories WHERE slug = 'snacks') AND recipe_id = (SELECT id FROM recipes WHERE slug = 'fathers-breakfast'));

          -- Insert recipe 'Наггетсы с сыром'
          INSERT INTO recipes (user_id, title, slug, description, image_url, portions, time_minutes, is_draft)
          SELECT (SELECT id FROM users WHERE surname = 'Самсонова' AND name = 'Арина'), 'Наггетсы с сыром', 'cheese-nuggets', 'Хрустящие наггетсы с сырной начинкой — детско-взрослая закуска.', NULL, NULL, 30, false
          WHERE NOT EXISTS (SELECT 1 FROM recipes WHERE slug = 'cheese-nuggets');

          -- Ingredient: Куриное филе (400 г) for recipe 'Наггетсы с сыром'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count)
          SELECT (SELECT id FROM measure_units WHERE title = 'граммы'), (SELECT id FROM recipes WHERE slug = 'cheese-nuggets'), 'Куриное филе', 400
          WHERE NOT EXISTS (SELECT 1 FROM ingredients WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'cheese-nuggets') AND title = 'Куриное филе');

          -- Step 1 for recipe 'Наггетсы с сыром'
          INSERT INTO steps (recipe_id, step_number, description, image_url)
          SELECT (SELECT id FROM recipes WHERE slug = 'cheese-nuggets'), 1, 'Нарезать филе, завернуть кусочек сыра в панировку и обжарить/запечь до готовности.', NULL
          WHERE NOT EXISTS (SELECT 1 FROM steps WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'cheese-nuggets') AND step_number = 1);

          -- Nutrition for recipe 'Наггетсы с сыром'
          INSERT INTO nutrition_values (recipe_id, proteins, fats, carbohydrates)
          SELECT (SELECT id FROM recipes WHERE slug = 'cheese-nuggets'), 18.0, 20.0, 15.0
          WHERE NOT EXISTS (SELECT 1 FROM nutrition_values WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'cheese-nuggets'));

          -- Link recipe 'Наггетсы с сыром' to subcategory 'fast-food'
          INSERT INTO subcategories_recipes (subcategory_id, recipe_id)
          SELECT (SELECT id FROM subcategories WHERE slug = 'fast-food'), (SELECT id FROM recipes WHERE slug = 'cheese-nuggets')
          WHERE NOT EXISTS (SELECT 1 FROM subcategories_recipes WHERE subcategory_id = (SELECT id FROM subcategories WHERE slug = 'fast-food') AND recipe_id = (SELECT id FROM recipes WHERE slug = 'cheese-nuggets'));

          -- Insert recipe 'Оливье с кальмарами на гренках'
          INSERT INTO recipes (user_id, title, slug, description, image_url, portions, time_minutes, is_draft)
          SELECT (SELECT id FROM users WHERE surname = 'Лебедева' AND name = 'Лиза'), 'Оливье с кальмарами на гренках', 'olivier-with-squid-on-croutons', 'Авторская вариация классического оливье с кальмарами, подается на гренках.', NULL, NULL, 25, false
          WHERE NOT EXISTS (SELECT 1 FROM recipes WHERE slug = 'olivier-with-squid-on-croutons');

          -- Ingredient: Кальмары (200 г) for recipe 'Оливье с кальмарами на гренках'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count)
          SELECT (SELECT id FROM measure_units WHERE title = 'граммы'), (SELECT id FROM recipes WHERE slug = 'olivier-with-squid-on-croutons'), 'Кальмары', 200
          WHERE NOT EXISTS (SELECT 1 FROM ingredients WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'olivier-with-squid-on-croutons') AND title = 'Кальмары');

          -- Step 1 for recipe 'Оливье с кальмарами на гренках'
          INSERT INTO steps (recipe_id, step_number, description, image_url)
          SELECT (SELECT id FROM recipes WHERE slug = 'olivier-with-squid-on-croutons'), 1, 'Отварить кальмары, нарезать, смешать с остальными ингредиентами салата и подавать на гренках.', NULL
          WHERE NOT EXISTS (SELECT 1 FROM steps WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'olivier-with-squid-on-croutons') AND step_number = 1);

          -- Nutrition for recipe 'Оливье с кальмарами на гренках'
          INSERT INTO nutrition_values (recipe_id, proteins, fats, carbohydrates)
          SELECT (SELECT id FROM recipes WHERE slug = 'olivier-with-squid-on-croutons'), 12.0, 18.0, 20.0
          WHERE NOT EXISTS (SELECT 1 FROM nutrition_values WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'olivier-with-squid-on-croutons'));

          -- Link recipe 'Оливье с кальмарами на гренках' to subcategory 'vegetables-salads'
          INSERT INTO subcategories_recipes (subcategory_id, recipe_id)
          SELECT (SELECT id FROM subcategories WHERE slug = 'vegetables-salads'), (SELECT id FROM recipes WHERE slug = 'olivier-with-squid-on-croutons')
          WHERE NOT EXISTS (SELECT 1 FROM subcategories_recipes WHERE subcategory_id = (SELECT id FROM subcategories WHERE slug = 'vegetables-salads') AND recipe_id = (SELECT id FROM recipes WHERE slug = 'olivier-with-squid-on-croutons'));

          -- Insert recipe 'Кекс'
          INSERT INTO recipes (user_id, title, slug, description, image_url, portions, time_minutes, is_draft)
          SELECT (SELECT id FROM users WHERE surname = 'Николаева' AND name = 'Ольга'), 'Кекс', 'cupcake', 'Нежный кекс — идеален к чаю.', NULL, NULL, 50, false
          WHERE NOT EXISTS (SELECT 1 FROM recipes WHERE slug = 'cupcake');

          -- Ingredient: Мука (200 г) for recipe 'Кекс'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count)
          SELECT (SELECT id FROM measure_units WHERE title = 'граммы'), (SELECT id FROM recipes WHERE slug = 'cupcake'), 'Мука', 200
          WHERE NOT EXISTS (SELECT 1 FROM ingredients WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'cupcake') AND title = 'Мука');

          -- Step 1 for recipe 'Кекс'
          INSERT INTO steps (recipe_id, step_number, description, image_url)
          SELECT (SELECT id FROM recipes WHERE slug = 'cupcake'), 1, 'Приготовить тесто, выпечь в форме и остудить.', NULL
          WHERE NOT EXISTS (SELECT 1 FROM steps WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'cupcake') AND step_number = 1);

          -- Nutrition for recipe 'Кекс'
          INSERT INTO nutrition_values (recipe_id, proteins, fats, carbohydrates)
          SELECT (SELECT id FROM recipes WHERE slug = 'cupcake'), 5.0, 15.0, 45.0
          WHERE NOT EXISTS (SELECT 1 FROM nutrition_values WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'cupcake'));

          -- Link recipe 'Кекс' to subcategory 'cakes'
          INSERT INTO subcategories_recipes (subcategory_id, recipe_id)
          SELECT (SELECT id FROM subcategories WHERE slug = 'cakes'), (SELECT id FROM recipes WHERE slug = 'cupcake')
          WHERE NOT EXISTS (SELECT 1 FROM subcategories_recipes WHERE subcategory_id = (SELECT id FROM subcategories WHERE slug = 'cakes') AND recipe_id = (SELECT id FROM recipes WHERE slug = 'cupcake'));

          -- Insert recipe 'Французский круассан'
          INSERT INTO recipes (user_id, title, slug, description, image_url, portions, time_minutes, is_draft)
          SELECT (SELECT id FROM users WHERE surname = 'Лиза' AND name = 'Лебедева'), 'Французский круассан', 'french-croissant', 'Слоеный французский круассан с хрустящей корочкой.', NULL, NULL, 180, false
          WHERE NOT EXISTS (SELECT 1 FROM recipes WHERE slug = 'french-croissant');

          -- Ingredient: Тесто (500 г) for recipe 'Французский круассан'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count)
          SELECT (SELECT id FROM measure_units WHERE title = 'граммы'), (SELECT id FROM recipes WHERE slug = 'french-croissant'), 'Тесто', 500
          WHERE NOT EXISTS (SELECT 1 FROM ingredients WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'french-croissant') AND title = 'Тесто');

          -- Step 1 for recipe 'Французский круассан'
          INSERT INTO steps (recipe_id, step_number, description, image_url)
          SELECT (SELECT id FROM recipes WHERE slug = 'french-croissant'), 1, 'Приготовить слоеное тесто с большим количеством масла и сформировать круассаны, затем выпечь.', NULL
          WHERE NOT EXISTS (SELECT 1 FROM steps WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'french-croissant') AND step_number = 1);

          -- Nutrition for recipe 'Французский круассан'
          INSERT INTO nutrition_values (recipe_id, proteins, fats, carbohydrates)
          SELECT (SELECT id FROM recipes WHERE slug = 'french-croissant'), 6.0, 20.0, 28.0
          WHERE NOT EXISTS (SELECT 1 FROM nutrition_values WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'french-croissant'));

          -- Link recipe 'Французский круассан' to subcategory 'baked-dishes'
          INSERT INTO subcategories_recipes (subcategory_id, recipe_id)
          SELECT (SELECT id FROM subcategories WHERE slug = 'baked-dishes'), (SELECT id FROM recipes WHERE slug = 'french-croissant')
          WHERE NOT EXISTS (SELECT 1 FROM subcategories_recipes WHERE subcategory_id = (SELECT id FROM subcategories WHERE slug = 'baked-dishes') AND recipe_id = (SELECT id FROM recipes WHERE slug = 'french-croissant'));

          -- Insert recipe 'Банановые панкейки на рисовой муке'
          INSERT INTO recipes (user_id, title, slug, description, image_url, portions, time_minutes, is_draft)
          SELECT (SELECT id FROM users WHERE surname = 'Андреев' AND name = 'Никита'), 'Банановые панкейки на рисовой муке', 'banana-pancakes-with-rice-flour', 'Панкейки на рисовой муке с бананом — безглютеновая альтернатива.', NULL, NULL, 20, false
          WHERE NOT EXISTS (SELECT 1 FROM recipes WHERE slug = 'banana-pancakes-with-rice-flour');

          -- Ingredient: Рисовая мука (150 г) for recipe 'Банановые панкейки на рисовой муке'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count)
          SELECT (SELECT id FROM measure_units WHERE title = 'граммы'), (SELECT id FROM recipes WHERE slug = 'banana-pancakes-with-rice-flour'), 'Рисовая мука', 150
          WHERE NOT EXISTS (SELECT 1 FROM ingredients WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'banana-pancakes-with-rice-flour') AND title = 'Рисовая мука');

          -- Step 1 for recipe 'Банановые панкейки на рисовой муке'
          INSERT INTO steps (recipe_id, step_number, description, image_url)
          SELECT (SELECT id FROM recipes WHERE slug = 'banana-pancakes-with-rice-flour'), 1, 'Смешать рисовую муку с молоком/яйцом и растолченным бананом, пожарить на сковороде.', NULL
          WHERE NOT EXISTS (SELECT 1 FROM steps WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'banana-pancakes-with-rice-flour') AND step_number = 1);

          -- Nutrition for recipe 'Банановые панкейки на рисовой муке'
          INSERT INTO nutrition_values (recipe_id, proteins, fats, carbohydrates)
          SELECT (SELECT id FROM recipes WHERE slug = 'banana-pancakes-with-rice-flour'), 6.0, 10.0, 50.0
          WHERE NOT EXISTS (SELECT 1 FROM nutrition_values WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'banana-pancakes-with-rice-flour'));

          -- Link recipe 'Банановые панкейки на рисовой муке' to subcategory 'pancakes'
          INSERT INTO subcategories_recipes (subcategory_id, recipe_id)
          SELECT (SELECT id FROM subcategories WHERE slug = 'pancakes'), (SELECT id FROM recipes WHERE slug = 'banana-pancakes-with-rice-flour')
          WHERE NOT EXISTS (SELECT 1 FROM subcategories_recipes WHERE subcategory_id = (SELECT id FROM subcategories WHERE slug = 'pancakes') AND recipe_id = (SELECT id FROM recipes WHERE slug = 'banana-pancakes-with-rice-flour'));

          -- Insert recipe 'Грушевый тарт'
          INSERT INTO recipes (user_id, title, slug, description, image_url, portions, time_minutes, is_draft)
          SELECT (SELECT id FROM users WHERE surname = 'Малышев' AND name = 'Игорь'), 'Грушевый тарт', 'pear-tart', 'Нежный тарт с грушами и карамельной корочкой.', NULL, NULL, 70, false
          WHERE NOT EXISTS (SELECT 1 FROM recipes WHERE slug = 'pear-tart');

          -- Ingredient: Груши (4 шт) for recipe 'Грушевый тарт'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count)
          SELECT (SELECT id FROM measure_units WHERE title = 'штуки'), (SELECT id FROM recipes WHERE slug = 'pear-tart'), 'Груши', 4
          WHERE NOT EXISTS (SELECT 1 FROM ingredients WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'pear-tart') AND title = 'Груши');

          -- Step 1 for recipe 'Грушевый тарт'
          INSERT INTO steps (recipe_id, step_number, description, image_url)
          SELECT (SELECT id FROM recipes WHERE slug = 'pear-tart'), 1, 'Приготовить корж, выложить нарезанные груши и запечь до готовности.', NULL
          WHERE NOT EXISTS (SELECT 1 FROM steps WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'pear-tart') AND step_number = 1);

          -- Nutrition for recipe 'Грушевый тарт'
          INSERT INTO nutrition_values (recipe_id, proteins, fats, carbohydrates)
          SELECT (SELECT id FROM recipes WHERE slug = 'pear-tart'), 3.0, 12.0, 45.0
          WHERE NOT EXISTS (SELECT 1 FROM nutrition_values WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'pear-tart'));

          -- Link recipe 'Грушевый тарт' to subcategory 'pies'
          INSERT INTO subcategories_recipes (subcategory_id, recipe_id)
          SELECT (SELECT id FROM subcategories WHERE slug = 'pies'), (SELECT id FROM recipes WHERE slug = 'pear-tart')
          WHERE NOT EXISTS (SELECT 1 FROM subcategories_recipes WHERE subcategory_id = (SELECT id FROM subcategories WHERE slug = 'pies') AND recipe_id = (SELECT id FROM recipes WHERE slug = 'pear-tart'));

          -- Insert recipe 'Меренговый рулет с фисташками и малиной'
          INSERT INTO recipes (user_id, title, slug, description, image_url, portions, time_minutes, is_draft)
          SELECT (SELECT id FROM users WHERE surname = 'Грекова' AND name = 'Маргарита'), 'Меренговый рулет с фисташками и малиной', 'meringue-roll-with-pistachios-and-raspberries', 'Легкий меренговый рулет с кремом, фисташками и свежей малиной.', NULL, NULL, 120, false
          WHERE NOT EXISTS (SELECT 1 FROM recipes WHERE slug = 'meringue-roll-with-pistachios-and-raspberries');

          -- Ingredient: Белки (4 шт) for recipe 'Меренговый рулет с фисташками и малиной'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count)
          SELECT (SELECT id FROM measure_units WHERE title = 'штуки'), (SELECT id FROM recipes WHERE slug = 'meringue-roll-with-pistachios-and-raspberries'), 'Белки', 4
          WHERE NOT EXISTS (SELECT 1 FROM ingredients WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'meringue-roll-with-pistachios-and-raspberries') AND title = 'Белки');

          -- Step 1 for recipe 'Меренговый рулет с фисташками и малиной'
          INSERT INTO steps (recipe_id, step_number, description, image_url)
          SELECT (SELECT id FROM recipes WHERE slug = 'meringue-roll-with-pistachios-and-raspberries'), 1, 'Взбить белки с сахаром до устойчивых пиков, выпечь пласт и затем свернуть с кремом и ягодами.', NULL
          WHERE NOT EXISTS (SELECT 1 FROM steps WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'meringue-roll-with-pistachios-and-raspberries') AND step_number = 1);

          -- Nutrition for recipe 'Меренговый рулет с фисташками и малиной'
          INSERT INTO nutrition_values (recipe_id, proteins, fats, carbohydrates)
          SELECT (SELECT id FROM recipes WHERE slug = 'meringue-roll-with-pistachios-and-raspberries'), 6.0, 25.0, 60.0
          WHERE NOT EXISTS (SELECT 1 FROM nutrition_values WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'meringue-roll-with-pistachios-and-raspberries'));

          -- Link recipe 'Меренговый рулет с фисташками и малиной' to subcategory 'cakes'
          INSERT INTO subcategories_recipes (subcategory_id, recipe_id)
          SELECT (SELECT id FROM subcategories WHERE slug = 'cakes'), (SELECT id FROM recipes WHERE slug = 'meringue-roll-with-pistachios-and-raspberries')
          WHERE NOT EXISTS (SELECT 1 FROM subcategories_recipes WHERE subcategory_id = (SELECT id FROM subcategories WHERE slug = 'cakes') AND recipe_id = (SELECT id FROM recipes WHERE slug = 'meringue-roll-with-pistachios-and-raspberries'));

          -- Insert recipe 'Имбирное печенье'
          INSERT INTO recipes (user_id, title, slug, description, image_url, portions, time_minutes, is_draft)
          SELECT (SELECT id FROM users WHERE surname = 'Владимиров' AND name = 'Влад'), 'Имбирное печенье', 'ginger-cookies', 'Ароматное имбирное печенье с пряной корицей и имбирем.', NULL, NULL, 30, false
          WHERE NOT EXISTS (SELECT 1 FROM recipes WHERE slug = 'ginger-cookies');

          -- Ingredient: Мука (250 г) for recipe 'Имбирное печенье'
          INSERT INTO ingredients (measure_unit_id, recipe_id, title, count)
          SELECT (SELECT id FROM measure_units WHERE title = 'граммы'), (SELECT id FROM recipes WHERE slug = 'ginger-cookies'), 'Мука', 250
          WHERE NOT EXISTS (SELECT 1 FROM ingredients WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'ginger-cookies') AND title = 'Мука');

          -- Step 1 for recipe 'Имбирное печенье'
          INSERT INTO steps (recipe_id, step_number, description, image_url)
          SELECT (SELECT id FROM recipes WHERE slug = 'ginger-cookies'), 1, 'Приготовить тесто с имбирём и специями, сформировать печенье и выпечь до золотистости.', NULL
          WHERE NOT EXISTS (SELECT 1 FROM steps WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'ginger-cookies') AND step_number = 1);

          -- Nutrition for recipe 'Имбирное печенье'
          INSERT INTO nutrition_values (recipe_id, proteins, fats, carbohydrates)
          SELECT (SELECT id FROM recipes WHERE slug = 'ginger-cookies'), 5.0, 18.0, 60.0
          WHERE NOT EXISTS (SELECT 1 FROM nutrition_values WHERE recipe_id = (SELECT id FROM recipes WHERE slug = 'ginger-cookies'));

          -- Link recipe 'Имбирное печенье' to subcategory 'cookies'
          INSERT INTO subcategories_recipes (subcategory_id, recipe_id)
          SELECT (SELECT id FROM subcategories WHERE slug = 'cookies'), (SELECT id FROM recipes WHERE slug = 'ginger-cookies')
          WHERE NOT EXISTS (SELECT 1 FROM subcategories_recipes WHERE subcategory_id = (SELECT id FROM subcategories WHERE slug = 'cookies') AND recipe_id = (SELECT id FROM recipes WHERE slug = 'ginger-cookies'));






          INSERT INTO views (user_id, recipe_id, viewed_at)
          SELECT
          (SELECT id FROM users ORDER BY random() LIMIT 1) AS user_id,
          r.id AS recipe_id,
          (now()
          - (interval '1 day' * (floor(random() * 365)::int))
          - (interval '1 hour' * (floor(random() * 24)::int))
          ) AS viewed_at
          FROM recipes r, generate_series(1,3);

          -- ========================
          -- 2) Likes — 0..3 случайных лайка на рецепт (вероятностно)
          -- ========================
          -- Комментарий: генерируем до 3 попыток лайков на рецепт; фактическое число меньше благодаря фильтру WHERE random() < 0.6.
          INSERT INTO likes (user_id, recipe_id, liked_at)
          SELECT DISTINCT ON (u_id, r_id) u_id, r_id, liked_at
          FROM (
          SELECT
          (SELECT id FROM users ORDER BY random() LIMIT 1) AS u_id,
          r.id AS r_id,
          (now()
          - (interval '1 day' * (floor(random() * 365)::int))
          - (interval '1 hour' * (floor(random() * 24)::int))
          ) AS liked_at,
          random() AS rnd
          FROM recipes r, generate_series(1,3)
          ) t
          WHERE t.rnd < 0.6; -- примерно 60% шансов, что запись попадёт в результат

          -- ========================
          -- 3) Bookmarks — 0..2 случайных закладки на рецепт (вероятностно)
          -- ========================
          -- Комментарий: для каждого рецепта несколько попыток, фильтруем по вероятности, затем берем уникальные сочетания пользователь-рецепт.
          INSERT INTO bookmarks (user_id, recipe_id, created_at)
          SELECT DISTINCT ON (u_id, r_id) u_id, r_id, created_at
          FROM (
          SELECT
          (SELECT id FROM users ORDER BY random() LIMIT 1) AS u_id,
          r.id AS r_id,
          (now()
          - (interval '1 day' * (floor(random() * 365)::int))
          - (interval '1 hour' * (floor(random() * 24)::int))
          ) AS created_at,
          random() AS rnd
          FROM recipes r, generate_series(1,2)
          ) t
          WHERE t.rnd < 0.45; -- примерно 45% шансов, чтобы не перегружать закладки
`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      BEGIN;
      -- Best-effort rollback for recipes imported by this migration
      DELETE FROM nutrition_values WHERE recipe_id IN (SELECT id FROM recipes WHERE slug ~ '-[0-9a-fA-F]{6}$');
      DELETE FROM steps WHERE recipe_id IN (SELECT id FROM recipes WHERE slug ~ '-[0-9a-fA-F]{6}$');
      DELETE FROM ingredients WHERE recipe_id IN (SELECT id FROM recipes WHERE slug ~ '-[0-9a-fA-F]{6}$');
      DELETE FROM subcategories_recipes WHERE subcategory_id IN (SELECT id FROM subcategories WHERE slug LIKE 'ext-%');
      DELETE FROM subcategories WHERE slug LIKE 'ext-%';
      DELETE FROM recipes WHERE slug ~ '-[0-9a-fA-F]{6}$';
      COMMIT;
    `);
  }
}
