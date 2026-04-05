const express = require('express');
const router = express.Router();
const favoriteController = require('../controllers/favoriteController');
const { protect } = require('../middleware/authMiddleware');

router.post('/add', protect, favoriteController.addToFavorites);
router.delete('/remove/:songId', protect, favoriteController.removeFromFavorites);
router.get('/', protect, favoriteController.getUserFavorites);

module.exports = router;
