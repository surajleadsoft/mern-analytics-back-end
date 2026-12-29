const dotenv = require('dotenv')
const express = require('express')
const cors = require('cors')
const bodyParser = require('body-parser')
const connectDB = require('./config/db')
const transactionRoute = require('./routes/transactionRoute')

dotenv.config()

const server = express()
server.use(cors())
server.use(bodyParser.json())
server.use('/transaction',transactionRoute)

connectDB()

server.listen(process.env.PORT,()=>{
    console.log(`Server started listening on port ${process.env.PORT}`)
})

