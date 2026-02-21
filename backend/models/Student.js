const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Name is required'],
        trim: true
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: true,
        trim: true,
        lowercase: true
    },
    course: {
        type: String,
        required: [true, 'Course is required'],
        trim: true
    },
    allowance: {
    type: Number,
    required: [true, 'Allowance is required'],
    default: 0
    }
}, {
    timestamps: true
});

studentSchema.pre('save', async function () {
    if (this.isModified('allowance') || this.isNew) {
        this.annualAllowance = this.allowance * 12;
    }
});


module.exports = mongoose.model('Student', studentSchema);