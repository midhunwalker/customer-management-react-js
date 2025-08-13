import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import customersRouter from './routes/customers.js';
import cors from 'cors';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/customers', customersRouter);

app.get('/', (req, res) => {
  res.send('CRM API Running');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});