import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: false },
  phone: { type: String, required: true, unique: true },
  address: { type: String },
  loyaltyPoints: { type: Number, default: 0 },
  favorites: [{ type: String }], // Array of Menu Item IDs
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.models.User || mongoose.model('User', UserSchema);
