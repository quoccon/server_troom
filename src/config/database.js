const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const uri = process.env.MONGO_URI;

    if (!uri) {
      throw new Error('❌ MONGO_URI not found in env');
    }

    await mongoose.connect(uri);

    console.log(`✅ MongoDB connected (${process.env.NODE_ENV})`);
  } catch (error) {
    console.error('❌ DB connection error:', error.message);
    process.exit(1);
  }
};

module.exports = connectDB;