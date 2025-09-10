import {
  Card,
  CardContent,
  Typography,
  LinearProgress,
  Box,
} from "@mui/material";

const Report = ({ title, value, extra }) => {
  return (
    <Card style={{ margin: "10px", padding: "15px", minWidth: "200px" }}>
      <CardContent>
        <Typography variant="h6">{title}</Typography>
        <Typography variant="h4" style={{ margin: "10px 0" }}>
          {value}
        </Typography>
        {extra && (
          <Box>
            <LinearProgress variant="determinate" value={extra} />
            <Typography variant="body2" color="textSecondary">
              {extra}%
            </Typography>
          </Box>
        )}
      </CardContent>
    </Card>
  );
};

export default Report;
