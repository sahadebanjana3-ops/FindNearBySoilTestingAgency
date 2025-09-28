const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({
  origin: 'http://localhost:3000', // Allow frontend origin
  credentials: true
}));
app.use(express.json());

// Haversine formula to calculate distance between two points
function getDistance(lat1, lng1, lat2, lng2) {
  const R = 6371; // Radius of the Earth in km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLng = (lng2 - lng1) * Math.PI / 180;
  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
            Math.sin(dLng / 2) * Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}



app.get('/api/centers', (req, res) => {
  try {
    const centersPath = path.join(__dirname, 'centers.json');
    const centers = JSON.parse(fs.readFileSync(centersPath, 'utf8'));
    res.json(centers);
  } catch (error) {
    console.error('Error reading centers:', error);
    res.status(500).json({ error: 'Failed to load centers' });
  }
});

app.post('/api/nearby-centers', async (req, res) => {
  try {
    const { lat, lng } = req.body;
    if (typeof lat !== 'number' || typeof lng !== 'number') {
      return res.status(400).json({ error: 'Valid latitude and longitude required' });
    }
    const centersPath = path.join(__dirname, 'centers.json');
    const centers = JSON.parse(fs.readFileSync(centersPath, 'utf8'));
    const nearby = centers.filter(center => {
      return getDistance(lat, lng, center.lat, center.lng) <= 500;
    });
    res.json(nearby);
  } catch (error) {
    console.error('Error fetching nearby centers:', error);
    res.status(500).json({ error: 'Failed to fetch nearby centers' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
