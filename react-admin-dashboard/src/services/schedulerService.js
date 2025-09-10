// Mock scheduling data for alerts
export const getScheduledTasks = () => {
  return [
    {
      id: 1,
      alertLocation: "Sion, Mumbai",
      tier: "Tier 1",
      description: "Sensor detected high water level",
      status: "Completed",
      assignedTeam: null,
    },
    {
      id: 2,
      alertLocation: "Andheri, Mumbai",
      tier: "Tier 2",
      description: "Call & SMS sent to admin",
      status: "Pending",
      assignedTeam: null,
    },
    {
      id: 3,
      alertLocation: "Kurla, Mumbai",
      tier: "Tier 3",
      description: "Dispatch nearest crew",
      status: "Pending",
      assignedTeam: "Team A",
    },
  ];
};
