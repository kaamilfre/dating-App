import secure from 'bcrypt'
import mailer from 'nodemailer'
import prisma from '../prisma.ts';
import jwt from 'jsonwebtoken';
import 'dotenv/config'

let EMAIL = mailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.OTP_EMAIL,
        pass: process.env.OTP_PASS
    }
})

export var singUp = async (req, res) => {
    try {
        let { name, email, phone, password, profile, lat, long, state, deviceType } = req.body;
        if (!name || !email || !phone || !password) {
            return res.status(400).json({ message: 'All Fields is Required' })
        }

        let already_User = await prisma.users.findUnique({ where: { email } });

        if (already_User) {
            return res.status(401).json({ message: 'Already Registered Email ❌' })
        }

        let code_OTP = String(Math.floor(100000 * Math.random() + 900000));

        let country = 'Unknown 🌏';
        let city = 'Unknown City 🙅🏼‍♀️';
        let State = state || 'Unknown 🏙️';

        const numLat = Number(lat);
        const numLong = Number(long);

        if (Number.isFinite(numLat) && Number.isFinite(numLong)) {
            try {
                let API_Location = await fetch(
                    `https://nominatim.openstreetmap.org/reverse?lat=${numLat}&lon=${numLong}&format=json`,
                    {
                        headers: {
                            "User-Agent": 'chat-App'
                        }
                    }
                );

                if (API_Location.ok) {
                    let All_info = await API_Location.json();
                    let Data_user_location = All_info?.address;

                    if (Data_user_location) {
                        country = Data_user_location.country || country;
                        city = Data_user_location.city || Data_user_location.town || Data_user_location.village || Data_user_location.county || city;
                        State = Data_user_location.state || Data_user_location.region || State;
                    }
                }
            } catch (locErr) {
                console.warn('Location lookup skipped:', locErr.message);
            }
        }

        const hashed_pass = secure.hashSync(password, 10);
        const hashed_OTP = secure.hashSync(code_OTP, 10);

        let user = await prisma.users.upsert({
            where: { email },
            update: { code_OTP: hashed_OTP },
            create: {
                name,
                email,
                phone,
                password: hashed_pass,
                profile,
                country,
                city,
                state: State,
                deviceType,
                code_OTP: hashed_OTP,
                lastSeen: new Date()
            }
        });

        let token = await jwt.sign(
            { email: user.email, id: user.id, role: user.role },
            process.env.TOKEN,
            { expiresIn: '2h' }
        );

        await EMAIL.sendMail({
            from: process.env.OTP_EMAIL,
            to: email,
            subject: 'OTP-Code 🪪',
            html: `<div style="border:1.2px solid silver; background-color: rgba(236, 241, 249, 0.837); padding:20px; border-radius:12px; margin: auto;">
        <div style="background-color: #fff; box-shadow: 0 0 12px silver; border-radius: 12px; padding:12px;">
        <div style="color:rgba(78, 77, 77, 0.714); font-family: 'Gill Sans', 'Gill Sans MT', Calibri, 'Trebuchet MS', sans-serif; text-align: center; ">this is Your OTP-code 🪪 to sign in Dating💝 app please never dont't shere this Code</div>
            <div style=" margin:20px; margin-block:30px; border-radius:8px; text-align: center; background-color: rgba(157, 157, 190, 0.222); padding:8px; color:rgb(153, 150, 175); font-family:sans-serif; font-size:30px;">CODE: ${code_OTP}</div>
            <div style="color:rgba(128, 128, 128, 0.656); font-family: sans-serif;">if you not sure this is your OTP-code please ignore </div>
    </div>
    </div>`
        });

        return res.status(201).json({ message: 'Check Your Email and then Coppy Your OTP-code', token });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: 'Server error occurred ❌' });
    }
}