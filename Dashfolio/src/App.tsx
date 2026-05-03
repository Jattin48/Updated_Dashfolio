import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Analytics } from '@vercel/analytics/react';
import './App.css';

// Layout
import Layout from "./components/Layout";

// Pages
import Explore from "./pages/Explore";
import Stack from "./pages/Stack";

// Future Pages (Uncomment as you build them)
import Boutique from "./pages/Boutique";
import Projects from "./pages/Projects";
import Services from "./pages/Services";
import About from "./pages/About";
import Feed from "./pages/Feed";
import Thoughts from "./pages/Thoughts";
import Contact from "./pages/Contact";
import AdminLogin from "./pages/AdminLogin"; 
import AdminDashboard from "./pages/AdminDashboard";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* The Layout route acts as a wrapper for all pages inside it */}
        <Route path="/" element={<Layout />}>
          
          {/* Index routes to Explore by default */}
          <Route index element={<Explore />} />
          <Route path="explore" element={<Explore />} />
          <Route path="stack" element={<Stack />} />
          
          {/* Placeholder Routes */}
          <Route path="boutique" element={<Boutique />} />
          <Route path="projects" element={<Projects />} />
          <Route path="services" element={<Services />} />
          <Route path="about" element={<About />} />
          <Route path="feed" element={<Feed />} />
          <Route path="thoughts" element={<Thoughts />} />
          <Route path="contact" element={<Contact />} />
          <Route path="admin" element={<AdminLogin />} />
          <Route path="admin/dashboard" element={<AdminDashboard />} />
          
        </Route>
      </Routes>
      <Analytics />
    </BrowserRouter>
  );
}