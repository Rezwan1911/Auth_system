import jwt from "jsonwebtoken"


//This is where token is convert to userId, so that it can be destructured in sendVerifyOtp() in controller.js
const userAuth = async (req, res, next) => {
    const {token} = req.cookies;

    if(!token){
        return res.json({
            success: false,
            message: "Not Authorized. Login again"
        })
    }

    try {
        const tokenDecode = jwt.verify(token, process.env.JWT_SECRET)

        if(tokenDecode.id){
            req.userId = tokenDecode.id
        } else{
            return res.json({
                success: false,
                message: "Not Authorized. Login again"
            })
        }

        next();

    } catch (error) {
        res.json({
            success: false,
            message: error.message
        })
    }
}


export default userAuth;