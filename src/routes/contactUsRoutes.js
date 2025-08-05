const router = require('express').Router();
const ContactUs = require('../models/contactUs');
const { contact } = require('../controller/contactusController');

router.post('/contact', contact );

module.exports = router;