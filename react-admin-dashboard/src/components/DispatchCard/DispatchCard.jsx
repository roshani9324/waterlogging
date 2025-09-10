import { Card, CardContent, Typography, Button } from "@mui/material";

const DispatchCard = ({ task, onStartDispatch }) => {
  const getColor = (status) => {
    switch (status) {
      case "In Progress":
        return "orange";
      case "Completed":
        return "green";
      case "Pending":
        return "gray";
      default:
        return "blue";
    }
  };

  return (
    <Card
      style={{
        borderLeft: `5px solid ${getColor(task.status)}`,
        margin: "10px",
      }}
    >
      <CardContent>
        <Typography variant="h6">{task.location}</Typography>
        <Typography>💧 Water Level: {task.waterLevel} cm</Typography>
        <Typography>👷 Assigned Team: {task.assignedTeam}</Typography>
        <Typography style={{ color: getColor(task.status) }}>
          Status: {task.status}
        </Typography>
        <Button
          variant="contained"
          onClick={() => onStartDispatch(task.id)}
          style={{ marginTop: "10px" }}
        >
          Start Dispatch
        </Button>
      </CardContent>
    </Card>
  );
};

export default DispatchCard;
