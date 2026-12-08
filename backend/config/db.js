const mongoose= require('mongoose');
const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URL);
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};
console.log('Mongo URL loaded:', !!process.env.MONGO_URL);

console.log(
  'Mongo username:',
  process.env.MONGO_URL
    ? new URL(process.env.MONGO_URL).username
    : 'Missing'
);
module.exports = connectDB;