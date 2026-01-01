import server from "../../server"
import request from "supertest"

describe('POST /api/products', () =>{

    it('should displa validation errors', async () =>{
        const res = await request(server).post('/api/products').send({
            
        })

        expect(res.status).toBe(400)
        expect(res.body).toHaveProperty('errors')
        expect(res.body.errors).toHaveLength(4)

        expect(res.status).not.toBe(201)
        expect(res.body).not.toHaveProperty('data')
        expect(res.body.errors).not.toHaveLength(2)
    })

    it('should validate that the price is greater than 0', async () =>{
        const res = await request(server).post('/api/products').send({
            name: "monitor curvo",
            price: 0
        })

        expect(res.status).toBe(400)
        expect(res.body).toHaveProperty('errors')
        expect(res.body.errors).toHaveLength(1)

        expect(res.status).not.toBe(201)
        expect(res.body).not.toHaveProperty('data')
        expect(res.body.errors).not.toHaveLength(2)
    })

    it('should validate that the price is a number and greater than 0', async () =>{
        const res = await request(server).post('/api/products').send({
            name: "monitor curvo",
            price: "hola"
        })

        expect(res.status).toBe(400)
        expect(res.body).toHaveProperty('errors')
        expect(res.body.errors).toHaveLength(2)

        expect(res.status).not.toBe(201)
        expect(res.body).not.toHaveProperty('data')
        expect(res.body.errors).not.toHaveLength(1)
    })

    it('should create a new product', async () =>{
        const res = await request(server).post('/api/products').send({
            name: 'Test Product',
            price: 100
        })

        expect(res.status).toBe(201)
        expect(res.body).toHaveProperty('data')

        expect(res.status).not.toBe(404)
        expect(res.body).not.toHaveProperty('errors')

    })

})

describe('GET /api/products', () =>{
    it('should check if api/products url exists', async () =>{
        const response = await request(server).get('/api/products')

        expect(response.status).not.toBe(404)
    })

    it('Get a JSON response with products', async () =>{
        const response = await request(server).get('/api/products')

        expect(response.status).toBe(200)
        expect(response.headers['content-type']).toMatch(/json/)
        expect(response.body).toHaveProperty('data')
        expect(response.body.data).toHaveLength(1)

        expect(response.body).not.toHaveProperty('errors')
        expect(response.status).not.toBe(404)


    })
})

describe('GET /api/products/:id', () =>{
    it('should return a 404 response for a non-existent product', async () =>{
        const productId = 9999
        const response = await request(server).get(`/api/products/${productId}`)

        expect(response.status).toBe(404)
        expect(response.body).toHaveProperty('error')
        expect(response.body.error).toBe('Producto no encontrado')
    })

    it('Should check a valid ID in the url', async () =>{
        const response = await request(server).get('/api/products/not-valid-url')

        expect(response.status).toBe(400)
        expect(response.body).toHaveProperty('errors')
        expect(response.body.errors).toHaveLength(1)
        expect(response.body.errors[0].msg).toBe("Id no valido")


    })
    
    it('get a JSON response for a single product', async () =>{
        const response = await request(server).get('/api/products/1')

        expect(response.status).toBe(200)
        expect(response.body).toHaveProperty('data')


    })
})

describe('PUT /api/products/:id', () =>{
    it('Should check a valid ID in the url', async () =>{
        const response = await request(server).put('/api/products/not-valid-url').send({
            name: "monitor curvo",
            price: 100,
            availability: true
        })

        expect(response.status).toBe(400)
        expect(response.body).toHaveProperty('errors')
        expect(response.body.errors).toHaveLength(1)
        expect(response.body.errors[0].msg).toBe("Id no valido")


    })
    it("should display validation error messages wen updating a product", async () =>{
        const response = await request(server).put('/api/products/1').send({

        })

        expect(response.status).toBe(400)
        expect(response.body).toHaveProperty('errors')
        expect(response.body.errors).toBeTruthy()
        expect(response.body.errors).toHaveLength(5)

        expect(response.status).not.toBe(200)
        expect(response.body).not.toHaveProperty('data')
    })
    it("should validate that the price is greater than 0", async () =>{
        const response = await request(server).put('/api/products/1').send({
            name: "monitor curvo",
            price: -100,
            availability: true
        })

        expect(response.status).toBe(400)
        expect(response.body).toHaveProperty('errors')
        expect(response.body.errors).toBeTruthy()
        expect(response.body.errors).toHaveLength(1)
        expect(response.body.errors[0].msg).toBe('Precio no valido')

        expect(response.status).not.toBe(200)
        expect(response.body).not.toHaveProperty('data')
    })

    it("should return a 404 response for a non-existent product", async () =>{
        const productId = 2000
        const response = await request(server).put(`/api/products/${productId}`).send({
            name: "monitor curvo",
            price: 300,
            availability: true
        })

        expect(response.status).toBe(404)
        expect(response.body.error).toBe('Producto no encontrado')

        expect(response.status).not.toBe(200)
        expect(response.body).not.toHaveProperty('data')
    })

    it("should update an existing product withh valid data", async () =>{
        const response = await request(server).put(`/api/products/1`).send({
            name: "monitor curvo",
            price: 300,
            availability: true
        })

        expect(response.status).toBe(200)
        expect(response.body).toHaveProperty('data')

        expect(response.status).not.toBe(400)
        expect(response.body).not.toHaveProperty('errors')
    })
})

describe('PATCH /api/products/:id', () =>{
    it('should return a 404 response for a non-existent product', async () =>{
        const productId = 2000
        const response = await request(server).patch(`/api/products/${productId}`)

        expect(response.status).toBe(404)
        expect(response.body.error).toBe('Producto no encontrado')

        expect(response.status).not.toBe(200)
        expect(response.body).not.toHaveProperty('data')
    })
    it('should update the disponibility of a product', async () =>{
        const response = await request(server).patch('/api/products/1')
        expect(response.status).toBe(200)
        expect(response.body).toHaveProperty('data')
        expect(response.body.data.disponibility).toBe(false)

        expect(response.status).not.toBe(400)
        expect(response.body).not.toHaveProperty('error')
    })
})

describe('DELETE /api/products/:id', () =>{
    it("should check a valid ID", async () =>{
        const response = await request(server).delete('/api/products/not-valid')

        expect(response.status).toBe(400)
        expect(response.body).toHaveProperty('errors')
        expect(response.body.errors[0].msg).toBe("Id no valido")
        
    })

    it('should return a 404 response for a non-existent product', async () =>{
        const productId= 2000

        const response = await request(server).delete(`/api/products/${productId}`)

        expect(response.status).toBe(404)
        expect(response.body.error).toBe('Producto no encontrado')

        expect(response.status).not.toBe(200)
    })

    it('sould delete a product', async () =>{
        const response = await request(server).delete('/api/products/1')

        expect(response.status).toBe(200)
        expect(response.body.data).toBe('Producto eliminado correctamente')

        expect(response.status).not.toBe(404)
        
    })
})