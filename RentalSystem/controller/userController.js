const myUserModel =require("../model/userModel")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")

const register= async(req,res)=>{
    try {
        const {name,email,password,phone,role} = req.body

        const hashPassword = await bcrypt.hash(password,10)

        const newData = new myUserModel({
            name,email,password:hashPassword,phone,role
        })
        await newData.save()
        return res.status(201).json({message:"user created successfully",data:newData})
    } catch (error) {
        res.status(500).json({message:"Error creating user",error:error.message})
    }
}

const login = async(req,res)=>{
    try {
        const {email,password} =req.body
        const userData= await myUserModel.findOne({email})

        if(!userData){
            return res.status(404).json({message:"user not found"})
        }

        const isMatch = await bcrypt.compare(password,userData.password)//1234,sfhgdfewuy6tqey635d
        if(!isMatch){
            return res.status(400).json({message:"Invalid email or password"})
        }

        const token = jwt.sign({id:userData._id,email:userData.email,role:userData.role},process.env.secretKey,{expiresIn: "1d"})
        // if(userData.password !== password){
        //     return res.status(400).json({message:"Invalid email or password"})
        // }
        return res.status(200).json({ok:true,message:"Login successfully",data:userData,token:token})
    } catch (error) {
        return res.status(500).json({message:"Error logging in user",error:error.message})
    }
}

const getNamebyID = async (req, res) => {
    try {
        const { id } = req.params
        const name = await myUserModel.findOne({ _id: id }).select("name")
        return res.status(200).json({ data: name, ok: true })
    } catch (error) {
        return res.status(500).json({ message: "somthing went wrong" })
    }
}

module.exports={register,login,getNamebyID}