import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import BrandHub from "./pages/BrandHub";
import ContentIntel from "./pages/ContentIntel";
import LaunchDash from "./pages/LaunchDash";
import Masterclass from "./pages/Masterclass";
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/"           element={<BrandHub />} />
        <Route path="/analyze"    element={<ContentIntel />} />
        <Route path="/zero"       element={<LaunchDash />} />
        <Route path="/masterclass" element={<Masterclass />} />
      </Routes>
    </BrowserRouter>
  );
}
