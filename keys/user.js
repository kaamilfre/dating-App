import jwt from 'jsonwebtoken';import'dotenv/config'
export const verify_User = async(req,res,GO)=>{
try {
    let auth = req.headers.authorization;
if(!auth||!auth.startsWith('Bearer ')){
    return res.status(401).json({message:'Not Found Token ⚠️'})
};
let token = auth.split(' ')[1];
let decode = jwt.verify(token,process.env.TOKEN);
req.user = decode
GO()
} catch (error) {
    console.log(error)
    if (error.name === "TokenExpiredError") {
      return res.status(401).json({ message: "Token Expired" });
    }
    return res.status(401).json({ message: "Wrong Token or Not Found ⚠️" });
}
}