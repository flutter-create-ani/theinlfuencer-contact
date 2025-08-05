const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
}));
app.use(express.static('public'));

mongoose.connect('mongodb+srv://ankitaniket:ankitaniket@atlascluster.bmejv7a.mongodb.net/Influencer-landing-contact?retryWrites=true&w=majority&appName=AtlasCluster').then(()=> {
    console.log('Connected to MongoDB');
}).catch((err) => {
    console.error('MongoDB connection error:', err);
});

const port = process.env.PORT || 8000;

app.use('/api', require('./routes/contactUsRoutes'));

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});