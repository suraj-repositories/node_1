import http from "http";
import mongoose from "mongoose";
import bodyParser from "body-parser";
import express from "express";
import auth from "./routes/auth.js";
import u from "./routes/user.js";
import product from "./routes/product.js";
import cart from "./routes/cart.js";
import order from "./routes/order.js";
import payment from "./routes/payment.js";

const app = express();

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.set('view engine', 'ejs');
app.set('views', './views');

app.use('/api/v1/auth', auth);
app.use('/api/v1/user', u);
app.use('/api/v1/product', product);
app.use('/api/v1/cart', cart);
app.use('/api/v1/order', order);
app.use('/api/v1/payment', payment);

mongoose.connect("mongodb://localhost:27017/ln")
    .then(() => {
        console.log("Successfully connected to the database");
    }).catch(err => {
        console.log('Could not connect to the database. Exiting now...', err);
        process.exit();
    });

app.listen(3000, () => {
    console.log("Server is listening on port 3000");
});