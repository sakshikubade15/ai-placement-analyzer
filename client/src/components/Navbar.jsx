// import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="sticky top-0 z-50 backdrop-blur-lg bg-white/60 border-b border-green-200">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        <h1 className="text-2xl font-bold text-emerald-600">
          AI Placement Analyzer
        </h1>

        <div className="hidden md:flex gap-6">
          <a href="#features" className="hover:text-emerald-600">
            Features
          </a>

          <button className="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-xl transition">
            Login
          </button>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;