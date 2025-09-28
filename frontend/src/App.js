import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';
import LocationInput from './LocationInput';
import CentersList from './CentersList';
import MapView from './MapView';
import './App.css';

function App() {
  const [allCenters, setAllCenters] = useState([]);
  const [centers, setCenters] = useState([]);
  const [selectedCenter, setSelectedCenter] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchAllCenters();
  }, []);

  const fetchAllCenters = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/centers');
      setAllCenters(response.data);
      setCenters(response.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to load centers');
      setLoading(false);
    }
  };

  const handleLocation = async (latitude, longitude) => {
    try {
      const response = await axios.post('http://localhost:5000/api/nearby-centers', {
        lat: latitude,
        lng: longitude
      });
      setCenters(response.data);
    } catch (err) {
      setError('Failed to fetch nearby centers');
    }
  };

  const handleSelect = (center) => {
    setSelectedCenter(center);
  };

  const resetCenters = () => {
    setCenters(allCenters);
    setSelectedCenter(null);
  };

  if (loading) return <div className="App"><h1>Loading...</h1></div>;
  if (error) return <div className="App"><h1>Error: {error}</h1></div>;

  return (
    <div className="App">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        Find Nearby Soil Testing Centers
      </motion.h1>
      <LocationInput onLocation={handleLocation} />
      <button onClick={resetCenters} style={{ margin: '10px' }}>Show All Centers</button>
      {centers.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          <CentersList centers={centers} onSelect={handleSelect} />
        </motion.div>
      )}
      {selectedCenter && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <MapView selectedCenter={selectedCenter} />
        </motion.div>
      )}
    </div>
  );
}

export default App;
