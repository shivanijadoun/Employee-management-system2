import express from 'express';
import cors from 'cors';
import connectToDatabase from './db/db.js';
import authRouter from './routes/auth.js';
const app = express();

app.use(cors());
app.use(express.json());
app.use('/api/auth', authRouter);
// app.use('/api/auth/verify', authRouter);

connectToDatabase();
const PORT = process.env.PORT || 5000;      
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});


