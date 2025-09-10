// Mock dispatch tasks
export const getDispatchTasks = () => {
  return [
    {
      id: 1,
      location: "Sion, Mumbai",
      waterLevel: 70,
      assignedTeam: "Team A",
      status: "In Progress",
      route: [
        [19.076, 72.8777], // Start: office
        [19.063, 72.888], // Alert location
      ],
    },
    {
      id: 2,
      location: "Kurla, Mumbai",
      waterLevel: 95,
      assignedTeam: "Team B",
      status: "Pending",
      route: [
        [19.076, 72.8777],
        [19.072, 72.897],
      ],
    },
  ];
};
