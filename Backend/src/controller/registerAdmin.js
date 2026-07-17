import nodemailer from "nodemailer";
import crypto from "crypto";
import jsonwebtoken from "jsonwebtoken";
import bcryptjs from "bcryptjs";

import adminModel from "../models/admin.js"
import {config } from "../config.js"

const registerAdminController={};

registerAdminController.register = async (req, res) =>{
    try{
        let{
            name,
            lastname,
            email,
            password, 
            isVerified,
            loginAttempts,
            timeOut
        } = req.body;
        const existAdmin = await adminModel.findOne({email});
        if(existAdmin){
            return res.status(400).json({message: "email already in use"})
        }
        const passwordHash = await bcryptjs.hash(password,10);

        const newAdmin =  new adminModel ({
            name,
            lastname,
            email,
            password: passwordHash, 
            isVerified: isVerified || false,
            loginAttempts,
            timeOut
        });
        await newAdmin.save();
        const verificationCode = crypto.randomBytes(3);toString("hex");
        const tookenCode = jsonwebtoken.sign(
            {email, verificationCode},
            config.JWT.secret,
            {expiresIn: "15m"},
        );
        res.cookie ("VerificationTokenCookie", tokenCookie,{
                maxAge: 15 * 60 *1000,
        });
        const transporter = nodemailer.createTransport({
            service:"gmail",
            auth:{
                user:config.email.user_email,
                pass:config.email.user_password,
            }

        });
        const mailOptions ={
            from: config.email.user_email,
            to: email,
            subject: "Verificacion de cuenta",
            text:
            "Para verificar tu cuenta, utiliza este codigo: " +verificationCode +
            "expira en 15 minutos",
        };
         transporter.sendMail(mailOptions,(error, info) =>{
            if ( error){
                console.log("error" + error);
                return res.status(500).json({message:"error"});
            }
            res.status(200).json({message:"email send"});
         });

    } catch(error){
        console.log("error" + error);
        return res.status(500).json({message: "Internal server error"});
    }
}; 

    registerAdminController.verifyCode = async(req, res) =>{
    try{
        const {verificationCodeRequest} = req.body;
        
        const token = req.cookie.verificationCokiee;
        const decoded = jsonwebtoken.verify(token, config.JWT.secret);
        const {email, verificationCode:storedCode} = decoded;

        if(verificationCodeRequest  !== storedCode){
            return res.status(400).json({message:"Invalid Code"});
        }

        const admin = await adminModel.findOne({email});
        admin.isVerified= true;
        await admin.save();
            res.clearCookie("VerificationTokenCookie");
            res.json({message:"Email verified succesfylly"});
    }catch(error){
        console.log("error " + error);
        return res.status(500).json({message:"Internal server error "});
    }

};

export default  registerAdminController ;