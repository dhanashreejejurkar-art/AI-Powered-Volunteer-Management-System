// const express = require('express');
// const cors = require('cors');
// const path = require('path');
// const dotenv = require('dotenv');
// dotenv.config();


// const connectDB = require('./config/db');
// const volunteerRoute = require('./routes/volunteerRoutes');


// connectDB();


// const app = express();
// app.use(cors());
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));


// // serve uploads statically so photoUrl works
// app.use('/uploads', express.static(path.join(__dirname, 'uploads')));


// app.use('/api/volunteer', volunteerRoute);


// const PORT = process.env.PORT || 3000;
// app.listen(PORT, () => console.log(`Server running on port ${PORT}`));



require('dotenv').config();

const express = require('express');
const cors = require('cors');
const path = require('path');

const connectDB = require('./config/db');
const volunteerRoute = require('./routes/volunteerRoutes');
const adminRoute = require('./routes/adminRoutes');

connectDB();

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use('/api/volunteer', volunteerRoute);
app.use('/api/admin', adminRoute);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
