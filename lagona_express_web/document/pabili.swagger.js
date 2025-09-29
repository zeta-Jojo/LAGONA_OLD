const swaggerJsDoc = require("swagger-jsdoc");

const swaggerPabili = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "LAGONA-EXPRESS API Pabili Documentation",
      version: "1.0.0",
      description: "API documentation for Pabili Mobile App",
    },
  },
  apis: ["./document/pabili.swagger.js"], 
};

const swaggerDocsPabili = swaggerJsDoc(swaggerPabili);
module.exports = swaggerDocsPabili;

//#region Registration Api

/**
 * @swagger
 * /RegRider/riderSignUp:
 *   post:
 *     summary: Rider Registration
 *     description: Registers a new rider by storing personal, contact, vehicle, and license information. Sends an OTP to the rider's email upon successful registration.
 *     tags:
 *       - Rider Registration
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - first_name
 *               - last_name
 *               - mobile
 *               - email
 *               - username
 *               - password
 *               - selfie
 *               - driver_license
 *               - original_certificate
 *               - certificate_of_registration
 *               - vehicle_image
 *               - vehicle_type
 *               - gender
 *               - license_code
 *               - load_id
 *             properties:
 *               first_name:
 *                 type: string
 *                 example: "John"
 *               middle_name:
 *                 type: string
 *                 example: "M"
 *               last_name:
 *                 type: string
 *                 example: "Doe"
 *               address:
 *                 type: string
 *                 example: "123 Main St"
 *               mobile:
 *                 type: string
 *                 example: "09171234567"
 *               email:
 *                 type: string
 *                 example: "johndoe@example.com"
 *               username:
 *                 type: string
 *                 example: "johndoe"
 *               password:
 *                 type: string
 *                 example: "securePass123"
 *               selfie:
 *                 type: string
 *                 format: base64
 *                 example: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAA..."
 *               driver_license:
 *                 type: string
 *                 format: base64
 *                 example: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAA..."
 *               original_certificate:
 *                 type: string
 *                 format: base64
 *                 example: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAA..."
 *               certificate_of_registration:
 *                 type: string
 *                 format: base64
 *                 example: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAA..."
 *               vehicle_image:
 *                 type: string
 *                 format: base64
 *                 example: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAA..."
 *               vehicle_type:
 *                 type: string
 *                 example: "Motorcycle"
 *               gender:
 *                 type: string
 *                 example: "Male"
 *               license_code:
 *                 type: string
 *                 example: "A"
 *               load_id:
 *                 type: string
 *                 example: "LS123"
 *     responses:
 *       200:
 *         description: Rider registered successfully and OTP sent.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: "success"
 *                 data:
 *                   type: string
 *                   example: "Email sent successfully to: johndoe@example.com"
 *       400:
 *         description: Missing or invalid input data.
 *       409:
 *         description: Rider or email already exists.
 *       500:
 *         description: Internal server error.
 */


//#endregion

//#region Customer Api

//#region getMenuSoloImage

/**
 * @swagger
 * /CustomerAppApi/getMenuSoloImage:
 *   post:
 *     summary: Retrieve an image of a solo menu item
 *     description: Returns the image URL of a solo menu item based on the provided item ID.
 *     tags:
 *       - Customer Api
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             properties:
 *               item_id:
 *                 type: string
 *                 example: "1"
 *                 description: The unique identifier of the solo menu item.
 *     responses:
 *       200:
 *         description: Successfully retrieved the solo menu item image.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: "success"
 *                 data:
 *                   type: object
 *                   properties:
 *                     solo_id:
 *                       type: integer
 *                       example: 1
 *                     meal_image:
 *                       type: string
 *                       example: "https://example.com/images/solo1.jpg"
 *       400:
 *         description: Invalid request or missing parameters.
 *       500:
 *         description: Server error.
 */


//#endregion

//#region Search

/**
 * @swagger
 * /CustomerAppApi/search/{keyword}:
 *   get:
 *     summary: Search active merchants by keyword
 *     description: Returns a list of active merchants whose business name, branch, or code matches the search keyword.
 *     tags:
 *       - Customer Api
 *     parameters:
 *       - in: path
 *         name: keyword
 *         required: true
 *         description: The keyword to search for (matches business name, branch, or code).
 *         schema:
 *           type: string
 *           example: "Lagona"
 *     responses:
 *       200:
 *         description: Successfully retrieved list of matched merchants.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: "success"
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       merchant_id:
 *                         type: integer
 *                         example: 1
 *                       merchant_code:
 *                         type: string
 *                         example: "MRC001"
 *                       business_name:
 *                         type: string
 *                         example: "Lagona Foods"
 *                       business_branch:
 *                         type: string
 *                         example: "Makati"
 *       400:
 *         description: Invalid request or missing parameters.
 *       500:
 *         description: Internal server error.
 */


//#endregion

//#region getMenuSolo
/**
 * @swagger
 * /CustomerAppApi/getMenuSolo:
 *   post:
 *     summary: Retrieve available solo menu items for a merchant
 *     description: Returns a list of active solo menu items based on the provided merchant ID.
 *     tags:
 *       - Customer Api
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             properties:
 *               merchant_id:
 *                 type: string
 *                 example: "1"
 *                 description: The unique identifier of the merchant.
 *     responses:
 *       200:
 *         description: Successfully retrieved solo menu items.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: "success"
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       solo_id:
 *                         type: integer
 *                         example: 1
 *                       solo_name:
 *                         type: string
 *                         example: "Solo Meal 1"
 *                       description:
 *                         type: string
 *                         example: "A delicious solo meal"
 *                       price:
 *                         type: number
 *                         example: 9.99
 *       400:
 *         description: Invalid request or missing parameters.
 *       500:
 *         description: Server error.
 */
//#endregion


//#region getCombo

/**
 * @swagger
 * /CustomerAppApi/getCombo:
 *   post:
 *     summary: Retrieve available menu combos for a merchant
 *     description: Returns a list of active menu combos based on the provided merchant ID.
 *     tags:
 *       - Customer Api 
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             properties:
 *               merchant_id:
 *                 type: string
 *                 example: "1"
 *                 description: The unique identifier of the merchant.
 *     responses:
 *       200:
 *         description: Successfully retrieved menu combos.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: "success"
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       combo_id:
 *                         type: integer
 *                         example: 1
 *                       combo_name:
 *                         type: string
 *                         example: "Combo 1"
 *                       description:
 *                         type: string
 *                         example: "A delicious meal for the whole family"
 *                       price:
 *                         type: number
 *                         example: 19.99
 *       400:
 *         description: Invalid request or missing parameters.
 *       500:
 *         description: Server error.
 */


//#endregion


//#region geComboImage
/**
 * @swagger
 * /CustomerAppApi/geComboImage:
 *   post:
 *     summary: Retrieve meal image for a specific combo
 *     description: Returns the image URL for the specified combo ID.
 *     tags:
 *       - Customer Api 
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             properties:
 *               combo_id:
 *                 type: string
 *                 example: "1"
 *                 description: The unique identifier of the combo.
 *     responses:
 *       200:
 *         description: Successfully retrieved the combo image.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: "success"
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       combo_id:
 *                         type: integer
 *                         example: 1
 *                       meal_image:
 *                         type: string
 *                         example: "https://example.com/images/combo1.jpg"
 *       400:
 *         description: Invalid request or missing parameters.
 *       500:
 *         description: Server error.
 */
//#endregion


//#region getExtra
/**
 * @swagger
 * /CustomerAppApi/getExtra:
 *   post:
 *     summary: Retrieve available menu extras for a merchant
 *     description: Returns a list of active menu extras based on the provided merchant ID.
 *     tags:
 *       - Customer Api 
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             properties:
 *               merchant_id:
 *                 type: string
 *                 example: "1"
 *                 description: The unique identifier of the merchant.
 *     responses:
 *       200:
 *         description: Successfully retrieved menu extras.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: "success"
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       extra_id:
 *                         type: integer
 *                         example: 1
 *                       extra_name:
 *                         type: string
 *                         example: "Cheese"
 *                       description:
 *                         type: string
 *                         example: "Extra cheese for your meal"
 *                       extra_price:
 *                         type: number
 *                         example: 2.99
 *       400:
 *         description: Invalid request or missing parameters.
 *       500:
 *         description: Server error.
 */
//#endregion


//#region geExtraImage
/**
 * @swagger
 * /CustomerAppApi/geExtraImage:
 *   post:
 *     summary: Retrieve an extra item image
 *     description: Returns the image of an extra item based on the provided extra ID.
 *     tags:
 *       - Customer Api 
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             properties:
 *               combo_id:
 *                 type: string
 *                 example: "1"
 *                 description: The unique identifier of the extra item.
 *     responses:
 *       200:
 *         description: Successfully retrieved the extra item image.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: "success"
 *                 data:
 *                   type: object
 *                   properties:
 *                     extra_id:
 *                       type: integer
 *                       example: 1
 *                     extra_image:
 *                       type: string
 *                       example: "https://example.com/images/extra1.jpg"
 *       400:
 *         description: Invalid request or missing parameters.
 *       500:
 *         description: Server error.
 */
//#endregion


//#region loadMerchantLimit
/**
 * @swagger
 * /CustomerAppApi/loadMerchantLimit:
 *   post:
 *     summary: Retrieve a list of merchants with a limit
 *     description: Fetches up to 10 merchants from the `master_merchant` table based on the provided `type` if they are active.
 *     tags:
 *       - Customer Api 
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             properties:
 *               type:
 *                 type: string
 *                 example: "Restaurant"
 *     responses:
 *       200:
 *         description: Successfully retrieved merchant list.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     example:
 *                       merchant_id: "1"
 *                       merchant_code: "M123"
 *                       business_name: "Burger House"
 *                       business_branch: "Downtown"
 *       500:
 *         description: Internal server error
 */
//#endregion


//#region getCompleteItem

/**
 * @swagger
 * /CustomerAppApi/getCompleteItem:
 *   post:
 *     summary: Retrieve a complete menu item
 *     description: Fetches a specific menu item from the `menu_item` table based on `item_id` if it is available.
 *     tags:
 *       - Customer Api 
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             properties:
 *               item_id:
 *                 type: string
 *                 example: "123"
 *     responses:
 *       200:
 *         description: Successfully retrieved item details.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     example:
 *                       item_id: "123"
 *                       name: "Burger"
 *                       price: 5.99
 *                       is_available: "Active"
 *       500:
 *         description: Internal server error
 */

//#endregion


//#region getCompleteSolo

/**
 * @swagger
 * /CustomerAppApi/getCompleteSolo:
 *   post:
 *     summary: Retrieve a complete solo meal
 *     description: Fetches a specific solo meal from the `menu_solo` table based on `solo_id` if it is available.
 *     tags:
 *       - Customer Api 
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             properties:
 *               solo_id:
 *                 type: string
 *                 example: "456"
 *     responses:
 *       200:
 *         description: Successfully retrieved solo meal details.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     example:
 *                       solo_id: "456"
 *                       name: "Chicken Meal"
 *                       price: 7.99
 *                       is_available: "Active"
 *       500:
 *         description: Internal server error
 */

//#endregion


//#region getCompleteCombo

/**
 * @swagger
 * /CustomerAppApi/getCompleteCombo:
 *   post:
 *     summary: Retrieve a complete combo meal
 *     description: Fetches a specific combo meal from the `menu_combo` table based on `combo_id` if it is available.
 *     tags:
 *       - Customer Api 
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             properties:
 *               combo_id:
 *                 type: string
 *                 example: "789"
 *     responses:
 *       200:
 *         description: Successfully retrieved combo meal details.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     example:
 *                       combo_id: "789"
 *                       name: "Family Meal"
 *                       price: 19.99
 *                       is_available: "Active"
 *       500:
 *         description: Internal server error
 */

//#endregion


//#region getCompleteExtra

/**
 * @swagger
 * /CustomerAppApi/getCompleteExtra:
 *   post:
 *     summary: Retrieve a complete extra item
 *     description: Fetches a specific extra item from the `menu_extras` table based on `extra_id` if it is available.
 *     tags:
 *       - Customer Api 
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             properties:
 *               extra_id:
 *                 type: string
 *                 example: "321"
 *     responses:
 *       200:
 *         description: Successfully retrieved extra item details.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     example:
 *                       extra_id: "321"
 *                       name: "Cheese Slice"
 *                       price: 0.99
 *                       is_available: "Active"
 *       500:
 *         description: Internal server error
 */

//#endregion


//#region getItem

/**
 * @swagger
 * /CustomerAppApi/getItem:
 *   post:
 *     summary: Retrieve available menu items for a merchant
 *     description: Fetches all active menu items from the `menu_item` table based on `merchant_id`.
 *     tags:
 *       - Customer Api 
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             properties:
 *               merchant_id:
 *                 type: string
 *                 example: "1001"
 *     responses:
 *       200:
 *         description: Successfully retrieved menu items.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     example:
 *                       item_id: "10"
 *                       item_name: "Cheese Burger"
 *                       name: "Regular"
 *                       category: "Burgers"
 *                       item_price: 5.99
 *                       description: "Juicy grilled burger with melted cheese"
 *       500:
 *         description: Internal server error
 */

//#endregion


//#region getItemImage

/**
 * @swagger
 * /CustomerAppApi/getItemImage:
 *   post:
 *     summary: Retrieve an item image
 *     description: Fetches the image of a specific menu item from the `menu_item` table based on `item_id`.
 *     tags:
 *       - Customer Api 
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             properties:
 *               item_id:
 *                 type: string
 *                 example: "10"
 *     responses:
 *       200:
 *         description: Successfully retrieved item image.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     example:
 *                       item_id: "10"
 *                       item_image: "https://example.com/images/cheese_burger.jpg"
 *       500:
 *         description: Internal server error
 */

//#endregion


//#region loginCustomer

/**
 * @swagger
 * /CustomerAppApi/loginCustomer:
 *   post:
 *     summary: Customer login
 *     description: Authenticates a customer and returns a JWT token upon successful login.
 *     tags:
 *       - Customer Api 
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             properties:
 *               username:
 *                 type: string
 *                 example: "customer123"
 *               password:
 *                 type: string
 *                 format: password
 *                 example: "securePassword"
 *     responses:
 *       200:
 *         description: Login successful
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 msg:
 *                   type: string
 *                   example: "success"
 *                 data:
 *                   type: object
 *                   properties:
 *                     cus_id:
 *                       type: integer
 *                       example: 1
 *                     cus_fullname:
 *                       type: string
 *                       example: "John Doe"
 *                     role_type:
 *                       type: string
 *                       example: "Customer"
 *                     token:
 *                       type: string
 *                       example: "encrypted_jwt_token_here"
 *       401:
 *         description: Incorrect username or password
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 msg:
 *                   type: string
 *                   example: "incorrect"
 *       403:
 *         description: Account is inactive
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 msg:
 *                   type: string
 *                   example: "inactive"
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 msg:
 *                   type: string
 *                   example: "error"
 *                 data:
 *                   type: string
 *                   example: "Detailed error message here"
 */

//#endregion


//#region Add Customer Address

/**
 * @swagger
 * /CustomerAppApi/addAddress:
 *   post:
 *     summary: Add a new address for a customer
 *     description: Adds a new address to the customer's address list. Requires JWT authentication.
 *     tags:
 *       - Customer Api
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             properties:
 *               customer_id:
 *                 type: integer
 *                 example: 123
 *               address:
 *                 type: string
 *                 example: "123 Main St, Springfield"
 *               geo_code:
 *                 type: string
 *                 example: "SP123"
 *               latitude:
 *                 type: number
 *                 format: float
 *                 example: 37.7749
 *               longitude:
 *                 type: number
 *                 format: float
 *                 example: -122.4194
 *               type:
 *                 type: string
 *                 example: "Home"
 *     responses:
 *       200:
 *         description: Address added successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 msg:
 *                   type: string
 *                   example: "success"
 *       400:
 *         description: Bad request
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 msg:
 *                   type: string
 *                   example: "error"
 *                 data:
 *                   type: string
 *                   example: "Detailed error message"
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 msg:
 *                   type: string
 *                   example: "Unauthorized"
 */

//#endregion


//#region viewAddress

/**
 * @swagger
 * /CustomerAppApi/viewAddress:
 *   post:
 *     summary: Retrieve customer addresses
 *     description: Fetches all addresses associated with the authenticated customer. Requires JWT authentication.
 *     tags:
 *       - Customer Api
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             properties:
 *               customer_id:
 *                 type: string
 *                 description: The unique identifier of the order.
 *                 example: "12345"
 *     responses:
 *       200:
 *         description: Successfully retrieved customer addresses.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: "success"
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       ca_address_id:
 *                         type: string
 *                         example: "1"
 *                       ca_customer_id:
 *                         type: string
 *                         example: "12345"
 *                       ca_address:
 *                         type: string
 *                         example: "123 Main St, City, Country"
 *                       ca_latitude:
 *                         type: string
 *                         example: "14.5995"
 *                       ca_longitude:
 *                         type: string
 *                         example: "120.9842"
 *       400:
 *         description: Bad request. Order ID is required.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: "Order ID is required."
 *       404:
 *         description: Addresses not found.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: "No addresses found for the given customer."
 *       500:
 *         description: Internal Server Error.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: "Internal Server Error"
 *                 details:
 *                   type: string
 *                   example: "Error details here."
 */

//#endregion


//#region customerCheckout

/**
 * @swagger
 * /CustomerAppApi/customerCheckout:
 *   post:
 *     summary: Create a new order
 *     description: Endpoint to create a new order in the system.
 *     tags:
 *       - Customer Api
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               orderData:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     merchant_id:
 *                       type: integer
 *                       example: 1
 *                     customer_id:
 *                       type: integer
 *                       example: 1
 *                     order_type:
 *                       type: string
 *                       example: "Online Payment"
 *                     estimated_time:
 *                       type: string
 *                       example: "39 mins"
 *                     lagona_fee:
 *                       type: number
 *                       format: float
 *                       example: 0.0
 *                     order_total:
 *                       type: number
 *                       format: float
 *                       example: 2500.0
 *                     address_id:
 *                       type: integer
 *                       example: 3
 *                     order_note:
 *                       type: string
 *                       example: ""
 *                     delivery_fee:
 *                       type: number
 *                       format: float
 *                       example: 133465.00
 *                     order_fee:
 *                       type: number
 *                       format: float
 *                       example: 0.0
 *                     order_details:
 *                       type: array
 *                       items:
 *                         type: object
 *                         properties:
 *                           category:
 *                             type: string
 *                             example: "Item"
 *                           product_id:
 *                             type: integer
 *                             example: 47
 *                           quantity:
 *                             type: integer
 *                             example: 10
 *           example:
 *             orderData:
 *               - merchant_id: 1
 *                 customer_id: 1
 *                 order_type: "Online Payment"
 *                 estimated_time: "39 mins"
 *                 lagona_fee: 0.0
 *                 order_total: 2500.0
 *                 address_id: 3
 *                 order_note: ""
 *                 delivery_fee: 133465.00
 *                 order_fee: 0.0
 *                 order_details:
 *                   - category: "Item"
 *                     product_id: 47
 *                     quantity: 10
 *                   - category: "Item"
 *                     product_id: 48
 *                     quantity: 4
 *                   - category: "Item"
 *                     product_id: 49
 *                     quantity: 6
 *     responses:
 *       200:
 *         description: Order placed successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: "Order placed successfully"
 *                 order_id:
 *                   type: integer
 *                   example: 101
 *       400:
 *         description: Bad request
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: "All fields are required and order_details must be a non-empty array"
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: "Failed to create order"
 */

//#endregion


//#region getPaymentQrCode

/**
 * @swagger
 * /CustomerAppApi/getPaymentQrCode:
 *   post:
 *     summary: Retrieve payment QR code for a customer
 *     description: Returns the business name, payment QR code, merchant code, and order total for a customer's pending order.
 *     tags:
 *       - Customer Api
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             properties:
 *               order_id:
 *                 type: string
 *                 example: "12345"
 *                 description: The unique identifier of the customer.
 *     responses:
 *       200:
 *         description: Successfully retrieved payment details.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: "success"
 *                 data:
 *                   type: object
 *                   properties:
 *                     business_name:
 *                       type: string
 *                       example: "ABC Store"
 *                     mm_payment_qr_code:
 *                       type: string
 *                       example: "https://example.com/qr/abcstore.png"
 *                     mm_merchant_code:
 *                       type: string
 *                       example: "ABC123"
 *                     mm_total:
 *                       type: number
 *                       format: float
 *                       example: 150.75
 *                     mm_del_fee:
 *                       type: number
 *                       format: float
 *                       example: 150.75
 *       400:
 *         description: Invalid request or missing parameters.
 *       401:
 *         description: Unauthorized access.
 *       500:
 *         description: Server error.
 */

//#endregion

//#region sendPayment

/**
 * @swagger
 * /CustomerAppApi/sendPayment:
 *   put:
 *     summary: Submit payment for an order
 *     description: Allows a customer to submit a base64-encoded payment screenshot for a specific order. Requires JWT authentication.
 *     tags:
 *       - Customer Api
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               order_id:
 *                 type: string
 *                 description: The unique identifier of the order.
 *                 example: "12345"
 *               payment_screenshots:
 *                 type: string
 *                 format: byte
 *                 description: The base64-encoded payment screenshot.
 *                 example: "iVBORw0KGgoAAAANSUhEUgAA..."
 *             required:
 *               - order_id
 *               - payment_screenshots
 *     responses:
 *       200:
 *         description: Payment information updated successfully.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: "success"
 *                 message:
 *                   type: string
 *                   example: "Payment information updated successfully."
 *       400:
 *         description: Bad request. Order ID and payment screenshots are required.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: "error"
 *                 message:
 *                   type: string
 *                   example: "Order ID and payment screenshots are required."
 *       404:
 *         description: Order not found.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: "error"
 *                 message:
 *                   type: string
 *                   example: "Order not found."
 *       409:
 *         description: Payment has already been made for this order.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: "warning"
 *                 message:
 *                   type: string
 *                   example: "Payment has already been made for this order."
 *       422:
 *         description: Payment cannot be made because order status is not 'To Be Paid'.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: "error"
 *                 message:
 *                   type: string
 *                   example: "Order status must be 'To Be Paid' to proceed with payment."
 *       500:
 *         description: Internal server error.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: "error"
 *                 message:
 *                   type: string
 *                   example: "An unexpected error occurred."
 */

//#endregion

//#region calculateDeliveryFee

/**
 * @swagger
 * /CustomerAppApi/calculateDeliveryFee:
 *   post:
 *     summary: Calculate the delivery fee between a merchant and a customer
 *     description: Computes the delivery fee based on the distance between the merchant's and customer's locations. Requires JWT authentication.
 *     tags:
 *       - Customer Api
 *     security:
 *       - BearerAuth: []  # If JWT authentication is required
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             required:
 *               - merchant_id
 *               - address_id
 *             properties:
 *               merchant_id:
 *                 type: string
 *                 description: The unique identifier of the merchant.
 *                 example: "1"
 *               address_id:
 *                 type: string
 *                 description: The unique identifier of the customer's address.
 *                 example: "101"
 *     responses:
 *       200:
 *         description: Successfully calculated the delivery fee.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 status:
 *                   type: integer
 *                   example: 200
 *                 message:
 *                   type: string
 *                   example: "Delivery fee calculated successfully."
 *                 data:
 *                   type: object
 *                   properties:
 *                     distance:
 *                       type: string
 *                       description: The distance between the merchant and the customer in kilometers.
 *                       example: "5.25"
 *                     estimated_time:
 *                       type: string
 *                       description: The calculated delivery fee in Philippine Peso.
 *                       example: "39 mins"
 *                     delivery_fee:
 *                       type: string
 *                       description: The calculated delivery fee in Philippine Peso.
 *                       example: "50.00"
 *       400:
 *         description: Bad request due to missing or invalid parameters.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 status:
 *                   type: integer
 *                   example: 400
 *                 message:
 *                   type: string
 *                   example: "Merchant ID and Customer ID are required."
 *       404:
 *         description: Merchant or Customer address not found.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 status:
 *                   type: integer
 *                   example: 404
 *                 message:
 *                   type: string
 *                   example: "Merchant or Customer Address not found."
 *       500:
 *         description: Internal server error.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 status:
 *                   type: integer
 *                   example: 500
 *                 message:
 *                   type: string
 *                   example: "Internal Server Error"
 *                 error:
 *                   type: string
 *                   example: "Error details message."
 */

//#endregion


//#region loadUpcomingOrder

/**
 * @swagger
 * /CustomerAppApi/loadUpcomingOrder:
 *   post:
 *     summary: Retrieve upcoming orders for a customer
 *     description: Fetches a list of upcoming orders for a specific customer. Requires JWT authentication.
 *     tags:
 *       - Customer Api
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             required:
 *               - customer_id
 *             properties:
 *               customer_id:
 *                 type: string
 *                 description: The unique identifier of the customer.
 *                 example: "123"
 *     responses:
 *       200:
 *         description: Successfully retrieved upcoming orders.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 status:
 *                   type: integer
 *                   example: 200
 *                 message:
 *                   type: string
 *                   example: "Upcoming orders retrieved successfully."
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       order_id:
 *                         type: string
 *                         description: The order ID.
 *                         example: "ORD1234"
 *                       buisness_name:
 *                         type: string
 *                         description: The name of the business.
 *                         example: "Merchant XYZ"
 *                       total:
 *                         type: number
 *                         description: The total order amount.
 *                         example: 150.75
 *                       status:
 *                         type: string
 *                         description: The order status.
 *                         example: "Order Complete"
 *       400:
 *         description: Bad request due to missing or invalid parameters.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 status:
 *                   type: integer
 *                   example: 400
 *                 message:
 *                   type: string
 *                   example: "Customer ID is required."
 *       404:
 *         description: No upcoming orders found for the customer.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 status:
 *                   type: integer
 *                   example: 404
 *                 message:
 *                   type: string
 *                   example: "No upcoming orders found."
 *       500:
 *         description: Internal server error.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 status:
 *                   type: integer
 *                   example: 500
 *                 message:
 *                   type: string
 *                   example: "Internal Server Error"
 *                 error:
 *                   type: string
 *                   example: "Error details message."
 */

//#endregion


//#region countUpcomingOrder

/**
 * @swagger
 * /CustomerAppApi/countUpcomingOrder:
 *   post:
 *     summary: Count upcoming orders for a customer
 *     description: Retrieves the total number of upcoming orders for a given customer. Requires JWT authentication.
 *     tags:
 *       - Customer Api
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             required:
 *               - customer_id
 *             properties:
 *               customer_id:
 *                 type: string
 *                 description: The unique identifier of the customer.
 *                 example: "123"
 *     responses:
 *       200:
 *         description: Successfully retrieved the upcoming order count.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 status:
 *                   type: integer
 *                   example: 200
 *                 message:
 *                   type: string
 *                   example: "Upcoming order count retrieved successfully."
 *                 data:
 *                   type: object
 *                   properties:
 *                     mm_count:
 *                       type: integer
 *                       description: The total count of upcoming orders.
 *                       example: 5
 *       400:
 *         description: Bad request due to missing or invalid parameters.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 status:
 *                   type: integer
 *                   example: 400
 *                 message:
 *                   type: string
 *                   example: "Customer ID is required."
 *       500:
 *         description: Internal server error.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 status:
 *                   type: integer
 *                   example: 500
 *                 message:
 *                   type: string
 *                   example: "Internal Server Error"
 *                 error:
 *                   type: string
 *                   example: "Error details message."
 */

//#endregion


//#region countUpcomingOrder

/**
 * @swagger
 * /CustomerAppApi/detailsUpcomingOrder:
 *   post:
 *     summary: Get details of the upcoming order
 *     description: Retrieves details of the upcoming order for a given customer. Requires JWT authentication.
 *     tags:
 *       - Customer Api
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             required:
 *               - order_id
 *             properties:
 *               order_id:
 *                 type: string
 *                 description: The unique identifier of the order.
 *                 example: "123"
 *     responses:
 *       200:
 *         description: Successfully retrieved the upcoming order details.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 msg:
 *                   type: string
 *                   example: "success"
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       mo_order_id:
 *                         type: string
 *                         example: "ORD12345"
 *                       mo_order_code:
 *                         type: string
 *                         example: "CODE123"
 *                       mo_merchant_name:
 *                         type: string
 *                         example: "Merchant Name"
 *                       mo_rider_name:
 *                         type: string
 *                         example: "John Doe"
 *                       mo_rider_latitude:
 *                         type: number
 *                         example: 40.7128
 *                       mo_rider_longitude:
 *                         type: number
 *                         example: -74.0060
 *                       mo_customer_latitude:
 *                         type: number
 *                         example: 40.7128
 *                       mo_customer_longitude:
 *                         type: number
 *                         example: -74.0060
 *                       orderDetails:
 *                         type: array
 *                         items:
 *                           type: object
 *                           properties:
 *                             od_order_code:
 *                               type: string
 *                               example: "ORD12345"
 *                             od_order_category:
 *                               type: string
 *                               example: "Electronics"
 *                             od_quantity:
 *                               type: integer
 *                               example: 1
 *                             od_status:
 *                               type: string
 *                               example: "Pending"
 *                             od_create_date:
 *                               type: string
 *                               format: date-time
 *                               example: "2025-03-08T12:00:00Z"
 *                             od_product_name:
 *                               type: string
 *                               example: "Laptop"
 *                             od_product_image:
 *                               type: string
 *                               example: "https://example.com/image.jpg"
 *                             od_product_price:
 *                               type: number
 *                               example: 499.99
 *       400:
 *         description: Bad request due to missing or invalid parameters.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 status:
 *                   type: integer
 *                   example: 400
 *                 message:
 *                   type: string
 *                   example: "Order ID is required."
 *       500:
 *         description: Internal server error.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 status:
 *                   type: integer
 *                   example: 500
 *                 message:
 *                   type: string
 *                   example: "Internal Server Error"
 *                 error:
 *                   type: string
 *                   example: "Error details message."
 */


//#endregion


//#region Rider Profile

/**
 * @swagger
 * /CustomerAppApi/laodCancelled:
 *   post:
 *     tags:
 *       - Customer Api
 *     summary: Load cancelled order details for a specific customer
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             properties:
 *               customer_id:
 *                 type: string
 *                 example: "123"
 *               order_id:
 *                 type: string
 *                 example: "123"
 *             required:
 *               - customer_id
 *               - order_id
 *     responses:
 *       200:
 *         description: Successfully retrieved cancelled orders
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       order_code:
 *                         type: integer
 *                         example: 101
 *                       order_category:
 *                         type: string
 *                         example: "Item"
 *                       quantity:
 *                         type: integer
 *                         example: 2
 *                       status:
 *                         type: string
 *                         example: "Cancelled"
 *                       create_date:
 *                         type: string
 *                         example: "19-04-2025 14:30:00"
 *                       product_name:
 *                         type: string
 *                         example: "Grilled Chicken Sandwich"
 *                       product_price:
 *                         type: number
 *                         format: float
 *                         example: 9.99
 *       400:
 *         description: Bad request
 *       500:
 *         description: Internal server error
 */


//#endregion


//#endregion

//#region Merchant Api

//#region dashboardSummary

/**
 * @swagger
 * /MerchantAppApi/dashboard:
 *   post:
 *     summary: Get merchant dashboard summary
 *     description: Retrieves total orders, cancelled orders, completed orders, and total sales for a merchant within a date range.
 *     tags:
 *       - Merchant Api
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             required:
 *               - start_date
 *               - end_date
 *               - merchant_id
 *             properties:
 *               start_date:
 *                 type: string
 *                 format: date
 *                 example: "2025-01-01"
 *               end_date:
 *                 type: string
 *                 format: date
 *                 example: "2025-04-27"
 *               merchant_id:
 *                 type: string
 *                 example: "1"
 *     responses:
 *       200:
 *         description: Dashboard data retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 data:
 *                   type: object
 *                   properties:
 *                     total_orders:
 *                       type: integer
 *                       example: 100
 *                     total_cancelled:
 *                       type: integer
 *                       example: 5
 *                     total_order_complete:
 *                       type: integer
 *                       example: 90
 *                     total_sales_amount:
 *                       type: number
 *                       format: float
 *                       example: 12345.67
 *       500:
 *         description: Internal server error
 */

//#endregion

//#region merchantProfile

/**
 * @swagger
 * /MerchantAppApi/merchantProfile:
 *   post:
 *     summary: Get merchant profile summary
 *     description: Retrieves a summarized profile of a merchant including rider information.
 *     tags:
 *       - Merchant Api
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             required:
 *               - merchant_id
 *             properties:
 *               merchant_id:
 *                 type: string
 *                 example: "MRC000123"
 *     responses:
 *       200:
 *         description: Merchant profile retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       merchant_code:
 *                         type: string
 *                       business_name:
 *                         type: string
 *                       merchant_fullname:
 *                         type: string
 *                       mobile:
 *                         type: string
 *                       business_branch:
 *                         type: string
 *                       rider_full_name:
 *                         type: string
 *                       rider_code:
 *                         type: string
 *                       email:
 *                         type: string
 *                       merchant_address:
 *                         type: string
 *                       latitude:
 *                         type: string
 *                       longitude:
 *                         type: string
 *                       payment_qr_code:
 *                         type: string
 *                       logo:
 *                         type: string
 *       500:
 *         description: Internal server error
 */

//#endregion

//#region getMerchantProfile

/**
 * @swagger
 * /MerchantAppApi/getMerchantProfile:
 *   post:
 *     summary: Get full merchant profile
 *     description: Retrieves all data fields of a specific merchant including decrypted password.
 *     tags:
 *       - Merchant Api
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             required:
 *               - merchant_id
 *             properties:
 *               merchant_id:
 *                 type: string
 *                 example: "MRC000123"
 *     responses:
 *       200:
 *         description: Merchant full profile data
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     additionalProperties: true
 *       500:
 *         description: Internal server error
 */

//#endregion

//#region editMerchantProfile

/**
 * @swagger
 * /MerchantAppApi/editMerchantProfile:
 *   put:
 *     summary: Edit merchant profile
 *     description: Updates the details of a merchant. Fields are optional and only updated if provided.
 *     tags:
 *       - Merchant Api
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               buisnessName:
 *                 type: string
 *                 example: "John's Pizza"
 *               buisnessBranch:
 *                 type: string
 *                 example: "Uptown"
 *               buisnessOwner:
 *                 type: string
 *                 example: "John Doe"
 *               merchantType:
 *                 type: string
 *                 example: "Food"
 *               buisnessAddress:
 *                 type: string
 *                 example: "456 Broadway, NY"
 *               buisnessLatitude:
 *                 type: string
 *                 example: "40.730610"
 *               buisnessLongitude:
 *                 type: string
 *                 example: "-73.935242"
 *               buisnessPhone:
 *                 type: string
 *                 example: "+19876543210"
 *               buisnessEmail:
 *                 type: string
 *                 example: "johnspizza@example.com"
 *               buisnessUsername:
 *                 type: string
 *                 example: "johnpizza"
 *               buisnessPassword:
 *                 type: string
 *                 example: "securePass456"
 *               businessLogo:
 *                 type: string
 *                 example: "base64encodedImageString"
 *               base64StringQr:
 *                 type: string
 *                 example: "base64EncodedQrString"
 *     responses:
 *       200:
 *         description: Merchant profile updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 message:
 *                   type: string
 *                   example: Profile updated
 *       400:
 *         description: Username and password combination already exists
 *       500:
 *         description: Internal server error
 */

//#endregion

//#region merchantSignUp

/**
 * @swagger
 * /MerchantAppApi/merchantSignUp:
 *   post:
 *     summary: Merchant sign-up
 *     description: Registers a new merchant with the provided details. Sends an OTP for verification.
 *     tags:
 *       - Merchant Api 
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             required:
 *               - merchant_type
 *               - merchant_owner
 *               - business_name
 *               - business_branch
 *               - mobile
 *               - email
 *               - username
 *               - password
 *               - merchant_address
 *             properties:
 *               merchant_type:
 *                 type: string
 *                 example: "Food"
 *               merchant_owner:
 *                 type: string
 *                 example: "John Doe"
 *               business_name:
 *                 type: string
 *                 example: "John's Burgers"
 *               business_branch:
 *                 type: string
 *                 example: "Downtown"
 *               logo:
 *                 type: string
 *                 format: binary
 *                 example: "logo.png"
 *               mobile:
 *                 type: string
 *                 example: "+1234567890"
 *               email:
 *                 type: string
 *                 example: "johndoe@example.com"
 *               username:
 *                 type: string
 *                 example: "johndoe"
 *               password:
 *                 type: string
 *                 format: password
 *                 example: "securePassword123"
 *               merchant_address:
 *                 type: string
 *                 example: "123 Main St, New York"
 *               merchant_geo_code:
 *                 type: string
 *                 example: "40.7128,-74.0060"
 *               latitude:
 *                 type: string
 *                 example: "40.7128"
 *               longitude:
 *                 type: string
 *                 example: "-74.0060"
 *               payment_qr_code:
 *                 type: string
 *                 example: "https://example.com/qrcode"
 *     responses:
 *       200:
 *         description: Merchant registered successfully. OTP sent to email.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 message:
 *                   type: string
 *                   example: OTP sent to email
 *       400:
 *         description: Email or merchant already exists.
 *       500:
 *         description: Internal server error
 */

//#endregion

//#region verifyOtpMerchant

/**
 * @swagger
 * /MerchantAppApi/verifyOtpMerchant:
 *   post:
 *     summary: Verify merchant OTP
 *     description: Verifies the OTP sent to the merchant's email and activates the account.
 *     tags:
 *       - Merchant Api 
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - otp
 *             properties:
 *               email:
 *                 type: string
 *                 example: "johndoe@example.com"
 *               otp:
 *                 type: string
 *                 example: "6vj0t"
 *     responses:
 *       200:
 *         description: Merchant account activated successfully.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 message:
 *                   type: string
 *                   example: Your account has been activated
 *       400:
 *         description: Invalid OTP or email.
 *       500:
 *         description: Internal server error
 */

//#endregion

//#region loginMerchant
/**
 * @swagger
 * /MerchantAppApi/loginMerchant:
 *   post:
 *     summary: Merchant Login
 *     description: Authenticates a merchant user based on their username and password.
 *     tags:
 *       - Merchant Api
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             required:
 *               - username
 *               - password
 *             properties:
 *               username:
 *                 type: string
 *                 example: "merchant_user"
 *               password:
 *                 type: string
 *                 example: "securepassword"
 *     responses:
 *       200:
 *         description: Successful response with merchant data.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 msg:
 *                   type: string
 *                   description: Status message ("success", "incorrect", or "inactive").
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       merchant_id:
 *                         type: integer
 *                         description: Merchant's ID.
 *                       merchant_code:
 *                         type: string
 *                         description: Merchant's code.
 *                       fullname:
 *                         type: string
 *                         description: Merchant's full name.
 *                       status:
 *                         type: string
 *                         description: Merchant's status.
 *                       image:
 *                         type: string
 *                         description: Merchant's logo/image.
 *                       role_type:
 *                         type: string
 *                         description: Role type (always "Merchant").
 *       500:
 *         description: Internal server error.
 */
//#endregion

//#region loadItem
/**
 * @swagger
 * /MerchantAppApi/loadItem:
 *   post:
 *     summary: Load menu items
 *     description: Retrieves all menu items for a specific merchant.
 *     tags:
 *       - Merchant Api
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             required:
 *               - merchant_id
 *             properties:
 *               merchant_id:
 *                 type: string
 *                 example: "12345"
 *     responses:
 *       200:
 *         description: Returns the list of menu items.
 */
//#endregion

//#region addItem
/**
 * @swagger
 * /MerchantAppApi/addItem:
 *   post:
 *     summary: Add a new menu item
 *     description: Adds a new menu item for a merchant.
 *     tags:
 *       - Merchant Api
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             required:
 *               - merchant_id
 *               - item_name
 *               - size
 *               - category
 *               - item_amount
 *               - description
 *               - image
 *             properties:
 *               merchant_id:
 *                 type: string
 *                 example: "12345"
 *               item_name:
 *                 type: string
 *                 example: "Burger"
 *               size:
 *                 type: string
 *                 example: "1"
 *               category:
 *                 type: string
 *                 example: "1"
 *               item_amount:
 *                 type: number
 *                 example: 5.99
 *               description:
 *                 type: string
 *                 example: "Delicious cheeseburger"
 *               image:
 *                 type: string
 *                 format: string
 *                 example: "base64encodedstring"
 *     responses:
 *       200:
 *         description: Item added successfully.
 */
//#endregion

//#region getItem
/**
 * @swagger
 * /MerchantAppApi/getItem:
 *   post:
 *     summary: Get a specific menu item
 *     description: Retrieves details of a specific menu item by its ID.
 *     tags:
 *       - Merchant Api
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             required:
 *               - item_id
 *             properties:
 *               item_id:
 *                 type: string
 *                 example: "1001"
 *     responses:
 *       200:
 *         description: Returns the menu item details.
 */
//#endregion

//#region editItem
/**
 * @swagger
 * /MerchantAppApi/editItem:
 *   put:
 *     summary: Edit a menu item
 *     description: Updates the details of an existing menu item.
 *     tags:
 *       - Merchant Api
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             required:
 *               - item_id
 *               - merchant_id
 *             properties:
 *               item_id:
 *                 type: string
 *                 example: "1001"
 *               merchant_id:
 *                 type: string
 *                 example: "12345"
 *               item_name:
 *                 type: string
 *                 example: "Cheeseburger"
 *               size:
 *                 type: string
 *                 example: "Medium"
 *               category_id:
 *                 type: string
 *                 example: "2"
 *               description:
 *                 type: string
 *                 example: "Updated description"
 *               item_price:
 *                 type: number
 *                 example: 6.99
 *               is_available:
 *                 type: boolean
 *                 example: true
 *               item_image:
 *                 type: string
 *                 format: binary
 *                 example: "updated_burger.png"
 *     responses:
 *       200:
 *         description: Item updated successfully.
 */
//#endregion

//#region loadCategory
/**
 * @swagger
 * /MerchantAppApi/loadCategory:
 *   post:
 *     summary: Load menu categories
 *     description: Retrieves all menu categories for a specific merchant.
 *     tags:
 *       - Merchant Api
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             required:
 *               - merchant_id
 *             properties:
 *               merchant_id:
 *                 type: string
 *                 example: "12345"
 *     responses:
 *       200:
 *         description: Returns the list of menu categories.
 */
//#endregion

//#region addCategory
/**
 * @swagger
 * /MerchantAppApi/addCategory:
 *   post:
 *     summary: Add a new category
 *     description: Adds a new category to the menu for a specific merchant.
 *     tags:
 *       - Merchant Api
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             required:
 *               - merchant_id
 *               - categoryname
 *               - description
 *             properties:
 *               merchant_id:
 *                 type: string
 *                 example: "12345"
 *               categoryname:
 *                 type: string
 *                 example: "Beverages"
 *               description:
 *                 type: string
 *                 example: "All types of drinks"
 *     responses:
 *       200:
 *         description: Category added successfully.
 */
//#endregion

//#region getCategory
/**
 * @swagger
 * /MerchantAppApi/getCategory:
 *   post:
 *     summary: Get category details
 *     description: Retrieves details of a specific category based on category ID.
 *     tags:
 *       - Merchant Api
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             required:
 *               - category_id
 *             properties:
 *               category_id:
 *                 type: string
 *                 example: "10"
 *     responses:
 *       200:
 *         description: Returns the details of the category.
 */
//#endregion

//#region editCategory
/**
 * @swagger
 * /MerchantAppApi/editCategory:
 *   put:
 *     summary: Edit an existing category
 *     description: Updates details of an existing menu category.
 *     tags:
 *       - Merchant Api
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             required:
 *               - category_id
 *             properties:
 *               category_id:
 *                 type: string
 *                 example: "10"
 *               categoryname:
 *                 type: string
 *                 example: "Hot Beverages"
 *               description:
 *                 type: string
 *                 example: "Warm drinks like coffee and tea"
 *     responses:
 *       200:
 *         description: Category updated successfully.
 */
//#endregion

//#region loadSize
/**
 * @swagger
 * /MerchantAppApi/loadSize:
 *    post:
 *     summary: Load menu sizes
 *     description: Retrieves all menu sizes.
 *     tags:
 *       - Merchant Api
 *     responses:
 *       200:
 *         description: Returns the list of menu sizes.
 */
//#endregion

//#region addSize
/**
 * @swagger
 * /MerchantAppApi/addSize:
 *   post:
 *     summary: Add a new size
 *     description: Adds a new size to the menu.
 *     tags:
 *       - Merchant Api
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             required:
 *               - sizename
 *             properties:
 *               sizename:
 *                 type: string
 *                 example: "Large"
 *     responses:
 *       200:
 *         description: Size added successfully.
 */
//#endregion

//#region getSize
/**
 * @swagger
 * /MerchantAppApi/getSize:
 *   post:
 *     summary: Get size details
 *     description: Retrieves details of a specific menu size based on size ID.
 *     tags:
 *       - Merchant Api
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             required:
 *               - size_id
 *             properties:
 *               size_id:
 *                 type: string
 *                 example: "5"
 *     responses:
 *       200:
 *         description: Returns the details of the size.
 */
//#endregion

//#region editSize
/**
 * @swagger
 * /MerchantAppApi/editSize:
 *   put:
 *     summary: Edit an existing size
 *     description: Updates details of an existing menu size.
 *     tags:
 *       - Merchant Api
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             required:
 *               - size_id
 *             properties:
 *               size_id:
 *                 type: string
 *                 example: "5"
 *               sizename:
 *                 type: string
 *                 example: "Extra Large"
 *     responses:
 *       200:
 *         description: Size updated successfully.
 */
//#endregion

//#region loadCombo
/**
 * @swagger
 * /MerchantAppApi/loadCombo:
 *   post:
 *     summary: Load Merchant Combo Meals
 *     description: Fetches all combo meals for a specific merchant.
 *     tags:
 *       - Merchant Api
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             required:
 *               - merchant_id
 *             properties:
 *               merchant_id:
 *                 type: string
 *                 example: "123456"
 *     responses:
 *       200:
 *         description: Successful response with combo meal data.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   combo_id:
 *                     type: integer
 *                   combo_name:
 *                     type: string
 *                   price:
 *                     type: number
 *                   is_available:
 *                     type: boolean
 *                   created_at:
 *                     type: string
 *                     format: date-time
 *       500:
 *         description: Internal server error.
 */
//#endregion

//#region addCombo
/**
 * @swagger
 * /MerchantAppApi/addCombo:
 *   post:
 *     summary: Add a New Combo Meal
 *     description: Adds a new combo meal to the merchant's menu.
 *     tags:
 *       - Merchant Api
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             required:
 *               - merchant_id
 *               - combo_name
 *               - combo_price
 *             properties:
 *               merchant_id:
 *                 type: string
 *               combo_name:
 *                 type: string
 *               combo_description:
 *                 type: string
 *               combo_price:
 *                 type: number
 *               logo:
 *                 type: string
 *     responses:
 *       200:
 *         description: Combo meal added successfully.
 *       409:
 *         description: Combo meal already exists.
 *       500:
 *         description: Internal server error.
 */
//#endregion

//#region getCombo
/**
 * @swagger
 * /MerchantAppApi/getCombo:
 *   post:
 *     summary: Get Combo Meal Details
 *     description: Fetches details of a specific combo meal.
 *     tags:
 *       - Merchant Api
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             required:
 *               - combo_id
 *             properties:
 *               combo_id:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Successful response with combo meal details.
 *       404:
 *         description: Combo meal not found.
 *       500:
 *         description: Internal server error.
 */
//#endregion

//#region editCombo
/**
 * @swagger
 * /MerchantAppApi/editCombo:
 *   put:
 *     summary: Edit Combo Meal Details
 *     description: Updates the details of an existing combo meal.
 *     tags:
 *       - Merchant Api
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             required:
 *               - combo_id
 *             properties:
 *               combo_id:
 *                 type: integer
 *               combo_name:
 *                 type: string
 *               combo_price:
 *                 type: number
 *               logo:
 *                 type: string
 *               combo_description:
 *                 type: string
 *               combo_availability:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: Combo meal updated successfully.
 *       404:
 *         description: Combo meal not found.
 *       500:
 *         description: Internal server error.
 */
//#endregion

//#region loadSolo
/**
 * @swagger
 * /MerchantAppApi/loadSolo:
 *   post:
 *     summary: Load solo menu items
 *     description: Retrieves all solo menu items for a specific merchant.
 *     tags:
 *       - Merchant Api
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             required:
 *               - merchant_id
 *             properties:
 *               merchant_id:
 *                 type: string
 *                 example: "12345"
 *     responses:
 *       200:
 *         description: Successfully retrieved solo menu items.
 */
//#endregion

//#region addSolo
/**
 * @swagger
 * /MerchantAppApi/addSolo:
 *   post:
 *     summary: Add a new solo menu item
 *     description: Adds a new solo menu item for a merchant.
 *     tags:
 *       - Merchant Api
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             required:
 *               - merchant_id
 *               - solo_name
 *               - solo_description
 *               - solo_price
 *               - logo
 *             properties:
 *               merchant_id:
 *                 type: string
 *                 example: "12345"
 *               solo_name:
 *                 type: string
 *                 example: "Chicken Meal"
 *               solo_description:
 *                 type: string
 *                 example: "Grilled chicken with rice and veggies"
 *               solo_price:
 *                 type: number
 *                 example: 9.99
 *               logo:
 *                 type: string
 *                 format: string
 *                 example: "base64encodedstring"
 *     responses:
 *       200:
 *         description: Solo menu item added successfully.
 */
//#endregion

//#region getSolo
/**
 * @swagger
 * /MerchantAppApi/getSolo:
 *   post:
 *     summary: Get a solo menu item
 *     description: Retrieves details of a specific solo menu item by its ID.
 *     tags:
 *       - Merchant Api
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             required:
 *               - solo_id
 *             properties:
 *               solo_id:
 *                 type: string
 *                 example: "1"
 *     responses:
 *       200:
 *         description: Successfully retrieved the solo menu item.
 */
//#endregion

//#region editSolo
/**
 * @swagger
 * /MerchantAppApi/editSolo:
 *   put:
 *     summary: Edit a solo menu item
 *     description: Updates details of a solo menu item.
 *     tags:
 *       - Merchant Api
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             required:
 *               - solo_id
 *             properties:
 *               solo_id:
 *                 type: string
 *                 example: "1"
 *               solo_name:
 *                 type: string
 *                 example: "Updated Meal"
 *               solo_description:
 *                 type: string
 *                 example: "Updated description"
 *               solo_price:
 *                 type: number
 *                 example: 10.99
 *               logo:
 *                 type: string
 *                 format: string
 *                 example: "base64encodedstring"
 *               solo_availability:
 *                 type: string
 *                 example: "Available"
 *     responses:
 *       200:
 *         description: Solo menu item updated successfully.
 */
//#endregion

//#region loadExtra
/**
 * @swagger
 * /MerchantAppApi/loadExtra:
 *   post:
 *     summary: Load extra menu items
 *     description: Retrieves all extra menu items for a specific merchant.
 *     tags:
 *       - Merchant Api
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             required:
 *               - merchant_id
 *             properties:
 *               merchant_id:
 *                 type: string
 *                 example: "12345"
 *     responses:
 *       200:
 *         description: Successfully retrieved extra menu items.
 */
//#endregion

//#region addExtra
/**
 * @swagger
 * /MerchantAppApi/addExtra:
 *   post:
 *     summary: Add a new extra menu item
 *     description: Adds a new extra menu item for a merchant.
 *     tags:
 *       - Merchant Api
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             required:
 *               - merchant_id
 *               - extra_name
 *               - extra_description
 *               - extra_price
 *               - logo
 *             properties:
 *               merchant_id:
 *                 type: string
 *                 example: "12345"
 *               extra_name:
 *                 type: string
 *                 example: "Extra Sauce"
 *               extra_description:
 *                 type: string
 *                 example: "Spicy garlic sauce"
 *               extra_price:
 *                 type: number
 *                 example: 1.99
 *               logo:
 *                 type: string
 *                 format: string
 *                 example: "base64encodedstring"
 *     responses:
 *       200:
 *         description: Extra menu item added successfully.
 */
//#endregion

//#region getExtra
/**
 * @swagger
 * /MerchantAppApi/getExtra:
 *   post:
 *     summary: Get an extra menu item
 *     description: Retrieves details of a specific extra menu item by its ID.
 *     tags:
 *       - Merchant Api
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             required:
 *               - extra_id
 *             properties:
 *               extra_id:
 *                 type: string
 *                 example: "1"
 *     responses:
 *       200:
 *         description: Successfully retrieved the extra menu item.
 */
//#endregion

//#region editExtra
/**
 * @swagger
 * /MerchantAppApi/editExtra:
 *   put:
 *     summary: Edit an extra menu item
 *     description: Updates details of an extra menu item.
 *     tags:
 *       - Merchant Api
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             required:
 *               - extra_id
 *             properties:
 *               extra_id:
 *                 type: string
 *                 example: "1"
 *               extra_name:
 *                 type: string
 *                 example: "Updated Extra"
 *               extra_description:
 *                 type: string
 *                 example: "Updated extra description"
 *               extra_price:
 *                 type: number
 *                 example: 2.99
 *               logo:
 *                 type: string
 *                 format: string
 *                 example: "base64encodedstring"
 *               extra_availability:
 *                 type: string
 *                 example: "Available"
 *     responses:
 *       200:
 *         description: Extra menu item updated successfully.
 */
//#endregion

//#region getPendingOrders

/**
 * @swagger
 * /MerchantAppApi/getPendingOrders:
 *   post:
 *     summary: Retrieve pending orders for a merchant
 *     description: Fetches all orders with a status of 'Pending' or 'To Be Paid' for a specific merchant.
 *     tags:
 *       - Merchant Api
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             required:
 *               - merchant_id
 *             properties:
 *               merchant_id:
 *                 type: string
 *                 description: The unique ID of the merchant.
 *                 example: "12345"
 *     responses:
 *       200:
 *         description: Successfully retrieved pending orders.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 msg:
 *                   type: string
 *                   example: "success"
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       order_id:
 *                         type: integer
 *                         example: 36
 *                       order_code:
 *                         type: string
 *                         example: "0tuVa"
 *                       merchant_id:
 *                         type: integer
 *                         example: 1
 *                       customer_id:
 *                         type: integer
 *                         example: 1
 *                       order_type:
 *                         type: string
 *                         example: "Online Payment"
 *                       order_type_charge:
 *                         type: number
 *                         example: 0
 *                       order_details:
 *                         type: array
 *                         items:
 *                           type: object
 *                           properties:
 *                             category:
 *                               type: string
 *                               example: "Item"
 *                             product_id:
 *                               type: integer
 *                               example: 47
 *                             quantity:
 *                               type: integer
 *                               example: 10
 *                       order_status:
 *                         type: string
 *                         example: "Pending"
 *                       order_total:
 *                         type: number
 *                         example: 2500
 *                       mc_first_name:
 *                         type: string
 *                         example: "Mark"
 *                       mc_last_name:
 *                         type: string
 *                         example: "Anasarias"
 *                       mc_email:
 *                         type: string
 *                         example: "markanasariasdev@gmail.com"
 *                       mc_mobile:
 *                         type: string
 *                         example: "09205844176"
 *                       fullname:
 *                         type: string
 *                         example: "Mark Anasarias"
 *       400:
 *         description: Invalid request or missing parameters.
 *       500:
 *         description: Internal server error.
 */

//#endregion

//#region viewOrderDetails

/**
 * @swagger
 * /MerchantAppApi/viewOrderDetails:
 *   post:
 *     summary: Retrieve order details for a specific order
 *     description: Fetches detailed information about an order, including product details, quantity, status, and pricing.
 *     tags:
 *       - Merchant Api
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             required:
 *               - order_id
 *             properties:
 *               order_id:
 *                 type: string
 *                 description: The unique ID of the order.
 *                 example: "36"
 *     responses:
 *       200:
 *         description: Successfully retrieved order details.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 msg:
 *                   type: string
 *                   example: "success"
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       od_details_id:
 *                         type: integer
 *                         example: 101
 *                       od_order_code:
 *                         type: string
 *                         example: "0tuVa"
 *                       od_order_category:
 *                         type: string
 *                         example: "Item"
 *                       od_product_id:
 *                         type: integer
 *                         example: 47
 *                       od_quantity:
 *                         type: integer
 *                         example: 10
 *                       od_status:
 *                         type: string
 *                         example: "Pending"
 *                       od_create_date:
 *                         type: string
 *                         example: "08-02-2025 09:17:00"
 *                       od_product_name:
 *                         type: string
 *                         example: "Burger"
 *                       od_product_image:
 *                         type: string
 *                         example: "https://example.com/burger.jpg"
 *                       od_product_price:
 *                         type: number
 *                         format: float
 *                         example: 5.99
 *       400:
 *         description: Invalid request or missing parameters.
 *       500:
 *         description: Internal server error.
 */

//#endregion

//#region findRider

/**
 * @swagger
 * /MerchantAppApi/findRider:
 *   post:
 *     summary: Find an available rider for an order
 *     description: Searches for an available rider to fulfill the order based on merchant and customer locations.
 *     tags:
 *       - Merchant Api
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             required:
 *               - order_id
 *             properties:
 *               order_id:
 *                 type: string
 *                 description: The unique ID of the order.
 *                 example: "36"
 *     responses:
 *       200:
 *         description: Successfully found an available rider.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 msg:
 *                   type: string
 *                   example: "success"
 *                 data:
 *                   type: object
 *                   properties:
 *                     rider_id:
 *                       type: integer
 *                       example: 12
 *                     fullname:
 *                       type: string
 *                       example: "John Doe"
 *                     image:
 *                       type: string
 *                       example: "https://example.com/rider_image.jpg"
 *                     rider_code:
 *                       type: string
 *                       example: "RD12345"
 *                     distance:
 *                       type: number
 *                       format: float
 *                       example: 5.2
 *                     estimated_time:
 *                       type: string
 *                       example: "15 mins"
 *                     delivery_fee:
 *                       type: number
 *                       format: float
 *                       example: 50.0
 *       400:
 *         description: Invalid request or missing parameters.
 *       404:
 *         description: No eligible riders found.
 *       500:
 *         description: Internal server error.
 */

//#endregion

//#region assignRider

/**
 * @swagger
 * /MerchantAppApi/assignRider:
 *   post:
 *     summary: Assign a rider to an order
 *     description: Assigns a rider to deliver an order and records the assignment in the database.
 *     tags:
 *       - Merchant Api
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             required:
 *               - order_id
 *               - rider_id
 *               - delivery_fee
 *               - distance
 *             properties:
 *               order_id:
 *                 type: string
 *                 description: The unique ID of the order.
 *                 example: "36"
 *               rider_id:
 *                 type: string
 *                 description: The ID of the assigned rider.
 *                 example: "12"
 *               delivery_fee:
 *                 type: string
 *                 description: The delivery fee for the order.
 *                 example: "50.00"
 *               distance:
 *                 type: number
 *                 format: float
 *                 description: The distance of the delivery in kilometers.
 *                 example: 5.2
 *     responses:
 *       200:
 *         description: Successfully assigned the rider.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 msg:
 *                   type: string
 *                   example: "success"
 *       400:
 *         description: Invalid request or missing parameters.
 *       409:
 *         description: Rider is already assigned to this order.
 *       500:
 *         description: Internal server error.
 */

//#endregion

//#region viewOderReadyToPay

/**
 * @swagger
 * /MerchantAppApi/viewOderReadyToPay:
 *   post:
 *     summary: View order details ready for payment
 *     description: Retrieves rider details for an order that is ready for payment.
 *     tags:
 *       - Merchant Api
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             required:
 *               - order_id
 *             properties:
 *               order_id:
 *                 type: string
 *                 description: The unique ID of the order.
 *                 example: "36"
 *     responses:
 *       200:
 *         description: Successfully retrieved rider details.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       rider_code:
 *                         type: string
 *                         description: Rider's unique code.
 *                         example: "R123"
 *                       rider_selfie:
 *                         type: string
 *                         description: URL to rider's selfie.
 *                         example: "https://example.com/selfie.jpg"
 *                       fullname:
 *                         type: string
 *                         description: Rider's full name.
 *                         example: "John Doe"
 *       400:
 *         description: Invalid request or missing parameters.
 *       500:
 *         description: Internal server error.
 */

//#endregion

//#region sendPaidNotif

/**
 * @swagger
 * /MerchantAppApi/sendPaidNotif:
 *   put:
 *     summary: Update order status to 'To Be Paid'
 *     description: Updates the status of an order to "To Be Paid" after rider confirmation.
 *     tags:
 *       - Merchant Api
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             required:
 *               - order_id
 *             properties:
 *               order_id:
 *                 type: string
 *                 description: The unique ID of the order.
 *                 example: "36"
 *     responses:
 *       200:
 *         description: Successfully updated order status.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 msg:
 *                   type: string
 *                   example: "success"
 *       400:
 *         description: Invalid request or missing parameters.
 *       500:
 *         description: Internal server error.
 */

//#endregion

//#region loadToApproved

/**
 * @swagger
 * /MerchantAppApi/loadToApproved:
 *   post:
 *     summary: Load orders that need approval
 *     description: Retrieves a list of orders for a specific merchant that are pending approval.
 *     tags:
 *       - Merchant Api
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             required:
 *               - merchant_id
 *             properties:
 *               merchant_id:
 *                 type: string
 *                 description: The unique ID of the merchant.
 *                 example: "1001"
 *     responses:
 *       200:
 *         description: Successfully retrieved pending approval orders.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       order_id:
 *                         type: string
 *                         example: "36"
 *                       mo_fullname:
 *                         type: string
 *                         description: Customer's full name.
 *                         example: "John Doe"
 *                       mo_order_status:
 *                         type: string
 *                         description: Order status.
 *                         example: "To Approved"
 *       400:
 *         description: Invalid request or missing parameters.
 *       500:
 *         description: Internal server error.
 */

//#endregion

//#region getPayment

/**
 * @swagger
 * /MerchantAppApi/getPayment:
 *   post:
 *     summary: Get payment details for an order
 *     description: Retrieves payment information and proof of payment for a specific order.
 *     tags:
 *       - Merchant Api
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             required:
 *               - order_id
 *             properties:
 *               order_id:
 *                 type: string
 *                 description: The unique ID of the order.
 *                 example: "36"
 *     responses:
 *       200:
 *         description: Successfully retrieved payment details.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       mo_fullname:
 *                         type: string
 *                         description: Customer's full name.
 *                         example: "John Doe"
 *                       mo_payment_screenshots:
 *                         type: string
 *                         description: URL to payment screenshot.
 *                         example: "https://example.com/payment.jpg"
 *                       mo_paid_date:
 *                         type: string
 *                         description: Payment date and time.
 *                         example: "2024-06-21 14:30:00"
 *       400:
 *         description: Invalid request or missing parameters.
 *       500:
 *         description: Internal server error.
 */

//#endregion

//#region approvePayment

/**
 * @swagger
 * /MerchantAppApi/approvePayment:
 *   put:
 *     summary: Approve payment for an order
 *     description: Updates the order status to "Paid" and records the payment approval date.
 *     tags:
 *       - Merchant Api
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             required:
 *               - order_id
 *             properties:
 *               order_id:
 *                 type: string
 *                 description: The unique ID of the order.
 *                 example: "36"
 *     responses:
 *       200:
 *         description: Successfully updated order status to "Paid".
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 msg:
 *                   type: string
 *                   example: "success"
 *       400:
 *         description: Invalid request or missing parameters.
 *       500:
 *         description: Internal server error.
 */

//#endregion

//#region loadToOut

/**
 * @swagger
 * /MerchantAppApi/loadToOut:
 *   post:
 *     summary: Load orders to be delivered
 *     description: Retrieves orders that are paid and associated with the given merchant.
 *     tags:
 *       - Merchant Api
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             required:
 *               - merchant_id
 *             properties:
 *               merchant_id:
 *                 type: string
 *                 description: The unique ID of the merchant.
 *                 example: "12345"
 *     responses:
 *       200:
 *         description: Successfully retrieved orders.
 *       400:
 *         description: Invalid request or missing parameters.
 *       500:
 *         description: Internal server error.
 */

//#endregion

//#region viewCompleteOrder

/**
 * @swagger
 * /MerchantAppApi/viewCompleteOrder:
 *   post:
 *     summary: View complete order details
 *     description: Retrieves order details along with associated rider and customer information.
 *     tags:
 *       - Merchant Api
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             required:
 *               - order_id
 *             properties:
 *               order_id:
 *                 type: string
 *                 description: The unique ID of the order.
 *                 example: "36"
 *     responses:
 *       200:
 *         description: Successfully retrieved order details.
 *       400:
 *         description: Invalid request or missing parameters.
 *       500:
 *         description: Internal server error.
 */

//#endregion

//#region riderOut

/**
 * @swagger
 * /MerchantAppApi/riderOut:
 *   put:
 *     summary: Mark an order as out for delivery
 *     description: Updates the order and rider status, deducts the rider's commission, and sends a notification.
 *     tags:
 *       - Merchant Api
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             required:
 *               - order_id
 *             properties:
 *               order_id:
 *                 type: string
 *                 description: The unique ID of the order.
 *                 example: "36"
 *     responses:
 *       200:
 *         description: Successfully updated order status and notified the rider.
 *       400:
 *         description: Invalid request or missing parameters.
 *       500:
 *         description: Internal server error.
 */

//#endregion

//#region loadOrder

/**
 * @swagger
 * /MerchantAppApi/loadOrder:
 *   post:
 *     summary: Load orders for a merchant
 *     description: Retrieves orders based on the merchant's ID and one or multiple statuses.
 *     tags:
 *       - Merchant Api
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             required:
 *               - merchant_id
 *               - status
 *             properties:
 *               merchant_id:
 *                 type: string
 *                 description: The unique ID of the merchant.
 *                 example: "12345"
 *               status:
 *                 oneOf:
 *                   - type: string
 *                     description: >
 *                       A single order status. Allowed values: "Pending", "To Be Paid", 
 *                       "To Approved", "Paid", "Order Completed"
 *                     example: "Pending"
 *                   - type: array
 *                     items:
 *                       type: string
 *                     description: >
 *                       Multiple order statuses. Allowed values: "Pending", "To Be Paid", 
 *                       "To Approved", "Paid", "Order Completed"
 *                     example: ["Pending", "Paid"]
 *     responses:
 *       200:
 *         description: Successfully retrieved orders.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       order_id:
 *                         type: string
 *                         example: "36"
 *                       customer_name:
 *                         type: string
 *                         example: "John Doe"
 *                       order_status:
 *                         type: string
 *                         example: "Pending"
 *       400:
 *         description: Invalid request or missing parameters.
 *       500:
 *         description: Internal server error.
 */

//#endregion

//#region findAssignRider

/**
 * @swagger
 * /MerchantAppApi/findAssignRider:
 *   post:
 *     summary: Assigns an available rider to an order
 *     description: Finds a rider based on merchant and customer location, prioritizing the merchant's preferred rider.
 *     tags:
 *       - Merchant Api 
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             properties:
 *               order_id:
 *                 type: string
 *                 example: "12345"
 *                 description: The unique identifier of the order.
 *     responses:
 *       200:
 *         description: Successfully assigned a rider to the order.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: "success"
 *                 data:
 *                   type: object
 *                   properties:
 *                     rider_id:
 *                       type: string
 *                       example: "R001"
 *                     fullname:
 *                       type: string
 *                       example: "John Doe"
 *                     image:
 *                       type: string
 *                       example: "https://example.com/image.jpg"
 *                     rider_code:
 *                       type: string
 *                       example: "RIDER123"
 *                     distance:
 *                       type: number
 *                       example: 5.4
 *                     estimated_time:
 *                       type: string
 *                       example: "15 mins"
 *                     delivery_fee:
 *                       type: number
 *                       example: 50.0
 *                     status:
 *                       type: string
 *                       example: "Assigned"
 *       400:
 *         description: Invalid request or missing parameters.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: "error"
 *                 message:
 *                   type: string
 *                   example: "Order ID is required"
 *       404:
 *         description: No eligible riders found or data missing.
 *       500:
 *         description: Internal server error.
 */

//#endregion

//#endregion

//#region Rider Api 

//#region riderSignUp

/**
 * @swagger
 * /RiderAppApi/riderSignUp:
 *   post:
 *     summary: Sign up a new rider
 *     description: Registers a new rider and sends an OTP for verification.
 *     tags:
 *       - Rider Api 
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             required:
 *               - first_name
 *               - last_name
 *               - email
 *               - mobile
 *               - password
 *             properties:
 *               first_name:
 *                 type: string
 *                 example: "John"
 *               middle_name:
 *                 type: string
 *                 example: "A."
 *               last_name:
 *                 type: string
 *                 example: "Doe"
 *               address:
 *                 type: string
 *                 example: "123 Street, City"
 *               mobile:
 *                 type: string
 *                 example: "9876543210"
 *               email:
 *                 type: string
 *                 example: "johndoe@example.com"
 *               username:
 *                 type: string
 *                 example: "johndoe"
 *               password:
 *                 type: string
 *                 example: "securePassword123"
 *               selfie:
 *                 type: string
 *                 format: binary
 *                 example: "selfie.jpg"
 *               driver_license:
 *                 type: string
 *                 format: binary
 *                 example: "license.jpg"
 *               original_certificate:
 *                 type: string
 *                 format: binary
 *                 example: "certificate.jpg"
 *               certificate_of_registration:
 *                 type: string
 *                 format: binary
 *                 example: "registration.jpg"
 *               vehicle_image:
 *                 type: string
 *                 format: binary
 *                 example: "vehicle.jpg"
 *               vehicle_type:
 *                 type: string
 *                 example: "Motorcycle"
 *               gender:
 *                 type: string
 *                 enum: [Male, Female, Other]
 *                 example: "Male"
 *               license_code:
 *                 type: string
 *                 example: "123456789"
 *     responses:
 *       200:
 *         description: Rider registered successfully and OTP sent.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 message:
 *                   type: string
 *                   example: OTP sent successfully
 *       400:
 *         description: Validation error or existing rider/email
 */

//#endregion

//#region verifyOtpRider

/**
 * @swagger
 * /RiderAppApi/verifyOtpRider:
 *   post:
 *     summary: Verify rider's OTP and activate account
 *     description: Verifies the OTP sent to the rider's email and activates the account.
 *     tags:
 *       - Rider Api 
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - otp
 *             properties:
 *               email:
 *                 type: string
 *                 example: "johndoe@example.com"
 *               otp:
 *                 type: string
 *                 example: "6vj0t"
 *     responses:
 *       200:
 *         description: Rider account activated successfully.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 message:
 *                   type: string
 *                   example: Your account has been activated
 *       400:
 *         description: Invalid OTP or email.
 *       500:
 *         description: Internal server error
 */

//#endregion

//#region requestOtpRider

/** 
 * @swagger
 * /RiderAppApi/requestOtpRider:
 *   put:
 *     summary: Request OTP for rider
 *     description: Generates and updates an OTP for the rider's email.
 *     tags:
 *       - Rider Api 
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *             properties:
 *               email:
 *                 type: string
 *                 example: "rider@example.com"
 *     responses:
 *       200:
 *         description: OTP sent successfully.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 message:
 *                   type: string
 *                   example: OTP has been sent to your email
 *       400:
 *         description: Invalid email or OTP generation failed.
 *       500:
 *         description: Internal server error
 */

//#endregion

//#region Rider Login

/**
 * @swagger
 * /RiderAppApi/riderLogin:
 *   post:
 *     summary: Rider login
 *     description: Authenticates a rider using username and password, returning a JWT token upon successful login.
 *     tags:
 *       - Rider Api 
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             properties:
 *               username:
 *                 type: string
 *                 example: "rider123"
 *               password:
 *                 type: string
 *                 example: "password123"
 *     responses:
 *       200:
 *         description: Login successful
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 msg:
 *                   type: string
 *                   example: "success"
 *                 data:
 *                   type: object
 *                   properties:
 *                     rider_id:
 *                       type: integer
 *                       example: 1
 *                     rider_fullname:
 *                       type: string
 *                       example: "John Doe"
 *                     role_type:
 *                       type: string
 *                       example: "Rider"
 *                     token:
 *                       type: string
 *                       example: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
 *       401:
 *         description: Incorrect username or password
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 msg:
 *                   type: string
 *                   example: "incorrect"
 *       403:
 *         description: Rider account is inactive
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 msg:
 *                   type: string
 *                   example: "inactive"
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 msg:
 *                   type: string
 *                   example: "error"
 *                 data:
 *                   type: string
 *                   example: "Detailed error message"
 */

//#endregion

//#region loadStation

/**
 * @swagger
 * /RiderAppApi/loadStaion:
 *   post:
 *     summary: Load all master load stations
 *     description: Retrieves a list of all available master load stations.
 *     tags:
 *       - Rider Api
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             properties:
 *               rider_id:
 *                 type: string
 *                 example: "1"
 *     responses:
 *       200:
 *         description: List of master load stations
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       station_id:
 *                         type: integer
 *                         description: Unique identifier for the station
 *                       load_name:
 *                         type: string
 *                         description: Name of the load station
 *                       load_code:
 *                         type: string
 *                         description: Unique load code
 *                       qr_code:
 *                         type: string
 *                         description: QR code of the station
 *                       load_address:
 *                         type: string
 *                         description: Address of the load station
 *       401:
 *         description: Unauthorized (JWT token required)
 *       400:
 *         description: Error response
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   description: Error message
 */

//#endregion

//#region loadHub

/**
 * @swagger
 * /RiderAppApi/loadHub:
 *   post:
 *     summary: Load all master hub stations
 *     description: Retrieves a list of all available master hub stations.
 *     tags:
 *       - Rider Api
 *     responses:
 *       200:
 *         description: List of master hub stations
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       hub_id:
 *                         type: integer
 *                         description: Unique identifier for the hub
 *                       hub_name:
 *                         type: string
 *                         description: Name of the hub station
 *                       hub_code:
 *                         type: string
 *                         description: Unique hub code
 *                       qr_code:
 *                         type: string
 *                         description: QR code of the hub
 *                       hub_address:
 *                         type: string
 *                         description: Address of the hub station
 *       401:
 *         description: Unauthorized (JWT token required)
 *       400:
 *         description: Error response
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   description: Error message
 */

//#endregion

//#region Rider Location

/**
 * @swagger
 * /RiderAppApi/getLocation:
 *   put:
 *     summary: Update rider's location
 *     description: |
 *       Updates the latitude and longitude of a rider based on their ID.  
 *       - If `latitude` or `longitude` is `0` or `null`, it will NOT update that field.  
 *       - If both `latitude` and `longitude` are missing or invalid, the request will return `"No location provided."`
 *     tags:
 *       - Rider Api 
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             properties:
 *               latitude:
 *                 type: number
 *                 description: Latitude of the rider's location. (Skipped if 0 or null)
 *                 example: 14.5528
 *               longitude:
 *                 type: number
 *                 description: Longitude of the rider's location. (Skipped if 0 or null)
 *                 example: 121.0198
 *               rider_id:
 *                 type: integer
 *                 description: Unique identifier of the rider.
 *                 example: 123
 *           encoding:
 *             latitude:
 *               style: form
 *             longitude:
 *               style: form
 *             rider_id:
 *               style: form
 *     responses:
 *       200:
 *         description: Location updated successfully.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 msg:
 *                   type: string
 *                   example: "success"
 *       400:
 *         description: Invalid input data or no location provided.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 msg:
 *                   type: string
 *                   example: "No location provided."
 *       500:
 *         description: Server error.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 msg:
 *                   type: string
 *                   example: "error"
 */

//#endregion

//#region rider-topup

/**
 * @swagger
 * /RiderAppApi/riderTopUp:
 *   post:
 *     summary: Rider top-up request
 *     description: Allows a rider to request a top-up by uploading a payment attachment. Requires JWT authentication.
 *     tags:
 *       - Rider Api
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             required:
 *               - rider_id
 *               - station_id
 *               - amount
 *               - attachment
 *             properties:
 *               rider_id:
 *                 type: string
 *                 description: The unique identifier of the rider.
 *                 example: "rider123"
 *               station_id:
 *                 type: string
 *                 description: The unique identifier of the load station.
 *                 example: "station456"
 *               amount:
 *                 type: number
 *                 format: float
 *                 description: The amount to top up.
 *                 example: 100.50
 *               attachment:
 *                 type: string
 *                 format: string
 *                 description: The payment attachment file convert to Base64 string.
 *     responses:
 *       200:
 *         description: Top-up request submitted successfully.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: "success"
 *                 message:
 *                   type: string
 *                   example: "Top-up request submitted successfully."
 *       400:
 *         description: Bad request. Missing or invalid parameters.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: "error"
 *                 message:
 *                   type: string
 *                   example: "Merchant ID and Customer ID are required."
 *       404:
 *         description: Load station not found.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: "warning"
 *                 message:
 *                   type: string
 *                   example: "Load station does not exist."
 *       500:
 *         description: Internal server error.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: "error"
 *                 message:
 *                   type: string
 *                   example: "An unexpected error occurred."
 */


//#endregion

//#region View All Top-Up History

/**
 * @swagger
 * /RiderAppApi/viewAllTopUP:
 *   post:
 *     summary: Retrieve all top-up history for a rider
 *     description: Fetches the top-up history for a specific rider, including amount, load station details, creation date, and status.
 *     tags:
 *       - Rider Api
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             properties:
 *               rider_id:
 *                 type: integer
 *                 description: The ID of the rider.
 *             required:
 *               - rider_id
 *           example:
 *             rider_id: 1
 *     responses:
 *       200:
 *         description: Successful response with top-up history.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 msg:
 *                   type: string
 *                   example: success
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       amount:
 *                         type: number
 *                         example: 100.50
 *                       load_station_code:
 *                         type: string
 *                         example: "STN001"
 *                       load_station_name:
 *                         type: string
 *                         example: "Main Station"
 *                       create_date:
 *                         type: string
 *                         format: date-time
 *                         example: "2023-10-01T12:34:56Z"
 *                       status:
 *                         type: string
 *                         example: "Completed"
 *       400:
 *         description: Bad request. Invalid or missing parameters.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: error
 *                 message:
 *                   type: string
 *                   example: Invalid request data.
 *       404:
 *         description: No top-up history found for the rider.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: error
 *                 message:
 *                   type: string
 *                   example: No top-up history found.
 *       500:
 *         description: Internal server error.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: error
 *                 message:
 *                   type: string
 *                   example: An error occurred while fetching top-up history.
 */

//#endregion

//#region Select Specific Top-Up Details

/**
 * @swagger
 * /RiderAppApi/selectTopUP:
 *   post:
 *     summary: Retrieve specific top-up details for a rider
 *     description: Fetches the details of a specific top-up transaction for a rider, including amount, load station details, creation date, status, attachment, and response date.
 *     tags:
 *       - Rider Api
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             properties:
 *               rider_id:
 *                 type: integer
 *                 description: The ID of the rider.
 *               create_date:
 *                 type: string
 *                 format: date-time
 *                 description: The creation date of the top-up transaction.
 *             required:
 *               - rider_id
 *               - create_date
 *           example:
 *             rider_id: 1
 *             create_date: "2023-10-01T12:34:56Z"
 *     responses:
 *       200:
 *         description: Successful response with top-up details.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 msg:
 *                   type: string
 *                   example: success
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       amount:
 *                         type: number
 *                         example: 100.50
 *                       load_station_code:
 *                         type: string
 *                         example: "STN001"
 *                       load_station_name:
 *                         type: string
 *                         example: "Main Station"
 *                       create_date:
 *                         type: string
 *                         format: date-time
 *                         example: "2023-10-01T12:34:56Z"
 *                       status:
 *                         type: string
 *                         example: "Completed"
 *                       attachment:
 *                         type: string
 *                         example: "base64encodedstring"
 *                       date_response:
 *                         type: string
 *                         format: date-time
 *                         example: "2023-10-01T13:34:56Z"
 *       400:
 *         description: Bad request. Invalid or missing parameters.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: error
 *                 message:
 *                   type: string
 *                   example: Invalid request data.
 *       404:
 *         description: Top-up transaction not found.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: error
 *                 message:
 *                   type: string
 *                   example: Top-up transaction not found.
 *       500:
 *         description: Internal server error.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: error
 *                 message:
 *                   type: string
 *                   example: An error occurred while fetching top-up details.
 */

//#endregion

//#region View Wallet

/**
 * @swagger
 * /RiderAppApi/viewWallet:
 *   post:
 *     summary: View rider's wallet
 *     description: Retrieves the wallet details of a rider based on their ID.
 *     tags:
 *       - Rider Api
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             properties:
 *               rider_id:
 *                 type: string
 *                 description: The unique identifier of the rider.
 *                 example: "rider123"
 *     responses:
 *       200:
 *         description: Wallet details retrieved successfully.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: object
 *                   properties:
 *                     rider_id:
 *                       type: string
 *                       description: The unique identifier of the rider.
 *                       example: "rider123"
 *                     rider_code:
 *                       type: string
 *                       description: The code associated with the rider.
 *                       example: "RC456"
 *                     budget:
 *                       type: number
 *                       description: The current budget or balance of the rider's wallet.
 *                       example: 1500.75
 *       400:
 *         description: Bad request. Invalid or missing rider_id.
 *       401:
 *         description: Unauthorized. JWT token is missing or invalid.
 *       500:
 *         description: Internal server error.
 */


//#endregion

//#region Rider Button

/**
 * @swagger
 * /RiderAppApi/delivButton:
 *   post:
 *     summary: Update rider's availability status
 *     description: Allows a rider to update their status to 'Available' or 'Not Available'.
 *     tags:
 *       - Rider Api
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             properties:
 *               rider_id:
 *                 type: string
 *                 description: The unique identifier of the rider.
 *                 example: "rider123"
 *               riderStatus:
 *                 type: string
 *                 description: The availability status of the rider. Must be 'Available' or 'Not Available'.
 *                 example: "Available"
 *     responses:
 *       200:
 *         description: Rider status updated successfully.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Rider status updated successfully."
 *       400:
 *         description: Bad request. Invalid or missing parameters.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: "Invalid riderStatus. Must be 'Available' or 'Not Available'."
 *       401:
 *         description: Unauthorized. JWT token is missing or invalid.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: "Unauthorized access."
 *       500:
 *         description: Internal server error.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: "Failed to update rider status."
 */


//#endregion

//#region Rider Status

/**
 * @swagger
 * /RiderAppApi/getRiderStatus:
 *   post:
 *     summary: Retrieve the status of a rider
 *     description: Fetches the current status of a rider based on their unique identifier.
 *     tags:
 *       - Rider Api
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             properties:
 *               rider_id:
 *                 type: string
 *                 description: The unique identifier of the rider.
 *                 example: "rider123"
 *     responses:
 *       200:
 *         description: Successfully retrieved rider status.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   description: The current status of the rider.
 *                   example: "Available"
 *       400:
 *         description: Bad request. Invalid or missing parameters.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: "Invalid rider_id provided."
 *       401:
 *         description: Unauthorized. JWT token is missing or invalid.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: "Unauthorized access."
 *       500:
 *         description: Internal server error.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: "An unexpected error occurred."
 */


//#endregion

//#region Rider Orders

/**
 * @swagger
 * /RiderAppApi/getOrder:
 *   post:
 *     summary: Retrieve pending orders for a rider
 *     description: Fetches the list of pending orders assigned to a rider based on their unique identifier.
 *     tags:
 *       - Rider Api
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             properties:
 *               rider_id:
 *                 type: string
 *                 description: The unique identifier of the rider.
 *                 example: "rider123"
 *     responses:
 *       200:
 *         description: Successfully retrieved pending orders.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   order_ride_id:
 *                     type: string
 *                     description: Rider Order Id.
 *                     example: 1
 *                   order_id:
 *                     type: string
 *                     description: Order Id.
 *                     example: 1
 *                   merchant:
 *                     type: string
 *                     description: The merchant's business name.
 *                     example: "Pizza Hub"
 *                   customer:
 *                     type: string
 *                     description: The customer's name.
 *                     example: "John Doe"
 *                   merchant_lng:
 *                     type: number
 *                     format: float
 *                     description: Longitude of the merchant.
 *                     example: -73.935242
 *                   merchant_lat:
 *                     type: number
 *                     format: float
 *                     description: Latitude of the merchant.
 *                     example: 40.73061
 *                   customer_lng:
 *                     type: number
 *                     format: float
 *                     description: Longitude of the customer's address.
 *                     example: -73.935242
 *                   customer_lat:
 *                     type: number
 *                     format: float
 *                     description: Latitude of the customer's address.
 *                     example: 40.73061
 *                   distance:
 *                     type: number
 *                     format: float
 *                     description: Distance between merchant and customer.
 *                     example: 5.2
 *                   del_fee:
 *                     type: number
 *                     format: float
 *                     description: Delivery fee for the order.
 *                     example: 3.5
 *                   status:
 *                     type: string
 *                     description: Order Status.
 *                     example: "Pending"
 *       400:
 *         description: Bad request. Invalid or missing parameters.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: "Invalid rider_id provided."
 *       401:
 *         description: Unauthorized. JWT token is missing or invalid.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: "Unauthorized access."
 *       500:
 *         description: Internal server error.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: "An unexpected error occurred."
 */

//#endregion

//#region Accept Order

/**
 * @swagger
 * /RiderAppApi/acceptOrder:
 *   put:
 *     summary: Accept an order by a rider
 *     description: Updates the order status to "Rider Accepted" and records the acceptance date.
 *     tags:
 *       - Rider Api
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             properties:
 *               order_rider_id:
 *                 type: integer
 *                 description: The ID of the order assigned to the rider.
 *               rider_id:
 *                 type: integer
 *                 description: The ID of the rider accepting the order.
 *             required:
 *               - order_rider_id
 *               - rider_id
 *           example:
 *             order_rider_id: 123
 *             rider_id: 456
 *     responses:
 *       200:
 *         description: Order successfully accepted.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 msg:
 *                   type: string
 *                   example: success
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *       400:
 *         description: Bad request. Missing or invalid parameters.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: error
 *                 message:
 *                   type: string
 *                   example: Invalid request data.
 *       401:
 *         description: Unauthorized. Token is missing or invalid.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: error
 *                 message:
 *                   type: string
 *                   example: Unauthorized access.
 *       500:
 *         description: Internal server error.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: error
 *                 message:
 *                   type: string
 *                   example: An error occurred while updating the order status.
 */

//#endregion

//#region Get Order Status

/**
 * @swagger
 * /RiderAppApi/orderStatus:
 *   post:
 *     summary: Retrieve the status of an order assigned to a rider
 *     description: Fetches the current status of a specific order assigned to a rider using their rider ID and order ID.
 *     tags:
 *       - Rider Api
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             properties:
 *               order_id:
 *                 type: integer
 *                 description: The unique ID of the order.
 *               rider_id:
 *                 type: integer
 *                 description: The unique ID of the rider.
 *             required:
 *               - order_id
 *               - rider_id
 *           example:
 *             order_id: 12345
 *             rider_id: 5
 *     responses:
 *       200:
 *         description: Successfully retrieved order status.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 data:
 *                   type: object
 *                   properties:
 *                     order_status:
 *                       type: string
 *                       example: "Delivered"
 *       400:
 *         description: Bad request. Missing or invalid parameters.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: error
 *                 message:
 *                   type: string
 *                   example: order_id and rider_id are required.
 *       404:
 *         description: Order not found for the specified rider.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: error
 *                 message:
 *                   type: string
 *                   example: Order not found.
 *       500:
 *         description: Internal server error.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: error
 *                 message:
 *                   type: string
 *                   example: An error occurred while retrieving the order status.
 */

//#endregion

//#region ifPaid

/**
 * @swagger
 * /RiderAppApi/ifPaid:
 *   post:
 *     summary: Check if rider is assigned and order status is available
 *     description: Checks if a rider is assigned to an order and returns the order status if found.
 *     tags:
 *       - Rider Api
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             properties:
 *               rider_id:
 *                 type: string
 *                 example: "12345"
 *               order_id:
 *                 type: string
 *                 example: "ORD001"
 *     responses:
 *       200:
 *         description: Successfully retrieved order status
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 msg:
 *                   type: string
 *                   example: "success"
 *                 data:
 *                   type: object
 *                   properties:
 *                     order_status:
 *                       type: string
 *                       example: "Delivered"
 *       404:
 *         description: No matching rider/order found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 msg:
 *                   type: string
 *                   example: "success"
 *                 data:
 *                   type: array
 *                   example: []
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 msg:
 *                   type: string
 *                   example: "error"
 *                 data:
 *                   type: string
 *                   example: "Detailed error message"
 */

//#endregion

//#region Pickup Order

/**
 * @swagger
 * /RiderAppApi/pickupOrder:
 *   put:
 *     summary: Update order status to "Rider Pick Up"
 *     description: Updates the order status when a rider picks up an order and stores the pickup image in Base64 format.
 *     tags:
 *       - Rider Api
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             properties:
 *               order_rider_id:
 *                 type: integer
 *                 description: The ID of the rider picking up the order.
 *               pickup_image:
 *                 type: string
 *                 description: Base64-encoded image of the order pickup proof.
 *             required:
 *               - order_rider_id
 *               - pickup_image
 *           example:
 *             order_rider_id: 123
 *             pickup_image: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQ..."
 *     responses:
 *       200:
 *         description: Order pickup successfully recorded.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 msg:
 *                   type: string
 *                   example: success
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *       400:
 *         description: Bad request. Missing or invalid parameters.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: error
 *                 message:
 *                   type: string
 *                   example: order_rider_id and pickup_image are required.
 *       404:
 *         description: Order not found for the given rider ID.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: error
 *                 message:
 *                   type: string
 *                   example: Order does not exist.
 *       500:
 *         description: Internal server error.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: error
 *                 message:
 *                   type: string
 *                   example: An error occurred while updating the order status.
 */

//#endregion

//#region Order Details

/**
 * @swagger
 * /RiderAppApi/orderDetails:
 *   post:
 *     summary: Get order details
 *     description: Retrieves order details including merchant, customer, and product details. Requires JWT authentication.
 *     tags:
 *       - Rider Api
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             required:
 *               - order_id
 *               - rider_id
 *             properties:
 *               order_id:
 *                 type: string
 *                 description: The unique identifier of the order.
 *                 example: "123"
 *               rider_id:
 *                 type: string
 *                 description: The unique identifier of the rider.
 *                 example: "2"
 *     responses:
 *       200:
 *         description: Successfully retrieved the order details.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 status:
 *                   type: integer
 *                   example: 200
 *                 message:
 *                   type: string
 *                   example: "Order details retrieved successfully."
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       mm_order_ride_id:
 *                         type: string
 *                         example: "RIDE12345"
 *                       mm_merchant:
 *                         type: string
 *                         example: "Merchant Name"
 *                       mm_order_code:
 *                         type: string
 *                         example: "XXXVID"
 *                       mm_customer:
 *                         type: string
 *                         example: "John Doe"
 *                       mm_merchant_lng:
 *                         type: number
 *                         example: 40.7128
 *                       mm_merchant_lat:
 *                         type: number
 *                         example: -74.0060
 *                       mm_customer_lng:
 *                         type: number
 *                         example: 40.7128
 *                       mm_customer_lat:
 *                         type: number
 *                         example: -74.0060
 *                       mm_distance:
 *                         type: number
 *                         example: 5.2
 *                       mm_del_fee:
 *                         type: number
 *                         example: 10.50
 *                       orderDetails:
 *                         type: array
 *                         items:
 *                           type: object
 *                           properties:
 *                             od_order_code:
 *                               type: string
 *                               example: "ORD12345"
 *                             od_order_category:
 *                               type: string
 *                               example: "Electronics"
 *                             od_quantity:
 *                               type: integer
 *                               example: 1
 *                             od_status:
 *                               type: string
 *                               example: "Pending"
 *                             od_create_date:
 *                               type: string
 *                               format: date-time
 *                               example: "2025-03-08T12:00:00Z"
 *                             od_product_name:
 *                               type: string
 *                               example: "Laptop"
 *                             od_product_image:
 *                               type: string
 *                               example: "https://example.com/image.jpg"
 *                             od_product_price:
 *                               type: number
 *                               example: 499.99
 *       400:
 *         description: Bad request due to missing or invalid parameters.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 status:
 *                   type: integer
 *                   example: 400
 *                 message:
 *                   type: string
 *                   example: "Order ID and status are required."
 *       500:
 *         description: Internal server error.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 status:
 *                   type: integer
 *                   example: 500
 *                 message:
 *                   type: string
 *                   example: "Internal Server Error"
 *                 error:
 *                   type: string
 *                   example: "Error details message."
 */


//#endregion

//#region Drop Off Order

/**
 * @swagger
 * /RiderAppApi/dropOffOrder:
 *   put:
 *     summary: Update order status to "Order Complete"
 *     description: Updates the order status when a rider completes the drop-off and stores the drop-off image in Base64 format.
 *     tags:
 *       - Rider Api
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             properties:
 *               order_rider_id:
 *                 type: integer
 *                 description: The ID of the rider completing the order.
 *               rider_id:
 *                 type: integer
 *                 description: The ID of the rider completing the order.
 *               dropoff_image:
 *                 type: string
 *                 description: Base64-encoded image proof of the order drop-off.
 *             required:
 *               - order_rider_id
 *               - dropoff_image
 *               - rider_id
 *           example:
 *             order_rider_id: 123
 *             rider_id: 2
 *             dropoff_image: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQ..."
 *     responses:
 *       200:
 *         description: Order drop-off successfully recorded.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 msg:
 *                   type: string
 *                   example: success
 *       400:
 *         description: Bad request. Missing or invalid parameters.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: error
 *                 message:
 *                   type: string
 *                   example: order_rider_id and dropoff_image are required.
 *       404:
 *         description: Order not found for the given rider ID.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: error
 *                 message:
 *                   type: string
 *                   example: Order does not exist.
 *       500:
 *         description: Internal server error.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: error
 *                 message:
 *                   type: string
 *                   example: An error occurred while updating the order status.
 */

//#endregion

//#region Order History

/**
 * @swagger
 * /RiderAppApi/orderHistory:
 *   post:
 *     summary: Get order history for a rider on a specific date
 *     description: Retrieves a list of completed orders for a rider on a specific date, along with order details.
 *     tags:
 *       - Rider Api
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             properties:
 *               date:
 *                 type: string
 *                 format: date
 *                 description: The date for which order history is being retrieved (YYYY-MM-DD).
 *               rider_id:
 *                 type: integer
 *                 description: The ID of the rider whose order history is being retrieved.
 *             required:
 *               - date
 *               - rider_id
 *           example:
 *             date: "2025-03-17"
 *             rider_id: 2
 *     responses:
 *       200:
 *         description: Successfully retrieved order history.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       mm_order_ride_id:
 *                         type: integer
 *                         example: 101
 *                       mm_merchant:
 *                         type: string
 *                         example: "Pizza Palace"
 *                       mm_order_code:
 *                         type: string
 *                         example: "ORD12345"
 *                       mm_order_id:
 *                         type: integer
 *                         example: 1
 *                       mm_customer:
 *                         type: string
 *                         example: "John Doe"
 *                       mm_merchant_lng:
 *                         type: number
 *                         example: 121.0254
 *                       mm_merchant_lat:
 *                         type: number
 *                         example: 14.5995
 *                       mm_customer_lng:
 *                         type: number
 *                         example: 121.0356
 *                       mm_customer_lat:
 *                         type: number
 *                         example: 14.5896
 *                       mm_distance:
 *                         type: number
 *                         example: 5.2
 *                       mm_del_fee:
 *                         type: number
 *                         example: 50
 *                       orderDetails:
 *                         type: array
 *                         items:
 *                           type: object
 *                           properties:
 *                             od_order_code:
 *                               type: string
 *                               example: "ORD12345"
 *                             od_order_category:
 *                               type: string
 *                               example: "Item"
 *                             od_quantity:
 *                               type: integer
 *                               example: 2
 *                             od_status:
 *                               type: string
 *                               example: "Completed"
 *                             od_create_date:
 *                               type: string
 *                               format: date-time
 *                               example: "17-03-2025 12:30:45"
 *                             od_product_name:
 *                               type: string
 *                               example: "Pepperoni Pizza"
 *                             od_product_price:
 *                               type: number
 *                               example: 250.00
 *       400:
 *         description: Bad request. Missing or invalid parameters.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: error
 *                 message:
 *                   type: string
 *                   example: date and rider_id are required.
 *       404:
 *         description: No orders found for the given date and rider ID.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: error
 *                 message:
 *                   type: string
 *                   example: No orders found.
 *       500:
 *         description: Internal server error.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: error
 *                 message:
 *                   type: string
 *                   example: An error occurred while retrieving the order history.
 */

//#endregion

//#region Rider Profile

/**
 * @swagger
 * /RiderAppApi/riderProfile:
 *   post:
 *     summary: Retrieve rider profile information
 *     description: Fetches profile details of a rider using their rider ID, including hub station and load station details.
 *     tags:
 *       - Rider Api
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             properties:
 *               rider_id:
 *                 type: integer
 *                 description: The unique ID of the rider.
 *             required:
 *               - rider_id
 *           example:
 *             rider_id: 5
 *     responses:
 *       200:
 *         description: Successfully retrieved rider profile.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 data:
 *                   type: object
 *                   properties:
 *                     rider_selfie:
 *                       type: string
 *                       example: "https://example.com/selfie.jpg"
 *                     load_station:
 *                       type: string
 *                       example: "Load Station A"
 *                     load_code:
 *                       type: string
 *                       example: "LSA123"
 *                     hub_station:
 *                       type: string
 *                       example: "Hub Station B"
 *                     hub_code:
 *                       type: string
 *                       example: "HSB456"
 *                     full_name:
 *                       type: string
 *                       example: "John Doe"
 *                     email:
 *                       type: string
 *                       example: "johndoe@example.com"
 *                     gender:
 *                       type: string
 *                       example: "Male"
 *                     license_code:
 *                       type: string
 *                       example: "DL-987654321"
 *                     vehicle_type:
 *                       type: string
 *                       example: "Motorcycle"
 *                     vehicle_image:
 *                       type: string
 *                       example: "https://example.com/vehicle.jpg"
 *                     driver_license:
 *                       type: string
 *                       example: "https://example.com/license.jpg"
 *                     OR:
 *                       type: string
 *                       example: "https://example.com/or.jpg"
 *                     CR:
 *                       type: string
 *                       example: "https://example.com/cr.jpg"
 *       400:
 *         description: Bad request. Missing or invalid parameters.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: error
 *                 message:
 *                   type: string
 *                   example: rider_id is required.
 *       404:
 *         description: Rider not found.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: error
 *                 message:
 *                   type: string
 *                   example: Rider not found.
 *       500:
 *         description: Internal server error.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: error
 *                 message:
 *                   type: string
 *                   example: An error occurred while retrieving the rider profile.
 */

//#endregion

//#endregion
