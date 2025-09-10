import React, { useEffect, useState } from "react";
import DispatchCard from "../../components/DispatchCard/DispatchCard";
import { getDispatchTasks } from "../../services/dispatchService";

// If you want to use a real map, you can import GoogleMapReact or Leaflet
// import GoogleMapReact from 'google-map-react';

const Dispatch = () => {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const data = getDispatchTasks();
    setTasks(data);
  }, []);

  const handleStartDispatch = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, status: "In Progress" } : task
      )
    );
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>🚚 Dispatch Management</h2>
      <div style={{ display: "flex", flexDirection: "column" }}>
        {tasks.map((task) => (
          <DispatchCard
            key={task.id}
            task={task}
            onStartDispatch={handleStartDispatch}
          />
        ))}
      </div>

      {/* Map placeholder */}
      <div
        style={{
          marginTop: "20px",
          height: "400px",
          border: "1px solid black",
        }}
      >
        <p style={{ textAlign: "center", marginTop: "180px" }}>
          Map will show optimized route here
        </p>
      </div>
    </div>
  );
};

export default Dispatch;
