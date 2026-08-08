import { useEffect, useState } from "react";

function App() {
  const [message, setMessage] = useState("Loading...");

  useEffect(() => {
    fetch("http://localhost:5000")
      .then((res) => res.text())
      .then((data) => setMessage(data))
      .catch(() => setMessage("Backend not connected"));
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
        <h1 className="text-4xl font-bold text-blue-600 mb-4">
          SyncSpace
        </h1>
        <p className="text-gray-600 mb-4">
          Real-Time Workspace & Team Collaboration Platform
        </p>

        <div className="p-4 bg-green-100 text-green-700 rounded-lg font-medium">
          {message}
        </div>
      </div>
    </div>
  );
}

export default App;