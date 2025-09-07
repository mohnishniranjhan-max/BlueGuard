// App.jsx
import { useState } from "react";

export default function App() {
  const [vesselId, setVesselId] = useState("");
  const [speed, setSpeed] = useState("");
  const [latitude, setLatitude] = useState("");
  const [longitude, setLongitude] = useState("");
  const [result, setResult] = useState(null);

  const handleCheck = async () => {
    const data = { vessel_id: vesselId, speed: parseFloat(speed), latitude: parseFloat(latitude), longitude: parseFloat(longitude) };

    const predictRes = await fetch("http://localhost:8000/predict/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const predictJson = await predictRes.json();

    const zoneRes = await fetch("http://localhost:8000/check-zone/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const zoneJson = await zoneRes.json();

    setResult({ predict: predictJson, zone: zoneJson });
  };

  return (
    <div className="p-6 text-center">
      <h1 className="text-2xl font-bold mb-4">BlueGuard-AI Demo</h1>
      <input placeholder="Vessel ID" value={vesselId} onChange={e => setVesselId(e.target.value)} className="border p-2 m-2" />
      <input placeholder="Speed" value={speed} onChange={e => setSpeed(e.target.value)} className="border p-2 m-2" />
      <input placeholder="Latitude" value={latitude} onChange={e => setLatitude(e.target.value)} className="border p-2 m-2" />
      <input placeholder="Longitude" value={longitude} onChange={e => setLongitude(e.target.value)} className="border p-2 m-2" />
      <button onClick={handleCheck} className="bg-blue-500 text-white px-4 py-2 rounded">Check</button>

      {result && (
        <div className="mt-4 text-left">
          <p><strong>Behavior:</strong> {result.predict.behavior}</p>
          <p><strong>Zone Violation:</strong> {result.zone.zone_violation ? "Yes 🚨" : "No ✅"}</p>
        </div>
      )}
    </div>
  );
}
