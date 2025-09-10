import { Card, CardContent, Typography, Button } from "@mui/material";

const SchedulerCard = ({ task, onAssignTeam }) => {
  const getColor = (status) => {
    switch (status) {
      case "Completed":
        return "green";
      case "Pending":
        return "orange";
      case "Failed":
        return "red";
      default:
        return "gray";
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
        <Typography variant="h6">
          {task.tier} - {task.alertLocation}
        </Typography>
        <Typography>{task.description}</Typography>
        <Typography>
          Status:{" "}
          <span style={{ color: getColor(task.status) }}>{task.status}</span>
        </Typography>
        {task.tier === "Tier 3" && (
          <Button
            variant="contained"
            onClick={() => onAssignTeam(task.id)}
            style={{ marginTop: "10px" }}
          >
            Assign Team
          </Button>
        )}
        {task.assignedTeam && (
          <Typography>Assigned Team: {task.assignedTeam}</Typography>
        )}
      </CardContent>
    </Card>
  );
};

export default SchedulerCard;
