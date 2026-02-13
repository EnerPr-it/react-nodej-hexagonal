const { DataTypes } = require("sequelize");
const sequelize = require("../db/sequelize");

const Publicacion = sequelize.define(
    "Publicacion",
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        detalle: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: false,
        },
        user_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            unique: false,
        },

    },

    {
        tableName: "publicacion",
        timestamps: false,
    }
);

module.exports = Publicacion;
