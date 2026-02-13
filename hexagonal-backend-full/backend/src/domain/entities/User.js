class User {
  constructor({ id, email, password, nombre, apellido, alias }) {
    this.id = id;
    this.email = email;
    this.password = password;
    this.nombre = nombre;
    this.apellido = apellido;
    this.alias = alias;
  }
}
module.exports = User;
