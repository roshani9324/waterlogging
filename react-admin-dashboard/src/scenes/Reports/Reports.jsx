import React, { useEffect, useState } from "react";
import ReportCard from "../../components/Report/Report";
import { Bar } from "react-chartjs-2";
import { jsPDF } from "jspdf";
import "chart.js/auto";
import { database } from "../../Firebase/firebase"; // Firebase setup
import { ref, onValue } from "firebase/database";

const Reports = () => {
  const [report, setReport] = useState(null);

  useEffect(() => {
    // Fetch sensors data
    const sensorsRef = ref(database, "sensor_readings");
    onValue(sensorsRef, (snapshot) => {
      const sensorsData = snapshot.val() || null;

      // Fetch dispatch data
      const dispatchRef = ref(database, "dispatch");
      onValue(dispatchRef, (snapshot2) => {
        const dispatchData = snapshot2.val() || null;

        // Prepare report structure
        const sensors = sensorsData
          ? Object.values(sensorsData).map((s) => ({
              location: s.location_id,
              avgWaterLevel: s.water_level_cm,
              alerts: s.status === "Full" ? 1 : 0,
              criticalAlerts: s.status === "Full" ? 1 : 0,
            }))
          : [
              {
                location: "ESP1",
                avgWaterLevel: 0,
                alerts: 0,
                criticalAlerts: 0,
              },
              {
                location: "ESP2",
                avgWaterLevel: 0,
                alerts: 0,
                criticalAlerts: 0,
              },
              {
                location: "ESP3",
                avgWaterLevel: 0,
                alerts: 0,
                criticalAlerts: 0,
              },
            ];

        const dispatches = dispatchData
          ? Object.values(dispatchData).map((d) => ({
              team: d.team || "Team 1",
              completed: d.completed || 0,
              pending: d.pending || 0,
            }))
          : [{ team: "Team 1", completed: 0, pending: 0 }];

        setReport({ sensors, dispatches });
      });
    });
  }, []);

  const downloadPDF = () => {
    if (!report) return;
    const doc = new jsPDF();
    doc.text("Urban Water Logging Report", 20, 20);
    doc.text(JSON.stringify(report, null, 2), 20, 30);
    doc.save("WaterLoggingReport.pdf");
  };

  if (!report) return <p>Loading report...</p>;

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: "top" },
    },
  };

  const sensorChartData = {
    labels: report.sensors.map((s) => s.location),
    datasets: [
      {
        label: "Avg Water Level (cm)",
        data: report.sensors.map((s) => s.avgWaterLevel),
        backgroundColor: "rgba(54, 162, 235, 0.6)",
      },
      {
        label: "Critical Alerts",
        data: report.sensors.map((s) => s.criticalAlerts),
        backgroundColor: "rgba(255, 99, 132, 0.6)",
      },
    ],
  };

  const dispatchChartData = {
    labels: report.dispatches.map((d) => d.team),
    datasets: [
      {
        label: "Completed",
        data: report.dispatches.map((d) => d.completed),
        backgroundColor: "rgba(75, 192, 192, 0.6)",
      },
      {
        label: "Pending",
        data: report.dispatches.map((d) => d.pending),
        backgroundColor: "rgba(255, 206, 86, 0.6)",
      },
    ],
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>📊 Integrated Project Report</h2>

      {/* Summary Cards */}
      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {report.sensors.map((s) => (
          <ReportCard
            key={s.location}
            title={`Sensor: ${s.location}`}
            value={`${s.avgWaterLevel} cm`}
            extra={s.alerts > 0 ? (s.criticalAlerts / s.alerts) * 100 : 0}
          />
        ))}
        {report.dispatches.map((d) => (
          <ReportCard
            key={d.team}
            title={`Team: ${d.team}`}
            value={`Completed: ${d.completed}`}
            extra={
              d.completed + d.pending > 0
                ? (d.completed / (d.completed + d.pending)) * 100
                : 0
            }
          />
        ))}
      </div>

      {/* Charts */}
      <div style={{ marginTop: "20px", height: "300px" }}>
        <h3>Water Level & Critical Alerts</h3>
        <Bar data={sensorChartData} options={chartOptions} />
      </div>

      <div style={{ marginTop: "20px", height: "300px" }}>
        <h3>Dispatch Completion</h3>
        <Bar data={dispatchChartData} options={chartOptions} />
      </div>

      <button
        onClick={downloadPDF}
        style={{ marginTop: "20px", padding: "10px 20px", cursor: "pointer" }}
      >
        Download PDF
      </button>
    </div>
  );
};

export default Reports;
