import React, { useEffect, useState } from "react";
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  TextField,
} from "@mui/material";
import { database } from "../../Firebase/firebase";
import { ref, onValue, update } from "firebase/database";

const AdminPanel = () => {
  const [sensors, setSensors] = useState({});
  const [threshold, setThreshold] = useState(18); // default threshold

  useEffect(() => {
    const sensorRef = ref(database, "sensor_readings");
    onValue(sensorRef, (snapshot) => setSensors(snapshot.val() || {}));

    const thresholdRef = ref(database, "settings/threshold");
    onValue(thresholdRef, (snapshot) => {
      if (snapshot.exists()) setThreshold(snapshot.val());
    });
  }, []);

  // Dummy sensors if no data yet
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

  const handleThresholdChange = () => {
    const thresholdRef = ref(database, "settings/");
    update(thresholdRef, { threshold: Number(threshold) });
    alert("Threshold updated!");
  };

  return (
    <div style={{ padding: 20 }}>
      <Typography variant="h4" gutterBottom>
        Admin Panel
      </Typography>

      {/* Threshold Setting */}
      <Card style={{ marginBottom: 20, padding: 20 }}>
        <Typography variant="h6">Set Overflow Threshold (cm)</Typography>
        <TextField
          type="number"
          value={threshold}
          onChange={(e) => setThreshold(e.target.value)}
          style={{ marginRight: 10 }}
        />
        <Button variant="contained" onClick={handleThresholdChange}>
          Update
        </Button>
      </Card>

      {/* Sensors Management */}
      <Typography variant="h5" gutterBottom>
        Sensors Status
      </Typography>
      <Grid container spacing={2}>
        {Object.entries(sensorList).map(([id, sensor]) => (
          <Grid item xs={12} sm={4} key={id}>
            <Card
              style={{
                backgroundColor:
                  sensor.status === "Full" ? "#ffcccb" : "#dcedc8",
              }}
            >
              <CardContent>
                <Typography variant="h6">{sensor.location_id}</Typography>
                <Typography>Water Level: {sensor.water_level_cm} cm</Typography>
                <Typography>Status: {sensor.status}</Typography>
                <Button
                  variant="contained"
                  color="primary"
                  size="small"
                  style={{ marginTop: 10 }}
                  onClick={() => alert("Assign cleaning team functionality")}
                >
                  Assign Team
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </div>
  );
};

export default AdminPanel;
