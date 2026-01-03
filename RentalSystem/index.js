const express = require("express");
const dotenv = require('dotenv').config()
const db = require("./config/db")
const cors = require("cors")
// const myUserModel = require("./model/userModel") //users collection
// const homeModel = require("./model/homeModel")
const cloudinary = require("./config/cloudinaryConfig")


const app = express()
app.use(cors())
app.use(express.json({limit:"50mb"}))
// console.log("this is my global object.......",process);


const userRouter= require("./routes/userRoutes")
const homeRouter =require("./routes/homeRoutes")
db()

app.use("/userApi",userRouter)
app.use("/homeApi",homeRouter)

app.listen(1105,()=>{
    console.log(`server is running on http://localhost:1105`);
})
