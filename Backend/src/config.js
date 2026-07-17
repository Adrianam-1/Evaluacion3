import dotenv from "dotenv"

dotenv.config()
export const config ={
    db:{
        URI:process.env.DB_URI
    },
    server:{
        port: process.env.port
    },
    JWT:{
        secret: process.env.JWT_SECRET_KEY
    },
    email:{
        user_email: process.env.USER_EMAIL,
        user_password: process.env.SERVER_PASSWORD
    },
    wompi:{
        grant_type: process.env.GRANT_TYPE,
        audience:process.env.AUDIENCE,
        client_id:process.env.CLIENT_ID,
        client_secret:process.env.CLIENT_SECRET
    }
}