// src/pages/Sensors.jsx
import React, { useEffect, useState } from "react";
import { database } from "../../Firebase/firebase";
import { ref, onValue } from "firebase/database";
import { Grid, Card, CardContent, Typography, Chip } from "@mui/material";

const Sensors = () => {
  const [sensors, setSensors] = useState({});

  useEffect(() => {
    const sensorsRef = ref(database, "sensor_readings");
    onValue(sensorsRef, (snapshot) => {
      const data = snapshot.val() || {};
      setSensors(data);
    });
  }, []);

  // Placeholder if no data
  const sensorList = Object.keys(sensors).length
    ? sensors
    : {
        ESP1: {
          location_id: "Sector_5_Street_12_ESP1",
          water_level_cm: 0,
          status: "Normal",
        },
        ESP2: {
          location_id: "Sector_5_Street_12_ESP2",
          water_level_cm: 0,
          status: "Normal",
        },
        ESP3: {
          location_id: "Sector_5_Street_12_ESP3",
          water_level_cm: 0,
          status: "Normal",
        },
      };

  return (
    <div style={{ padding: 20 }}>
      <Typography variant="h4" gutterBottom>
        Sensors
      </Typography>
      <Grid container spacing={2}>
        {Object.entries(sensorList).map(([id, sensor]) => (
          <Grid item xs={12} sm={4} key={id}>
            <Card
              style={{
                backgroundColor:
                  sensor.status === "Full" ? "#ffcccc" : "#c8e6c9",
              }}
            >
              <CardContent>
                <Typography variant="h6">{sensor.location_id}</Typography>
                <Typography>Water Level: {sensor.water_level_cm} cm</Typography>
                <Chip
                  label={sensor.status}
                  color={sensor.status === "Full" ? "error" : "success"}
                  style={{ marginTop: 10 }}
                />
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </div>
  );
};

export default Sensors;
