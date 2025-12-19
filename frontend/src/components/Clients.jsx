import axios from "axios";
import { useEffect, useState } from "react";

export default function Clients() {
  const [clients, setClients] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/clients")
      .then(res => setClients(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div>
      <h2>Happy Clients</h2>
      {clients.map(c => (
        <div key={c._id} style={{ border: "1px solid #ccc", margin: "10px" }}>
          <img src={c.image} alt="" width="150" />
          <h3>{c.name}</h3>
          <p>{c.description}</p>
          <p>{c.designation}</p>
        </div>
      ))}
    </div>
  );
}


