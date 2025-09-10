import { Card, CardContent, Typography, Button } from "@mui/material";

const AlertCard = ({ alert, onResolve }) => {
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
    <Card
      style={{
        borderLeft: `5px solid ${getColor(alert.severity)}`,
        margin: "10px",
      }}
    >
      <CardContent>
        <Typography variant="h6">{alert.location}</Typography>
        <Typography>💧 Water Level: {alert.waterLevel} cm</Typography>
        <Typography style={{ color: getColor(alert.severity) }}>
          ⚠️ Severity: {alert.severity}
        </Typography>
        <Typography>🕒 Time: {alert.timestamp}</Typography>
        {!alert.resolved && (
          <Button
            variant="contained"
            color="primary"
            onClick={() => onResolve(alert.id)}
            style={{ marginTop: "10px" }}
          >
            Mark Resolved
          </Button>
        )}
        {alert.resolved && (
          <Typography style={{ color: "green", marginTop: "10px" }}>
            Resolved ✅
          </Typography>
        )}
      </CardContent>
    </Card>
  );
};

export default AlertCard;
