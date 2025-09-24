import React, { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:8080/api";

export default function Customer() {
  const [places, setPlaces] = useState([]);
  const [selected, setSelected] = useState(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [qr, setQr] = useState(null);

  useEffect(() => {
    axios.get(`${API}/places`).then((res) => setPlaces(res.data));
  }, []);

  const book = async () => {
    const res = await axios.post(
      `${API}/bookings?placeId=${selected.id}&customerName=${name}&customerEmail=${email}`
    );
    setQr(res.data.qrImage);
  };

  return (
  <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 p-6">
    <div className="max-w-md mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6 text-center">
        <h2 className="text-2xl font-bold text-white mb-2">Customer App</h2>
      </div>

      {/* Form Content */}
      <div className="p-6 space-y-6">
        <select 
          onChange={(e) => setSelected(JSON.parse(e.target.value))}
          className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200 bg-white shadow-sm text-gray-700"
        >
          <option>Select place</option>
          {places.map((p) => (
            <option key={p.id} value={JSON.stringify(p)}>
              {p.name} - ₹{p.price}
            </option>
          ))}
        </select>
        
        <input 
          placeholder="Name" 
          value={name} 
          onChange={(e) => setName(e.target.value)}
          className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200 bg-white shadow-sm"
        />
        
        <input 
          placeholder="Email" 
          value={email} 
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200 bg-white shadow-sm"
        />
        
        <button 
          onClick={book}
          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 px-6 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-200"
        >
          Book & Pay
        </button>
        
        {qr && (
          <div className="mt-8 text-center p-6 bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl border-2 border-green-200">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Your Ticket QR:</h3>
            <div className="inline-block p-4 bg-white rounded-2xl shadow-lg">
              <img 
                src={`data:image/png;base64,${qr}`} 
                alt="QR" 
                className="w-48 h-48 mx-auto rounded-lg"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  </div>
);
}
