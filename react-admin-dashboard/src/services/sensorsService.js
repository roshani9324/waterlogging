// Named export
export const getSensors = () => {
  return [
    {
      id: 1,
      name: "Sensor 1",
      location: "Andheri, Mumbai",
      waterLevel: 25,
      status: "Normal",
      coords: [19.119, 72.846],
    },
    {
      id: 2,
      name: "Sensor 2",
      location: "Sion, Mumbai",
      waterLevel: 60,
      status: "Warning",
      coords: [19.063, 72.888],
    },
    {
      id: 3,
      name: "Sensor 3",
      location: "Kurla, Mumbai",
      waterLevel: 95,
      status: "Critical",
      coords: [19.072, 72.897],
    },
  ];
};
