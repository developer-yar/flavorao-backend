import { MigrationInterface, QueryRunner } from 'typeorm';

export class SeedUsersAuthAndOtp20251029 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      -- Users (extended list)
      INSERT INTO users (surname, name, avatar_url) VALUES
        ('Андреев', 'Никита', '/media/images/avatars/9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d.jpg'),
        ('Грекова', 'Маргарита', '/media/images/avatars/0a2c9f7a-1cde-4f3b-9b2a-3f9d5b6c1a2b.jpg'),
        ('Горохова', 'Ангелина', '/media/images/avatars/1f3d2e4c-5b6a-47d9-9a2b-4c3d5e6f7a8b.jpg'),
        ('Самсонова', 'Арина', '/media/images/avatars/2a4b6c8d-9e0f-4a1b-8c2d-6e7f8a9b0c1d.jpg'),
        ('Васильева', 'Марина', '/media/images/avatars/3b5c7d9e-0a1b-4c2d-9e3f-7a8b9c0d1e2f.jpg'),
        ('Иванов', 'Дмитрий', '/media/images/avatars/4c6d8e0f-1b2c-4d3e-8f4a-8b9c0d1e2f3a.jpg'),
        ('Кириллова', 'Оксана', '/media/images/avatars/5d7e9f1a-2c3d-4e5f-9a5b-9c0d1e2f3a4b.jpg'),
        ('Петров', 'Сергей', '/media/images/avatars/6e8f0a2b-3d4e-5f6a-0b6c-0d1e2f3a4b5c.jpg'),
        ('Романова', 'Екатерина', '/media/images/avatars/7f901b3c-4e5f-6a7b-1c7d-1e2f3a4b5c6d.jpg'),
        ('Александров', 'Алексей', '/media/images/avatars/8a012c4d-5f6a-7b8c-2d8e-2f3a4b5c6d7e.jpg'),
        ('Владимиров', 'Влад', '/media/images/avatars/9b123d5e-6a7b-8c9d-3e9f-3a4b5c6d7e8f.jpg'),
        ('Смирнова', 'Елена', '/media/images/avatars/a1b234c5-7b8c-9d0e-4f0a-4b5c6d7e8f9a.jpg'),
        ('Лебедева', 'Лиза', '/media/images/avatars/b2c345d6-8c9d-0e1f-5a1b-5c6d7e8f9a0b.jpg'),
        ('Михайлов', 'Михаил', '/media/images/avatars/c3d456e7-9d0e-1f2a-6b2c-6d7e8f9a0b1c.jpg'),
        ('Николаева', 'Ольга', '/media/images/avatars/d4e567f8-0e1f-2a3b-7c3d-7e8f9a0b1c2d.jpg');
    `);

    await queryRunner.query(`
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
    `);

    await queryRunner.query(`
      -- OTP restore entries (auth_restore)
      INSERT INTO auth_restore (auth_id, otp_code, expires_at, verified) VALUES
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
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    // Remove auth_restore entries for our seeded usernames
    await queryRunner.query(`
      DELETE FROM auth_restore WHERE auth_id IN (
        SELECT user_id FROM user_auth WHERE username IN (
          'nikita.andreev','margarita_g','angela.gor','arina_s','marina.v',
          'dmitry.ivanov','oksana.k','sergey_petrov','kate.romanova',
          'alex.alexandrov','vlad.v','elena.smirnova','liza_leb','mikhail77','olga.n'
        )
      );
    `);

    // Remove user_auth rows
    await queryRunner.query(`
      DELETE FROM user_auth WHERE username IN (
        'nikita.andreev','margarita_g','angela.gor','arina_s','marina.v',
        'dmitry.ivanov','oksana.k','sergey_petrov','kate.romanova',
        'alex.alexandrov','vlad.v','elena.smirnova','liza_leb','mikhail77','olga.n'
      );
    `);

    // Remove users (matching both surname and name to avoid accidental deletes)
    await queryRunner.query(`
      DELETE FROM users WHERE (surname, name) IN (
        ('Андреев','Никита'),
        ('Грекова','Маргарита'),
        ('Горохова','Ангелина'),
        ('Самсонова','Арина'),
        ('Васильева','Марина'),
        ('Иванов','Дмитрий'),
        ('Кириллова','Оксана'),
        ('Петров','Сергей'),
        ('Романова','Екатерина'),
        ('Александров','Алексей'),
        ('Владимиров','Влад'),
        ('Смирнова','Елена'),
        ('Лебедева','Лиза'),
        ('Михайлов','Михаил'),
        ('Николаева','Ольга')
      );
    `);
  }
}
