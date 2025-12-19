import Projects from "../components/Projects";
import Clients from "../components/Clients";
import ContactForm from "../components/ContactForm";
import Newsletter from "../components/Newsletter";

export default function Home() {
  return (
    <div>
      <h1>Full Stack Project</h1>

      <Projects />
      <Clients />
      <ContactForm />
      <Newsletter />
    </div>
  );
}

