import React, { useEffect, useState } from "react";
import { getPredictions } from "../../services/predictionService";
import { Card, CardContent, Typography, LinearProgress } from "@mui/material";

const Prediction = () => {
  const [predictions, setPredictions] = useState([]);

  useEffect(() => {
    const data = getPredictions();
    setPredictions(data);
  }, []);

  const getColor = (severity) => {
    switch (severity) {
      case "Normal":
        return "green";
      case "Warning":
        return "orange";
      case "Critical":
        return "red";
      default:
        return "gray";
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>🔮 Water Logging Predictions with Solutions</h2>
      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {predictions.map((p) => (
          <Card
            key={p.location}
            style={{
              margin: "10px",
              minWidth: "220px",
              borderLeft: `5px solid ${getColor(p.severity)}`,
            }}
          >
            <CardContent>
              <Typography variant="h6">{p.location}</Typography>
              <Typography>
                Predicted Water Level: {p.predictedWaterLevel} cm
              </Typography>
              <Typography>
                Probability: {(p.probability * 100).toFixed(0)}%
              </Typography>
              <LinearProgress
                variant="determinate"
                value={p.probability * 100}
                style={{ marginTop: "10px" }}
              />
              <Typography
                style={{ color: getColor(p.severity), marginTop: "5px" }}
              >
                Severity: {p.severity}
              </Typography>
              <Typography
                variant="body2"
                style={{ marginTop: "10px", fontStyle: "italic" }}
              >
                💡 Recommended Action: {p.solution}
              </Typography>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Prediction;
