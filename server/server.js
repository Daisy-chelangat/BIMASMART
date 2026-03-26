import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js';

dotenv.config();

const app =express();

//connect to database
connectDB();

//middleware 
app.use (cors());
app.use(express.json());

app.use('/api/auth', authRoutes);

//routes
app.get('/', (req , res) => res.send("Backend is running"));
app.get("/test", (req, res) => {
    res.send("Test route working");
  });
  


//start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));