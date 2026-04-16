const User = require('../models/User');
const { generateToken } = require('../utils/jwt');
const { sendWelcomeEmail } = require('../utils/email');

exports.createUser = async (req, res) => {
  try {
    const {
      firstName,
      lastName,
      email,
      password,
      role,
      bio,
      headline,
      location,
      graduationYear,
      department,
      skills,
      profilePicture,
    } = req.body;

    if (!firstName || !lastName || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields',
      });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'Email already in use',
      });
    }

    const user = new User({
      firstName,
      lastName,
      email,
      password,
      role: role || 'user',
      bio,
      headline,
      location,
      graduationYear,
      department,
      skills: skills
        ? Array.isArray(skills)
          ? skills
          : skills
              .split(',')
              .map((item) => item.trim())
              .filter(Boolean)
        : [],
      profilePicture,
    });

    await user.save();

    await sendWelcomeEmail(email, firstName);

    res.status(201).json({
      success: true,
      user: {
        id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating user',
      error: error.message,
    });
  }
};

exports.getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.userId).populate('connections');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    res.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching user profile',
      error: error.message,
    });
  }
};

exports.updateUserProfile = async (req, res) => {
  try {
    const {
      firstName,
      lastName,
      bio,
      headline,
      location,
      graduationYear,
      department,
      skills,
    } = req.body;

    const user = await User.findById(req.userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    if (firstName) user.firstName = firstName;
    if (lastName) user.lastName = lastName;
    if (bio) user.bio = bio;
    if (headline) user.headline = headline;
    if (location) user.location = location;
    if (graduationYear) user.graduationYear = graduationYear;
    if (department) user.department = department;
    if (skills) user.skills = skills;

    if (req.file) {
      user.profilePicture = `${req.protocol}://${req.get('host')}/uploads/profilePictures/${req.file.filename}`;
    }

    await user.save();

    res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating profile',
      error: error.message,
    });
  }
};

exports.getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.userId).populate('connections');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    res.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching user',
      error: error.message,
    });
  }
};

exports.searchUsers = async (req, res) => {
  try {
    const { query } = req.query;

    if (!query) {
      return res.status(400).json({
        success: false,
        message: 'Please provide search query',
      });
    }

    const users = await User.find({
      $or: [
        { firstName: { $regex: query, $options: 'i' } },
        { lastName: { $regex: query, $options: 'i' } },
        { email: { $regex: query, $options: 'i' } },
        { department: { $regex: query, $options: 'i' } },
      ],
    }).limit(10);

    res.status(200).json({
      success: true,
      users,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error searching users',
      error: error.message,
    });
  }
};

exports.addExperience = async (req, res) => {
  try {
    const { title, company, startDate, endDate, currentlyWorking, description } = req.body;

    const user = await User.findById(req.userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    user.experience.push({
      title,
      company,
      startDate,
      endDate,
      currentlyWorking,
      description,
    });

    await user.save();

    res.status(201).json({
      success: true,
      message: 'Experience added successfully',
      user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error adding experience',
      error: error.message,
    });
  }
};

exports.addEducation = async (req, res) => {
  try {
    const { school, degree, field, startDate, endDate, activities } = req.body;

    const user = await User.findById(req.userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    user.education.push({
      school,
      degree,
      field,
      startDate,
      endDate,
      activities,
    });

    await user.save();

    res.status(201).json({
      success: true,
      message: 'Education added successfully',
      user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error adding education',
      error: error.message,
    });
  }
};

exports.getAllUsers = async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const skip = (page - 1) * limit;

    const users = await User.find()
      .limit(limit * 1)
      .skip(skip)
      .exec();

    const total = await User.countDocuments();

    res.status(200).json({
      success: true,
      total,
      pages: Math.ceil(total / limit),
      currentPage: page,
      users,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching users',
      error: error.message,
    });
  }
};
