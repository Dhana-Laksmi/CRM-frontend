// src/components/Navbar.jsx
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="w-full bg-indigo-600 text-white shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        {/* Logo / Brand */}
        <h1 className="text-2xl font-bold tracking-wide">CRM</h1>

        {/* Nav Links */}
        <div className="flex gap-6">
          <Link to="/" className="hover:text-gray-200 transition">Home</Link>
          <Link to="/customers" className="hover:text-gray-200 transition">Customers</Link>
          <Link to="/about" className="hover:text-gray-200 transition">About</Link>
        </div>
      </div>
    </nav>
  );
}
