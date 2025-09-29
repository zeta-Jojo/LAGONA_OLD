"use strict";

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.sequelize.query(`
      DROP TRIGGER IF EXISTS hub_station_reload_AFTER_INSERT;
    `);
    await queryInterface.sequelize.query(`
      CREATE TRIGGER hub_station_reload_AFTER_INSERT AFTER INSERT ON hub_station_reload FOR EACH ROW 
        BEGIN
            DECLARE new_status VARCHAR(20);

            -- Determine status based on hsr_amount
            SET new_status = CASE 
                                WHEN NEW.hsr_amount > 0 THEN 'Credited' 
                                ELSE 'Not Credited' 
                            END;

            -- Insert into hub_reload_history
            INSERT INTO hub_reload_history (hrh_reload_id, hrh_amount, hrh_status, hrh_create_date, hrh_create_by)
            VALUES (NEW.hsr_reload_id, NEW.hsr_amount, new_status, NOW(), 'System');

            -- If status is 'Credited', add hsr_amount to master_hub_station
            IF new_status = 'Credited' THEN
                UPDATE master_hub_station
                SET msh_budget = msh_budget + NEW.hsr_amount
                WHERE msh_hub_id = NEW.hsr_hub_station_id;
            END IF;

        END
    `);
  },
  down: async (queryInterface, Sequelize) => {
    await queryInterface.sequelize.query(`
      DROP TRIGGER IF EXISTS hub_station_reload_AFTER_INSERT;
    `);
  },
};
