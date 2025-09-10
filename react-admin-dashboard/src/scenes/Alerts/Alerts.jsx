import React, { useEffect, useState } from "react";
import AlertCard from "../../components/AlertCard/AlertCard";
import { getAlerts } from "../../services/alertService";

const Alerts = () => {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    const data = getAlerts();
    setAlerts(data);
  }, []);

  const handleResolve = (id) => {
    setAlerts(
      alerts.map((alert) =>
        alert.id === id ? { ...alert, resolved: true } : alert
      )
    );
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>🚨 Active Alerts</h2>
      <div style={{ display: "flex", flexDirection: "column" }}>
        {alerts.map((alert) => (
          <AlertCard key={alert.id} alert={alert} onResolve={handleResolve} />
        ))}
      </div>
    </div>
  );
};

export default Alerts;
