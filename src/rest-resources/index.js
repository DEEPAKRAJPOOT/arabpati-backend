import bodyParser from 'body-parser'
import cors from 'cors'
import express from 'express'
import helmet from 'helmet'
import morgan from 'morgan'

import i18n from '@src/libs/i18n'
import routes from '@src/rest-resources/routes'
import {errorHandlerMiddleware} from './middlewares/errorHandler.middleware'

const app = express()

app.use(helmet())

app.use(bodyParser.json())

app.use(morgan('tiny'))

app.use(i18n.init)

// CORS Configuration
const corsOptions = {
  credentials: true,
  origin: ['*', 'http://localhost:3000', 'http://localhost:8005', 'http://54.152.45.19:8005', 'https://6f3f-54-152-45-19.ngrok-free.app'],
  methods: ['GET, POST, PUT, PATCH, DELETE']
}

app.use(cors(corsOptions))


app.use(routes)

app.use(async (req, res) => {
  res.status(404).json({ message: 'Welcome to player backend' })
})

app.use(errorHandlerMiddleware)

export default app
