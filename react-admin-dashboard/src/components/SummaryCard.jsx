import React from "react";
import { Card, CardContent, Typography, Box } from "@mui/material";

export default function SummaryCard({title, value, hint}) {
  return (
    <Card sx={{ borderRadius: 2 }}>
      <CardContent>
        <Typography variant="subtitle2" color="text.secondary">{title}</Typography>
        <Box display="flex" alignItems="center" justifyContent="space-between" mt={1}>
          <Typography variant="h5" fontWeight="700">{value}</Typography>
          {hint && <Typography variant="caption" color="text.secondary">{hint}</Typography>}
        </Box>
      </CardContent>
    </Card>
  );
}
