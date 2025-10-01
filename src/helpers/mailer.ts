import nodemailer from "nodemailer";
import User from '@/models/userModel';
import bcryptjs from "bcryptjs";
import { verify } from 'crypto';
import { Html } from 'next/document';

export const sendEmail=async({email,emailType,userId}:any)=>{
    try{
        const hashedToken=bcryptjs.hash(userId.toString(),10);
        if(emailType=='VERIFY'){
            await User.findByIdAndUpdate(userId,
                {verifyToken:hashedToken,
                verifyTokenExpiry:Date.now()+3600000
        })
        }else if(emailType=="RESET"){
            await User.findByIdAndUpdate(userId,
                {forgetPasswordToken:hashedToken,
                  forgetTokenExpiry:Date.now()+3600000
                })
        }

// Create a transporter object
const transporter = nodemailer.createTransport({
  host: 'live.smtp.mailtrap.io',
  port: 587,
  secure: false, // use SSL
//secure:true,
  auth: {
    user: '1a2b3c4d5e6f7g',
    pass: '1a2b3c4d5e6f7g',
  }
});
  const mailOptions={
    from:"khannamukul2000@gmail.com",
    to:email,
    subject:emailType==="VERIFY"?"Verify Your Email":"Reset your password",
    html:`<p>Click <a href="${process.env.DOMAIN}/verifyemail?token=${hashedToken}">${hashedToken}</a> to 
        ${emailType==="VERIFY"?"verify your email":"reset the password"}</p>`
  }
  const mailResponse=await transporter.sendEmail(mailOptions);
  return mailResponse;

    }
    catch(error:any){
     // const hashedToken=bcryptjs.hash(userId.toString(),10);
     throw new Error(error.message);
    }
}
