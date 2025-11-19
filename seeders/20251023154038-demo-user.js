'use strict';



  export async function up (queryInterface, Sequelize) {
    /**
     * Add seed commands here.
     *
     * Example:
     * await queryInterface.bulkInsert('People', [{
     *   name: 'John Doe',
     *   isBetaMember: false
     * }], {});
    */

        await queryInterface.bulkInsert('User', [{
       email: ' Doe@example.com',
       password: 'password123',      
      },
      {
       email: 'John@example.com',
       password: 'password12345',      
      },{
       email: 'JohnDoe@example.com',
       password: 'password123',      
      }], {});
  }

  export async function down (queryInterface, Sequelize) {
    /**
     * Add commands to revert seed here.
     *
     * Example:
     * await queryInterface.bulkDelete('People', null, {});
     */
  }

