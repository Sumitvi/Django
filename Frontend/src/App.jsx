import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [pgs, setPgs] = useState([]);

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/pgs/")
      .then((response) => {
        setPgs(response.data);
      })
      .catch((error) => {
        console.error("Error fetching PGs:", error);
      });
  }, []);

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">Available PGs</h1>
      <ul>
        {pgs.map((pg) => (
          <li key={pg.id} className="border p-2 mb-2 rounded">
            <h2 className="font-semibold">{pg.name}</h2>
            <p>Location: {pg.location}</p>
            <p>Price: ₹{pg.price}</p>
            <p>Rooms Available: {pg.available_rooms}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
