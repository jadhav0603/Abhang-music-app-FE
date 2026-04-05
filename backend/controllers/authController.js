const jwt = require('jsonwebtoken');
const User = require('../models/User');

const normalizePayload = body => ({
  name: typeof body.name === 'string' ? body.name.trim() : '',
  email: typeof body.email === 'string' ? body.email.trim().toLowerCase() : '',
  firebaseUID:
    typeof body.firebaseUID === 'string' ? body.firebaseUID.trim() : '',
});

const createToken = user =>
  jwt.sign(
    {
      userId: user._id,
      email: user.email,
      firebaseUID: user.firebaseUID,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: '7d',
    },
  );

const saveUser = async (req, res, next) => {
  try {
    const { name, email, firebaseUID } = normalizePayload(req.body);

    if (!name || !email || !firebaseUID) {
      return res.status(400).json({
        success: false,
        message: 'name, email, and firebaseUID are required.',
      });
    }

    let user = await User.findOne({
      $or: [{ email }, { firebaseUID }],
    });

    if (user) {
      const shouldUpdate =
        user.name !== name ||
        user.email !== email ||
        user.firebaseUID !== firebaseUID;

      if (shouldUpdate) {
        user.name = name;
        user.email = email;
        user.firebaseUID = firebaseUID;
        user = await user.save();
      }

      return res.status(200).json({
        success: true,
        message: 'User already exists.',
        user,
        token: createToken(user),
      });
    }

    user = await User.create({
      name,
      email,
      firebaseUID,
    });

    return res.status(201).json({
      success: true,
      message: 'User saved successfully.',
      user,
      token: createToken(user),
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  saveUser,
};
