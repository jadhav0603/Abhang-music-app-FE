const mongoose = require('mongoose');

const favoriteSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  songId: {
    type: String,
    required: true,
  },
}, {
  timestamps: true,
});

// Compound index to prevent duplicate favorites
favoriteSchema.index({ userId: 1, songId: 1 }, { unique: true });

module.exports = mongoose.model('Favorite', favoriteSchema);