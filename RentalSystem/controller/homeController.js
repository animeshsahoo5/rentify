const homeModel = require("../model/homeModel")
const cloudinary = require("../config/cloudinaryConfig")
// const homeRequest= async(req,res)=>{
//     console.log(req.userData.email);

//     try {
//         const{title,address,rent,description,image}=req.body

//         const newRequest = new homeModel({title,address,rent,description,image})
//         await newRequest.save()
//         return res.status(201).json({ok:true,message:"done",data:newRequest})
//     } catch (error) {
//         return res.status(500).json({message:"something went wrong",error:error})
//     }
// } 

const homeRequest = async (req, res) => {
    console.log("Body length:", req.body.image?.length);
    try {
        const { title, address, rent, description, image } = req.body;

        let imageUrl = "";
        if (image) {
            const uploadResponse = await cloudinary.uploader.upload(image, {
                folder: "rentals", // optional: cloudinary folder
            });
            imageUrl = uploadResponse.secure_url;
        }

        const newRequest = new homeModel({
            title,
            address,
            rent,
            description,
            image: imageUrl, // save cloudinary URL
        });

        await newRequest.save();

        return res
            .status(201)
            .json({ ok: true, message: "done", data: newRequest });
    } catch (error) {
        return res
            .status(500)
            .json({ message: "something went wrong", error: error.message });
    }
};

const getAllRequest = async (req, res) => {
    try {
        const home = await homeModel.find()
        return res.status(200).json({ data: home, ok: true })
    } catch (error) {
        return res.status(500).json({ message: "somthing went wrong" })
    }
}


const editHomeData = async (req, res) => {
    try {
        const { id } = req.params
        const { title, address, rent, description, image } = req.body

        const updateHome = await homeModel.findByIdAndUpdate(id, { title, address, rent, description, image }, { new: true })

        return res.status(200).json({ ok: true, message: "Home data updated successfully", data: updateHome })
    } catch (error) {
        console.log(error);
        return res.status(500).json({ ok: false, message: "something went wrong" })

    }
}
module.exports = { homeRequest, getAllRequest, editHomeData }