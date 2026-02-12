import { faker } from "@faker-js/faker";

export default {
  async up(queryInterface) {
    const now = new Date();
    await queryInterface.bulkInsert("cliente", [
      {
        nome: faker.internet.username(),
        email: faker.internet.email(),
        createdAt: now,
        updatedAt: now,
        deletedAt: null,
      },
      {
        nome: faker.internet.username(),
        email: faker.internet.email(),
        createdAt: now,
        updatedAt: now,
        deletedAt: null,
      },
      {
        nome: faker.internet.username(),
        email: faker.internet.email(),
        createdAt: now,
        updatedAt: now,
        deletedAt: null,
      },
      {
        nome: faker.internet.username(),
        email: faker.internet.email(),
        createdAt: now,
        updatedAt: now,
        deletedAt: null,
      },
      {
        nome: faker.internet.username(),
        email: faker.internet.email(),
        createdAt: now,
        updatedAt: now,
        deletedAt: null,
      },
    ]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete(
      "cliente",
      {
        email: [
          "Edgar_Pollich71@yahoo.com",
          "Mandy.Harber@gmail.com",
          "Idella_Goyette43@gmail.com",
          "Eduardo.Champlin6@yahoo.com",
          "Russell_Watsica@yahoo.com"
        ],
      },
      {},
    );
  },
};
