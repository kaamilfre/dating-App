import express from "express";
import { singUp } from "../controls/singUp.js";
import { login } from "../controls/login.js";
import { verify_OTP } from "../controls/verify_OTP.js";
import { verify_User } from "../keys/user.js";
import { nearByUsers } from "../controls/nearByUsers.js";
import { edit_profile } from "../controls/edit.profile.js";
import { sendMessage } from "../controls/chats.js";
import { allChats } from "../controls/read.chats.js";
const route = express.Router();

// singUp
route.post('/singUp',singUp);

//Login 
route.post('/login',login)

// verify OTP-code
route.post('/verify',verify_OTP)

//NearBy Users
route.get('/nearByUsers',verify_User,nearByUsers)



//edit_Profile
route.put('/editPro',verify_User,edit_profile)



// sendMessage
route.post('/sendMessage',verify_User,sendMessage)


// readMessages
route.get('/readMessages',verify_User,allChats)

export default route