const ContactUs = require('../models/contactUs');

const contact = async (req, res) => {
    try {
        const { firstName, lastName, email, contact, message } = req.body;
        const newContact = new ContactUs({ firstName, lastName, email, contact, message });
        await newContact.save();
        res.status(201).json({ message: 'Contact information saved successfully' });
    } catch (error) {
        console.error('Error saving contact information:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
}

module.exports = {
    contact
};