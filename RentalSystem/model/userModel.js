const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
    {
        name:{
           type:String,
           required: true 
        },
        email:{
            type:String,
            required:true,
            trim:true,
            unique:true,
            lowercase:true
        },
        password:{
            type:String,
            required:true
        },
        phone:{
            type:Number,
            required:true
        },
        role: {type: String, enum: ['owner', 'renter'], default: 'renter'}
    }
)

module.exports =  mongoose.model("user",userSchema)






