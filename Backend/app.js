import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import loginCustomerRouter from "./src/routes/loginCustomerRoutes.js"
import loginAdminRouter from "./src/routes/loginAdminRoutes.js"
import registerAdminRouter from "./src/routes/RegisterAdminRoutes.js"
import registerCustomerRouter from "./src/routes/registerCustomerRoutes.js"
import boletosRoute from "./src/routes/boletos.js"
import wompiRoutes from "./src/routes/wompiRoutes.js"



const app = express ();

app.use(
    cors({
        origin: ["http://localhost:5173", "https://localhost: 5174"],
        credentials: true,
    })
);

app.use(cookieParser());
app.use(express.json());


app.use("/api/loginCustomer",loginCustomerRouter )
app.use("/api/loginAdmin",loginAdminRouter )
app.use("/api/registerAdmin",registerAdminRouter )
app.use("/api/registerCustomer",registerCustomerRouter )
app.use("/api/boletos", boletosRoute)
app.use("/api/wompi", wompiRoutes)


export default app;