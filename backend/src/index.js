import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import todoRoutes from "./routes/todoRoutes.js";
import pool from "./config/db.js";

dotenv.config();

const app=express();

app.use(cors());
app.use(express.json());

app.get("/",(req,res)=>{
    res.send("API is running");
});

app.use("/api/todos",todoRoutes);

const PORT=process.env.PORT||5000;

pool.query("SELECT NOW()")
    .then(()=>{
        console.log("Database Supabase berhasil terhubung");
    })
    .catch((error)=>{
        console.error("Database connection failed:",error.message)
    });

app.listen(PORT,()=>{
    console.log(`Server running on port http://localhost:${PORT}`);
});