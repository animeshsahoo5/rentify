const mongoose = require("mongoose")

const homeSchema = new mongoose.Schema(
    {
        title:{
            type:String,
            required:[true, "Home tittle is required"],
            trim:true,
        },
        address:{
            type:String,
            required:[true, "Address is required"],
        },
        rent:{
            type:Number,
            required:[true,"Rent is required"],
        },
        description:{
            type:String,
            default:"",
        },
        image:{
            type:[String],
            default:[],
        },
},
{timestamps:true}
)
module.exports = mongoose.model("Home", homeSchema)