// Mock prediction with recommended solution
export const getPredictions = () => {
  return [
    {
      location: "Sion",
      predictedWaterLevel: 65,
      probability: 0.7,
      severity: "Warning",
      solution: "Deploy sandbags and alert local team for monitoring.",
    },
    {
      location: "Kurla",
      predictedWaterLevel: 100,
      probability: 0.95,
      severity: "Critical",
      solution:
        "Immediate evacuation & deploy water pumps with emergency response team.",
    },
    {
      location: "Andheri",
      predictedWaterLevel: 35,
      probability: 0.3,
      severity: "Normal",
      solution: "Monitor and maintain drainage; no immediate action required.",
    },
  ];
};
