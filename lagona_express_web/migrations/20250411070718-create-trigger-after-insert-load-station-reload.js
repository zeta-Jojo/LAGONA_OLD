"use strict";

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.sequelize.query(`
      DROP TRIGGER IF EXISTS load_station_reload_AFTER_INSERT;
    `);
    await queryInterface.sequelize.query(`
      CREATE TRIGGER load_station_reload_AFTER_INSERT AFTER INSERT ON load_station_reload FOR EACH ROW 
        BEGIN
            DECLARE new_status VARCHAR(20);

            -- Determine status based on hsr_amount
            SET new_status = CASE 
                                WHEN NEW.lsr_amount > 0 THEN 'Credited' 
                                ELSE 'Not Credited' 
                            END;

            -- Insert into hub_reload_history
            INSERT INTO load_reload_history (lrh_reload_id, lrh_amount, lrh_status, lrh_create_date, lrh_create_by)
            VALUES (NEW.lsr_reload_id, NEW.lsr_amount, new_status, NOW(), 'System');

            -- If status is 'Credited', add hsr_amount to master_hub_station
            IF new_status = 'Credited' THEN
                UPDATE master_load_station
                SET mls_budget = mls_budget + NEW.lsr_amount
                WHERE mls_station_id = NEW.lsr_load_station_id;
            END IF;

        END
    `);
  },
  down: async (queryInterface, Sequelize) => {
    await queryInterface.sequelize.query(`
      DROP TRIGGER IF EXISTS load_station_reload_AFTER_INSERT;
    `);
  },
};
