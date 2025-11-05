const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const authroutes = require('../backend/routes/authroutes')

const app = express();

const restaurantRoutes = require('./routes/restaurent');
const reservationRoutes = require('./routes/reservation');

app.use(cors());
app.use(bodyParser.json());

// Route setup
app.use('/restaurants', restaurantRoutes);
app.use('/reservations', reservationRoutes);
app.use('/api',authroutes)
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
