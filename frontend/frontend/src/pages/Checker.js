import React, { useState } from "react";
import axios from "axios";

const API = "http://localhost:8080/api";

export default function Checker() {
  const [token, setToken] = useState("");
  const [result, setResult] = useState(null);

  const validate = async () => {
    const res = await axios.post(`${API}/bookings/validate?token=${token}`);
    setResult(res.data);
  };

  return (
    <div>
      <h2>Checker App</h2>
      <input placeholder="Paste Token" value={token} onChange={(e) => setToken(e.target.value)} />
      <button onClick={validate}>Validate</button>
      {result && <pre>{JSON.stringify(result, null, 2)}</pre>}
    </div>
  );
}
