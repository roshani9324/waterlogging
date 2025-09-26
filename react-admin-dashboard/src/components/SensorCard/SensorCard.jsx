import React from "react";
import { Card, CardContent, Typography, Box, LinearProgress } from "@mui/material";

export default function SensorCard({sensor}) {
  const percent = Math.min(100, Math.round((sensor.water_level_cm / sensor.depth_cm) * 100));
  const color = percent >= 90 ? "error.main" : percent >= 60 ? "warning.main" : "success.main";

  return (
    <Card sx={{ borderRadius: 2 }}>
      <CardContent>
        <Typography variant="subtitle2">{sensor.location_id}</Typography>
        <Typography variant="h6" mt={1}>{sensor.label || sensor.location}</Typography>
        <Typography variant="body2" color="text.secondary">Level: {sensor.water_level_cm} cm</Typography>
        <Typography variant="body2" color="text.secondary">Depth: {sensor.depth_cm} cm</Typography>
        <Box mt={2}>
          <LinearProgress variant="determinate" value={percent} sx={{ height: 10, borderRadius: 2, bgcolor: '#eee', '& .MuiLinearProgress-bar': { bgcolor: color }}} />
          <Typography variant="caption" color="text.secondary">{percent}%</Typography>
        </Box>
      </CardContent>
    </Card>
  );
}
