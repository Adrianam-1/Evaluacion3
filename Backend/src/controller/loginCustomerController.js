import bcrypt from "bcryptjs";
import jsonwebtoken from "jsonwebtoken";

import customerModel from "../models/clientes.js"


import {config} from "../config.js";

const loginCustommerController = {}
    loginCustommerController.login= async( req, res) =>{
        try{
            const {email, password} = req.body;
            const userfound = await customerModel.findOne({email});
            if(!userfound){
                return res.status(404).json({message:"Customer not found "});
            }
            if( userfound.timeOut && userfound.timeOut > Date.now())
               {return res.status(403).json({message:"Cuenta bloqueada"})
            }
            const isMatch = await bcrypt.compare(password, userfound.password);
            if(!isMatch){
                userfound.loginAttempts = (userfound.loginAttempts || 0) +1;
                if (userfound.loginAttempts >= 5){
                    userfound.timeOut = Date.now()+15 * 60 *1000;
                    userfound.loginAttempts = 0;
                    await userfound.save();
                    return res.status(403).json({message:"Cuenta bloqueada"});

                }
                await userfound.save();
                    return res.status(403).json({message:"Contraseña incorrecta"});
            } 
            userfound.loginAttempts= 0;
            userfound.timeOut= null;
            await userfound.save();
            const token = jsonwebtoken.sign(
                {id: userfound_id, userType: "customer"},
                config.JWT.secret,
                {expiresIn: "30d"}
            );
            res.cookie("authCookie", token);
            return res.status(200).json({message: "Login exitoso"})
        } catch(error){
            console.log("error"+ error)
            return res.status(500).json({message:"Internal server error"})
        }
    };

export default loginCustommerController