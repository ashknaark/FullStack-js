const express = require('express');
const mongoose = require("mongoose")
const orderRoutes = require('./routes/order-routes');

const app = express();
app.use(express.json())
app.use('/', orderRoutes); // Mount the routes under /orders

mongoose.connect("mongodb://127.0.0.1:27017")
.then(()=>{
    app.listen(3000)
})
.catch((err) => console.log(err))
