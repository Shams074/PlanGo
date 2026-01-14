const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use('/images', express.static('public/images'));

// Set view engine for EJS
app.set('view engine', 'ejs');

// Database connection
mongoose.connect('mongodb://localhost:27017/mernproject')
  .then(() => {
    console.log('MongoDB connected');
    seedDatabase();
  })
  .catch(err => console.log(err));

// Seed database with initial data
const seedDatabase = async () => {
  const Place = require('./models/Place');
  const count = await Place.countDocuments();
  if (count === 0) {
    const places = [
      { name: "Hunza Valley", description: "Valley", image: "/images/Hunza.jpg", location: "Gilgit-Baltistan" },
      { name: "Skardu", description: "City/Valley", image: "/images/Skardu.jpg", location: "Gilgit-Baltistan" },
      { name: "Swat Valley", description: "Valley", image: "/images/Swat-valley.webp", location: "KPK" },
      { name: "Naran Kaghan", description: "Valley", image: "/images/Kaghan.webp", location: "KPK" },
      { name: "Lahore", description: "City", image: "/images/Lahore.jpg", location: "Punjab" },
      { name: "Arang Kel", description: "Village", image: "/images/ArangKel.webp", location: "Azad Kashmir" },
      { name: "Fairy Meadows", description: "Alpine Village", image: "/images/Fairy medows.jpg", location: "Gilgit-Baltistan" },
      { name: "Islamabad", description: "Capital", image: "/images/Islamabad.jpg", location: "ICT" },
      { name: "Kalash Valleys", description: "Villages", image: "/images/Kalash.jpg", location: "KPK" },
      { name: "Gwadar", description: "Port City", image: "/images/Gawdar.jpg", location: "Balochistan" }
    ];
    await Place.insertMany(places);
    console.log('Database seeded with initial places');
  }
};

// Routes
app.use('/api/places', require('./routes/places'));

// Basic route
app.get('/', (req, res) => {
  res.send('Hello from backend');
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, '0.0.0.0', () => console.log(`Server running on port ${PORT}`));
