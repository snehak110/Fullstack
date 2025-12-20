import { useEffect, useState } from "react";

function Home() {
  const [projects, setProjects] = useState([]);
  const [clients, setClients] = useState([]);

  const [contact, setContact] = useState({
    name: "", email: "", mobile: "", city: ""
  });

  const [newsletter, setNewsletter] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/api/projects")
      .then(res => res.json())
      .then(data => setProjects(data));

    fetch("http://localhost:5000/api/clients")
      .then(res => res.json())
      .then(data => setClients(data));
  }, []);

  const submitContact = () => {
    fetch("http://localhost:5000/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(contact)
    });
    alert("Submitted");
  };

  const subscribe = () => {
    fetch("http://localhost:5000/api/newsletter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: newsletter })
    });
    alert("Subscribed");
  };

  return (
    <>
      {/* HERO */}
      <div className="hero">
        <div className="hero-left">
          <h1>Consultation, Design & Marketing</h1>
          <p>We help businesses grow with modern solutions and expert strategies.</p>
        </div>

        <div className="hero-form">
          <h3>Get a Free Consultation</h3>
          <input placeholder="Full Name" onChange={e => setContact({ ...contact, name: e.target.value })} />
          <input placeholder="Email" onChange={e => setContact({ ...contact, email: e.target.value })} />
          <input placeholder="Mobile" onChange={e => setContact({ ...contact, mobile: e.target.value })} />
          <input placeholder="City" onChange={e => setContact({ ...contact, city: e.target.value })} />
          <button onClick={submitContact}>Get Quick Quote</button>
        </div>
      </div>

      {/* PROJECTS */}
      <div className="section">
        <h2>Our Projects</h2>
        <div className="card-grid">
          {projects.map((p, i) => (
            <div className="card" key={i}>
              <img src={p.image} />
              <h3>{p.name}</h3>
              <p>{p.description}</p>
              <button>Read More</button>
            </div>
          ))}
        </div>
      </div>

      {/* CLIENTS */}
      <div className="section">
        <h2>Happy Clients</h2>
        <div className="card-grid">
          {clients.map((c, i) => (
            <div className="card" key={i} style={{ textAlign: "center" }}>
              <img src={c.image} className="client-img" />
              <p>{c.description}</p>
              <h4>{c.name}</h4>
              <small>{c.designation}</small>
            </div>
          ))}
        </div>
      </div>

      {/* NEWSLETTER */}
      <div className="newsletter">
        <h2>Subscribe to our Newsletter</h2>
        <input placeholder="Enter your email" onChange={e => setNewsletter(e.target.value)} />
        <button onClick={subscribe}>Subscribe</button>
      </div>
    </>
  );
}

export default Home;
