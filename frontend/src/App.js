import "./App.css";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import Clients from "./components/Clients";
import ContactForm from "./components/ContactForm";
import Newsletter from "./components/Newsletter";
import { useEffect, useState } from "react";

function App() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/api/message")
      .then((res) => res.json())
      .then((data) => setMessage(data.message))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div>
      <Navbar />

      <h1 className="center">Full Stack Project</h1>
      <p className="center">Message from Backend:</p>
      <pre className="center">{message}</pre>

      <Projects />
      <Clients />
      <ContactForm />
      <Newsletter />
    </div>
  );
}

export default App;
