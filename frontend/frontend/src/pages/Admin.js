import React, { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:8080/api";

export default function Admin() {
  const [places, setPlaces] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const [price, setPrice] = useState("");

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    axios.get(`${API}/places`).then((res) => setPlaces(res.data));
    axios.get(`${API}/bookings`).then((res) => setBookings(res.data));
  };

  const addPlace = async () => {
    await axios.post(`${API}/places`, { name, description: desc, price });
    loadData();
  };

  return (
    <div>
      <h2>Admin Panel</h2>
      <h3>Add Place</h3>
      <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
      <input placeholder="Description" value={desc} onChange={(e) => setDesc(e.target.value)} />
      <input placeholder="Price" value={price} onChange={(e) => setPrice(e.target.value)} />
      <button onClick={addPlace}>Add</button>

      <h3>Places</h3>
      <ul>
        {places.map((p) => (
          <li key={p.id}>
            {p.name} - ₹{p.price}
          </li>
        ))}
      </ul>

      <h3>Bookings</h3>
      <ul>
        {bookings.map((b) => (
          <li key={b.id}>
            {b.customerName} - {b.place.name} - Paid: {b.paid ? "Yes" : "No"} -{" "}
            {b.validatedAt ? "Validated" : "Not validated"}
          </li>
        ))}
      </ul>
    </div>
  );
}
