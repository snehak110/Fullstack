import axios from "axios";
import { useEffect, useState } from "react";

export default function Projects() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/projects")
      .then(res => setProjects(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div>
      <h2>Our Projects</h2>
      {projects.map(p => (
        <div key={p._id} style={{ border: "1px solid #ccc", margin: "10px" }}>
          <img src={p.image} alt="" width="200" />
          <h3>{p.name}</h3>
          <p>{p.description}</p>
          <button>Read More</button>
        </div>
      ))}
    </div>
  );
}

