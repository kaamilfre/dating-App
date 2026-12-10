import 'dotenv/config';import mailer from 'nodemailer';import prisma from '../prisma.ts'; import secure from'bcrypt' 

const EMAIL = mailer.createTransport({
    service:'gmail',
    auth:{
        pass:process.env.OTP_PASS,
        user:process.env.OTP_EMAIL
    }
})

export let verify_OTP = async(req,res)=>{
    try {
        let {email,code}=req.body;
        let data = await prisma.users.findUnique({where:{email:String(email).trim()}});
        if(!data){return res.status(400).json({message:'Wrong Email ❌'})}

        let real_Code = secure.compareSync(String(code),`${data.code_OTP}`);
        if(!real_Code){return res.status(400).json({message:'Wrong OTP-code Or Expired'})}

        await EMAIL.sendMail({
            from:process.env.OTP_EMAIL,
            to:email,
            subject:'SuccessFully Verifeid OTP-code 🎉✅✅',
            html:`<div style="font-family: Arial, sans-serif; max-width: 420px; margin: 0 auto; padding: 24px; border: 1.4px solid #d1fae5; border-radius: 12px; background-color: #ffffff; text-align: center;">
          <div style="width: 56px; height: 56px; line-height: 56px; margin: 0 auto 16px; border-radius: 50%; background-color: #d1fae5; color: #059669; font-size: 28px; font-weight: bold;">
            ✓ 
          </div>
          <h2 style="margin: 0 0 10px; color: #065f46; font-size: 22px;">Verified SuccessFully Email</h2>
          <p style="margin: 0 0 18px; color: #4b5563; font-size: 14px; line-height: 1.5;">
            Your Email  <strong>${email}</strong> 
          </p>
          <div style=" margin-bottom:18px; background-color: #ecfdf5; color: #047857; padding: 10px 14px; border-radius: 8px; font-size: 13px; font-weight: bold;">
            Status: Verified ✅
          </div>
          <a href="#" style="text-decoration: none; color:white; background-color: rgb(130, 130, 248); padding:4px; padding:4px; border-radius:5px; cursor: pointer;">Go to Website </a>
        </div>  `
        })
        
        return res.status(200).json({message:'SuccessFull Verified OTP-code🎉✅'})

    

    } catch (error) {
        console.log(error.message)
    }
}