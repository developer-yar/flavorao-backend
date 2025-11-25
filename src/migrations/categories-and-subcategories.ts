import { MigrationInterface, QueryRunner } from 'typeorm';

export class SeedCategoriesAndSubcategories20251029 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      -- Categories
      INSERT INTO categories (title, slug, description, icon) VALUES
        ('Салаты', 'salads', 'В том виде и разнообразии, к которому мы привыкли, салаты существуют только в России и нигде больше. Чем закусывать первую рюмку? Винегретом! Без чего не бывает Нового года? Без оливье. Чем угощать гостей на Восьмое марта? «Мимозой», желтой и пушистой, как сам весенний цветок.', '/icons/salads.svg'),
        ('Закуски', 'snacks', 'Небольшое вступление к основным блюдам, основная роль которого — возбудить аппетит, — вот классическое определение закуски. Но для русского стола закуска — это нечто большее.', '/icons/snacks.svg'),
        ('Первые блюда', 'first-dish', 'Суп для нас — воплощение домашнего обеда. Он наполняет кухню особенным ароматом, сигнализирующим домашним: «Пора садиться за стол и брать большую ложку».', '/icons/first-dish.svg'),
        ('Вторые блюда', 'second-dish', 'Основное блюдо — кульминация любого обеда или ужина. Обычно это мясо, птица или рыба, приготовленные целиком или порционно в духовке или на сковороде.', '/icons/second-dish.svg'),
        ('Десерты и выпечка', 'dessert', 'Самая сакральная часть кулинарной науки. Есть в этом своя алхимия: как из разрозненных элементарных частиц вроде муки, воды, молока и масла рождаются воздушное тесто для профитролей, нежный массив домашнего «Наполеона» или хрустящее песочное печенье.', '/icons/dessert.svg'),
        ('Блюда на гриле', 'grilled-dishes', 'Еда, приготовленная на гриле, имеет особый аромат и вкус. Даже обычная куриная грудка станет изысканным блюдом при готовке на огне, что уж говорить о стейках, рёбрышках.', '/icons/grilled-dishes.svg'),
        ('Веганская кухня', 'vegan', 'Веганская кухня предлагает бесчисленное множество вариантов блюд, включая разнообразные супы, салаты, гарниры, основные блюда и десерты, приготовленные из самых разнообразных растительных ингредиентов.', '/icons/vegan.svg'),
        ('Детские блюда', 'children-dishes', 'Вкусные и полезные блюда для детей', '/icons/children-dishes.svg'),
        ('Лечебное питание', 'healthy-food', 'Лечебные диеты способствуют скорейшему выздоровлению, восполняя недостаток питательных веществ и витаминов', '/icons/healthy-food.svg'),
        ('Национальные', 'national', 'Популярные блюда разных стран', '/icons/national.svg'),
        ('Соусы', 'sauces', 'Соус — визитная карточка любого блюда.', '/icons/sauces.svg'),
        ('Домашние заготовки', 'preserves', 'Мы давно перестали относиться к консервированию как к унылой обязанности. Солить огурцы, квасить капусту, мариновать помидоры и грибы — это не только бюджетный способ обеспечить себя витаминами на зиму, но и в каком-то смысле акт творчества.', '/icons/preserves.svg'),
        ('Напитки', 'drinks', 'Культура приготовления напитков — целая вселенная. Кофе, чай, какао — классические напитки на завтрак. Компоты, морсы, соки — на обед. Вечером не грех выпить коктейль. А есть еще напитки сезонные.', '/icons/drinks.svg');
    `);

    await queryRunner.query(`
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
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DELETE FROM subcategories WHERE category_id IN (
        SELECT id FROM categories WHERE slug IN (
          'salads','snacks','first-dish','second-dish','dessert','grilled-dishes',
          'vegan','children-dishes','healthy-food','national','sauces','preserves','drinks'
        )
      );

      DELETE FROM categories WHERE slug IN (
        'salads','snacks','first-dish','second-dish','dessert','grilled-dishes',
        'vegan','children-dishes','healthy-food','national','sauces','preserves','drinks'
      );
    `);
  }
}
