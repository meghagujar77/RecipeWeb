

// const express = require('express');
// const dotenv = require('dotenv');
// dotenv.config();
// const connectDB = require('./config/connectionDB');

// const app = express();


// app.use("/recipes", require("./routes/recipe"));


// // Port
// const PORT = process.env.PORT || 5000
// connectDB()
// // Middleware
// app.use(express.json())


// // Start Server
// app.listen(PORT, () => {
//     console.log(`Server is running on port ${PORT}`);
// });




const express = require('express');
const dotenv = require('dotenv');
dotenv.config();

const connectDB = require('./config/connectionDB');

const app = express();

// Middleware (must come before routes)
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/recipes', require('./routes/recipe'));

// Port
const PORT = process.env.PORT || 5000;

// Database connection
connectDB();

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});






























































































































































































// const express = require('express');

// const app = express();

// app.listen(5000, () => {
//     console.log("Server running on port 5000");
// });