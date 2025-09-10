// Simulate live sensor and dispatch data
export const getReportData = () => {
  return {
    sensors: [
      { location: "Sion", avgWaterLevel: 50, alerts: 5, criticalAlerts: 2 },
      { location: "Kurla", avgWaterLevel: 80, alerts: 8, criticalAlerts: 5 },
      { location: "Andheri", avgWaterLevel: 30, alerts: 2, criticalAlerts: 0 },
    ],
    dispatches: [
      { team: "Team A", completed: 5, pending: 1 },
      { team: "Team B", completed: 3, pending: 2 },
    ],
  };
};
