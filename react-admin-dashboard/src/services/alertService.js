// Mock alert data
export const getAlerts = () => {
  return [
    {
      id: 1,
      location: "Sion, Mumbai",
      waterLevel: 70,
      severity: "Warning",
      timestamp: "2025-09-11 14:00",
      resolved: false,
    },
    {
      id: 2,
      location: "Kurla, Mumbai",
      waterLevel: 95,
      severity: "Critical",
      timestamp: "2025-09-11 14:10",
      resolved: false,
    },
    {
      id: 3,
      location: "Andheri, Mumbai",
      waterLevel: 30,
      severity: "Normal",
      timestamp: "2025-09-11 13:50",
      resolved: true,
    },
  ];
};
