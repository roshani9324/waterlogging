// src/components/SensorCard.jsx
import React from "react";
import { Card, CardContent, Typography } from "@mui/material";

const SensorCard = ({ sensor }) => {
  return (
    <Card
      style={{ margin: "10px", minWidth: "200px", backgroundColor: "#e3f2fd" }}
    >
      <CardContent>
        <Typography variant="h6">Sensor: {sensor.name}</Typography>
        <Typography>Location: {sensor.location}</Typography>
        <Typography>Water Level: {sensor.waterLevel} cm</Typography>
        <Typography>Status: {sensor.status}</Typography>
      </CardContent>
    </Card>
  );
};

export default SensorCard;
