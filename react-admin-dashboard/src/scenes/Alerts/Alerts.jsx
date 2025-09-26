// src/pages/Alerts.jsx
import React, { useEffect, useState } from "react";
import { database } from "../../Firebase/firebase";
import { ref, onValue } from "firebase/database";
import { Grid, Card, CardContent, Typography, Chip } from "@mui/material";

const Alerts = () => {
  const [alerts, setAlerts] = useState({});

  useEffect(() => {
    const sensorsRef = ref(database, "sensor_readings");
    onValue(sensorsRef, (snapshot) => {
      const data = snapshot.val() || {};
      const fullAlerts = Object.fromEntries(
        Object.entries(data).filter(([key, s]) => s.status === "Full")
      );
      setAlerts(fullAlerts);
    });
  }, []);

  // Placeholder
  const alertList = Object.keys(alerts).length
    ? alerts
    : {
        None: {
          location_id: "No Active Alerts",
          water_level_cm: 0,
          status: "Normal",
        },
      };

  return (
    <div style={{ padding: 20 }}>
      <Typography variant="h4" gutterBottom>
        Active Alerts
      </Typography>
      <Grid container spacing={2}>
        {Object.entries(alertList).map(([id, alert]) => (
          <Grid item xs={12} sm={4} key={id}>
            <Card
              style={{
                backgroundColor:
                  alert.status === "Full" ? "#ffcccc" : "#e0e0e0",
              }}
            >
              <CardContent>
                <Typography variant="h6">{alert.location_id}</Typography>
                {alert.water_level_cm > 0 && (
                  <Typography>Level: {alert.water_level_cm} cm</Typography>
                )}
                <Chip
                  label={alert.status}
                  color={alert.status === "Full" ? "error" : "default"}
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

export default Alerts;
