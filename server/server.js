import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import User from './models/User.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// MongoDB connection
const mongoURI = process.env.MONGODB_URI;

mongoose.connect(mongoURI)
  .then(() => console.log('Successfully connected to MongoDB Cluster'))
  .catch(err => {
    console.error('MongoDB connection failure details:');
    console.error(err);
  });

// API Routes

// User Registration Sign Up
app.post('/api/auth/signup', async (req, res) => {
  try {
    const { name, email, phone, location, password, role, acres } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: 'An account with this email already exists' });
    }

    const newUser = new User({
      name,
      email,
      phone,
      location,
      password, // Simple text storage for fast prototyping/hackathon demo
      role,
      acres
    });

    await newUser.save();
    res.status(201).json({ message: 'User registered successfully', role: newUser.role });
  } catch (error) {
    console.error('Signup error:', error);
    res.status(500).json({ error: 'Internal server error during registration' });
  }
});

// User Sign In Login
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password, role } = req.body;

    const user = await User.findOne({ email, role });
    if (!user) {
      return res.status(400).json({ error: 'Invalid credentials or incorrect role mapping' });
    }

    if (user.password !== password) {
      return res.status(400).json({ error: 'Invalid password credentials' });
    }

    res.status(200).json({
      message: 'Authentication successful',
      userData: {
        name: user.name,
        email: user.email,
        phone: user.phone,
        location: user.location,
        role: user.role,
        acres: user.acres
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Internal server error during login' });
  }
});

app.listen(PORT, () => {
  console.log(`AgriVore API Server listening on port ${PORT}`);
});
