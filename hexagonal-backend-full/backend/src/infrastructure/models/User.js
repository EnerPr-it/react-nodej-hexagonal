const { DataTypes } = require("sequelize");
const sequelize = require("../db/sequelize");

const User = sequelize.define(
  "User",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    nombre: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: false,
    },
    apellido: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: false,
    },
    alias: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: false,
    },
  },
  
  {
    tableName: "users",
    timestamps: false,
  }
);

module.exports = User;
