const mongoose = require("mongoose");

// Student Schema
const studentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true,
        unique: true
    },

    course: {
        type: String,
        required: true
    }
});

// Model
const Student = mongoose.model("Student", studentSchema);

module.exports = Student;