import express from 'express'
import router from './router';
import db from './config/db';
import colors from 'colors';
import swaggerSpec, { swaggerUiOptions } from './config/swagger';
import swaggerUi from 'swagger-ui-express';
import cors, { CorsOptions } from 'cors';
import morgan from 'morgan';
//Conectar a BD

export async function connectDB(){
    try {
        await db.authenticate()
        db.sync()
        
    } catch (error) {
        console.log(colors.bgRed.white('Error al conectar a la BD'));
    }
}
connectDB()

//Instancia de Express
const server = express()

//Permitir Conexiones
const corsOptions : CorsOptions = {
    origin: function(origin, callback){
        if(origin === process.env.FRONTEND_URL){
            callback(null, true)
        }else{
            callback(new Error('Error de CORS'))
        }
        
    }
}

server.use(cors(corsOptions))

//Leer datos de formularios
server.use(express.json())

server.use(morgan('dev'))

server.use('/api/products', router)

server.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, swaggerUiOptions))

export default server;
