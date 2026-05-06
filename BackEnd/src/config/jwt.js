import dotenv from "dotenv";
dotenv.config();

export const jwtConfig ={
    secrete : process.env.JWT_SECRET || "segredo_super_secreto"
}