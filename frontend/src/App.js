import { BrowserRouter, Routes, Route } from "react-router-dom";
import Admin from "./components/Admin";
import Projects from "./components/Projects";
import Clients from "./components/Clients";
import ContactForm from "./components/ContactForm";
import Newsletter from "./components/Newsletter";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <div>
              <Projects />
              <Clients />
              <ContactForm />
              <Newsletter />
            </div>
          }
        />
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
