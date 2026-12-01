import jwt from 'jsonwebtoken';
import Admin from '../models/Admin.js';

// Helper to generate JWT token and cookie
const sendTokenResponse = (admin, statusCode, res) => {
  const token = jwt.sign(
    { id: admin._id },
    process.env.JWT_SECRET || 'super_secret_jwt_key_portfolio_manish_2026_secure',
    { expiresIn: process.env.JWT_EXPIRE || '7d' }
  );

  const isProduction = process.env.NODE_ENV === 'production';
  const cookieOptions = {
    expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? 'none' : 'lax',
  };

  res.cookie('jwt', token, cookieOptions);

  res.status(statusCode).json({
    success: true,
    token,
    admin: {
      id: admin._id,
      name: admin.name,
      email: admin.email,
      role: admin.role,
      lastLogin: admin.lastLogin,
    },
  });
};

// @desc    Register / Signup admin (API / Postman)
// @route   POST /api/auth/signup  |  POST /api/auth/register
// @access  Public (API only)
export const signup = async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({
      success: false,
      message: 'Please provide name, email, and password.',
    });
  }

  if (password.length < 6) {
    return res.status(400).json({
      success: false,
      message: 'Password must be at least 6 characters long.',
    });
  }

  try {
    const normalizedEmail = email.trim().toLowerCase();
    const existingAdmin = await Admin.findOne({ email: normalizedEmail });

    if (existingAdmin) {
      return res.status(400).json({
        success: false,
        message: 'An admin account with this email already exists.',
      });
    }

    const admin = await Admin.create({
      name: name.trim(),
      email: normalizedEmail,
      password,
      role: 'admin',
    });

    sendTokenResponse(admin, 201, res);
  } catch (error) {
    console.error('Signup error:', error.message);
    return res.status(500).json({
      success: false,
      message: error.message || 'Failed to register admin account.',
    });
  }
};

// @desc    Login admin
// @route   POST /api/auth/login
// @access  Public
export const login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: 'Please provide both email and password.',
    });
  }

  try {
    let admin = await Admin.findOne({ email: email.toLowerCase() }).select('+password');

    // Auto-bootstrap admin if no admin accounts exist in the database yet
    if (!admin) {
      const adminCount = await Admin.countDocuments();
      if (adminCount === 0) {
        const defaultEmail = (process.env.ADMIN_EMAIL || 'admin@manish.com').toLowerCase();
        const defaultPassword = process.env.ADMIN_PASSWORD || 'manish@admin';
        const defaultName = process.env.ADMIN_NAME || 'Manish Singh Kushwah';

        if (email.toLowerCase() === defaultEmail && password === defaultPassword) {
          admin = await Admin.create({
            name: defaultName,
            email: defaultEmail,
            password: defaultPassword,
            role: 'admin',
          });
          console.log(`Initial admin account auto-bootstrapped: ${defaultEmail}`);
        }
      }
    }

    if (!admin) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials. Please use admin@manishportfolio.dev and AdminPassword@2026',
      });
    }

    const isMatch = await admin.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials. Password incorrect.',
      });
    }

    admin.lastLogin = new Date();
    await admin.save();

    sendTokenResponse(admin, 200, res);
  } catch (error) {
    console.error('Login error:', error.message);
    return res.status(500).json({
      success: false,
      message: `Database error: ${error.message}. Please verify MongoDB Atlas connection string in server/.env`,
    });
  }
};

// @desc    Logout admin / clear cookie
// @route   POST /api/auth/logout
// @access  Public
export const logout = async (req, res) => {
  res.cookie('jwt', 'logged_out', {
    expires: new Date(Date.now() + 5 * 1000),
    httpOnly: true,
    sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
    secure: process.env.NODE_ENV === 'production',
  });

  res.status(200).json({
    success: true,
    message: 'Admin logged out successfully.',
  });
};

// @desc    Get current logged in admin
// @route   GET /api/auth/me
// @access  Private
export const getMe = async (req, res) => {
  const admin = await Admin.findById(req.admin._id).select('-password');
  res.status(200).json({
    success: true,
    admin,
  });
};

// @desc    Update admin password
// @route   PUT /api/auth/password
// @access  Private
export const updatePassword = async (req, res) => {
  const { currentPassword, newPassword } = req.body;

  if (!currentPassword || !newPassword) {
    return res.status(400).json({
      success: false,
      message: 'Please provide current and new password.',
    });
  }

  if (newPassword.length < 6) {
    return res.status(400).json({
      success: false,
      message: 'New password must be at least 6 characters.',
    });
  }

  const admin = await Admin.findById(req.admin._id).select('+password');
  const isMatch = await admin.comparePassword(currentPassword);

  if (!isMatch) {
    return res.status(401).json({
      success: false,
      message: 'Current password is incorrect.',
    });
  }

  admin.password = newPassword;
  await admin.save();

  sendTokenResponse(admin, 200, res);
};
