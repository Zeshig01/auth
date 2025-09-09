require('dotenv').config();
const express = require('express');
const authRoutes = require('./routes/auth.routes');

const connectDB = require('./utlis/db');
const cors = require('cors');
const swaggerUI = require('swagger-ui-express');
const swaggerSpec = require('./swagger'); 
// ✅ Initialize app first
const app = express();

app.use('/api-docs', swaggerUI.serve, swaggerUI.setup(swaggerSpec));


app.use(cors()); 
app.use(express.urlencoded({ extended: true })); // For parsing application/x-www-form-urlencoded
app.use(express.json()); 

app.use('/uploads', express.static('uploads'));

// Routes
app.use('/api/auth', authRoutes);


const PORT = process.env.PORT || 8001;

const startServer = async () => {
  try {
    await connectDB(); // Call connectDB to establish connection
    app.listen(PORT, () => {
      console.log(`Your server is running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();
