import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <nav className="bg-white border-b border-gray-200 shadow-md fixed w-full top-0 left-0 z-50">
      <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
        <div className="flex items-center space-x-3">
          <Link to="/" className="text-xl font-bold text-gray-900">
            My Movies
          </Link>
        </div>
        <button
          onClick={toggleMenu}
          className="md:hidden text-gray-700 p-2 cursor-pointer"
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>

        <div className="hidden md:flex items-center space-x-6">
          <Link to="/" className="text-gray-700 font-bold hover:text-blue-500">
            Home
          </Link>
          <Link
            to="/allmovies"
            className="text-gray-700 font-bold hover:text-blue-500"
          >
            All Movies
          </Link>
          <Link
            to="/genres"
            className="text-gray-700 font-bold hover:text-blue-500"
          >
            Genres
          </Link>
        </div>
      </div>

      {menuOpen && (
        <div className="fixed top-16 right-4 w-[80%] max-w-xs bg-white shadow-md rounded-lg p-4 z-50">
          <ul className="flex flex-col gap-3">
            <li>
              <Link to="/" className="text-gray-700">
                Home
              </Link>
            </li>
            <li>
              <Link to="/allmovies" className="text-gray-700">
                All Movies
              </Link>
            </li>
            <li>
              <Link to="/genres" className="text-gray-700">
                Genres
              </Link>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}
