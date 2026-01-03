const express= require("express")
const { register, login, getNamebyID } = require("../controller/userController")

const router = express.Router()

router.post("/createUser",register)

router.post("/loginUser",login)

router.get("/getNamebyID/:id",getNamebyID)

module.exports= router