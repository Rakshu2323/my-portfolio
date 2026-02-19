import { BrowserRouter, Routes, Route } from "react-router-dom";
import SideMenu from "./components/SideMenu";

import Home from "./pages/Home";
import Skills from "./pages/Skills";
import Internship from "./pages/Internship";
import Projects from "./pages/Projects";
import Education from "./pages/Education";
import Achievements from "./pages/Achievements";
import Contact from "./pages/Contact";

function App() {
  return (
    <BrowserRouter>
      <SideMenu />
      <Routes>
        <Route path="/" element={<Home />} />        
        <Route path="/skills" element={<Skills />} />
        <Route path="/internship" element={<Internship />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/education" element={<Education />} />  
        <Route path="/achievements" element={<Achievements />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;


