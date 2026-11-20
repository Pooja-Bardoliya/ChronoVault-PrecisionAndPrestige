const express = require('express');
const mongooes = require('mongoose');
const cors = require('cors');

const userRoute = require('./routes/UserRoute');
const categoryRoute = require('./routes/CategoryRoute');
const productRoute = require('./routes/ProductRoute');
const cartRoute = require('./routes/CartRoute');
const orderRoute = require('./routes/OrderRoute');
const contactRoute = require('./routes/ContactRoute');


const app = express();
app.use(cors());
app.use(express.json());

mongooes.connect("mongodb://localhost:27017/project").then(()=>{
    console.log("mongodb Connected.");
});

app.use("/api/user",userRoute);
app.use("/api/category",categoryRoute);
app.use("/api/product",productRoute);
app.use("/api/order",orderRoute);
app.use("/api/cart",cartRoute);
app.use("/api/contact",contactRoute);


app.listen(5000,()=>{
    console.log("Server is running on port 5000");
});