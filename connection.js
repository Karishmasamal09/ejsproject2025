const mongoose = require('mongoose');

async function connect(){
    try {
        await mongoose.connect('mongodb://localhost:27017/ejsStudentProject2025');
        console.log("database connection successfully...");
    } catch (error) {
        console.log(error);
    }
}module.exports = connect;