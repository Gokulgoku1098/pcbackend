require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./db");
const userRoute = require("./routes/user.routes");
const orderRoute=require("./routes/order.routes")
const productRoute=require("./routes/product.router")
const app = express();

app.use(cors());
app.use(express.json());

// DB connect
connectDB();

// Route
app.use("/users", userRoute);
app.use("/orders", orderRoute);
app.use("/products", productRoute);
app.listen(5000, () => console.log("port running on 5000"));
