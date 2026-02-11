import { DataTypes } from "sequelize";
import sequelize from "../../config/database.js";

const Cliente = sequelize.define(
  "Cliente",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    nome: {
      type: DataTypes.STRING(100),
      allowNull: false,
      validate: {
        notNull: {
          msg: "nome é obrigatório",
        },
        notEmpty: {
          msg: "nome não pode ser vazio",
        },
        len: {
          args: [2, 100],
          msg: "nome deve ter entre 2 e 100 caracteres",
        },
      },
    },
    email: {
      type: DataTypes.STRING(150),
      allowNull: false,
      unique: true,
      validate: {
        notNull: {
          msg: "email é obrigatório",
        },
        notEmpty: {
          msg: "email não pode ser vazio",
        },
        isEmail: {
          msg: "email inválido",
        },
        len: {
          args: [5, 150],
          msg: "email deve ter entre 5 e 150 caracteres",
        },
      },
    },
  },
  {
    tableName: "cliente",
    timestamps: true, // createdAt e updatedAt 
    paranoid: true, // deletedAt    
  },
);

export { Cliente };
