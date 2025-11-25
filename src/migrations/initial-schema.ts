import { MigrationInterface, QueryRunner } from 'typeorm';

export class InitialSchema20251029 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
        CREATE DATABASE FLAVORAO;

        \\c FLAVORAO
        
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
            auth_id INT NOT NULL REFERENCES user_auth(user_id) ON DELETE CASCADE,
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
            icon VARCHAR(200),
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
        CREATE INDEX IF NOT EXISTS idx_views_recipe_id ON recipe_views(recipe_id);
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
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE IF EXISTS recipe_recommendations;`);
    await queryRunner.query(`DROP TABLE IF EXISTS subcategories_recipes;`);
    await queryRunner.query(`DROP TABLE IF EXISTS comments;`);
    await queryRunner.query(`DROP TABLE IF EXISTS bookmarks;`);
    await queryRunner.query(`DROP TABLE IF EXISTS likes;`);
    await queryRunner.query(`DROP TABLE IF EXISTS followers;`);
    await queryRunner.query(`DROP TABLE IF EXISTS notes;`);
    await queryRunner.query(`DROP TABLE IF EXISTS steps;`);
    await queryRunner.query(`DROP TABLE IF EXISTS ingredients;`);
    await queryRunner.query(`DROP TABLE IF EXISTS nutrition_values;`);
    await queryRunner.query(`DROP TABLE IF EXISTS recipes;`);
    await queryRunner.query(`DROP TABLE IF EXISTS measure_units;`);
    await queryRunner.query(`DROP TABLE IF EXISTS garnish_types;`);
    await queryRunner.query(`DROP TABLE IF EXISTS meat_types;`);
    await queryRunner.query(`DROP TABLE IF EXISTS subcategories;`);
    await queryRunner.query(`DROP TABLE IF EXISTS categories;`);
    await queryRunner.query(`DROP TABLE IF EXISTS user_auth;`);
    await queryRunner.query(`DROP TABLE IF EXISTS users;`);
  }
}
