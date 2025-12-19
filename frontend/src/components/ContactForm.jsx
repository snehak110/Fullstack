import axios from "axios";
import { useState } from "react";

export default function ContactForm() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    mobile: "",
    city: "",
  });

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submitForm = async () => {
    await axios.post("http://localhost:5000/api/contact", form);
    alert("Contact form submitted");
    setForm({ fullName: "", email: "", mobile: "", city: "" });
  };

  return (
    <div>
      <h2>Contact Us</h2>
      <input name="fullName" placeholder="Full Name" value={form.fullName} onChange={handleChange} /><br />
      <input name="email" placeholder="Email" value={form.email} onChange={handleChange} /><br />
      <input name="mobile" placeholder="Mobile" value={form.mobile} onChange={handleChange} /><br />
      <input name="city" placeholder="City" value={form.city} onChange={handleChange} /><br />
      <button onClick={submitForm}>Submit</button>
    </div>
  );
}


