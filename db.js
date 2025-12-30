// // const mongoose = require("mongoose")
// // const connectDB = async () => {
// //     try {
// //         await mongoose.connect("mongodb://localhost:27017/gobudy");
// //         console.log("connected");
// //     }
// //     catch {
// //         console.log(err => ("error on connect", err));

// //     }
// // }

// // module.exports=connectDB

// const mongoose = require("mongoose");

// const connectDB = async () => {
//     try {
//         await mongoose.connect("mongodb+srv://sacs7808_db_user:UX77LRmg2OyGIWpw@gobudy.jmz0rxe.mongodb.net/esport?retryWrites=true&w=majority&appName=gobudy");
//         console.log("MongoDB Atlas Connected");
//     } catch (err) {
//         console.error("Error connecting to MongoDB:", err.message);
//         process.exit(1);
//     }
// };

// module.exports = connectDB;
const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI); // No options needed
    console.log("MongoDB Atlas Connected");
  } catch (err) {
    console.error("Error connecting to MongoDB:", err.message);
    process.exit(1);
  }
};

module.exports = connectDB;