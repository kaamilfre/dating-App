import prisma from "../prisma.ts"

export var nearByUsers = async(req,res)=>{
try {
    let my_ID = req.user.id
    let for_me = await prisma.users.findUnique({where:{id:my_ID}});

    if(!for_me||!for_me.city||for_me.city=='Unknown'||for_me.city==undefined){return res.status(400).json({message:'please Before You tray to Get all Users Around You you must allow GPS or Location '})}


    let users = await prisma.users.findMany({
        where:{
            id:{not:for_me.id},
            city:{equals:for_me.city,mode:'insensitive'},
            country:{equals:for_me.country,mode:'insensitive'},
            state:{equals:for_me.state,mode:'insensitive'}
        },
        select:{
            name:true,
            profile:true,
            phone:true,
            country:true,
            city:true,
            state:true,
            deviceType:true,
            lastSeen:true
        }
    })


    res.status(200).json({message:'succesFull to gell Around you User ✅🔥',users,total:users.length,for_me})

} catch (error) {
    console.log(error)
}
}