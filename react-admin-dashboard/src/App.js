import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Topbar from "./scenes/global/Topbar";
import Sidebar from "./scenes/global/Sidebar";
import Dashboard from "./scenes/dashboard/dashboard.jsx";
import AdminPanel from "./scenes/AdminPanel/AdminPanel.jsx";
import Bar from "./scenes/bar";
import Sensor from "./scenes/Sensor/Sensor";
import Line from "./scenes/line";
import Pie from "./scenes/pie";
import FAQ from "./scenes/faq";
import Geography from "./scenes/geography";
import { CssBaseline, ThemeProvider } from "@mui/material";
import { ColorModeContext, useMode } from "./theme";
import Alerts from "./scenes/Alerts/Alerts";
import Scheduler from "./scenes/Scheduler/Scheduler";
import Dispatch from "./scenes/Dispatch/Dispatch.jsx";
import Reports from "./scenes/Reports/Reports";
import Prediction from "./scenes/Prediction/Prediction";
import Weather from "./scenes/Weather/Weather";
// in src/index.js or App.js
import "leaflet/dist/leaflet.css";


function App() {
  const [theme, colorMode] = useMode();
  const [isSidebar, setIsSidebar] = useState(true);

  return (
    <ColorModeContext.Provider value={colorMode}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <div className="app">
          <Sidebar isSidebar={isSidebar} />
          <main className="content">
            <Topbar setIsSidebar={setIsSidebar} />
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/adminPanel" element={<AdminPanel/>} />
              <Route path="/scheduler" element={<Scheduler/>} />
              <Route path="/sensor" element={<Sensor />} />
              <Route path="/alerts" element={<Alerts />} />
              <Route path="/dispatch" element={<Dispatch/>} />
              <Route path="/reports" element={<Reports/>} />
              <Route path="/prediction" element={<Prediction/>} />
              <Route path="/weather" element={<Weather />} />

              <Route path="/bar" element={<Bar />} />
              <Route path="/pie" element={<Pie />} />
              <Route path="/line" element={<Line />} />
              <Route path="/faq" element={<FAQ />} />
              <Route path="/geography" element={<Geography />} />
            </Routes>
          </main>
        </div>
      </ThemeProvider>
    </ColorModeContext.Provider>
  );
}

export default App;
