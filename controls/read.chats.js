 import prisma from "../prisma.ts";

export const allChats = async (req,res)=>{
try {

    let for_me = await prisma.users.findUnique({where:{id:req.user.id},select:{id:true}});

    let chats = await prisma.messages.findMany({
        select:{ 
            user:{
                select:{
                    name:true,profile:true,messages:true,id:true
                 }
                }
              }
             }
            )

    if(chats){
    return res.status(200).json({message:'successFull to Get All messages',for_me,chats})
}
return res.status(400).json({message:'pls check Your Data becouse there is Error'})
} catch (error) {
    console.log(error);
    return res.status(500).json({message:'you Can not Gett messages so there is Error'+error})
}
}