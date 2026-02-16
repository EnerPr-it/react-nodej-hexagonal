// seed.js
const { Pool } = require('pg');

const pool = new Pool({
    user: 'appuser',
    host: 'postgres',
    database: 'appdb',
    password: 'apppassword123',
    port: 5432,
});

async function seed() {
    try {
        const users = [
            {
                id: 1,
                email: 'usuario@mail.com',
                password: '$2a$10$VG0Qz3IsdDeGJXd8q7LX/.2s4jrw76CNVBQ2ivX.DjxE.RGVqcpou',
                nombre: 'ener felipe',
                apellido: 'naranjo naranjo',
                alias: 'enerfelipe',
            },
            {
                id: 4,
                email: 'usuario2@mail.com',
                password: '$2a$10$bHbMTTgjvTh6nAGKHlBYZOWtAMQC/O9UqmcndiPF2nd.1v5isesve',
                nombre: 'john',
                apellido: 'E',
                alias: 'johnE',
            },
            {
                id: 5,
                email: 'usuario6@mail.com',
                password: '$2a$10$FMJBXnSqOUAjG./ICxyJYO2m./wQlh3taRG0J5GsX18wPoPprSAoG',
                nombre: 'admin',
                apellido: 'periferia',
                alias: 'admin',
            },
            {
                id: 6,
                email: 'usuariox2@mail.com',
                password: '$2a$10$R7mYqC95SSInSd6BMlHA1.z2YDEV4YDn.HeyVZfc29uqKhyAj/OHS',
                nombre: 'd1n',
                apellido: 'd1a',
                alias: 'ddd',
            },
            {
                id: 7,
                email: 'usuariox3@mail.com',
                password: '$2a$10$FJZBBZL74rk4FvhxiYgs4uq7yC7D1CsO7Wyt1g1VQDLxzpeqL2laG',
                nombre: 'x3',
                apellido: 'xa3',
                alias: 'ax3',
            },
        ];

        for (const u of users) {
            await pool.query(
                `INSERT INTO users (id, email, password, nombre, apellido, alias)
         VALUES ($1, $2, $3, $4, $5, $6)
         ON CONFLICT (id) DO NOTHING`,
                [u.id, u.email, u.password, u.nombre, u.apellido, u.alias]
            );
        }
        // 1. Insertar publicaciones
        await pool.query(`
      INSERT INTO publicacion (user_id,detalle)
      VALUES 
        (1,'Primera publicación de prueba'),
        (4,'Segunda publicación con más texto'),
        (4,'Otra publicación para testear');
    `);

        // 2. Insertar comentarios asociados
        await pool.query(`
      INSERT INTO comentarios (publicacion_id, user_id, comentario)
      VALUES
        (1, 4, 'Comentario de prueba sobre la primera publicación'),
        (1, 1, 'Otro comentario en la primera publicación'),
        (2, 1, 'Comentario en la segunda publicación'),
        (3, 1, 'Comentario en la tercera publicación');
    `);



        console.log('Seeders ejecutados correctamente 🚀');
    } catch (err) {
        console.error('Error ejecutando seeders:', err);
    } finally {
        await pool.end();
    }
}

seed();