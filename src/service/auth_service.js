const crypto = require('crypto');
const User = require('../models/User');
const { sendEmail } = require('../utils/email');

exports.registerUser = async ({ name, email, password, role }) => {
  const existing = await User.findOne({ email });
  if (existing) {
    const error = new Error('Email already in use');
    error.statusCode = 409;
    throw error;
  }

  const user = await User.create({ name, email, password, role });
  return user;
};

exports.loginUser = async (email, password) => {
  const user = await User.findOne({ email }).select('+password');

  if (!user) {
    const error = new Error('Invalid credentials');
    error.statusCode = 401;
    throw error;
  }

  const isMatch = await user.matchPassword(password);
  if (!isMatch) {
    const error = new Error('Invalid credentials');
    error.statusCode = 401;
    throw error;
  }

  return user;
};

const generateOtp = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

exports.sendOtpToEmail = async (email) => {
  const user = await User.findOne({ email });
  if (!user) {
    const error = new Error('Email not registered');
    error.statusCode = 404;
    throw error;
  }

  const otp = generateOtp();
  const otpHash = crypto.createHash('sha256').update(otp).digest('hex');

  user.otpCode = otpHash;
  user.otpExpires = Date.now() + 10 * 60 * 1000; // 10 minutes
  await user.save({ validateBeforeSave: false });

  const subject = 'Your OTP Code';
  const text = `Your verification code is ${otp}. It expires in 10 minutes.`;
  const html = `<p>Your verification code is <strong>${otp}</strong>.</p><p>It expires in 10 minutes.</p>`;

  await sendEmail({ to: email, subject, text, html });

  return { message: 'OTP has been sent to your email' };
};

exports.verifyOtp = async (email, otp) => {
  const user = await User.findOne({ email }).select('+otpCode otpExpires');
  if (!user) {
    const error = new Error('Email not registered');
    error.statusCode = 404;
    throw error;
  }

  if (!user.otpCode || !user.otpExpires) {
    const error = new Error('No OTP request found for this email');
    error.statusCode = 400;
    throw error;
  }

  if (user.otpExpires < Date.now()) {
    user.otpCode = undefined;
    user.otpExpires = undefined;
    await user.save({ validateBeforeSave: false });

    const error = new Error('OTP has expired');
    error.statusCode = 400;
    throw error;
  }

  const otpHash = crypto.createHash('sha256').update(otp).digest('hex');
  if (otpHash !== user.otpCode) {
    const error = new Error('Invalid OTP');
    error.statusCode = 400;
    throw error;
  }

  user.otpCode = undefined;
  user.otpExpires = undefined;
  await user.save({ validateBeforeSave: false });

  return user;
};
