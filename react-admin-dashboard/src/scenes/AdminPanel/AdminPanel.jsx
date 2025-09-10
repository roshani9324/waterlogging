import React, { useState } from "react";
import { Tabs, Tab } from "@mui/material";
import {
  Card,
  CardContent,
  CardHeader,
  Button,
  TextField,
  IconButton,
  Typography,
  Box,
  Divider,
} from "@mui/material";
import { Edit, Delete } from "@mui/icons-material";

export default function AdminPanel() {
  const [tab, setTab] = useState(0);

  // --- Sensors State ---
  const [sensors, setSensors] = useState([
    { id: 1, location: "Andheri", status: "Active" },
    { id: 2, location: "Bandra", status: "Inactive" },
  ]);
  const [newSensor, setNewSensor] = useState({
    location: "",
    status: "Active",
  });

  // --- Users State ---
  const [users, setUsers] = useState([
    { id: 1, name: "Admin1", role: "Admin" },
    { id: 2, name: "Dispatcher1", role: "Dispatcher" },
  ]);
  const [newUser, setNewUser] = useState({ name: "", role: "Dispatcher" });

  // --- Config State ---
  const [threshold, setThreshold] = useState(10);
  const [serviceProvider, setServiceProvider] = useState("Twilio");

  // --- Functions ---
  const addSensor = () => {
    if (newSensor.location.trim() === "") return;
    setSensors([...sensors, { id: Date.now(), ...newSensor }]);
    setNewSensor({ location: "", status: "Active" });
  };

  const deleteSensor = (id) => {
    setSensors(sensors.filter((s) => s.id !== id));
  };

  const addUser = () => {
    if (newUser.name.trim() === "") return;
    setUsers([...users, { id: Date.now(), ...newUser }]);
    setNewUser({ name: "", role: "Dispatcher" });
  };

  const deleteUser = (id) => {
    setUsers(users.filter((u) => u.id !== id));
  };

  const saveConfig = () => {
    alert(
      `Configuration Saved!\nThreshold: ${threshold} cm\nService: ${serviceProvider}`
    );
  };

  return (
    <Box className="p-4">
      <Typography variant="h4" gutterBottom>
        Admin Panel
      </Typography>

      {/* Tabs */}
      <Tabs value={tab} onChange={(e, v) => setTab(v)} sx={{ marginBottom: 2 }}>
        <Tab label="Sensors" />
        <Tab label="Users" />
        <Tab label="Configurations" />
      </Tabs>

      {/* Sensors Tab */}
      {tab === 0 && (
        <Card>
          <CardHeader title="Manage Sensors" />
          <CardContent>
            <Box display="flex" gap={2} mb={2}>
              <TextField
                label="Location"
                value={newSensor.location}
                onChange={(e) =>
                  setNewSensor({ ...newSensor, location: e.target.value })
                }
              />
              <TextField
                label="Status"
                value={newSensor.status}
                onChange={(e) =>
                  setNewSensor({ ...newSensor, status: e.target.value })
                }
              />
              <Button variant="contained" onClick={addSensor}>
                Add Sensor
              </Button>
            </Box>
            <Divider />
            {sensors.map((sensor) => (
              <Box
                key={sensor.id}
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                mt={2}
              >
                <Typography>
                  {sensor.location} - {sensor.status}
                </Typography>
                <IconButton onClick={() => deleteSensor(sensor.id)}>
                  <Delete color="error" />
                </IconButton>
              </Box>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Users Tab */}
      {tab === 1 && (
        <Card>
          <CardHeader title="Manage Users" />
          <CardContent>
            <Box display="flex" gap={2} mb={2}>
              <TextField
                label="Name"
                value={newUser.name}
                onChange={(e) =>
                  setNewUser({ ...newUser, name: e.target.value })
                }
              />
              <TextField
                label="Role"
                value={newUser.role}
                onChange={(e) =>
                  setNewUser({ ...newUser, role: e.target.value })
                }
              />
              <Button variant="contained" onClick={addUser}>
                Add User
              </Button>
            </Box>
            <Divider />
            {users.map((user) => (
              <Box
                key={user.id}
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                mt={2}
              >
                <Typography>
                  {user.name} - {user.role}
                </Typography>
                <IconButton onClick={() => deleteUser(user.id)}>
                  <Delete color="error" />
                </IconButton>
              </Box>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Configurations Tab */}
      {tab === 2 && (
        <Card>
          <CardHeader title="System Configurations" />
          <CardContent>
            <Box display="flex" gap={2} mb={2}>
              <TextField
                type="number"
                label="Threshold (cm)"
                value={threshold}
                onChange={(e) => setThreshold(e.target.value)}
              />
              <TextField
                label="Service Provider"
                value={serviceProvider}
                onChange={(e) => setServiceProvider(e.target.value)}
              />
              <Button variant="contained" color="success" onClick={saveConfig}>
                Save Config
              </Button>
            </Box>
          </CardContent>
        </Card>
      )}
    </Box>
  );
}
