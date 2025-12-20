import { useState } from "react";

function Admin() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const addProject = async () => {
    await fetch("http://localhost:5000/api/projects", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        description,
        image: "https://via.placeholder.com/300",
      }),
    });

    alert("Project added successfully");
    setName("");
    setDescription("");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Add Project (Admin)</h2>

      <input
        placeholder="Project name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <br /><br />

      <textarea
        placeholder="Project description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <br /><br />

      <button onClick={addProject}>Add Project</button>
    </div>
  );
}

export default Admin;
