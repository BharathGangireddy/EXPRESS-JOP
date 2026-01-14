const express = require('express')
const routes = express.Router() // exported Custom modules

const products = [
    {id : 1 , name : "Apple"}, 
    {id : 2 , name : "Banana"},
    {id : 3 , name : "Car"}, 
    {id : 4 , name : "Damu"},
    {id : 5 , name : "Express"}, 
    {id : 6 , name : "Fruits"},
]

//Getting All products
routes.get('/' , (req,res)=>{
    res.send(products)
})

///GET
//getting a single products based on id
routes.get('/:id' , (req,res)=> {
    const dymanicId = parseInt(req.params.id) // strigified to interger
    const product = products.find((product)=> product.id === dymanicId)
    if(!product) res.send("No product found with given ID")
    res.send(product)
    console.log(product)
})

// POST
routes.post('/' , (req, res)=>{
    console.log(req.body)
    let {name} = req.body
    let id = products.length + 1
    products.push({id : id , name : name})
    res.send(products)
})

// PUT
routes.put('/:id' , (req , res)=> {
    let id = parseInt(req.params.id)
    let product = products.find((product) => product.id === id)
    if(!product) res.status(404).send('No product with product ID')
    const findIndex = products.indexOf(product)
    let {name} = req.body
    products[findIndex].name = name  
    res.send(products)
})  

//DELETE
routes.delete('/:id', (req, res)=>{
    const dynamicId = parseInt(req.params.id)
    let product = products.find((product) => product.id === dynamicId)    
    if(!product) res.status(404).send('No Product with given Id')
    let index = products.indexOf(product)
    products.splice(index , 1)
    res.send(products)     
})

module.exports = routes