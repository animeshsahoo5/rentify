const express = require("express")
const { homeRequest, getAllRequest, editHomeData } = require("../controller/homeController")
const authenticateUser = require("../middleware/authMiddleware")

const router=express.Router()

router.post("/createRequest",homeRequest)
router.get("/getRequest",getAllRequest)
router.put("/editById/:id",editHomeData)

module.exports=router