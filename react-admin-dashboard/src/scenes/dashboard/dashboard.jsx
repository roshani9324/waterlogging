import React, { useEffect, useState } from "react";
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Chip,
  Button,
} from "@mui/material";
import { Line, Bar } from "react-chartjs-2";
import { database } from "../../Firebase/firebase"; // Your firebase setup
import { ref, onValue } from "firebase/database";

const Dashboard = () => {
  const [sensors, setSensors] = useState(null);
  const [alerts, setAlerts] = useState(null);
  const [dispatch, setDispatch] = useState(null);
  const [scheduler, setScheduler] = useState(null);

  useEffect(() => {
    // ---- Sensors ----
    const sensorRef = ref(database, "sensor_readings");
    onValue(sensorRef, (snapshot) => {
      const data = snapshot.val();
      setSensors(data && Object.keys(data).length ? data : null);
    });

    // ---- Dispatch ----
    const dispatchRef = ref(database, "dispatch");
    onValue(dispatchRef, (snapshot) => {
      const data = snapshot.val();
      setDispatch(data && Object.keys(data).length ? data : null);
    });

    // ---- Scheduler ----
    const schedulerRef = ref(database, "scheduler");
    onValue(schedulerRef, (snapshot) => {
      const data = snapshot.val();
      setScheduler(data && Object.keys(data).length ? data : null);
    });

    // ---- Alerts ----
    onValue(sensorRef, (snapshot) => {
      const data = snapshot.val() || {};
      const fullAlerts = Object.fromEntries(
        Object.entries(data).filter(([_, s]) => s.status === "Full")
      );
      setAlerts(Object.keys(fullAlerts).length ? fullAlerts : null);
    });
  }, []);

  // ✅ Dummy fallback data
  const sensorList = sensors || {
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

  const dispatchList = dispatch || { None: { assignedTo: "-", status: "-" } };

  const schedulerList = scheduler || {
    None: { location: "-", date: "-", assignedTo: "-" },
  };

  const alertsList = alerts || {
    None: { location_id: "No Active Alerts", status: "Normal" },
  };

  // ✅ Chart Data
  const lineChartData = {
    labels: Object.keys(sensorList),
    datasets: [
      {
        label: "Water Level (cm)",
        data: Object.values(sensorList).map((s) => s.water_level_cm),
        fill: true,
        backgroundColor: "rgba(33, 150, 243, 0.2)",
        borderColor: "rgba(33, 150, 243, 1)",
        tension: 0.4,
      },
    ],
  };

  const barChartData = {
    labels: Object.keys(sensorList),
    datasets: [
      {
        label: "Water Level (cm)",
        data: Object.values(sensorList).map((s) => s.water_level_cm),
        backgroundColor: Object.values(sensorList).map((s) =>
          s.status === "Full" ? "red" : "green"
        ),
      },
    ],
  };

  return (
    <div style={{ padding: 20 }}>
      <Typography variant="h4" gutterBottom>
        Smart Drainage Dashboard
      </Typography>

      {/* ---- Summary Cards ---- */}
      <Grid container spacing={2} marginBottom={2}>
        <Grid item xs={12} sm={3}>
          <Card style={{ backgroundColor: "#c8e6c9" }}>
            <CardContent>
              <Typography variant="h6">Total Sensors</Typography>
              <Typography variant="h4">
                {Object.keys(sensorList).length}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={3}>
          <Card style={{ backgroundColor: "#ffccbc" }}>
            <CardContent>
              <Typography variant="h6">Active Alerts</Typography>
              <Typography variant="h4">
                {Object.keys(alertsList).length}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={3}>
          <Card style={{ backgroundColor: "#fff9c4" }}>
            <CardContent>
              <Typography variant="h6">Dispatch Tasks</Typography>
              <Typography variant="h4">
                {Object.keys(dispatchList).length}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={3}>
          <Card style={{ backgroundColor: "#b3e5fc" }}>
            <CardContent>
              <Typography variant="h6">Scheduled Cleaning</Typography>
              <Typography variant="h4">
                {Object.keys(schedulerList).length}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* ---- Sensors ---- */}
      <Typography variant="h5" gutterBottom>
        Sensors Status
      </Typography>
      <Grid container spacing={2} marginBottom={4}>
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

      {/* ---- Charts ---- */}
      <Grid container spacing={2} marginBottom={4}>
        <Grid item xs={12} sm={6}>
          <Card style={{ padding: 20 }}>
            <Typography variant="h6" gutterBottom>
              Water Level Trends
            </Typography>
            <Line data={lineChartData} />
          </Card>
        </Grid>
        <Grid item xs={12} sm={6}>
          <Card style={{ padding: 20 }}>
            <Typography variant="h6" gutterBottom>
              Water Levels Bar Chart
            </Typography>
            <Bar data={barChartData} />
          </Card>
        </Grid>
      </Grid>

      {/* ---- Quick Actions ---- */}
      <Typography variant="h5" gutterBottom>
        Quick Actions
      </Typography>
      <Grid container spacing={2}>
        <Grid item xs={12} sm={3}>
          <Button
            variant="contained"
            color="error"
            fullWidth
            onClick={() => (window.location.href = "/alerts")}
          >
            Alerts
          </Button>
        </Grid>
        <Grid item xs={12} sm={3}>
          <Button
            variant="contained"
            color="primary"
            fullWidth
            onClick={() => (window.location.href = "/dispatch")}
          >
            Dispatch
          </Button>
        </Grid>
        <Grid item xs={12} sm={3}>
          <Button
            variant="contained"
            color="secondary"
            fullWidth
            onClick={() => (window.location.href = "/scheduler")}
          >
            Scheduler
          </Button>
        </Grid>
        <Grid item xs={12} sm={3}>
          <Button
            variant="contained"
            color="success"
            fullWidth
            onClick={() => (window.location.href = "/sensor")}
          >
            Sensors
          </Button>
        </Grid>
      </Grid>
    </div>
  );
};

export default Dashboard;
