// src/pages/Scheduler.jsx
import React, { useEffect, useState } from "react";
import { database } from "../../Firebase/firebase";
import { ref, onValue, push } from "firebase/database";
import {
  Grid,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
} from "@mui/material";

const Scheduler = () => {
  const [tasks, setTasks] = useState({});
  const [location, setLocation] = useState("");
  const [date, setDate] = useState("");
  const [team, setTeam] = useState("");

  useEffect(() => {
    const schedulerRef = ref(database, "scheduler");
    onValue(schedulerRef, (snapshot) => {
      setTasks(snapshot.val() || {});
    });
  }, []);

  const addTask = () => {
    if (!location || !date || !team) return alert("Fill all fields!");
    const schedulerRef = ref(database, "scheduler");
    push(schedulerRef, { location, date, assignedTo: team });
    setLocation("");
    setDate("");
    setTeam("");
  };

  const taskList = Object.keys(tasks).length
    ? tasks
    : { None: { location: "No Tasks", date: "-", assignedTo: "-" } };

  return (
    <div style={{ padding: 20 }}>
      <Typography variant="h4" gutterBottom>
        Cleaning Scheduler
      </Typography>
      <Grid container spacing={2} marginBottom={2}>
        <Grid item>
          <TextField
            label="Location ID"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
        </Grid>
        <Grid item>
          <TextField
            type="date"
            label="Date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            InputLabelProps={{ shrink: true }}
          />
        </Grid>
        <Grid item>
          <TextField
            label="Team"
            value={team}
            onChange={(e) => setTeam(e.target.value)}
          />
        </Grid>
        <Grid item>
          <Button variant="contained" color="primary" onClick={addTask}>
            Add Task
          </Button>
        </Grid>
      </Grid>
      <Grid container spacing={2}>
        {Object.entries(taskList).map(([id, task]) => (
          <Grid item xs={12} sm={4} key={id}>
            <Card style={{ backgroundColor: "#b3e5fc" }}>
              <CardContent>
                <Typography>Location: {task.location}</Typography>
                <Typography>Date: {task.date}</Typography>
                <Typography>Team: {task.assignedTo}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </div>
  );
};

export default Scheduler;
