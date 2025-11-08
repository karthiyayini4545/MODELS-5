const mongoose = require('mongoose');
const { Schema } = mongoose;

const userSchema = new Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, index: true },
  passwordHash: { type: String, required: true },
  role: { type: String, enum: ['admin','manager','sales','support'], default: 'sales' },
  active: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
  lastLoginAt: Date,
  settings: { type: Schema.Types.Mixed },
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);