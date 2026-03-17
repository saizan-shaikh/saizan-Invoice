require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
const invoiceRoutes = require('./routes/invoiceRoutes');
app.use('/api/invoices', invoiceRoutes);

app.get('/', (req, res) => {
  res.send('Invoice Backend API is running');
});

// Database connection
const connectDB = async () => {
    try {
        if(process.env.MONGO_URI){
           await mongoose.connect(process.env.MONGO_URI);
           console.log('MongoDB connected successfully');
        } else {
           console.log('MongoDB URI not found in .env, skipping DB connection for now.');
        }
    } catch (error) {
        console.error('MongoDB connection error:', error);
        process.exit(1);
    }
};

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
});
