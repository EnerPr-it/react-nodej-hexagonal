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
        (7, 4, 'Comentario de prueba sobre la primera publicación'),
        (7, 1, 'Otro comentario en la primera publicación'),
        (8, 1, 'Comentario en la segunda publicación'),
        (9, 1, 'Comentario en la tercera publicación');
    `);

        console.log('Seeders ejecutados correctamente 🚀');
    } catch (err) {
        console.error('Error ejecutando seeders:', err);
    } finally {
        await pool.end();
    }
}

seed();