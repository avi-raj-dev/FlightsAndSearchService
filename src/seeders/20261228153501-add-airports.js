'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    /**
     * Add seed commands here.
     *
     * Example:
     * await queryInterface.bulkInsert('People', [{
     *   name: 'John Doe',
     *   isBetaMember: false
     * }], {});
    */

    await queryInterface.bulkInsert('Airports', [
      {
        name: 'Kempegowda International Airport',
        cityId: 4,
        address: 'Devanahalli, Bengaluru, Karnataka 560300',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: 'Mysuru Airport',
        cityId: 4,
        address: 'Mandakalli, Kadakola, Mysuru, Karnataka 571311',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: 'Mengaluru International Airport',
        cityId: 4,
        address: 'Bajpe Road, Kenjar, Mangaluru, Karnataka 574142',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: 'Indira Gandhi International Airport',
        cityId: 2,
        address: 'New Delhi, Delhi 110037',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ],{})
  },

  async down (queryInterface, Sequelize) {
    /**
     * Add commands to revert seed here.
     *
     * Example:
     * await queryInterface.bulkDelete('People', null, {});
     */
    // await queryInterface.bulkDelete('Airports', {
    //     name: {
    //         [Sequelize.Op.in]: [
    //             'Kempegowda International Airport',
    //             'Mysuru Airport',
    //             'Mengaluru International Airport',
    //             'Indira Gandhi International Airport'
    //         ]
    //     }
    // }, {});
  }
};
