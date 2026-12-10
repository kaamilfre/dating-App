import jwt from 'jsonwebtoken';import secure from'bcrypt';import prisma from '../prisma.ts';

export var login = async(req,res)=>{
    try {
        let {email,password}=req.body;
        if(!email||!password){return res.status(400).json({message:'all Fields is Required ❌'})};

        let data = await prisma.users.findUnique({where:{email:String(email).trim()}});
        if(!data){return res.status(400).json({message:'Email is Wrong ❌'})};

        let real_Pass = secure.compareSync(String(password),data.password);
       if(!real_Pass){return res.status(400).json({message:'password is Wrong ❌'})}

        let token = jwt.sign({email,id:data.id,role:data.role},process.env.TOKEN,{expiresIn:'2h'});

        return res.status(200).json({message:'SuccessFull Login ✅🎉',token})

    } catch (error) {
        console.log(error)
    }
}