"use strict";

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.sequelize.query(`
      DROP TRIGGER IF EXISTS trg_after_update_master_order_cancelled;
    `);
    await queryInterface.sequelize.query(`
      CREATE TRIGGER trg_after_update_master_order_cancelled AFTER UPDATE ON master_order FOR EACH ROW 
        BEGIN
          IF NEW.mo_order_status = 'Cancelled' AND OLD.mo_order_status != 'Cancelled' THEN
            INSERT INTO canceled_orders (
              co_order_id,
              co_merchant_id,
              co_customer_id,
              co_address_id,
              co_order_details,
              co_order_type,
              co_order_note,
              co_del_fee,
              co_order_total,
              co_order_canceled_date
            )
            VALUES (
              NEW.mo_order_id,
              NEW.mo_merchant_id,
              NEW.mo_customer_id,
              NEW.mo_address_id,
              NEW.mo_order_details,
              NEW.mo_order_type,
              NEW.mo_order_note,
              NEW.mo_delivery_fee,
              NEW.mo_order_total,
              NOW()
            );
          END IF;
        END
    `);
  },
  down: async (queryInterface, Sequelize) => {
    await queryInterface.sequelize.query(`
      DROP TRIGGER IF EXISTS trg_after_update_master_order_cancelled;
    `);
  },
};
