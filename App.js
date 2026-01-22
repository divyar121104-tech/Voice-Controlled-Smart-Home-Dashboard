// import logo from './logo.svg';
// import './App.css';

// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header>
//     </div>
//   );
// }

// export default App;



import React, { useEffect, useState } from "react";
import Dashboard from "./components/Dashboard";
import VoiceControl from "./components/VoiceControl";

/*
  Simple version: devices are stored locally (in state and localStorage).
  No backend required.
*/

const SAMPLE_DEVICES = [
  { id: "d1", name: "Living Room Light", type: "light", state: "off", value: 70, updatedAt: Date.now() },
  { id: "d2", name: "Bedroom Light", type: "light", state: "on", value: 40, updatedAt: Date.now() },
  { id: "d3", name: "Hall Thermostat", type: "thermostat", state: "on", value: 22, updatedAt: Date.now() },
  { id: "d4", name: "Front Door Camera", type: "camera", state: "on", value: "idle", updatedAt: Date.now() }
];

const STORAGE_KEY = "voice_smarthome_devices_v1";

function loadDevices() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return SAMPLE_DEVICES;
    const parsed = JSON.parse(raw);
    // If parsed is empty, fallback to sample
    return Array.isArray(parsed) && parsed.length ? parsed : SAMPLE_DEVICES;
  } catch (e) {
    return SAMPLE_DEVICES;
  }
}

function saveDevices(devices) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(devices));
  } catch (e) {
    // ignore
  }
}

function App() {
  const [devices, setDevices] = useState(loadDevices());
  const [loading] = useState(false);

  useEffect(() => {
    saveDevices(devices);
  }, [devices]);

  // update a device (state or value)
  const updateDevice = (id, patch) => {
    setDevices(prev => {
      const next = prev.map(d => d.id === id ? { ...d, ...patch, updatedAt: Date.now() } : d);
      return next;
    });
  };

  // simple helper used by components
  const onDeviceUpdate = (updated) => {
    setDevices(prev => prev.map(d => d.id === updated.id ? updated : d));
  };

  return (
    <div className="container py-4">
      <header className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="h4 m-0">Voice-Controlled Smart Home (Simple)</h1>
        <VoiceControl devices={devices} onDeviceUpdate={onDeviceUpdate} updateDevice={updateDevice} />
      </header>

      <main>
        {loading ? (
          <div className="text-center py-5">Loading…</div>
        ) : (
          <Dashboard devices={devices} updateDevice={updateDevice} />
        )}
      </main>
    </div>
  );
}

export default App;
