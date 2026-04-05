const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // Replace <username> and <password> with your MongoDB details
    // Ensure the "cluster0.xxxxx" part matches your actual cluster link
    const conn = await mongoose.connect("mongodb+srv://bolluyathinkumar3003_db_user:Amrita12345@cluster0.bvhzlqv.mongodb.net/?appName=Cluster0");
    
    console.log(`✅ SUCCESS: MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ Error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;