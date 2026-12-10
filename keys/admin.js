import prisma from "../prisma.ts"; import jwt from 'jsonwebtoken'

export function verify_Addmin(req,res,doit){
    try {
        let auth = req.headers['authorization'];
         if(!auth||!auth.startsWith('Bearer')){return res.status(400).json({message:'Not Found Token Or Expired Token 😞'})}
        let token = auth.split(' ')[1];
        let checker_token = jwt.verify(token,process.env.TOKEN);
        let Role_check = req.user = checker_token.role
        
        if(Role_check=='USER'){return res.status(401).json({message:'Sorry You Are Not Admin And Go Back your Home Page 😁 '})}
        req.user = checker_token.role
        doit();
    } catch (error) {
        console.log(error)
    }
}