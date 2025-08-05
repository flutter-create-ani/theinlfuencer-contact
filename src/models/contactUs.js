const mongoose = require('mongoose');

const contactUsSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true,
        trim: true
    },
    lastName: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    contact: {
        type: String,
        required: true,
        trim: true
    },
    message: {
        type: String,
        trim: true
    },
})

const ContactUs = mongoose.model('ContactUs', contactUsSchema);
module.exports = ContactUs;