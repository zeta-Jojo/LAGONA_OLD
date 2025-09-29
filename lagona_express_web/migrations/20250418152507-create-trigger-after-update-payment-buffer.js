"use strict";

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.sequelize.query(`
      DROP TRIGGER IF EXISTS trg_update_order_status_after_payment_update;
    `);
    await queryInterface.sequelize.query(`
      CREATE TRIGGER trg_update_order_status_after_payment_update AFTER UPDATE ON payment_buffer FOR EACH ROW 
        BEGIN
          IF NEW.pb_status = 'Payment Expired' AND OLD.pb_status != 'Payment Expired' THEN
            UPDATE master_order
            SET mo_order_status = 'Cancelled'
            WHERE mo_order_id = NEW.pb_order_id;

            UPDATE order_riders_table
            SET ort_status = 'Unpaid'
            WHERE ort_order_id = NEW.pb_order_id;
          END IF;
        END
    `);
  },
  down: async (queryInterface, Sequelize) => {
    await queryInterface.sequelize.query(`
      DROP TRIGGER IF EXISTS trg_update_order_status_after_payment_update;
    `);
  },
};
