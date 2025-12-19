import axios from "axios";
import { useState } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");

  const subscribe = async () => {
    await axios.post("http://localhost:5000/api/newsletter", { email });
    alert("Subscribed successfully");
    setEmail("");
  };

  return (
    <div>
      <h2>Newsletter</h2>
      <input
        placeholder="Enter email"
        value={email}
        onChange={e => setEmail(e.target.value)}
      />
      <button onClick={subscribe}>Subscribe</button>
    </div>
  );
}


