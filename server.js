import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/database.js";



dotenv.config();
connectDB();

const app = express();
const PORT = process.env.PORT;


app.use(express.json()); 

app.get("/", (req, res) => {
    res.send("IT Equipment")
});

app.listen(PORT, () => {
   console.log(`Server is running on port ${PORT}`);
    });
