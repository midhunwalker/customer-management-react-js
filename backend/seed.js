// seed.js
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Customer from './models/Customer.js';
import mockCustomers from './mockCustomers.js'
dotenv.config();


const seed = async () => {
  try {
    // Connect (default options are fine with Mongoose 6+ / Driver 4+)
    await mongoose.connect(process.env.MONGODB_URI);
    
    // Wipe existing and insert fresh
    await Customer.deleteMany({});
    await Customer.insertMany(mockCustomers);
    
    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (err) {
    console.error('Seeding failed:', err);
    process.exit(1);
  }
};

seed();
