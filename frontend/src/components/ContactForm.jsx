import { useState } from "react";

function ContactForm() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    mobile: "",
    city: ""
  });

  const submit = () => {
    alert("Form submitted successfully");
    setForm({ fullName: "", email: "", mobile: "", city: "" });
  };

  return (
    <div>
      <h2>Contact Us</h2>

      <input placeholder="Full Name"
        value={form.fullName}
        onChange={e => setForm({ ...form, fullName: e.target.value })} /><br/>

      <input placeholder="Email"
        value={form.email}
        onChange={e => setForm({ ...form, email: e.target.value })} /><br/>

      <input placeholder="Mobile"
        value={form.mobile}
        onChange={e => setForm({ ...form, mobile: e.target.value })} /><br/>

      <input placeholder="City"
        value={form.city}
        onChange={e => setForm({ ...form, city: e.target.value })} /><br/>

      <button onClick={submit}>Submit</button>
    </div>
  );
}

export default ContactForm;
