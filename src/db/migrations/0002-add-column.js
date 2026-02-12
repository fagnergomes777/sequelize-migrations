import { DataTypes } from "sequelize";

/** @type {import('sequelize').Migration} */
export default  {
    async up(queryInterface) {
        await queryInterface.addColumn("cliente", "telefone", {
            type: DataTypes.STRING(20),
            allowNull: true,
        });
    },

    async down(queryInterface) {
        await queryInterface.removeColumn("cliente", "telefone");
    },
};