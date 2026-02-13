const pool = require("../db/postgres");
const User = require("../models/User");

class PostgresUserRepository {
  async findByEmail(email) {
    const r = await pool.query("SELECT * FROM users WHERE email=$1", [email]);
    return r.rows[0];
  }
  async save(user) {
    await User.create({
      email: user.email,
      password: user.password,
      nombre: user.nombre,
      apellido: user.apellido,
      alias: user.alias
    });
  }
  async findById(id) {
    const result = await pool.query(
      "SELECT id, email, nombre, apellido, alias FROM users WHERE id = $1",
      [id]
    );

    if (!result.rows[0]) return null;

    const publicacionesResult = await pool.query(
      `SELECT
        p.id AS publicacion_id,
        p.user_id,
        p.detalle,
        c.id AS comentario_id,
        c.comentario,
        c.user_id AS comentario_user_id
      FROM publicacion p
      LEFT JOIN comentarios c
      ON p.id = c.publicacion_id `,
    );

    // Agrupar publicaciones y comentarios
    const publicacionesMap = new Map();
    publicacionesResult.rows.forEach(row => {
      if (!publicacionesMap.has(row.publicacion_id)) {
        publicacionesMap.set(row.publicacion_id, {
          publicacion_id: row.publicacion_id,
          user_id: row.user_id,
          detalle: row.detalle,
          comentarios: []
        });
      }

      if (row.comentario_id) {
        publicacionesMap.get(row.publicacion_id).comentarios.push({
          comentario_id: row.comentario_id,
          comentario: row.comentario,
          user_id: row.comentario_user_id
        });
      }
    });

    return {
      id: result.rows[0].id,
      email: result.rows[0].email,
      nombre: result.rows[0].nombre,
      apellido: result.rows[0].apellido,
      alias: result.rows[0].alias,
      publicaciones: Array.from(publicacionesMap.values())
    };
  }
}
module.exports = PostgresUserRepository;
