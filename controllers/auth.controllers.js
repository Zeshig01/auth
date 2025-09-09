const User = require('../models/auth');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const JWT_SECRET = process.env.JWT_SECRET;

// ================= Signup =================
// const signup = async (req, res) => {
//   try {
//     const { username, email, password, confirmPassword } = req.body;

//     // Check required fields
//     if (!username || !email || !password || !confirmPassword) {
//       return res.status(400).json({ message: 'All fields are required' });
//     }

//     // Check password match
//     if (password !== confirmPassword) {
//       return res.status(400).json({ message: 'Passwords do not match' });
//     }

//     // Check existing email
//     const existedEmail = await User.findOne({ email });
//     if (existedEmail) {
//       return res.status(400).json({ message: 'Email already exists' });
//     }

//     // Check existing username
//     const existedUser = await User.findOne({ username });
//     if (existedUser) {
//       return res.status(400).json({ message: 'Username already exists' });
//     }

//     // Hash password
//     const hashedPassword = await bcrypt.hash(password, 10);

//     const newUser = new User({
//       username,
//       email,
//       password: hashedPassword,
//     });

//     await newUser.save();

//     // Generate JWT
//     const token = jwt.sign({ id: newUser._id }, JWT_SECRET, { expiresIn: '1d' });

//     res.status(201).json({
//       message: 'Signup successful',
//       token,
//       user: {
//         id: newUser._id,
//         username: newUser.username,
//         email: newUser.email,
//       },
//     });
//   } catch (error) {
//     console.error('Signup error:', error);
//     res.status(500).json({ message: 'Server Error' });
//   }
// };
// ================= Signup =================
const signup = async (req, res) => {
  try {
    const { username, email, password } = req.body;  // confirmPassword hata do

    // Check required fields
    if (!username || !email || !password) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    // Check existing email
    const existedEmail = await User.findOne({ email });
    if (existedEmail) {
      return res.status(400).json({ message: 'Email already exists' });
    }

    // Check existing username
    const existedUser = await User.findOne({ username });
    if (existedUser) {
      return res.status(400).json({ message: 'Username already exists' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      username,
      email,
      password: hashedPassword,
    });

    await newUser.save();

    // Generate JWT
    const token = jwt.sign({ id: newUser._id }, JWT_SECRET, { expiresIn: '1d' });

    res.status(201).json({
      message: 'Signup successful',
      token,
      user: {
        id: newUser._id,
        username: newUser.username,
        email: newUser.email,
      },
    });
  } catch (error) {
    console.error('Signup error:', error);
    res.status(500).json({ message: 'Server Error' });
  }
};


// ================= Login =================
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'No account found with this email' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid email or password' });
    }

    const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: '1d' });

    res.status(200).json({
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
      },
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server Error' });
  }
};

module.exports = { signup, login };
