const jwt = require("jsonwebtoken")

const authenticateUser = (req,res,next)=>{
    const authHeader = req.headers.authorization
    console.log(authHeader);

    if(!authHeader){
        return res.status(403).json({message:"ACCESS DENIED. TOKEN MISSING IN HEADER"})
    }

    const token = authHeader.split(" ")[1]
    console.log(token);

    try {
        const decoded = jwt.verify(token,process.env.secretKey)
        console.log("decoded",decoded);
        

        // req = {
        //     body:{},
        //     params:{},
        //     headers:{
        //         autorization:{}
        //     },
        //     userData:"My name is biswajeet"
        // }

        req.userData = decoded
        next()
        
    } catch (error) {
        console.log(error);
    }
}

module.exports = authenticateUser