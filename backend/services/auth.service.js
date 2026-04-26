const User = require('../models/User');
const generateToken = require('../utils/generateToken');

class AuthService {
  static async registerUser(name, email, password) {
    // Check if user exists
    const userExists = await User.findOne({ email });

    if (userExists) {
      throw new Error('User already exists');
    }

    // Create user
    const user = await User.create({
      name,
      email,
      password,
    });

    if (user) {
      return {
        _id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user._id),
      };
    } else {
      throw new Error('Invalid user data');
    }
  }

  static async loginUser(email, password) {
    // Check for user email
    // Select password because we set `select: false` in schema
    const user = await User.findOne({ email }).select('+password');

    if (user && (await user.matchPassword(password))) {
      return {
        _id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user._id),
      };
    } else {
      throw new Error('Invalid credentials');
    }
  }
}

module.exports = AuthService;
