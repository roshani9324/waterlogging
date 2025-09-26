import React, { useState, useEffect } from "react";
import { database } from "../../Firebase/firebase"; // your Firebase config
import { ref, onValue, update } from "firebase/database";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Chip,
} from "@mui/material";

const Dispatch = () => {
  const [dispatchTasks, setDispatchTasks] = useState({});
  const [sensors, setSensors] = useState({});

  // Fetch sensors data for reference
  useEffect(() => {
    const sensorRef = ref(database, "sensor_readings");
    onValue(sensorRef, (snapshot) => setSensors(snapshot.val() || {}));
  }, []);

  // Fetch dispatch tasks
  useEffect(() => {
    const dispatchRef = ref(database, "dispatch");
    onValue(dispatchRef, (snapshot) => setDispatchTasks(snapshot.val() || {}));
  }, []);

  // Assign janitor to a task
  const assignTask = (taskId, janitorName) => {
    update(ref(database, `dispatch/${taskId}`), {
      assigned_to: janitorName,
      status: "In Progress",
    });
  };

  // Mark task as completed
  const completeTask = (taskId) => {
    update(ref(database, `dispatch/${taskId}`), {
      status: "Completed",
    });
  };

  // Auto-create dispatch tasks for sensors with overflow
  useEffect(() => {
    Object.entries(sensors).forEach(([id, sensor]) => {
      if (sensor.status === "Full" && !dispatchTasks[id]) {
        update(ref(database, `dispatch/${id}`), {
          task_id: id,
          location_id: sensor.location_id,
          assigned_to: "",
          status: "Pending",
          created_at: new Date().toISOString(),
        });
      }
    });
  }, [sensors, dispatchTasks]);

  return (
    <Box p={3}>
      <Typography variant="h4" mb={2}>
        Dispatch Tasks
      </Typography>

      {Object.keys(dispatchTasks).length === 0 && (
        <Typography>No active dispatch tasks.</Typography>
      )}

      {Object.entries(dispatchTasks).map(([id, task]) => (
        <Card key={id} sx={{ mb: 2 }}>
          <CardContent>
            <Typography variant="h6">{task.location_id}</Typography>
            <Typography>Status: {task.status}</Typography>
            <Typography>
              Assigned To: {task.assigned_to || "Not Assigned"}
            </Typography>
            <Typography>
              Created At: {new Date(task.created_at).toLocaleString()}
            </Typography>

            {task.status === "Pending" && (
              <Button
                variant="contained"
                color="primary"
                sx={{ mt: 1, mr: 1 }}
                onClick={() => assignTask(id, "Janitor A")}
              >
                Assign Janitor A
              </Button>
            )}

            {task.status === "In Progress" && (
              <Button
                variant="contained"
                color="success"
                sx={{ mt: 1 }}
                onClick={() => completeTask(id)}
              >
                Mark Completed
              </Button>
            )}

            <Chip
              label={task.status}
              color={
                task.status === "Completed"
                  ? "success"
                  : task.status === "In Progress"
                  ? "warning"
                  : "error"
              }
              sx={{ ml: 2 }}
            />
          </CardContent>
        </Card>
      ))}
    </Box>
  );
};

export default Dispatch;
