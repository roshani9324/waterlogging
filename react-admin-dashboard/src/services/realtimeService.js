import { useEffect, useState } from "react";

// Dummy simulation of ESP32 data
export const useSensorData = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    // Simulate incoming sensor data every 5 seconds
    const interval = setInterval(() => {
      const timestamp = new Date().toISOString();
      const sensorData = [
        {
          location_id: "Sector_5_Street_12_ESP1",
          water_level_cm: Math.floor(Math.random() * 20),
          status: Math.random() > 0.7 ? "Full" : "Normal",
          timestamp,
        },
        {
          location_id: "Sector_5_Street_12_ESP2",
          water_level_cm: Math.floor(Math.random() * 20),
          status: Math.random() > 0.7 ? "Full" : "Normal",
          timestamp,
        },
        {
          location_id: "Sector_5_Street_12_ESP3",
          water_level_cm: Math.floor(Math.random() * 20),
          status: Math.random() > 0.7 ? "Full" : "Normal",
          timestamp,
        },
      ];
      setData(sensorData);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return data;
};
