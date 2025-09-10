import React, { useState, useEffect } from "react";
import SchedulerCard from "../../components/SchedulerCard/SchedulerCard";
import { getScheduledTasks } from "../../services/schedulerService";

const Scheduler = () => {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const data = getScheduledTasks(); // Fetch mock scheduler data
    setTasks(data);
  }, []);

  const handleAssignTeam = (taskId) => {
    setTasks(
      tasks.map((task) =>
        task.id === taskId
          ? { ...task, assignedTeam: "Team B", status: "Completed" }
          : task
      )
    );
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>🗓️ Multi-Tier Scheduler</h2>
      <div style={{ display: "flex", flexDirection: "column" }}>
        {tasks.map((task) => (
          <SchedulerCard
            key={task.id}
            task={task}
            onAssignTeam={handleAssignTeam}
          />
        ))}
      </div>
    </div>
  );
};

export default Scheduler;
