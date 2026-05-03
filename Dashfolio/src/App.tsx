// App.tsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import './App.css';

// Layout & Landing
import Layout from "./components/Layout";
import Landing from "./pages/Landing";

// Dashboard Pages
import Explore from "./pages/Explore";
import Projects from "./pages/Projects";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Feed from "./pages/Feed";
import Boutique from "./pages/Boutique";
import Services from "./pages/Services";
import Stack from "./pages/Stack";

// Admin System
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* The Front Door: Standalone Marketing Landing Page */}
        <Route path="/" element={<Landing />} />

        {/* The Dashboard: Wrapped in your Sidebar Layout */}
        <Route element={<Layout />}>
          <Route path="/explore" element={<Explore />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/feed" element={<Feed />} />
          <Route path="/boutique" element={<Boutique />} />
          <Route path="/services" element={<Services />} />
          <Route path="/stack" element={<Stack />} />
          {/* Note: You might want a dedicated /thoughts page later! */}
        </Route>

        {/* Admin System: Standalone pages (no sidebar) */}
        <Route path="/admin" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        
      </Routes>
    </BrowserRouter>
  );
}

export default App;