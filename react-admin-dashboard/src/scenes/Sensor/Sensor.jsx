import React, { useEffect, useState } from "react";
import SensorCard from "../../components/SensorCard/SensorCard";
import { getSensors } from "../../services/sensorsService";

const Sensors = () => {
  const [sensors, setSensors] = useState([]);

  useEffect(() => {
    const data = getSensors(); // Fetch from mock API
    setSensors(data);
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>🌊 Sensor Monitoring</h2>
      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {sensors.map((sensor) => (
          <SensorCard key={sensor.id} sensor={sensor} />
        ))}
      </div>
    </div>
  );
};

export default Sensors;
