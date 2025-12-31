import { User } from './models/User.js';
// import mongoose from 'mongoose';
import bcrypt from 'bcrypt';
import connectToDatabase from './db/db.js';
import dotenv from 'dotenv';

dotenv.config();

const userRegister = async () => {
    connectToDatabase();
    try {
         const hashedPassword = await bcrypt.hash('admin123', 10);
         const newUser = new User({
             name: 'Admin User',
             email: 'admin@example.com',
             password: hashedPassword,
             role: 'admin'
         });
         await newUser.save();
         console.log('Admin user created successfully');
    } catch (error) {
        console.error('Error creating admin user:', error);
    }
};

userRegister();