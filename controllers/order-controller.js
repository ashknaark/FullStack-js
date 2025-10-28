const { response } = require("express");
const Order = require("../models/order")

async function CreateOrder(req , res){
   const {items} = req.body;
   const newOrder = new Order({items})


    await newOrder.save();

    res.send('order has been successful');
    
   
}
exports.CreateOrder = CreateOrder; 