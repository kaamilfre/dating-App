 import prisma from '../prisma.ts';

export let sendMessage = async (req,res)=>{
try {
        let {message}=req.body;
    if(!message){return res.status(400).json({message:'please check all the Feilds are required'})};

    let chat = await prisma.messages.create({
        data:{
            message,
            time:new Date(Date.now()).toLocaleString(),
            userId:req.user.id
        }
    })

    if(!chat){
        return res.status(400).json({message:'there is Something Went Wrong in your Data Center'})
    }

    return res.status(201).json({message:'successFull Created Message or chat',chat});
    
} catch (error) {
    console.log(error);
    res.status(500).json({message:`${error}`})
}
}