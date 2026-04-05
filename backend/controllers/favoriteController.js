const Favorite = require('../models/Favorite');

exports.addToFavorites = async (req, res) => {
  try {
    const { songId } = req.body;
    const userId = req.user.id; // Assuming auth middleware sets req.user

    // Check if already favorited
    const existing = await Favorite.findOne({ userId, songId });
    if (existing) {
      return res.status(400).json({ message: 'Song already in favorites' });
    }

    const favorite = new Favorite({ userId, songId });
    await favorite.save();

    res.status(201).json({ message: 'Added to favorites', favorite });
  } catch (error) {
    if (error.code === 11000) { // Duplicate key error
      return res.status(400).json({ message: 'Song already in favorites' });
    }
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.removeFromFavorites = async (req, res) => {
  try {
    const { songId } = req.params;
    const userId = req.user.id;

    const result = await Favorite.findOneAndDelete({ userId, songId });
    if (!result) {
      return res.status(404).json({ message: 'Favorite not found' });
    }

    res.json({ message: 'Removed from favorites' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.getUserFavorites = async (req, res) => {
  try {
    const userId = req.user.id;

    const favorites = await Favorite.find({ userId }).select('songId -_id');
    const songIds = favorites.map(fav => fav.songId);

    res.json({ favorites: songIds });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};