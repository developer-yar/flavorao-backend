BEGIN;

CREATE TABLE IF NOT EXISTS users (
            id SERIAL PRIMARY KEY,
            surname VARCHAR(100),
            name VARCHAR(100),
            avatar_url TEXT,
            created_at TIMESTAMP NOT NULL DEFAULT now(),
            updated_at TIMESTAMP NOT NULL DEFAULT now()
        );

        CREATE TABLE IF NOT EXISTS user_auth (
            user_id INT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
            email VARCHAR(100) NOT NULL UNIQUE,
            username VARCHAR(255) NOT NULL UNIQUE,
            password_hash VARCHAR(255) NOT NULL,
            created_at TIMESTAMP NOT NULL DEFAULT now()
        );

        CREATE TABLE IF NOT EXISTS auth_restore (
            id SERIAL PRIMARY KEY,
            user_auth_user_id INT NOT NULL REFERENCES user_auth(user_id) ON DELETE CASCADE,
            otp_code VARCHAR(6) NOT NULL,
            expires_at TIMESTAMP NOT NULL,
            verified BOOLEAN DEFAULT FALSE,
            created_at TIMESTAMP NOT NULL DEFAULT now()
        );

        CREATE TABLE IF NOT EXISTS categories (
            id SERIAL PRIMARY KEY,
            title VARCHAR(200) NOT NULL,
            slug VARCHAR(200) NOT NULL UNIQUE,
            description TEXT,
            iconUrl VARCHAR(200),
            created_at TIMESTAMP NOT NULL DEFAULT now()
        );

        CREATE TABLE IF NOT EXISTS subcategories (
            id SERIAL PRIMARY KEY,
            category_id INT NOT NULL REFERENCES categories(id) ON DELETE CASCADE,
            title VARCHAR(200) NOT NULL,
            slug VARCHAR(200) NOT NULL,
            UNIQUE(category_id, slug),
            created_at TIMESTAMP NOT NULL DEFAULT now()
        );

        CREATE TABLE IF NOT EXISTS meat_types (
            id SERIAL PRIMARY KEY,
            title VARCHAR(20) NOT NULL UNIQUE,
            created_at TIMESTAMP NOT NULL DEFAULT now()
        );

        CREATE TABLE IF NOT EXISTS garnish_types (
            id SERIAL PRIMARY KEY,
            title VARCHAR(20) NOT NULL UNIQUE,
            created_at TIMESTAMP NOT NULL DEFAULT now()
        );

        CREATE TABLE IF NOT EXISTS measure_units (
            id SERIAL PRIMARY KEY,
            title VARCHAR(50) NOT NULL UNIQUE,
            created_at TIMESTAMP NOT NULL DEFAULT now()
        );

        CREATE TABLE IF NOT EXISTS recipes (
            id SERIAL PRIMARY KEY,
            user_id INT REFERENCES users(id) ON DELETE SET NULL,
            meat_type_id INT REFERENCES meat_types(id) ON DELETE SET NULL,
            garnish_type_id INT REFERENCES garnish_types(id) ON DELETE SET NULL,
            title VARCHAR(255) NOT NULL,
            slug VARCHAR(255) NOT NULL UNIQUE,
            description TEXT,
            image_url TEXT,
            portions INT,
            time_minutes INT,
            is_draft BOOLEAN DEFAULT TRUE,
            created_at TIMESTAMP NOT NULL DEFAULT now(),
            updated_at TIMESTAMP NOT NULL DEFAULT now()
        );

        CREATE TABLE IF NOT EXISTS nutrition_values (
            recipe_id INT PRIMARY KEY REFERENCES recipes(id) ON DELETE CASCADE,
            proteins NUMERIC(8,2) NOT NULL,
            fats NUMERIC(8,2) NOT NULL,
            carbohydrates NUMERIC(8,2) NOT NULL,
            created_at TIMESTAMP NOT NULL DEFAULT now()
        );

        CREATE TABLE IF NOT EXISTS ingredients (
            id SERIAL PRIMARY KEY,
            measure_unit_id INT NOT NULL REFERENCES measure_units(id),
            recipe_id INT NOT NULL REFERENCES recipes(id) ON DELETE CASCADE,
            title VARCHAR(200) NOT NULL,
            count NUMERIC(10,3) NOT NULL,
            created_at TIMESTAMP NOT NULL DEFAULT now()
        );

        CREATE TABLE IF NOT EXISTS steps (
            id SERIAL PRIMARY KEY,
            recipe_id INT NOT NULL REFERENCES recipes(id) ON DELETE CASCADE,
            step_number INT NOT NULL,
            description TEXT NOT NULL,
            image_url TEXT,
            created_at TIMESTAMP NOT NULL DEFAULT now(),
            UNIQUE(recipe_id, step_number)
        );

        CREATE TABLE IF NOT EXISTS notes (
            id SERIAL PRIMARY KEY,
            user_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
            title VARCHAR(255),
            text TEXT NOT NULL,
            created_at TIMESTAMP NOT NULL DEFAULT now(),
            updated_at TIMESTAMP NOT NULL DEFAULT now()
        );

        CREATE TABLE IF NOT EXISTS followers (
            follower_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
            followee_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
            created_at TIMESTAMP NOT NULL DEFAULT now(),
            PRIMARY KEY (follower_id, followee_id),
            CHECK (follower_id <> followee_id)
        );

        CREATE TABLE IF NOT EXISTS views (
            recipe_id INT NOT NULL REFERENCES recipes(id) ON DELETE CASCADE,
            user_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
            created_at TIMESTAMP NOT NULL DEFAULT now(),
            PRIMARY KEY (recipe_id, user_id)
        );

        CREATE TABLE IF NOT EXISTS likes (
            recipe_id INT NOT NULL REFERENCES recipes(id) ON DELETE CASCADE,
            user_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
            created_at TIMESTAMP NOT NULL DEFAULT now(),
            PRIMARY KEY (recipe_id, user_id)
        );

        CREATE TABLE IF NOT EXISTS bookmarks (
            recipe_id INT NOT NULL REFERENCES recipes(id) ON DELETE CASCADE,
            user_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
            created_at TIMESTAMP NOT NULL DEFAULT now(),
            PRIMARY KEY (recipe_id, user_id)
        );

        CREATE TABLE IF NOT EXISTS comments (
            id SERIAL PRIMARY KEY,
            parent_comment_id INT REFERENCES comments(id) ON DELETE CASCADE,
            recipe_id INT NOT NULL REFERENCES recipes(id) ON DELETE CASCADE,
            user_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
            text TEXT NOT NULL,
            created_at TIMESTAMP NOT NULL DEFAULT now(),
            CHECK (parent_comment_id IS NULL OR parent_comment_id <> id)
        );

        CREATE TABLE IF NOT EXISTS subcategories_recipes (
            subcategory_id INT NOT NULL REFERENCES subcategories(id) ON DELETE CASCADE,
            recipe_id INT NOT NULL REFERENCES recipes(id) ON DELETE CASCADE,
            PRIMARY KEY (subcategory_id, recipe_id),
            created_at TIMESTAMP NOT NULL DEFAULT now()
        );

        CREATE TABLE IF NOT EXISTS recipe_recommendations (
            user_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
            recipe_id INT NOT NULL REFERENCES recipes(id) ON DELETE CASCADE,
            created_at TIMESTAMP NOT NULL DEFAULT now(),
            PRIMARY KEY (user_id, recipe_id)
        );

        CREATE INDEX IF NOT EXISTS idx_auth_restore_expires_at ON auth_restore(expires_at);
        CREATE INDEX IF NOT EXISTS idx_recipes_user_id ON recipes(user_id);
        CREATE INDEX IF NOT EXISTS idx_ingredients_recipe_id ON ingredients(recipe_id);
        CREATE INDEX IF NOT EXISTS idx_steps_recipe_id ON steps(recipe_id);
        CREATE INDEX IF NOT EXISTS idx_notes_user_id ON notes(user_id);
        CREATE INDEX IF NOT EXISTS idx_followers_followee_id ON followers(followee_id);
        CREATE INDEX IF NOT EXISTS idx_likes_user_id ON likes(user_id);
        CREATE INDEX IF NOT EXISTS idx_views_recipe_id ON views(recipe_id);
        CREATE INDEX IF NOT EXISTS idx_bookmarks_user_id ON bookmarks(user_id);
        CREATE INDEX IF NOT EXISTS idx_subcategories_recipes_recipe_id ON subcategories_recipes(recipe_id);
        CREATE INDEX IF NOT EXISTS idx_recipe_recommendations_recipe_id ON recipe_recommendations(recipe_id);
        CREATE INDEX IF NOT EXISTS idx_comments_recipe_id ON comments(recipe_id);
        CREATE INDEX IF NOT EXISTS idx_comments_parent_id ON comments(parent_comment_id);

        CREATE OR REPLACE FUNCTION set_updated_at()
        RETURNS TRIGGER AS $$
        BEGIN
        NEW.updated_at = now();
        RETURN NEW;
        END;
        $$ LANGUAGE plpgsql;

        DO $$
        DECLARE
            use_execute_function BOOLEAN := (current_setting('server_version_num')::int >= 110000);
            sql_text TEXT;
        BEGIN
            IF use_execute_function THEN
                sql_text := 'DROP TRIGGER IF EXISTS trg_set_updated_at_users ON users; CREATE TRIGGER trg_set_updated_at_users BEFORE UPDATE ON users FOR EACH ROW EXECUTE FUNCTION set_updated_at();';
                EXECUTE sql_text;

                sql_text := 'DROP TRIGGER IF EXISTS trg_set_updated_at_recipes ON recipes; CREATE TRIGGER trg_set_updated_at_recipes BEFORE UPDATE ON recipes FOR EACH ROW EXECUTE FUNCTION set_updated_at();';
                EXECUTE sql_text;

                sql_text := 'DROP TRIGGER IF EXISTS trg_set_updated_at_notes ON notes; CREATE TRIGGER trg_set_updated_at_notes BEFORE UPDATE ON notes FOR EACH ROW EXECUTE FUNCTION set_updated_at();';
                EXECUTE sql_text;
            ELSE
                sql_text := 'DROP TRIGGER IF EXISTS trg_set_updated_at_users ON users; CREATE TRIGGER trg_set_updated_at_users BEFORE UPDATE ON users FOR EACH ROW EXECUTE PROCEDURE set_updated_at();';
                EXECUTE sql_text;

                sql_text := 'DROP TRIGGER IF EXISTS trg_set_updated_at_recipes ON recipes; CREATE TRIGGER trg_set_updated_at_recipes BEFORE UPDATE ON recipes FOR EACH ROW EXECUTE PROCEDURE set_updated_at();';
                EXECUTE sql_text;

                sql_text := 'DROP TRIGGER IF EXISTS trg_set_updated_at_notes ON notes; CREATE TRIGGER trg_set_updated_at_notes BEFORE UPDATE ON notes FOR EACH ROW EXECUTE PROCEDURE set_updated_at();';
                EXECUTE sql_text;
            END IF;
        END$$;

      -- measure units
      INSERT INTO measure_units (title, created_at) VALUES ('граммы', now()) ON CONFLICT (title) DO NOTHING;
      INSERT INTO measure_units (title, created_at) VALUES ('килограммы', now()) ON CONFLICT (title) DO NOTHING;
      INSERT INTO measure_units (title, created_at) VALUES ('миллиграммы', now()) ON CONFLICT (title) DO NOTHING;
      INSERT INTO measure_units (title, created_at) VALUES ('миллилитры', now()) ON CONFLICT (title) DO NOTHING;
      INSERT INTO measure_units (title, created_at) VALUES ('литры', now()) ON CONFLICT (title) DO NOTHING;
      INSERT INTO measure_units (title, created_at) VALUES ('столовые ложки', now()) ON CONFLICT (title) DO NOTHING;
      INSERT INTO measure_units (title, created_at) VALUES ('чайные ложки', now()) ON CONFLICT (title) DO NOTHING;
      INSERT INTO measure_units (title, created_at) VALUES ('штуки', now()) ON CONFLICT (title) DO NOTHING;
      INSERT INTO measure_units (title, created_at) VALUES ('пучки', now()) ON CONFLICT (title) DO NOTHING;
      INSERT INTO measure_units (title, created_at) VALUES ('стаканы', now()) ON CONFLICT (title) DO NOTHING;
      INSERT INTO measure_units (title, created_at) VALUES ('щепотки', now()) ON CONFLICT (title) DO NOTHING;

      -- meat types
      INSERT INTO meat_types (title, created_at) VALUES ('Говядина', now()) ON CONFLICT (title) DO NOTHING;
      INSERT INTO meat_types (title, created_at) VALUES ('Курица', now()) ON CONFLICT (title) DO NOTHING;
      INSERT INTO meat_types (title, created_at) VALUES ('Утка', now()) ON CONFLICT (title) DO NOTHING;
      INSERT INTO meat_types (title, created_at) VALUES ('Свинина', now()) ON CONFLICT (title) DO NOTHING;
      INSERT INTO meat_types (title, created_at) VALUES ('Индейка', now()) ON CONFLICT (title) DO NOTHING;

      -- garnish types
      INSERT INTO garnish_types (title, created_at) VALUES ('Фасоль', now()) ON CONFLICT (title) DO NOTHING;
      INSERT INTO garnish_types (title, created_at) VALUES ('Гречка', now()) ON CONFLICT (title) DO NOTHING;
      INSERT INTO garnish_types (title, created_at) VALUES ('Капуста', now()) ON CONFLICT (title) DO NOTHING;
      INSERT INTO garnish_types (title, created_at) VALUES ('Другие овощи', now()) ON CONFLICT (title) DO NOTHING;
      INSERT INTO garnish_types (title, created_at) VALUES ('Паста', now()) ON CONFLICT (title) DO NOTHING;
      INSERT INTO garnish_types (title, created_at) VALUES ('Картошка', now()) ON CONFLICT (title) DO NOTHING;
      INSERT INTO garnish_types (title, created_at) VALUES ('Рис', now()) ON CONFLICT (title) DO NOTHING;
      INSERT INTO garnish_types (title, created_at) VALUES ('Спагетти', now()) ON CONFLICT (title) DO NOTHING;

      -- Categories
      INSERT INTO categories (title, slug, description, icon_url) VALUES
        ('Салаты', 'salads', 'В том виде и разнообразии, к которому мы привыкли, салаты существуют только в России и нигде больше. Чем закусывать первую рюмку? Винегретом! Без чего не бывает Нового года? Без оливье. Чем угощать гостей на Восьмое марта? «Мимозой», желтой и пушистой, как сам весенний цветок.', 'salads.svg'),
        ('Закуски', 'snacks', 'Небольшое вступление к основным блюдам, основная роль которого — возбудить аппетит, — вот классическое определение закуски. Но для русского стола закуска — это нечто большее.', 'snacks.svg'),
        ('Первые блюда', 'first-dish', 'Суп для нас — воплощение домашнего обеда. Он наполняет кухню особенным ароматом, сигнализирующим домашним: «Пора садиться за стол и брать большую ложку».', 'first-dish.svg'),
        ('Вторые блюда', 'second-dish', 'Основное блюдо — кульминация любого обеда или ужина. Обычно это мясо, птица или рыба, приготовленные целиком или порционно в духовке или на сковороде.', 'second-dish.svg'),
        ('Десерты и выпечка', 'dessert', 'Самая сакральная часть кулинарной науки. Есть в этом своя алхимия: как из разрозненных элементарных частиц вроде муки, воды, молока и масла рождаются воздушное тесто для профитролей, нежный массив домашнего «Наполеона» или хрустящее песочное печенье.', 'dessert.svg'),
        ('Блюда на гриле', 'grilled-dishes', 'Еда, приготовленная на гриле, имеет особый аромат и вкус. Даже обычная куриная грудка станет изысканным блюдом при готовке на огне, что уж говорить о стейках, рёбрышках.', 'grilled-dishes.svg'),
        ('Веганская кухня', 'vegan', 'Веганская кухня предлагает бесчисленное множество вариантов блюд, включая разнообразные супы, салаты, гарниры, основные блюда и десерты, приготовленные из самых разнообразных растительных ингредиентов.', 'vegan.svg'),
        ('Детские блюда', 'children-dishes', 'Вкусные и полезные блюда для детей', 'children-dishes.svg'),
        ('Лечебное питание', 'healthy-food', 'Лечебные диеты способствуют скорейшему выздоровлению, восполняя недостаток питательных веществ и витаминов', 'healthy-food.svg'),
        ('Национальные', 'national', 'Популярные блюда разных стран', 'national.svg'),
        ('Соусы', 'sauces', 'Соус — визитная карточка любого блюда.', 'sauces.svg'),
        ('Домашние заготовки', 'preserves', 'Мы давно перестали относиться к консервированию как к унылой обязанности. Солить огурцы, квасить капусту, мариновать помидоры и грибы — это не только бюджетный способ обеспечить себя витаминами на зиму, но и в каком-то смысле акт творчества.', 'preserves.svg'),
        ('Напитки', 'drinks', 'Культура приготовления напитков — целая вселенная. Кофе, чай, какао — классические напитки на завтрак. Компоты, морсы, соки — на обед. Вечером не грех выпить коктейль. А есть еще напитки сезонные.', 'drinks.svg');

      -- Subcategories for "salads"
      INSERT INTO subcategories (category_id, title, slug) VALUES
        ((SELECT id FROM categories WHERE slug = 'salads'), 'Мясные салаты', 'meat-salads'),
        ((SELECT id FROM categories WHERE slug = 'salads'), 'Рыбные салаты', 'fish-salads'),
        ((SELECT id FROM categories WHERE slug = 'salads'), 'Овощные салаты', 'vegetables-salads'),
        ((SELECT id FROM categories WHERE slug = 'salads'), 'Тёплые салаты', 'warm-salads');

      -- Subcategories for "snacks"
      INSERT INTO subcategories (category_id, title, slug) VALUES
        ((SELECT id FROM categories WHERE slug = 'snacks'), 'Мясные закуски', 'meat-snacks'),
        ((SELECT id FROM categories WHERE slug = 'snacks'), 'Рыбные закуски', 'fish-snacks'),
        ((SELECT id FROM categories WHERE slug = 'snacks'), 'Овощные закуски', 'vegetables-snacks'),
        ((SELECT id FROM categories WHERE slug = 'snacks'), 'Тёплые закуски', 'warm-snacks'),
        ((SELECT id FROM categories WHERE slug = 'snacks'), 'Бутерброды', 'sandwiches'),
        ((SELECT id FROM categories WHERE slug = 'snacks'), 'Фастфуд', 'fast-food');

      -- Subcategories for "first-dish"
      INSERT INTO subcategories (category_id, title, slug) VALUES
        ((SELECT id FROM categories WHERE slug = 'first-dish'), 'Мясные супы', 'meat-soups'),
        ((SELECT id FROM categories WHERE slug = 'first-dish'), 'Овощные супы', 'vegetable-soups'),
        ((SELECT id FROM categories WHERE slug = 'first-dish'), 'Бульоны', 'broths'),
        ((SELECT id FROM categories WHERE slug = 'first-dish'), 'Холодные супы', 'cold-soups'),
        ((SELECT id FROM categories WHERE slug = 'first-dish'), 'Диетические супы', 'diet-soups');

      -- Subcategories for "second-dish"
      INSERT INTO subcategories (category_id, title, slug) VALUES
        ((SELECT id FROM categories WHERE slug = 'second-dish'), 'Мясные', 'meat'),
        ((SELECT id FROM categories WHERE slug = 'second-dish'), 'Рыбные', 'fish'),
        ((SELECT id FROM categories WHERE slug = 'second-dish'), 'Овощные', 'vegetables'),
        ((SELECT id FROM categories WHERE slug = 'second-dish'), 'Из птицы', 'poultry'),
        ((SELECT id FROM categories WHERE slug = 'second-dish'), 'Из грибов', 'mushroom-dish'),
        ((SELECT id FROM categories WHERE slug = 'second-dish'), 'Из субпродуктов', 'offal-dish'),
        ((SELECT id FROM categories WHERE slug = 'second-dish'), 'На пару', 'steamed-dishes'),
        ((SELECT id FROM categories WHERE slug = 'second-dish'), 'Пельмени и вареники', 'dumplings'),
        ((SELECT id FROM categories WHERE slug = 'second-dish'), 'Мучные гарниры', 'flour-side-dishes'),
        ((SELECT id FROM categories WHERE slug = 'second-dish'), 'Овощные гарниры', 'vegetable-side-dishes'),
        ((SELECT id FROM categories WHERE slug = 'second-dish'), 'Пицца', 'pizza'),
        ((SELECT id FROM categories WHERE slug = 'second-dish'), 'Суши', 'sushi');

      -- Subcategories for "dessert"
      INSERT INTO subcategories (category_id, title, slug) VALUES
        ((SELECT id FROM categories WHERE slug = 'dessert'), 'Блины и оладьи', 'pancakes'),
        ((SELECT id FROM categories WHERE slug = 'dessert'), 'Пироги и пончики', 'pies'),
        ((SELECT id FROM categories WHERE slug = 'dessert'), 'Рулеты', 'rolls'),
        ((SELECT id FROM categories WHERE slug = 'dessert'), 'Кексы и маффины', 'cupcakes'),
        ((SELECT id FROM categories WHERE slug = 'dessert'), 'Сырники и ватрушки', 'cottage-cheese-pancakes'),
        ((SELECT id FROM categories WHERE slug = 'dessert'), 'Из слоёного теста', 'puff-pastry'),
        ((SELECT id FROM categories WHERE slug = 'dessert'), 'Из заварного теста', 'choux-pastry'),
        ((SELECT id FROM categories WHERE slug = 'dessert'), 'Из дрожжевого теста', 'yeast-dough'),
        ((SELECT id FROM categories WHERE slug = 'dessert'), 'Булочки и сдоба', 'buns'),
        ((SELECT id FROM categories WHERE slug = 'dessert'), 'Хлеб', 'bread'),
        ((SELECT id FROM categories WHERE slug = 'dessert'), 'Тесто на пиццу', 'pizza-dough'),
        ((SELECT id FROM categories WHERE slug = 'dessert'), 'Кремы', 'creams');

      -- Subcategories for "grilled-dishes"
      INSERT INTO subcategories (category_id, title, slug) VALUES
        ((SELECT id FROM categories WHERE slug = 'grilled-dishes'), 'Говядина', 'grilled-beef'),
        ((SELECT id FROM categories WHERE slug = 'grilled-dishes'), 'Свинина', 'grilled-pork'),
        ((SELECT id FROM categories WHERE slug = 'grilled-dishes'), 'Птица', 'grilled-poultry'),
        ((SELECT id FROM categories WHERE slug = 'grilled-dishes'), 'Рыба', 'grilled-fish'),
        ((SELECT id FROM categories WHERE slug = 'grilled-dishes'), 'Грибы', 'grilled-mushrooms'),
        ((SELECT id FROM categories WHERE slug = 'grilled-dishes'), 'Овощи', 'grilled-vegetables');

      -- Subcategories for "vegan"
      INSERT INTO subcategories (category_id, title, slug) VALUES
        ((SELECT id FROM categories WHERE slug = 'vegan'), 'Закуски', 'snacks'),
        ((SELECT id FROM categories WHERE slug = 'vegan'), 'Первые блюда', 'first-dish'),
        ((SELECT id FROM categories WHERE slug = 'vegan'), 'Вторые блюда', 'second-dish'),
        ((SELECT id FROM categories WHERE slug = 'vegan'), 'Гарниры', 'side-dishes'),
        ((SELECT id FROM categories WHERE slug = 'vegan'), 'Десерты', 'desserts'),
        ((SELECT id FROM categories WHERE slug = 'vegan'), 'Выпечка', 'bakery'),
        ((SELECT id FROM categories WHERE slug = 'vegan'), 'Сыроедческие блюда', 'raw-food-dishes'),
        ((SELECT id FROM categories WHERE slug = 'vegan'), 'Напитки', 'drinks');

      -- Subcategories for "children-dishes"
      INSERT INTO subcategories (category_id, title, slug) VALUES
        ((SELECT id FROM categories WHERE slug = 'children-dishes'), 'Первые блюда', 'first-dish'),
        ((SELECT id FROM categories WHERE slug = 'children-dishes'), 'Вторые блюда', 'second-dish'),
        ((SELECT id FROM categories WHERE slug = 'children-dishes'), 'Гарниры', 'side-dishes'),
        ((SELECT id FROM categories WHERE slug = 'children-dishes'), 'Выпечка', 'bakery'),
        ((SELECT id FROM categories WHERE slug = 'children-dishes'), 'Без глютена', 'gluten-free'),
        ((SELECT id FROM categories WHERE slug = 'children-dishes'), 'Без сахара', 'sugar-free'),
        ((SELECT id FROM categories WHERE slug = 'children-dishes'), 'Без аллергенов', 'allergen-free'),
        ((SELECT id FROM categories WHERE slug = 'children-dishes'), 'Блюда для прикорма', 'for-baby');

      -- Subcategories for "healthy-food"
      INSERT INTO subcategories (category_id, title, slug) VALUES
        ((SELECT id FROM categories WHERE slug = 'healthy-food'), 'Детская диета', 'children-diet'),
        ((SELECT id FROM categories WHERE slug = 'healthy-food'), 'Диета №1', 'diet-1'),
        ((SELECT id FROM categories WHERE slug = 'healthy-food'), 'Диета №2', 'diet-2'),
        ((SELECT id FROM categories WHERE slug = 'healthy-food'), 'Диета №3', 'diet-3'),
        ((SELECT id FROM categories WHERE slug = 'healthy-food'), 'Диета №4', 'diet-4'),
        ((SELECT id FROM categories WHERE slug = 'healthy-food'), 'Диета №5', 'diet-5'),
        ((SELECT id FROM categories WHERE slug = 'healthy-food'), 'Диета №6', 'diet-6'),
        ((SELECT id FROM categories WHERE slug = 'healthy-food'), 'Диета №7', 'diet-7'),
        ((SELECT id FROM categories WHERE slug = 'healthy-food'), 'Диета №8', 'diet-8'),
        ((SELECT id FROM categories WHERE slug = 'healthy-food'), 'Диета №9', 'diet-9'),
        ((SELECT id FROM categories WHERE slug = 'healthy-food'), 'Диета №10', 'diet-10'),
        ((SELECT id FROM categories WHERE slug = 'healthy-food'), 'Диета №11', 'diet-11'),
        ((SELECT id FROM categories WHERE slug = 'healthy-food'), 'Диета №12', 'diet-12'),
        ((SELECT id FROM categories WHERE slug = 'healthy-food'), 'Без глютена', 'gluten-free-diet'),
        ((SELECT id FROM categories WHERE slug = 'healthy-food'), 'Без аллергенов', 'allergen-free-diet');

      -- Subcategories for "national"
      INSERT INTO subcategories (category_id, title, slug) VALUES
        ((SELECT id FROM categories WHERE slug = 'national'), 'Американская кухня', 'american'),
        ((SELECT id FROM categories WHERE slug = 'national'), 'Армянская кухня', 'armenian'),
        ((SELECT id FROM categories WHERE slug = 'national'), 'Греческая кухня', 'greek'),
        ((SELECT id FROM categories WHERE slug = 'national'), 'Грузинская кухня', 'georgian'),
        ((SELECT id FROM categories WHERE slug = 'national'), 'Итальянская кухня', 'italian'),
        ((SELECT id FROM categories WHERE slug = 'national'), 'Испанская кухня', 'spanish'),
        ((SELECT id FROM categories WHERE slug = 'national'), 'Китайская кухня', 'chinese'),
        ((SELECT id FROM categories WHERE slug = 'national'), 'Мексиканская кухня', 'mexican'),
        ((SELECT id FROM categories WHERE slug = 'national'), 'Паназиатская кухня', 'pan-asian'),
        ((SELECT id FROM categories WHERE slug = 'national'), 'Русская кухня', 'russian'),
        ((SELECT id FROM categories WHERE slug = 'national'), 'Турецкая кухня', 'turkish'),
        ((SELECT id FROM categories WHERE slug = 'national'), 'Французская кухня', 'french'),
        ((SELECT id FROM categories WHERE slug = 'national'), 'Шведская кухня', 'swedish'),
        ((SELECT id FROM categories WHERE slug = 'national'), 'Японская кухня', 'japanese'),
        ((SELECT id FROM categories WHERE slug = 'national'), 'Другая кухня', 'other');

      -- Subcategories for "sauces"
      INSERT INTO subcategories (category_id, title, slug) VALUES
        ((SELECT id FROM categories WHERE slug = 'sauces'), 'Соусы мясные', 'meat-sauces'),
        ((SELECT id FROM categories WHERE slug = 'sauces'), 'Соусы сырные', 'cheese-sauces'),
        ((SELECT id FROM categories WHERE slug = 'sauces'), 'Маринады', 'marinades');

      -- Subcategories for "preserves"
      INSERT INTO subcategories (category_id, title, slug) VALUES
        ((SELECT id FROM categories WHERE slug = 'preserves'), 'Мясные заготовки', 'meat-preserves'),
        ((SELECT id FROM categories WHERE slug = 'preserves'), 'Рыбные заготовки', 'fish-preserves'),
        ((SELECT id FROM categories WHERE slug = 'preserves'), 'Из огурцов', 'cucumber-preserves'),
        ((SELECT id FROM categories WHERE slug = 'preserves'), 'Из томатов', 'tomato-preserves'),
        ((SELECT id FROM categories WHERE slug = 'preserves'), 'Из грибов', 'mushroom-preserves'),
        ((SELECT id FROM categories WHERE slug = 'preserves'), 'Овощные заготовки', 'vegetable-preserves'),
        ((SELECT id FROM categories WHERE slug = 'preserves'), 'Салаты и икра', 'salads-preserves'),
        ((SELECT id FROM categories WHERE slug = 'preserves'), 'Из фруктов и ягод', 'fruit-preserves');

      -- Subcategories for "drinks"
      INSERT INTO subcategories (category_id, title, slug) VALUES
        ((SELECT id FROM categories WHERE slug = 'drinks'), 'Соки и фреши', 'juices'),
        ((SELECT id FROM categories WHERE slug = 'drinks'), 'Смузи', 'smoothies'),
        ((SELECT id FROM categories WHERE slug = 'drinks'), 'Компоты', 'compotes'),
        ((SELECT id FROM categories WHERE slug = 'drinks'), 'Кисели', 'jelly'),
        ((SELECT id FROM categories WHERE slug = 'drinks'), 'Кофе', 'coffee'),
        ((SELECT id FROM categories WHERE slug = 'drinks'), 'Лечебный чай', 'health-tea'),
        ((SELECT id FROM categories WHERE slug = 'drinks'), 'Квас', 'kvass'),
        ((SELECT id FROM categories WHERE slug = 'drinks'), 'Коктейли', 'cocktails'),
        ((SELECT id FROM categories WHERE slug = 'drinks'), 'Алкогольные', 'alcohol');

      -- Users
      INSERT INTO users (surname, name, avatar_url) VALUES
        ('Андреев', 'Никита', '9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d.jpg'),
        ('Грекова', 'Маргарита', '0a2c9f7a-1cde-4f3b-9b2a-3f9d5b6c1a2b.jpg'),
        ('Горохова', 'Ангелина', '1f3d2e4c-5b6a-47d9-9a2b-4c3d5e6f7a8b.jpg'),
        ('Самсонова', 'Арина', '2a4b6c8d-9e0f-4a1b-8c2d-6e7f8a9b0c1d.jpg'),
        ('Васильева', 'Марина', '3b5c7d9e-0a1b-4c2d-9e3f-7a8b9c0d1e2f.jpg'),
        ('Иванов', 'Дмитрий', '4c6d8e0f-1b2c-4d3e-8f4a-8b9c0d1e2f3a.jpg'),
        ('Кириллова', 'Оксана', '5d7e9f1a-2c3d-4e5f-9a5b-9c0d1e2f3a4b.jpg'),
        ('Петров', 'Сергей', '6e8f0a2b-3d4e-5f6a-0b6c-0d1e2f3a4b5c.jpg'),
        ('Романова', 'Екатерина', '7f901b3c-4e5f-6a7b-1c7d-1e2f3a4b5c6d.jpg'),
        ('Александров', 'Алексей', '8a012c4d-5f6a-7b8c-2d8e-2f3a4b5c6d7e.jpg'),
        ('Владимиров', 'Влад', '9b123d5e-6a7b-8c9d-3e9f-3a4b5c6d7e8f.jpg'),
        ('Смирнова', 'Елена', 'a1b234c5-7b8c-9d0e-4f0a-4b5c6d7e8f9a.jpg'),
        ('Лебедева', 'Лиза', 'b2c345d6-8c9d-0e1f-5a1b-5c6d7e8f9a0b.jpg'),
        ('Михайлов', 'Михаил', 'c3d456e7-9d0e-1f2a-6b2c-6d7e8f9a0b1c.jpg'),
        ('Николаева', 'Ольга', 'd4e567f8-0e1f-2a3b-7c3d-7e8f9a0b1c2d.jpg');

      -- Auth Data for users
      INSERT INTO user_auth (user_id, email, username, password_hash) VALUES
        ((SELECT id FROM users WHERE surname = 'Андреев' AND name = 'Никита'), 'nikita.andreev@gmail.com', 'nikita.andreev', '$2b$10$K1mYh7V9ZfPq2a9G8eQ6eu1p4uV0jZb2x3cYfV7qP0u1a2b3c4d5.'),
        ((SELECT id FROM users WHERE surname = 'Грекова' AND name = 'Маргарита'), 'margarita.grekova@mail.ru', 'margarita_g', '$2b$10$Zp4Vx9N3hQeT7bW1s2R6uO7c9kL0mN1o2p3qR4tS5u6v7w8x9y0a.'),
        ((SELECT id FROM users WHERE surname = 'Горохова' AND name = 'Ангелина'), 'angelina.gorokhova@ya.ru', 'angela.gor', '$2b$12$9kL0mN1o2p3qR4tS5u6v7w8x9y0a1b2c3d4e5f6g7h8i9j0k1l2m'),
        ((SELECT id FROM users WHERE surname = 'Самсонова' AND name = 'Арина'), 'arina.samsonova@icloud.com', 'arina_s', '$2b$10$e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0u1v2w3x4y5z6a7b8c9d'),
        ((SELECT id FROM users WHERE surname = 'Васильева' AND name = 'Марина'), 'marina.vasilieva@yahoo.com', 'marina.v', '$2b$11$h7i8j9k0l1m2n3o4p5q6r7s8t9u0v1w2x3y4z5a6b7c8d9e0f1'),
        ((SELECT id FROM users WHERE surname = 'Иванов' AND name = 'Дмитрий'), 'd.ivanov@outlook.com', 'dmitry.ivanov', '$2b$10$A1b2C3d4E5f6G7h8I9j0K1l2M3n4O5p6Q7r8S9t0u1v2w3x4y5'),
        ((SELECT id FROM users WHERE surname = 'Кириллова' AND name = 'Оксана'), 'oksana.kirillova@proton.me', 'oksana.k', '$2b$12$B2c3D4e5F6g7H8i9J0k1L2m3N4o5P6q7R8s9T0u1V2w3X4y5Z6'),
        ((SELECT id FROM users WHERE surname = 'Петров' AND name = 'Сергей'), 'sergey.petrov@mail.ru', 'sergey_petrov', '$2b$10$C3d4E5f6G7h8I9j0K1l2M3n4O5p6Q7r8S9t0u1v2w3x4y5z6a7'),
        ((SELECT id FROM users WHERE surname = 'Романова' AND name = 'Екатерина'), 'kate.romanova@gmail.com', 'kate.romanova', '$2b$10$D4e5F6g7H8i9J0k1L2m3N4o5P6q7R8s9T0u1V2w3X4y5Z6a7b8'),
        ((SELECT id FROM users WHERE surname = 'Александров' AND name = 'Алексей'), 'a.alexandrov@example.com', 'alex.alexandrov', '$2b$10$E5f6G7h8I9j0K1l2M3n4O5p6Q7r8S9t0u1v2w3x4y5z6a7b8c9'),
        ((SELECT id FROM users WHERE surname = 'Владимиров' AND name = 'Влад'), 'vlad.vladimirov@rambler.ru', 'vlad.v', '$2b$10$F6g7H8i9J0k1L2m3N4o5P6q7R8s9T0u1V2w3X4y5Z6a7b8c9d0'),
        ((SELECT id FROM users WHERE surname = 'Смирнова' AND name = 'Елена'), 'elena.smirnova@hotmail.com', 'elena.smirnova', '$2b$11$G7h8I9j0K1l2M3n4O5p6Q7r8S9t0u1v2w3x4y5z6a7b8c9d0e1'),
        ((SELECT id FROM users WHERE surname = 'Лебедева' AND name = 'Лиза'), 'liza.lebedeva@gmail.com', 'liza_leb', '$2b$12$H8i9J0k1L2m3N4o5P6q7R8s9T0u1V2w3x4y5Z6a7b8c9d0e1f2'),
        ((SELECT id FROM users WHERE surname = 'Михайлов' AND name = 'Михаил'), 'mikhail.mihailov@yandex.ru', 'mikhail77', '$2b$10$I9j0K1l2M3n4O5p6Q7r8S9t0u1v2w3x4y5z6a7b8c9d0e1f2g3'),
        ((SELECT id FROM users WHERE surname = 'Николаева' AND name = 'Ольга'), 'olga.nikolaeva@mail.ru', 'olga.n', '$2b$10$J0k1L2m3N4o5P6q7R8s9T0u1v2w3x4y5z6a7b8c9d0e1f2g3h4');
  
      -- OTP restore entries (auth_restore)
      INSERT INTO auth_restore (user_auth_user_id, otp_code, expires_at, verified) VALUES
        ((SELECT user_id FROM user_auth WHERE username = 'nikita.andreev'), '482913', now() + interval '1 hour', false),
        ((SELECT user_id FROM user_auth WHERE username = 'margarita_g'), '039201', now() + interval '30 minutes', false),
        ((SELECT user_id FROM user_auth WHERE username = 'angela.gor'), '775310', now() + interval '2 hours', false),
        ((SELECT user_id FROM user_auth WHERE username = 'arina_s'), '220045', now() + interval '45 minutes', true),
        ((SELECT user_id FROM user_auth WHERE username = 'marina.v'), '918273', now() + interval '90 minutes', false),
        ((SELECT user_id FROM user_auth WHERE username = 'dmitry.ivanov'), '004412', now() + interval '1 hour', false),
        ((SELECT user_id FROM user_auth WHERE username = 'oksana.k'), '557701', now() + interval '15 minutes', true),
        ((SELECT user_id FROM user_auth WHERE username = 'sergey_petrov'), '660099', now() + interval '3 hours', false),
        ((SELECT user_id FROM user_auth WHERE username = 'kate.romanova'), '312456', now() + interval '1 hour', false),
        ((SELECT user_id FROM user_auth WHERE username = 'alex.alexandrov'), '890123', now() + interval '2 hours', false),
        ((SELECT user_id FROM user_auth WHERE username = 'vlad.v'), '101112', now() + interval '1 hour', false),
        ((SELECT user_id FROM user_auth WHERE username = 'elena.smirnova'), '777888', now() + interval '20 minutes', false),
        ((SELECT user_id FROM user_auth WHERE username = 'liza_leb'), '424242', now() + interval '10 minutes', true),
        ((SELECT user_id FROM user_auth WHERE username = 'mikhail77'), '990011', now() + interval '1 hour', false),
        ((SELECT user_id FROM user_auth WHERE username = 'olga.n'), '123789', now() + interval '50 minutes', false);

        INSERT INTO recipes (user_id, meat_type_id, garnish_type_id, title, slug, description, image_url, portions, time_minutes, created_at, updated_at) VALUES ((SELECT id FROM users ORDER BY id LIMIT 1 OFFSET 0), (SELECT id FROM meat_types WHERE title = 'Курица' LIMIT 1), NULL, 'Курица «Пикассо»', 'kuritsa-pikasso', 'Яркое блюдо из курицы получило свое название благодаря разноцветным овощам, которые используются в его приготовлении.', '5bf17972-3d5f-4538-b488-c9c873b49428.jpg', 4, 45, now(), now());

        INSERT INTO nutrition_values (recipe_id, proteins, fats, carbohydrates, created_at) VALUES ((SELECT id FROM recipes WHERE slug = 'kuritsa-pikasso' LIMIT 1), 10.66, 6.50, 3.20, now());

        INSERT INTO ingredients (measure_unit_id, recipe_id, title, count, created_at) VALUES ((SELECT id FROM measure_units WHERE title = 'штуки' LIMIT 1), (SELECT id FROM recipes WHERE slug = 'kuritsa-pikasso' LIMIT 1), 'Куриная грудка', 4.000, now());

        INSERT INTO ingredients (measure_unit_id, recipe_id, title, count, created_at) VALUES ((SELECT id FROM measure_units WHERE title = 'штуки' LIMIT 1), (SELECT id FROM recipes WHERE slug = 'kuritsa-pikasso' LIMIT 1), 'Лук', 2.000, now());

        INSERT INTO ingredients (measure_unit_id, recipe_id, title, count, created_at) VALUES ((SELECT id FROM measure_units WHERE title = 'штуки' LIMIT 1), (SELECT id FROM recipes WHERE slug = 'kuritsa-pikasso' LIMIT 1), 'Сладкий перец', 3.000, now());

        INSERT INTO ingredients (measure_unit_id, recipe_id, title, count, created_at) VALUES ((SELECT id FROM measure_units WHERE title = 'штуки' LIMIT 1), (SELECT id FROM recipes WHERE slug = 'kuritsa-pikasso' LIMIT 1), 'Чеснок', 3.000, now());

        INSERT INTO ingredients (measure_unit_id, recipe_id, title, count, created_at) VALUES ((SELECT id FROM measure_units WHERE title = 'штуки' LIMIT 1), (SELECT id FROM recipes WHERE slug = 'kuritsa-pikasso' LIMIT 1), 'Помидоры', 4.000, now());

        INSERT INTO ingredients (measure_unit_id, recipe_id, title, count, created_at) VALUES ((SELECT id FROM measure_units WHERE title = 'штуки' LIMIT 1), (SELECT id FROM recipes WHERE slug = 'kuritsa-pikasso' LIMIT 1), 'Овощной бульонный кубик', 1.000, now());

        INSERT INTO ingredients (measure_unit_id, recipe_id, title, count, created_at) VALUES ((SELECT id FROM measure_units WHERE title = 'граммы' LIMIT 1), (SELECT id FROM recipes WHERE slug = 'kuritsa-pikasso' LIMIT 1), 'Сыр', 100.000, now());

        INSERT INTO ingredients (measure_unit_id, recipe_id, title, count, created_at) VALUES ((SELECT id FROM measure_units WHERE title = 'столовые ложки' LIMIT 1), (SELECT id FROM recipes WHERE slug = 'kuritsa-pikasso' LIMIT 1), 'Смесь итальянских трав', 1.000, now());

        INSERT INTO ingredients (measure_unit_id, recipe_id, title, count, created_at) VALUES ((SELECT id FROM measure_units WHERE title = 'миллилитры' LIMIT 1), (SELECT id FROM recipes WHERE slug = 'kuritsa-pikasso' LIMIT 1), 'Вода', 200.000, now());

        INSERT INTO ingredients (measure_unit_id, recipe_id, title, count, created_at) VALUES ((SELECT id FROM measure_units WHERE title = 'миллилитры' LIMIT 1), (SELECT id FROM recipes WHERE slug = 'kuritsa-pikasso' LIMIT 1), 'Сливки', 200.000, now());

        INSERT INTO ingredients (measure_unit_id, recipe_id, title, count, created_at) VALUES ((SELECT id FROM measure_units WHERE title = 'столовые ложки' LIMIT 1), (SELECT id FROM recipes WHERE slug = 'kuritsa-pikasso' LIMIT 1), 'Оливковое масло', 2.000, now());

        INSERT INTO ingredients (measure_unit_id, recipe_id, title, count, created_at) VALUES ((SELECT id FROM measure_units WHERE title = 'щепотки' LIMIT 1), (SELECT id FROM recipes WHERE slug = 'kuritsa-pikasso' LIMIT 1), 'Мускатный орех', 1.000, now());

        INSERT INTO ingredients (measure_unit_id, recipe_id, title, count, created_at) VALUES ((SELECT id FROM measure_units WHERE title = 'щепотки' LIMIT 1), (SELECT id FROM recipes WHERE slug = 'kuritsa-pikasso' LIMIT 1), 'Соль', 1.000, now());

        INSERT INTO ingredients (measure_unit_id, recipe_id, title, count, created_at) VALUES ((SELECT id FROM measure_units WHERE title = 'столовые ложки' LIMIT 1), (SELECT id FROM recipes WHERE slug = 'kuritsa-pikasso' LIMIT 1), 'Сливочное масло', 1.000, now());

        INSERT INTO ingredients (measure_unit_id, recipe_id, title, count, created_at) VALUES ((SELECT id FROM measure_units WHERE title = 'щепотки' LIMIT 1), (SELECT id FROM recipes WHERE slug = 'kuritsa-pikasso' LIMIT 1), 'Молотый черный перец', 1.000, now());

        INSERT INTO steps (recipe_id, step_number, description, image_url, created_at) VALUES ((SELECT id FROM recipes WHERE slug = 'kuritsa-pikasso' LIMIT 1), 1, 'Нарежьте болгарский перец кольцами (лучше выбрать трех разных цветов — это выглядит красочнее), предварительно удалив семена. Лук нарезать полукольцами, чеснок натереть на мелкой терке.', '9db75997-952f-45ca-bb32-a609366ffb42.webp', now());

        INSERT INTO steps (recipe_id, step_number, description, image_url, created_at) VALUES ((SELECT id FROM recipes WHERE slug = 'kuritsa-pikasso' LIMIT 1), 2, 'Куриные грудки посолить, поперчить. В комбинации 2 столовые ложки оливкового и 1 столовая ложка сливочного масла, обжарить грудки до золотистой корочки. Переложить в форму для духовки.', '553db100-86ca-4340-b426-adc2bbf2d335.webp', now());

        INSERT INTO steps (recipe_id, step_number, description, image_url, created_at) VALUES ((SELECT id FROM recipes WHERE slug = 'kuritsa-pikasso' LIMIT 1), 3, 'В этой же сковороде обжарить лук до золотистого цвета, переложить в форму к курице.', '83c56827-3c0f-42d9-9e5e-f55d259fc7ce.webp', now());

        INSERT INTO steps (recipe_id, step_number, description, image_url, created_at) VALUES ((SELECT id FROM recipes WHERE slug = 'kuritsa-pikasso' LIMIT 1), 4, 'Время для болгарского перца — слегка обжарить кольца, пока они не станут мягкими — и к курице.', '8d29adcf-af50-4226-a3b4-d778ce1e9233.webp', now());

        INSERT INTO steps (recipe_id, step_number, description, image_url, created_at) VALUES ((SELECT id FROM recipes WHERE slug = 'kuritsa-pikasso' LIMIT 1), 5, 'Тертый чеснок поместить в сковороду, пассеровать 30 секунд, затем залить водой, добавив нарезанные помидоры (кожицу можно предварительно удалить), хорошо перемешать. Добавить итальянских трав, овощной бульонный кубик, соль, перец, щепотку мускатного ореха. Влить полстакана сливок, перемешать.', 'd3c24e98-0468-49b7-b2f4-4972e9cc6be6.webp', now());

        INSERT INTO steps (recipe_id, step_number, description, image_url, created_at) VALUES ((SELECT id FROM recipes WHERE slug = 'kuritsa-pikasso' LIMIT 1), 6, 'Варить соус 5 минут на медленном огне. Залить им курицу с овощами. Закрыть фольгой, отправить в духовку при температуре 200 градусов на 30 минут.', '05ebe65e-02c8-4365-8325-f1e3304c8ff9.webp', now());

        INSERT INTO steps (recipe_id, step_number, description, image_url, created_at) VALUES ((SELECT id FROM recipes WHERE slug = 'kuritsa-pikasso' LIMIT 1), 7, 'Достать, посыпать натертым на терке сыром, поместить курицу обратно в духовку, но уже без фольги, еще на 15 минут, пока сыр не расплавится.', 'a9a48c73-eaa7-4e0e-88cf-7d8739f51693.webp', now());

        INSERT INTO subcategories_recipes (subcategory_id, recipe_id, created_at) VALUES ((SELECT id FROM subcategories WHERE slug = 'meat' LIMIT 1), (SELECT id FROM recipes WHERE slug = 'kuritsa-pikasso' LIMIT 1), now()) ON CONFLICT DO NOTHING;

        INSERT INTO recipes (user_id, meat_type_id, garnish_type_id, title, slug, description, image_url, portions, time_minutes, created_at, updated_at) VALUES ((SELECT id FROM users ORDER BY id LIMIT 1 OFFSET 1), NULL, NULL, 'Гаспачо', 'gaspacho', 'Гаспачо появилось еще до прихода томатов на Иберийский полуостров и первоначально представляло собой смесь воды, масла и хлебной крошки. Впрочем, и теперь гаспачо необязательно делать исключительно из помидоров, есть варианты из черешни, сливы, зеленых яблок, а вот хлеб используют далеко не всегда.', 'b1f6a9a5-f6e1-4a57-9541-fda19ed31f9d.webp', 6, 45, now(), now());

        INSERT INTO nutrition_values (recipe_id, proteins, fats, carbohydrates, created_at) VALUES ((SELECT id FROM recipes WHERE slug = 'gaspacho' LIMIT 1), 1.21, 4.13, 6.17, now());

        INSERT INTO ingredients (measure_unit_id, recipe_id, title, count, created_at) VALUES ((SELECT id FROM measure_units WHERE title = 'килограммы' LIMIT 1), (SELECT id FROM recipes WHERE slug = 'gaspacho' LIMIT 1), 'Помидоры', 1.000, now());

        INSERT INTO ingredients (measure_unit_id, recipe_id, title, count, created_at) VALUES ((SELECT id FROM measure_units WHERE title = 'штуки' LIMIT 1), (SELECT id FROM recipes WHERE slug = 'gaspacho' LIMIT 1), 'Зеленый сладкий перец', 1.000, now());

        INSERT INTO ingredients (measure_unit_id, recipe_id, title, count, created_at) VALUES ((SELECT id FROM measure_units WHERE title = 'граммы' LIMIT 1), (SELECT id FROM recipes WHERE slug = 'gaspacho' LIMIT 1), 'Огурцы', 150.000, now());

        INSERT INTO ingredients (measure_unit_id, recipe_id, title, count, created_at) VALUES ((SELECT id FROM measure_units WHERE title = 'штуки' LIMIT 1), (SELECT id FROM recipes WHERE slug = 'gaspacho' LIMIT 1), 'Чеснок', 1.000, now());

        INSERT INTO ingredients (measure_unit_id, recipe_id, title, count, created_at) VALUES ((SELECT id FROM measure_units WHERE title = 'миллилитры' LIMIT 1), (SELECT id FROM recipes WHERE slug = 'gaspacho' LIMIT 1), 'Красный винный уксус', 50.000, now());

        INSERT INTO ingredients (measure_unit_id, recipe_id, title, count, created_at) VALUES ((SELECT id FROM measure_units WHERE title = 'миллилитры' LIMIT 1), (SELECT id FROM recipes WHERE slug = 'gaspacho' LIMIT 1), 'Оливковое масло', 250.000, now());

        INSERT INTO ingredients (measure_unit_id, recipe_id, title, count, created_at) VALUES ((SELECT id FROM measure_units WHERE title = 'граммы' LIMIT 1), (SELECT id FROM recipes WHERE slug = 'gaspacho' LIMIT 1), 'Черствый белый хлеб', 100.000, now());

        INSERT INTO ingredients (measure_unit_id, recipe_id, title, count, created_at) VALUES ((SELECT id FROM measure_units WHERE title = 'щепотки' LIMIT 1), (SELECT id FROM recipes WHERE slug = 'gaspacho' LIMIT 1), 'Соль', 1.000, now());

        INSERT INTO steps (recipe_id, step_number, description, image_url, created_at) VALUES ((SELECT id FROM recipes WHERE slug = 'gaspacho' LIMIT 1), 1, 'Подготовить необходимые ингредиенты.', 'cc2880c8-b02e-4ed2-bb76-03f1f19163d8.webp', now());

        INSERT INTO steps (recipe_id, step_number, description, image_url, created_at) VALUES ((SELECT id FROM recipes WHERE slug = 'gaspacho' LIMIT 1), 2, 'Черствый хлеб нарезать на куски.', 'e0e77831-80ab-458f-9614-4c6af7a679c4.webp', now());

        INSERT INTO steps (recipe_id, step_number, description, image_url, created_at) VALUES ((SELECT id FROM recipes WHERE slug = 'gaspacho' LIMIT 1), 3, 'Замочить хлеб в воде на 10 минут.', '754e77e0-c0a1-4c7f-a0cc-4c6ee36c0e74.webp', now());

        INSERT INTO steps (recipe_id, step_number, description, image_url, created_at) VALUES ((SELECT id FROM recipes WHERE slug = 'gaspacho' LIMIT 1), 4, 'Сделать крестообразные надрезы на помидорах и бросить их в кипящую воду на 30 секунд. Затем переложить их в ледяную воду', 'd8fa3bd7-da3d-43d3-af57-f44a6a7ec506.webp', now());

        INSERT INTO steps (recipe_id, step_number, description, image_url, created_at) VALUES ((SELECT id FROM recipes WHERE slug = 'gaspacho' LIMIT 1), 5, 'Снять с них кожицу, нарезать на четвертинки и удалить основание плодоножки.', 'f37fa339-3279-4cd5-9128-4c9a37c11170.webp', now());

        INSERT INTO steps (recipe_id, step_number, description, image_url, created_at) VALUES ((SELECT id FROM recipes WHERE slug = 'gaspacho' LIMIT 1), 6, 'Перец избавить от семян и крупно нарезать.', '71438b49-b5aa-437b-95f3-c987178887b8.webp', now());

        INSERT INTO steps (recipe_id, step_number, description, image_url, created_at) VALUES ((SELECT id FROM recipes WHERE slug = 'gaspacho' LIMIT 1), 7, 'Огурец очистить от кожи при помощи овощечистки и разрезать на несколько частей.', '4df9e091-06ce-4679-91f2-b2087de52335.webp', now());

        INSERT INTO steps (recipe_id, step_number, description, image_url, created_at) VALUES ((SELECT id FROM recipes WHERE slug = 'gaspacho' LIMIT 1), 8, 'Бросить в блендер подготовленные овощи, чеснок, отжатый от воды хлеб, добавить уксус, оливковое масло и соль.', '98dfa990-f8a6-4c53-9d9d-0796949db816.webp', now());

        INSERT INTO steps (recipe_id, step_number, description, image_url, created_at) VALUES ((SELECT id FROM recipes WHERE slug = 'gaspacho' LIMIT 1), 9, 'Пробить до однородной массы.', 'de7b66bf-7d69-4db6-b275-7867a714beb2.webp', now());

        INSERT INTO steps (recipe_id, step_number, description, image_url, created_at) VALUES ((SELECT id FROM recipes WHERE slug = 'gaspacho' LIMIT 1), 10, 'Подавать охлажденным, украсив кубиками огурца и каплями оливкового масла.', 'dcd19189-2f0a-4c39-ba0f-be6ee90c5cc0.webp', now());

        INSERT INTO subcategories_recipes (subcategory_id, recipe_id, created_at) VALUES ((SELECT id FROM subcategories WHERE slug = 'vegetable-soups' LIMIT 1), (SELECT id FROM recipes WHERE slug = 'gaspacho' LIMIT 1), now()) ON CONFLICT DO NOTHING;

        INSERT INTO recipes (user_id, meat_type_id, garnish_type_id, title, slug, description, image_url, portions, time_minutes, created_at, updated_at) VALUES ((SELECT id FROM users ORDER BY id LIMIT 1 OFFSET 2), NULL, NULL, 'Крем-суп из мятного гороха с ветчиной', 'krem-sup-iz-myatnogo-gorokha-s-vetchinoy', 'Идеальное и проверенное поколениями сочетание — зеленый горошек, мята и пармская ветчина. Постарайтесь сделать так, чтобы все трое оказались на месте, иначе чуда не случится.', 'ecc9be0c-9edb-4d0a-9e70-575767c016f6.webp', 4, 15, now(), now());

        INSERT INTO nutrition_values (recipe_id, proteins, fats, carbohydrates, created_at) VALUES ((SELECT id FROM recipes WHERE slug = 'krem-sup-iz-myatnogo-gorokha-s-vetchinoy' LIMIT 1), 4.16, 7.17, 5.92, now());

        INSERT INTO ingredients (measure_unit_id, recipe_id, title, count, created_at) VALUES ((SELECT id FROM measure_units WHERE title = 'граммы' LIMIT 1), (SELECT id FROM recipes WHERE slug = 'krem-sup-iz-myatnogo-gorokha-s-vetchinoy' LIMIT 1), 'Замороженный зеленый горошек', 500.000, now());

        INSERT INTO ingredients (measure_unit_id, recipe_id, title, count, created_at) VALUES ((SELECT id FROM measure_units WHERE title = 'граммы' LIMIT 1), (SELECT id FROM recipes WHERE slug = 'krem-sup-iz-myatnogo-gorokha-s-vetchinoy' LIMIT 1), 'Пармская ветчина', 100.000, now());

        INSERT INTO ingredients (measure_unit_id, recipe_id, title, count, created_at) VALUES ((SELECT id FROM measure_units WHERE title = 'граммы' LIMIT 1), (SELECT id FROM recipes WHERE slug = 'krem-sup-iz-myatnogo-gorokha-s-vetchinoy' LIMIT 1), 'Сметана', 150.000, now());

        INSERT INTO ingredients (measure_unit_id, recipe_id, title, count, created_at) VALUES ((SELECT id FROM measure_units WHERE title = 'граммы' LIMIT 1), (SELECT id FROM recipes WHERE slug = 'krem-sup-iz-myatnogo-gorokha-s-vetchinoy' LIMIT 1), 'Свежая мята', 20.000, now());

        INSERT INTO ingredients (measure_unit_id, recipe_id, title, count, created_at) VALUES ((SELECT id FROM measure_units WHERE title = 'миллилитры' LIMIT 1), (SELECT id FROM recipes WHERE slug = 'krem-sup-iz-myatnogo-gorokha-s-vetchinoy' LIMIT 1), 'Овощной бульон', 500.000, now());

        INSERT INTO ingredients (measure_unit_id, recipe_id, title, count, created_at) VALUES ((SELECT id FROM measure_units WHERE title = 'миллилитры' LIMIT 1), (SELECT id FROM recipes WHERE slug = 'krem-sup-iz-myatnogo-gorokha-s-vetchinoy' LIMIT 1), 'Оливковое масло', 50.000, now());

        INSERT INTO ingredients (measure_unit_id, recipe_id, title, count, created_at) VALUES ((SELECT id FROM measure_units WHERE title = 'чайные ложки' LIMIT 1), (SELECT id FROM recipes WHERE slug = 'krem-sup-iz-myatnogo-gorokha-s-vetchinoy' LIMIT 1), 'Молотый черный перец', 1.000, now());

        INSERT INTO ingredients (measure_unit_id, recipe_id, title, count, created_at) VALUES ((SELECT id FROM measure_units WHERE title = 'щепотки' LIMIT 1), (SELECT id FROM recipes WHERE slug = 'krem-sup-iz-myatnogo-gorokha-s-vetchinoy' LIMIT 1), 'Соль', 1.000, now());

        INSERT INTO steps (recipe_id, step_number, description, image_url, created_at) VALUES ((SELECT id FROM recipes WHERE slug = 'krem-sup-iz-myatnogo-gorokha-s-vetchinoy' LIMIT 1), 1, 'Обжарить нарезанную тонкими ломтиками ветчину с перцем на оливковом масле до золотистой корочки. Обсушить на салфетке.', NULL, now());

        INSERT INTO steps (recipe_id, step_number, description, image_url, created_at) VALUES ((SELECT id FROM recipes WHERE slug = 'krem-sup-iz-myatnogo-gorokha-s-vetchinoy' LIMIT 1), 2, 'Замочить хлеб в воде на 10 минут.', NULL, now());

        INSERT INTO steps (recipe_id, step_number, description, image_url, created_at) VALUES ((SELECT id FROM recipes WHERE slug = 'krem-sup-iz-myatnogo-gorokha-s-vetchinoy' LIMIT 1), 3, 'Вскипятить кастрюлю подсоленной воды, бросить туда горсть мятных листьев, потом зеленый горошек и варить две-три минуты, пока горошек не станет мягким, но и не потеряет свой цвет. Затем слить воду в отдельную емкость, а горошек с мятой отправить в блендер, добавить туда пол-литра овощного бульона и приготовить в блендере пюре. Потом влить немного оливкового масла и сметану и опять перемешать.', NULL, now());

        INSERT INTO subcategories_recipes (subcategory_id, recipe_id, created_at) VALUES ((SELECT id FROM subcategories WHERE slug = 'meat-soups' LIMIT 1), (SELECT id FROM recipes WHERE slug = 'krem-sup-iz-myatnogo-gorokha-s-vetchinoy' LIMIT 1), now()) ON CONFLICT DO NOTHING;

        INSERT INTO subcategories_recipes (subcategory_id, recipe_id, created_at) VALUES ((SELECT id FROM subcategories WHERE slug = 'vegetable-soups' LIMIT 1), (SELECT id FROM recipes WHERE slug = 'krem-sup-iz-myatnogo-gorokha-s-vetchinoy' LIMIT 1), now()) ON CONFLICT DO NOTHING;

        INSERT INTO subcategories_recipes (subcategory_id, recipe_id, created_at) VALUES ((SELECT id FROM subcategories WHERE slug = 'cold-soups' LIMIT 1), (SELECT id FROM recipes WHERE slug = 'krem-sup-iz-myatnogo-gorokha-s-vetchinoy' LIMIT 1), now()) ON CONFLICT DO NOTHING;

        INSERT INTO recipes (user_id, meat_type_id, garnish_type_id, title, slug, description, image_url, portions, time_minutes, created_at, updated_at) VALUES ((SELECT id FROM users ORDER BY id LIMIT 1 OFFSET 3), NULL, NULL, 'Овощной бульон', 'ovoshchnoy-bulon', 'Овощной бульон — надежная и классическая база для огромного количества блюд. Бульон может стать супом, а может стать и соусом, в нем здорово варить картошку и овощи или на нем интересно варить каши. Этот рецепт овощного бульона базовый, предполагает наличие у вас лука, моркови, сельдерея — и стебля, и корня, помидоров, зеленой части лука-порея и нехитрого набора трав. А еще хотим вам напомнить, что в бульон можно смело кидать овощные обрезки, оставшиеся после приготовления других блюд — так вы сэкономите продукты и сделаете мир чище.', 'd6a22eeb-ca12-4f3c-9a6f-61889f3e3e0e.webp', 6, 45, now(), now());

        INSERT INTO nutrition_values (recipe_id, proteins, fats, carbohydrates, created_at) VALUES ((SELECT id FROM recipes WHERE slug = 'ovoshchnoy-bulon' LIMIT 1), 0.13, 0.05, 0.62, now());

        INSERT INTO ingredients (measure_unit_id, recipe_id, title, count, created_at) VALUES ((SELECT id FROM measure_units WHERE title = 'штуки' LIMIT 1), (SELECT id FROM recipes WHERE slug = 'ovoshchnoy-bulon' LIMIT 1), 'Помидоры', 1.000, now());

        INSERT INTO ingredients (measure_unit_id, recipe_id, title, count, created_at) VALUES ((SELECT id FROM measure_units WHERE title = 'граммы' LIMIT 1), (SELECT id FROM recipes WHERE slug = 'ovoshchnoy-bulon' LIMIT 1), 'Репчатый лук', 2.000, now());

        INSERT INTO ingredients (measure_unit_id, recipe_id, title, count, created_at) VALUES ((SELECT id FROM measure_units WHERE title = 'штуки' LIMIT 1), (SELECT id FROM recipes WHERE slug = 'ovoshchnoy-bulon' LIMIT 1), 'Морковь', 2.000, now());

        INSERT INTO ingredients (measure_unit_id, recipe_id, title, count, created_at) VALUES ((SELECT id FROM measure_units WHERE title = 'штуки' LIMIT 1), (SELECT id FROM recipes WHERE slug = 'ovoshchnoy-bulon' LIMIT 1), 'Чеснок', 3.000, now());

        INSERT INTO ingredients (measure_unit_id, recipe_id, title, count, created_at) VALUES ((SELECT id FROM measure_units WHERE title = 'штуки' LIMIT 1), (SELECT id FROM recipes WHERE slug = 'ovoshchnoy-bulon' LIMIT 1), 'Стебель сельдерея', 2.000, now());

        INSERT INTO ingredients (measure_unit_id, recipe_id, title, count, created_at) VALUES ((SELECT id FROM measure_units WHERE title = 'граммы' LIMIT 1), (SELECT id FROM recipes WHERE slug = 'ovoshchnoy-bulon' LIMIT 1), 'Корень сельдерея', 100.000, now());

        INSERT INTO ingredients (measure_unit_id, recipe_id, title, count, created_at) VALUES ((SELECT id FROM measure_units WHERE title = 'чайные ложки' LIMIT 1), (SELECT id FROM recipes WHERE slug = 'ovoshchnoy-bulon' LIMIT 1), 'Тимьян', 3.000, now());

        INSERT INTO ingredients (measure_unit_id, recipe_id, title, count, created_at) VALUES ((SELECT id FROM measure_units WHERE title = 'чайные ложки' LIMIT 1), (SELECT id FROM recipes WHERE slug = 'ovoshchnoy-bulon' LIMIT 1), 'Петрушка', 3.000, now());

        INSERT INTO ingredients (measure_unit_id, recipe_id, title, count, created_at) VALUES ((SELECT id FROM measure_units WHERE title = 'штуки' LIMIT 1), (SELECT id FROM recipes WHERE slug = 'ovoshchnoy-bulon' LIMIT 1), 'Лавровый лист', 2.000, now());

        INSERT INTO ingredients (measure_unit_id, recipe_id, title, count, created_at) VALUES ((SELECT id FROM measure_units WHERE title = 'штуки' LIMIT 1), (SELECT id FROM recipes WHERE slug = 'ovoshchnoy-bulon' LIMIT 1), 'Черный перец горошком', 7.000, now());

        INSERT INTO ingredients (measure_unit_id, recipe_id, title, count, created_at) VALUES ((SELECT id FROM measure_units WHERE title = 'штуки' LIMIT 1), (SELECT id FROM recipes WHERE slug = 'ovoshchnoy-bulon' LIMIT 1), 'Душистый перец горошком', 5.000, now());

        INSERT INTO ingredients (measure_unit_id, recipe_id, title, count, created_at) VALUES ((SELECT id FROM measure_units WHERE title = 'штуки' LIMIT 1), (SELECT id FROM recipes WHERE slug = 'ovoshchnoy-bulon' LIMIT 1), 'Зеленая часть лука-порея', 1.000, now());

        INSERT INTO ingredients (measure_unit_id, recipe_id, title, count, created_at) VALUES ((SELECT id FROM measure_units WHERE title = 'литры' LIMIT 1), (SELECT id FROM recipes WHERE slug = 'ovoshchnoy-bulon' LIMIT 1), 'Вода', 3.000, now());

        INSERT INTO steps (recipe_id, step_number, description, image_url, created_at) VALUES ((SELECT id FROM recipes WHERE slug = 'ovoshchnoy-bulon' LIMIT 1), 1, 'Подготовить овощи для бульона. Морковь помыть и нарезать крупными кусочками.', 'f9203363-1f53-40fd-a9e3-39bde74c12dd.webp', now());

        INSERT INTO steps (recipe_id, step_number, description, image_url, created_at) VALUES ((SELECT id FROM recipes WHERE slug = 'ovoshchnoy-bulon' LIMIT 1), 2, 'Такими же кусочками нарезать стебли сельдерея.', 'cce788d6-184e-4609-8d91-6acca36aa7ac.webp', now());

        INSERT INTO steps (recipe_id, step_number, description, image_url, created_at) VALUES ((SELECT id FROM recipes WHERE slug = 'ovoshchnoy-bulon' LIMIT 1), 3, 'Лук, не очищая, разрезать пополам.', '47026842-fc1d-4342-9582-004c6b9ce422.webp', now());

        INSERT INTO steps (recipe_id, step_number, description, image_url, created_at) VALUES ((SELECT id FROM recipes WHERE slug = 'ovoshchnoy-bulon' LIMIT 1), 4, 'Так же пополам разрезать помидор.', 'f252bd4f-4ab5-4b8d-ad4c-0e414a5fb936.webp', now());

        INSERT INTO steps (recipe_id, step_number, description, image_url, created_at) VALUES ((SELECT id FROM recipes WHERE slug = 'ovoshchnoy-bulon' LIMIT 1), 5, 'Корень сельдерея нарезать произвольно.', '2eb4eb40-c9bb-44ae-b989-a68a8ecf278a.webp', now());

        INSERT INTO steps (recipe_id, step_number, description, image_url, created_at) VALUES ((SELECT id FROM recipes WHERE slug = 'ovoshchnoy-bulon' LIMIT 1), 6, 'В кастрюлю положить подготовленные овощи, добавить целые зубчики чеснока, зеленую часть порея, петрушку, тимьян, лавровый лист, черный и душистый перец.', 'a0b00e19-a56b-4b59-b5aa-56da679e6e41.webp', now());

        INSERT INTO steps (recipe_id, step_number, description, image_url, created_at) VALUES ((SELECT id FROM recipes WHERE slug = 'ovoshchnoy-bulon' LIMIT 1), 7, 'Залить холодной водой, поставить на сильный огонь и довести до кипения. Убавить огонь и варить 30–40 минут.', '49ed7e52-532b-4414-b047-4a69df11ffd5.webp', now());

        INSERT INTO steps (recipe_id, step_number, description, image_url, created_at) VALUES ((SELECT id FROM recipes WHERE slug = 'ovoshchnoy-bulon' LIMIT 1), 8, 'Готовый бульон процедить через мелкое сито.', '6f29a07f-622c-4b32-bd18-2f5729107c27.webp', now());

        INSERT INTO subcategories_recipes (subcategory_id, recipe_id, created_at) VALUES ((SELECT id FROM subcategories WHERE slug = 'vegetable-soups' LIMIT 1), (SELECT id FROM recipes WHERE slug = 'ovoshchnoy-bulon' LIMIT 1), now()) ON CONFLICT DO NOTHING;

        INSERT INTO subcategories_recipes (subcategory_id, recipe_id, created_at) VALUES ((SELECT id FROM subcategories WHERE slug = 'cold-soups' LIMIT 1), (SELECT id FROM recipes WHERE slug = 'ovoshchnoy-bulon' LIMIT 1), now()) ON CONFLICT DO NOTHING;

        INSERT INTO subcategories_recipes (subcategory_id, recipe_id, created_at) VALUES ((SELECT id FROM subcategories WHERE slug = 'meat-soups' LIMIT 1), (SELECT id FROM recipes WHERE slug = 'ovoshchnoy-bulon' LIMIT 1), now()) ON CONFLICT DO NOTHING;

        INSERT INTO recipes (user_id, meat_type_id, garnish_type_id, title, slug, description, image_url, portions, time_minutes, created_at, updated_at) VALUES ((SELECT id FROM users ORDER BY id LIMIT 1 OFFSET 4), NULL, NULL, 'Веганский тыквенный суп-пюре', 'veganskiy-tykvennyy-sup-pyure', 'Легкий и питательный суп-пюре. Подойдет для веганов.', '1e2beb3e-b151-47ae-8a57-2daa283c20c6.webp', 2, 60, now(), now());

        INSERT INTO nutrition_values (recipe_id, proteins, fats, carbohydrates, created_at) VALUES ((SELECT id FROM recipes WHERE slug = 'veganskiy-tykvennyy-sup-pyure' LIMIT 1), 0.97, 4.14, 5.13, now());

        INSERT INTO ingredients (measure_unit_id, recipe_id, title, count, created_at) VALUES ((SELECT id FROM measure_units WHERE title = 'килограммы' LIMIT 1), (SELECT id FROM recipes WHERE slug = 'veganskiy-tykvennyy-sup-pyure' LIMIT 1), 'Тыква', 3.500, now());

        INSERT INTO ingredients (measure_unit_id, recipe_id, title, count, created_at) VALUES ((SELECT id FROM measure_units WHERE title = 'граммы' LIMIT 1), (SELECT id FROM recipes WHERE slug = 'veganskiy-tykvennyy-sup-pyure' LIMIT 1), 'Морковь', 300.000, now());

        INSERT INTO ingredients (measure_unit_id, recipe_id, title, count, created_at) VALUES ((SELECT id FROM measure_units WHERE title = 'граммы' LIMIT 1), (SELECT id FROM recipes WHERE slug = 'veganskiy-tykvennyy-sup-pyure' LIMIT 1), 'Репчатый лук', 100.000, now());

        INSERT INTO ingredients (measure_unit_id, recipe_id, title, count, created_at) VALUES ((SELECT id FROM measure_units WHERE title = 'граммы' LIMIT 1), (SELECT id FROM recipes WHERE slug = 'veganskiy-tykvennyy-sup-pyure' LIMIT 1), 'Имбирь', 80.000, now());

        INSERT INTO ingredients (measure_unit_id, recipe_id, title, count, created_at) VALUES ((SELECT id FROM measure_units WHERE title = 'чайные ложки' LIMIT 1), (SELECT id FROM recipes WHERE slug = 'veganskiy-tykvennyy-sup-pyure' LIMIT 1), 'Тимьян', 4.000, now());

        INSERT INTO ingredients (measure_unit_id, recipe_id, title, count, created_at) VALUES ((SELECT id FROM measure_units WHERE title = 'штуки' LIMIT 1), (SELECT id FROM recipes WHERE slug = 'veganskiy-tykvennyy-sup-pyure' LIMIT 1), 'Чеснок', 4.000, now());

        INSERT INTO ingredients (measure_unit_id, recipe_id, title, count, created_at) VALUES ((SELECT id FROM measure_units WHERE title = 'литры' LIMIT 1), (SELECT id FROM recipes WHERE slug = 'veganskiy-tykvennyy-sup-pyure' LIMIT 1), 'Вода', 1.000, now());

        INSERT INTO ingredients (measure_unit_id, recipe_id, title, count, created_at) VALUES ((SELECT id FROM measure_units WHERE title = 'чайные ложки' LIMIT 1), (SELECT id FROM recipes WHERE slug = 'veganskiy-tykvennyy-sup-pyure' LIMIT 1), 'Молотая корица', 0.500, now());

        INSERT INTO ingredients (measure_unit_id, recipe_id, title, count, created_at) VALUES ((SELECT id FROM measure_units WHERE title = 'миллилитры' LIMIT 1), (SELECT id FROM recipes WHERE slug = 'veganskiy-tykvennyy-sup-pyure' LIMIT 1), 'Кокосовое молоко', 800.000, now());

        INSERT INTO ingredients (measure_unit_id, recipe_id, title, count, created_at) VALUES ((SELECT id FROM measure_units WHERE title = 'миллилитры' LIMIT 1), (SELECT id FROM recipes WHERE slug = 'veganskiy-tykvennyy-sup-pyure' LIMIT 1), 'Растительное масло', 50.000, now());

        INSERT INTO ingredients (measure_unit_id, recipe_id, title, count, created_at) VALUES ((SELECT id FROM measure_units WHERE title = 'щепотки' LIMIT 1), (SELECT id FROM recipes WHERE slug = 'veganskiy-tykvennyy-sup-pyure' LIMIT 1), 'Молотый черный перец', 1.000, now());

        INSERT INTO ingredients (measure_unit_id, recipe_id, title, count, created_at) VALUES ((SELECT id FROM measure_units WHERE title = 'щепотки' LIMIT 1), (SELECT id FROM recipes WHERE slug = 'veganskiy-tykvennyy-sup-pyure' LIMIT 1), 'Соль', 1.000, now());

        INSERT INTO steps (recipe_id, step_number, description, image_url, created_at) VALUES ((SELECT id FROM recipes WHERE slug = 'veganskiy-tykvennyy-sup-pyure' LIMIT 1), 1, 'Тыкву избавить от семян и нарезать на сектора.', '3d8d0050-1910-42f2-b15e-dc27a0467ded.webp', now());

        INSERT INTO steps (recipe_id, step_number, description, image_url, created_at) VALUES ((SELECT id FROM recipes WHERE slug = 'veganskiy-tykvennyy-sup-pyure' LIMIT 1), 2, 'Имбирь нарезать тонкими слайсами.', 'be2dfffc-8a4d-45de-884c-dfe7b76c59e5.webp', now());

        INSERT INTO steps (recipe_id, step_number, description, image_url, created_at) VALUES ((SELECT id FROM recipes WHERE slug = 'veganskiy-tykvennyy-sup-pyure' LIMIT 1), 3, 'Чеснок крупно порубить.', '340c7150-df2e-4670-a93f-47d325bb7d3e.webp', now());

        INSERT INTO steps (recipe_id, step_number, description, image_url, created_at) VALUES ((SELECT id FROM recipes WHERE slug = 'veganskiy-tykvennyy-sup-pyure' LIMIT 1), 4, 'Выложить на пергамент тыкву, обсыпать имбирем, чесноком, сахаром и солью, положить веточки тимьяна, облить маслом, запекать 40 минут', '5a5980c5-b859-4741-9934-717aef448ff3.webp', now());

        INSERT INTO steps (recipe_id, step_number, description, image_url, created_at) VALUES ((SELECT id FROM recipes WHERE slug = 'veganskiy-tykvennyy-sup-pyure' LIMIT 1), 5, 'Морковь и лук крупно нарезать.', '0ee724ea-6ead-46a8-8614-acc20b0547c3.webp', now());

        INSERT INTO steps (recipe_id, step_number, description, image_url, created_at) VALUES ((SELECT id FROM recipes WHERE slug = 'veganskiy-tykvennyy-sup-pyure' LIMIT 1), 6, 'Обжарить в кастрюле, добавить воду, проварить 10 минут.', '651d63fe-2e6d-4289-b218-ab4828683ef2.webp', now());

        INSERT INTO steps (recipe_id, step_number, description, image_url, created_at) VALUES ((SELECT id FROM recipes WHERE slug = 'veganskiy-tykvennyy-sup-pyure' LIMIT 1), 7, 'Почистить тыкву, удалить веточки тимьяна.', '38a972ce-08f0-4067-8505-fc11cbaaa9f3.webp', now());

        INSERT INTO steps (recipe_id, step_number, description, image_url, created_at) VALUES ((SELECT id FROM recipes WHERE slug = 'veganskiy-tykvennyy-sup-pyure' LIMIT 1), 8, 'Добавить мякоть и остальное из противня к моркови и луку.', '3a235806-d565-40bc-9d7e-3f449441f3ac.webp', now());

        INSERT INTO steps (recipe_id, step_number, description, image_url, created_at) VALUES ((SELECT id FROM recipes WHERE slug = 'veganskiy-tykvennyy-sup-pyure' LIMIT 1), 9, 'Добавить кокосовое молоко, варить на небольшом огне до готовности 10–20 минут.', '132d3daa-1ae8-47c4-993c-6ce46ea52b25.webp', now());

        INSERT INTO steps (recipe_id, step_number, description, image_url, created_at) VALUES ((SELECT id FROM recipes WHERE slug = 'veganskiy-tykvennyy-sup-pyure' LIMIT 1), 10, 'Посолить, поперчить, добавить корицу, пробить блендером тыквенный суп до состояния пюре. Подавать горячим.', 'dea4114d-6bb1-4f4f-9765-e84741cfa174.webp', now());

        INSERT INTO subcategories_recipes (subcategory_id, recipe_id, created_at) VALUES ((SELECT id FROM subcategories WHERE slug = 'meat-soups' LIMIT 1), (SELECT id FROM recipes WHERE slug = 'veganskiy-tykvennyy-sup-pyure' LIMIT 1), now()) ON CONFLICT DO NOTHING;

        INSERT INTO subcategories_recipes (subcategory_id, recipe_id, created_at) VALUES ((SELECT id FROM subcategories WHERE slug = 'vegetable-soups' LIMIT 1), (SELECT id FROM recipes WHERE slug = 'veganskiy-tykvennyy-sup-pyure' LIMIT 1), now()) ON CONFLICT DO NOTHING;

        INSERT INTO subcategories_recipes (subcategory_id, recipe_id, created_at) VALUES ((SELECT id FROM subcategories WHERE slug = 'cold-soups' LIMIT 1), (SELECT id FROM recipes WHERE slug = 'veganskiy-tykvennyy-sup-pyure' LIMIT 1), now()) ON CONFLICT DO NOTHING;

        INSERT INTO recipes (user_id, meat_type_id, garnish_type_id, title, slug, description, image_url, portions, time_minutes, created_at, updated_at) VALUES ((SELECT id FROM users ORDER BY id LIMIT 1 OFFSET 5), NULL, NULL, 'Крем-суп из шпината с креветками', 'krem-sup-iz-shpinata-s-krevetkami', 'Крем-суп из шпината с креветками — это изысканное и нежное блюдо, которое сочетает в себе пользу свежего шпината и изысканный вкус креветок. Нежный кремовый текстура супа подчеркивается легкой сливочной основой, а аромат чеснока и специй добавляет пикантности. Креветки придают блюду морскую нотку и делают его более сытным!', 'c9e5df5f-27ad-4b90-9501-a955f847c2ab.webp', 4, 30, now(), now());

        INSERT INTO nutrition_values (recipe_id, proteins, fats, carbohydrates, created_at) VALUES ((SELECT id FROM recipes WHERE slug = 'krem-sup-iz-shpinata-s-krevetkami' LIMIT 1), 4.50, 5.83, 6.36, now());

        INSERT INTO ingredients (measure_unit_id, recipe_id, title, count, created_at) VALUES ((SELECT id FROM measure_units WHERE title = 'граммы' LIMIT 1), (SELECT id FROM recipes WHERE slug = 'krem-sup-iz-shpinata-s-krevetkami' LIMIT 1), 'Свежие листья шпината', 500.000, now());

        INSERT INTO ingredients (measure_unit_id, recipe_id, title, count, created_at) VALUES ((SELECT id FROM measure_units WHERE title = 'штуки' LIMIT 1), (SELECT id FROM recipes WHERE slug = 'krem-sup-iz-shpinata-s-krevetkami' LIMIT 1), 'Картофель', 2.000, now());

        INSERT INTO ingredients (measure_unit_id, recipe_id, title, count, created_at) VALUES ((SELECT id FROM measure_units WHERE title = 'штуки' LIMIT 1), (SELECT id FROM recipes WHERE slug = 'krem-sup-iz-shpinata-s-krevetkami' LIMIT 1), 'Лук-порей', 3.000, now());

        INSERT INTO ingredients (measure_unit_id, recipe_id, title, count, created_at) VALUES ((SELECT id FROM measure_units WHERE title = 'миллилитры' LIMIT 1), (SELECT id FROM recipes WHERE slug = 'krem-sup-iz-shpinata-s-krevetkami' LIMIT 1), 'Куриный бульон', 400.000, now());

        INSERT INTO ingredients (measure_unit_id, recipe_id, title, count, created_at) VALUES ((SELECT id FROM measure_units WHERE title = 'граммы' LIMIT 1), (SELECT id FROM recipes WHERE slug = 'krem-sup-iz-shpinata-s-krevetkami' LIMIT 1), 'Сливочное масло', 50.000, now());

        INSERT INTO ingredients (measure_unit_id, recipe_id, title, count, created_at) VALUES ((SELECT id FROM measure_units WHERE title = 'миллилитры' LIMIT 1), (SELECT id FROM recipes WHERE slug = 'krem-sup-iz-shpinata-s-krevetkami' LIMIT 1), 'Сливки', 250.000, now());

        INSERT INTO ingredients (measure_unit_id, recipe_id, title, count, created_at) VALUES ((SELECT id FROM measure_units WHERE title = 'чайные ложки' LIMIT 1), (SELECT id FROM recipes WHERE slug = 'krem-sup-iz-shpinata-s-krevetkami' LIMIT 1), 'Табаско', 2.000, now());

        INSERT INTO ingredients (measure_unit_id, recipe_id, title, count, created_at) VALUES ((SELECT id FROM measure_units WHERE title = 'штуки' LIMIT 1), (SELECT id FROM recipes WHERE slug = 'krem-sup-iz-shpinata-s-krevetkami' LIMIT 1), 'Чеснок', 2.000, now());

        INSERT INTO ingredients (measure_unit_id, recipe_id, title, count, created_at) VALUES ((SELECT id FROM measure_units WHERE title = 'граммы' LIMIT 1), (SELECT id FROM recipes WHERE slug = 'krem-sup-iz-shpinata-s-krevetkami' LIMIT 1), 'Креветки', 250.000, now());

        INSERT INTO ingredients (measure_unit_id, recipe_id, title, count, created_at) VALUES ((SELECT id FROM measure_units WHERE title = 'штуки' LIMIT 1), (SELECT id FROM recipes WHERE slug = 'krem-sup-iz-shpinata-s-krevetkami' LIMIT 1), 'Белый хлеб', 1.000, now());

        INSERT INTO steps (recipe_id, step_number, description, image_url, created_at) VALUES ((SELECT id FROM recipes WHERE slug = 'krem-sup-iz-shpinata-s-krevetkami' LIMIT 1), 1, 'В большой кастрюле (3–5 литров) растапливаем масло. Жарим лук и чеснок до размягчения.', NULL, now());

        INSERT INTO steps (recipe_id, step_number, description, image_url, created_at) VALUES ((SELECT id FROM recipes WHERE slug = 'krem-sup-iz-shpinata-s-krevetkami' LIMIT 1), 2, 'Моем и рвем руками листья шпината, удаляем стебли. Добавляем в кастрюлю. Шпинат вначале занимает очень много место, но он уменьшится в объеме.', NULL, now());

        INSERT INTO steps (recipe_id, step_number, description, image_url, created_at) VALUES ((SELECT id FROM recipes WHERE slug = 'krem-sup-iz-shpinata-s-krevetkami' LIMIT 1), 3, 'Заливаем бульоном (можно водой). Варим 15 минут.', NULL, now());

        INSERT INTO steps (recipe_id, step_number, description, image_url, created_at) VALUES ((SELECT id FROM recipes WHERE slug = 'krem-sup-iz-shpinata-s-krevetkami' LIMIT 1), 4, 'Взбиваем блендером.', NULL, now());

        INSERT INTO steps (recipe_id, step_number, description, image_url, created_at) VALUES ((SELECT id FROM recipes WHERE slug = 'krem-sup-iz-shpinata-s-krevetkami' LIMIT 1), 5, 'Добавляем сливки, соль, табаско. После закипания, варим 5 минут на медленном огне. Если суп кажется вам густым, добавьте бульон или воду.', NULL, now());

        INSERT INTO steps (recipe_id, step_number, description, image_url, created_at) VALUES ((SELECT id FROM recipes WHERE slug = 'krem-sup-iz-shpinata-s-krevetkami' LIMIT 1), 6, 'Уже в тарелку добавляем креветки (у меня были просто вареные). Можно поджарить на оливковом масле с чесноком и розмарином. Креветки можно заменить красной рыбой. Фантазируйте.', NULL, now());

        INSERT INTO steps (recipe_id, step_number, description, image_url, created_at) VALUES ((SELECT id FROM recipes WHERE slug = 'krem-sup-iz-shpinata-s-krevetkami' LIMIT 1), 7, 'Я еще добавила пармезан, листик базилика и сухарики с чесноком.', NULL, now());

        INSERT INTO subcategories_recipes (subcategory_id, recipe_id, created_at) VALUES ((SELECT id FROM subcategories WHERE slug = 'meat-soups' LIMIT 1), (SELECT id FROM recipes WHERE slug = 'krem-sup-iz-shpinata-s-krevetkami' LIMIT 1), now()) ON CONFLICT DO NOTHING;

        INSERT INTO subcategories_recipes (subcategory_id, recipe_id, created_at) VALUES ((SELECT id FROM subcategories WHERE slug = 'vegetable-soups' LIMIT 1), (SELECT id FROM recipes WHERE slug = 'krem-sup-iz-shpinata-s-krevetkami' LIMIT 1), now()) ON CONFLICT DO NOTHING;

        INSERT INTO subcategories_recipes (subcategory_id, recipe_id, created_at) VALUES ((SELECT id FROM subcategories WHERE slug = 'cold-soups' LIMIT 1), (SELECT id FROM recipes WHERE slug = 'krem-sup-iz-shpinata-s-krevetkami' LIMIT 1), now()) ON CONFLICT DO NOTHING;

COMMIT;