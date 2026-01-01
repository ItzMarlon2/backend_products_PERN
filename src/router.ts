import { Router } from "express"
import { createProduct, deleteProduct, getProductById, getProducts, updateAvailability, updateProduct } from "./handlers/product"
import { body, param } from "express-validator"
import { handleInputErrors } from "./middleware"

const router = Router()

/**
 * @swagger
 * components: 
 *  schemas:
 *    Product:
 *      type: object
 *      properties:
 *        id:
 *          type: integer
 *          description: The id of the product
 *          example: 1
 *        name:
 *          type: string
 *          description: The name of the product
 *          example: "Monitor Curvo"
 *        price:
 *          type: number
 *          description: The price of the product
 *          example: 100
 *        availability:
 *          type: boolean
 *          description: The availability of the product
 *          example: true
 * 
 * 
 */ 

/**
 * @swagger
 * /api/products:
 *  get:
 *    summary: Get a list of products
 *    tags: 
 *      - Products
 *    description: Return a list of porducts
 *    responses:
 *      200:
 *        description: Successful response
 *        content:
 *          application/json:
 *            schema:
 *              type: array
 *              items:
 *                  $ref: '#/components/schemas/Product'
 * 
 * 
 */

router.get('/', getProducts)


/**
 * @swagger
 * /api/products/{id}:
 *  get:
 *      summary: Get a Product by ID
 *      tags: 
 *        - Products
 *      description: Return a single product by ID
 *      parameters:
 *        - in: path
 *          name: id
 *          description: The id of the product
 *          required: true
 *          schema:
 *            type: integer
 *      responses:
 *         200:
 *            description: Successful response
 *            content:
 *              application/json:
 *                schema:
 *                  $ref: '#/components/schemas/Product'
 *         404:
 *            description: Product not found
 *            
 *         400:
 *            description: Bad request
 */
router.get('/:id', 
    param('id')
        .isInt().withMessage("Id no valido"),
    handleInputErrors,
    getProductById)


/**
 * @swagger
 * /api/products:
 *  post:
 *      summary: Create a new product
 *      tags: 
 *        - Products
 *      description: Create a new product
 *      requestBody:
 *        required: true
 *        content:
 *          application/json:
 *            schema:
 *              type: object
 *              properties:
 *                  name:
 *                      type: string
 *                      description: The name of the product
 *                      example: "Monitor Curvo"
 *                  price:
 *                      type: number
 *                      description: The price of the product
 *                      example: 100
 *      responses:
 *          201:
 *            description: Product updated successfully
 *            content:
 *              application/json:
 *                schema:
 *                  $ref: '#/components/schemas/Product'
 *          400:
 *            description: Bad request | Invalid input data
 * 
 * 
 */
router.post('/', 
    //Validacion
    body('name')
        .notEmpty().withMessage('El nombre de Producto no puede ir vacio'),
    body('price')
        .isNumeric().withMessage("El valor no es valido")
        .notEmpty().withMessage('El precio de Producto no puede ir vacio')
        .custom(value => value > 0).withMessage('Precio no valido'),
    handleInputErrors,
    createProduct
)

/**
 * @swagger
 * /api/products/{id}:
 *  put:
 *      summary: Update a product by ID
 *      tags: 
 *        - Products
 *      description: Update a product by ID
 *      parameters:
 *        - in: path
 *          name: id
 *          description: The id of the product
 *          required: true
 *          schema:
 *            type: integer
 *      requestBody:
 *        required: true
 *        content:
 *          application/json:
 *            schema:
 *              type: object
 *              properties:
 *                  name:
 *                      type: string
 *                      description: The name of the product
 *                      example: "Monitor Curvo"
 *                  price:
 *                      type: number
 *                      description: The price of the product
 *                      example: 100
 *                  availability:
 *                      type: boolean
 *                      description: The availability of the product
 *                      example: true
 *      responses:
 *          200:
 *            description: Product updated successfully
 *            content:
 *              application/json:
 *                schema:
 *                  $ref: '#/components/schemas/Product'
 *          400:
 *            description: Bad request | Invalid ID or Invalid input data
 *          404:
 *            description: Product not found
 * 
 */

router.put('/:id', 
    param('id')
        .isInt().withMessage("Id no valido"),
    body('name')
        .notEmpty().withMessage('El nombre de Producto no puede ir vacio'),
    body('price')
        .isNumeric().withMessage("El valor no es valido")
        .notEmpty().withMessage('El precio de Producto no puede ir vacio')
        .custom(value => value > 0).withMessage('Precio no valido'),
    body("disponibility")
        .isBoolean().withMessage("La disponibilidad debe ser un booleano"),
    handleInputErrors,
    updateProduct)


/**
 * @swagger
 * /api/products/{id}:
 *  patch:
 *      summary: Update the availability of a product by ID
 *      tags: 
 *        - Products
 *      description: Update the availability of a product by ID
 *      parameters:
 *        - in: path
 *          name: id
 *          description: The id of the product
 *          required: true
 *          schema:
 *            type: integer
 *      responses:
 *          200:
 *            description: Product availability updated successfully
 *            content:
 *              application/json:
 *                schema:
 *                  $ref: '#/components/schemas/Product'
 *          400:
 *            description: Bad request | Invalid ID
 *          404:
 *            description: Product not found
 * 
 */
router.patch('/:id', 
    param('id')
        .isInt().withMessage("Id no valido"),
    handleInputErrors,
    updateAvailability)


/**
 * @swagger
 * /api/products/{id}:
 *  delete:
 *      summary: Delete a product by ID
 *      tags: 
 *        - Products
 *      description: Delete a product by ID
 *      parameters:
 *        - in: path
 *          name: id
 *          description: The id of the product
 *          required: true
 *          schema:
 *            type: integer
 *      responses:
 *          200:
 *            description: Product deleted successfully
 *            content:
 *              application/json:
 *                schema:
 *                  type: string
 *                  description: The message of the response
 *                  example: "Producto eliminado correctamente"
 *          400:
 *            description: Bad request | Invalid ID
 *          404:
 *            description: Product not found
 * 
 * 
 */
router.delete('/:id', 
    param('id')
    .isInt().withMessage("Id no valido"),
    handleInputErrors,
    deleteProduct
)


export default router