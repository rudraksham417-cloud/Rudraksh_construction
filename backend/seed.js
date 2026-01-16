import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import {connectdb} from './db.js';
import userModel from './models/userModel.js'; // Importing the model we fixed in Step 1

dotenv.config();
connectdb();

const importData = async () => {
  try {
    await userModel.deleteMany();
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(process.env.ADMIN_PASSWORD, salt);
    const superAdmin = [
      {
        email: 'superadmin@gmail.com',
        password: hashedPassword,
        role: 'superadmin',
      },
    ];
    await userModel.insertMany(superAdmin);

    console.log('Super Admin Imported!');
    process.exit(); 
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1); 
  }
};

importData();