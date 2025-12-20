import { useState } from "react";

function Newsletter() {
  const [email, setEmail] = useState("");

  const subscribe = () => {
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

export default Newsletter;
