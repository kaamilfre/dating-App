import prisma from "../prisma.ts";


export let edit_profile = async(req,res)=>{
    try {
        let {profile,name,email,phone}=req.body;
        if(!email||!name||!phone){return res.json({message:'All Feilds is Required ❌'})}
        
       let data =  await prisma.users.update({
            where:{id:req.user.id},
            data:{
                profile,
                name,
                email,
                phone
            }
        });
if(!data){
    return res.status(400).json({message:'there is Something Went Wrong 😪😪'})
}
        res.status(201).json({message:'updated SuccessFully Your Data🎉🎊👏🏼'});
    } catch (error) {
        console.log(error)
        if(error.code == 'P2025'){
            return res.status(404).json({message:'error in Server Side'})
        }
    }
}