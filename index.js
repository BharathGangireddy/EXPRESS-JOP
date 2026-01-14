
// helmet → sets secure HTTP headers

// cors → handles cross-origin requests

// morgan → logging
const helmet = require('helmet')
const cors = require('cors')
const morgan = require('morgan')

app.use(helmet())
app.use(cors())
app.use(morgan('dev'))



const express  = require('express') // third party modules
const app = express() 
app.use(express.json()) // pares the body ---> without this it returns undefined

const productRoutes = require('./Routes/productRoute') // imported Custom modules
app.use('/products' , productRoutes) //Custom middleWare ::  Any request starts with /products , set it to the productRoutes Router

app.listen(5000 , () => {
    console.log("Server Started")
})

/// MiddleWares

//1. Built-in Middle Wares
// app.use(express.json()) // helps to parse the body
// app.use(express.urlencoded()) // js files
// app.use(express.static('public_staticFiles')) // Loads static Files with Base URLs
// // localhost:3000/index.txt

// 2.Custom MiddleWares

// app.use(function authentication(req , res , next) {
//     console.log("Authentication Successfull")
//     next()
// })



// const os = require('os')
// let x = os.userInfo()
// console.log(x)

//const EventEmitter = require('events');

// const myEmitter = new EventEmitter();
// myEmitter.emit('orderPlaced')

// myEmitter.on('orderPlaced' , ()=>{
//     console.log("Order Placed Successfully")
// })

