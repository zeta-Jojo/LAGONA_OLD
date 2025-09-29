'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.sequelize.query(`INSERT INTO \`hub_station_reload\`(
        hsr_reload_id, hsr_hub_station_id, hsr_reference_code, hsr_amount, hsr_attachment, hsr_reload_status, hsr_create_date, hsr_date_response
      ) VALUES 
      (4,1,'SOUL8XENHB',500.00,NULL,'Credited','2025-02-05 00:49:00','2025-02-05 00:49:00'),
      (5,1,'J1X2JSE6B7',1000.00,NULL,'Credited','2025-02-05 00:51:00','2025-02-05 00:51:00'),
      (6,1,'SCNBHPSJAV',200.00,NULL,'Credited','2025-02-05 00:53:00','2025-02-05 00:53:00'),
      (7,1,'9C9II47S7F',50.00,NULL,'Credited','2025-02-05 01:18:00','2025-02-05 01:18:00'),
      (8,1,'PZAO2PJ3IO',50.00,NULL,'Credited','2025-02-05 01:18:00','2025-02-05 01:18:00'),
      (9,1,'MM8WNEY139',50.00,NULL,'Credited','2025-02-05 01:18:00','2025-02-05 01:18:00'),
      (10,1,'IRFP4SG2SN',50.00,NULL,'Credited','2025-02-05 01:18:00','2025-02-05 01:18:00'),
      (11,1,'HJSWMUU8R3',50.00,NULL,'Credited','2025-02-05 01:18:00','2025-02-05 01:18:00'),
      (12,1,'X0084ZXVPF',50.00,NULL,'Credited','2025-02-05 01:18:00','2025-02-05 01:18:00'),
      (13,1,'0XWGDTEKH5',50.00,NULL,'Credited','2025-02-05 01:18:00','2025-02-05 01:18:00'),
      (14,1,'3EXDRHHWIW',50.00,NULL,'Credited','2025-02-05 01:18:00','2025-02-05 01:18:00'),
      (15,1,'HIEZ4VKQZT',50.00,NULL,'Credited','2025-02-05 01:18:00','2025-02-05 01:18:00'),
      (16,1,'B2LW9790WI',50.00,NULL,'Credited','2025-02-05 01:19:00','2025-02-05 01:19:00'),
      (17,1,'3Z60TU5T60',50.00,NULL,'Credited','2025-02-05 01:19:00','2025-02-05 01:19:00'),
      (18,1,'B5UJHF446X',10.00,NULL,'Credited','2025-02-05 01:28:00','2025-02-05 01:28:00'),
      (19,1,'S84A659U8K',10.00,NULL,'Credited','2025-02-05 01:28:00','2025-02-05 01:28:00'),
      (20,1,'JJMA0YGMAW',10.00,NULL,'Credited','2025-02-05 01:32:00','2025-02-05 01:32:00'),
      (21,1,'G3XM0BATQL',1.00,NULL,'Credited','2025-02-05 01:34:00','2025-02-05 01:34:00'),
      (22,1,'V5AALFYRI7',2.00,NULL,'Credited','2025-02-05 01:34:00','2025-02-05 01:34:00'),
      (23,1,'45TRU947F0',3.00,NULL,'Credited','2025-02-05 01:34:00','2025-02-05 01:34:00'),
      (24,1,'OAVCJEGPI2',0.50,NULL,'Credited','2025-02-05 01:38:00','2025-02-05 01:38:00'),
      (25,1,'QD31NGQOZ2',15.00,NULL,'Credited','2025-02-05 19:45:00','2025-02-05 19:45:00'),
      (26,1,'XBMFIIA1P2',1.00,NULL,'Credited','2025-02-05 20:27:00','2025-02-05 20:27:00'),
      (27,1,'4OgPTivtZl',100000.00,NULL,'Credited','2025-03-09 12:26:00','2025-03-09 12:26:00');
`);
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.sequelize.query(`
      DELETE FROM \`hub_station_reload\`;
    `);
  }
};
