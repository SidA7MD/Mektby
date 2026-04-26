const AuthService = require('../services/auth.service');

// @desc    Register new user
// @route   POST /api/auth/register
// @access  Public
const register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      res.status(400);
      throw new Error('Please add all fields');
    }

    const userData = await AuthService.registerUser(name, email, password);
    res.status(201).json(userData);
  } catch (error) {
    if (error.message === 'User already exists') {
      res.status(400);
    }
    next(error);
  }
};

// @desc    Authenticate a user
// @route   POST /api/auth/login
// @access  Public
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400);
      throw new Error('Please add email and password');
    }

    const userData = await AuthService.loginUser(email, password);
    res.status(200).json(userData);
  } catch (error) {
    if (error.message === 'Invalid credentials') {
      res.status(401);
    }
    next(error);
  }
};

// @desc    Logout user (clear client token usually)
// @route   POST /api/auth/logout
// @access  Private
const logout = async (req, res) => {
  // In JWT, logout is usually handled client side by destroying the token
  // If using cookies, server would clear it. Here we just send a success message.
  res.status(200).json({ message: 'User logged out successfully' });
};

// @desc    Get user data
// @route   GET /api/auth/me
// @access  Private
const getMe = async (req, res, next) => {
  res.status(200).json(req.user);
};

module.exports = {
  register,
  login,
  logout,
  getMe,
};
