import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String },
  location: { type: String },
  password: { type: String, required: true },
  role: { type: String, required: true, enum: ['farmer', 'buyer', 'admin'] },
  acres: { type: String }, // For farmers
  createdAt: { type: Date, default: Date.now }
});

const User = mongoose.model('User', userSchema);
export default User;
