import { MigrationInterface, QueryRunner } from 'typeorm';

export class SeedReferenceData20251030 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      BEGIN;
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

      COMMIT;
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      BEGIN;
      DELETE FROM measure_units WHERE title IN (
        'граммы','килограммы','миллиграммы','миллилитры','литры',
        'столовые ложки','чайные ложки','штуки','пучки','стаканы','щепотки'
      );
      DELETE FROM meat_types WHERE title IN ('Говядина','Курица','Утка','Свинина','Индейка');
      DELETE FROM garnish_types WHERE title IN ('Фасоль','Гречка','Капуста','Другие овощи','Паста','Картошка','Рис','Спагетти');
      COMMIT;
    `);
  }
}
