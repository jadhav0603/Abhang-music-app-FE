const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      unique: true,
    },
    firebaseUID: {
      type: String,
      required: true,
      trim: true,
      unique: true,
    },
  },
  {
    collection: 'abhangAppUser',
    timestamps: {
      createdAt: true,
      updatedAt: false,
    },
    versionKey: false,
  },
);

module.exports = mongoose.model('User', userSchema);
