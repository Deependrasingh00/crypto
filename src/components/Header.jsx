import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  FaBars,
  FaTimes,
  FaBitcoin,
} from "react-icons/fa";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { to: "/", label: "Home" },
    { to: "/graph", label: "Graph" },
    { to: "/businesses", label: "Businesses" },
    { to: "/developers", label: "Developers" },
  ];

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-[#0B1120]/80 border-b border-white/10">
      <nav className="px-6 lg:px-10 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* LOGO */}
          <Link
            to="/"
            className="flex items-center gap-3 group"
          >
            <div className="w-12 h-12 rounded-2xl bg-cyan-500/20 border border-cyan-400/30 flex items-center justify-center group-hover:scale-105 transition-all duration-300">
              <FaBitcoin className="text-cyan-400 text-2xl" />
            </div>

            <div>
              <h1 className="text-white text-xl font-bold tracking-wide">
                CryptoX
              </h1>

              <p className="text-gray-400 text-xs">
                Future Of Finance
              </p>
            </div>
          </Link>

          {/* DESKTOP NAVIGATION */}
          <div className="hidden lg:flex items-center gap-10">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `relative text-sm font-medium transition-all duration-300 ${
                    isActive
                      ? "text-cyan-400"
                      : "text-gray-300 hover:text-cyan-400"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>

          {/* RIGHT BUTTONS */}
          <div className="hidden lg:flex items-center gap-4">
            <Link
              to="/login"
              className="text-gray-300 hover:text-cyan-400 transition-all duration-300 font-medium"
            >
              Login
            </Link>

            <Link
              to="/signup"
              className="bg-cyan-500 hover:bg-cyan-400 text-white px-6 py-3 rounded-2xl font-semibold transition-all duration-300 shadow-lg shadow-cyan-500/20"
            >
              Get Started
            </Link>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-white text-2xl"
          >
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {/* MOBILE MENU */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ${
            isOpen
              ? "max-h-125 opacity-100 mt-6"
              : "max-h-0 opacity-0"
          }`}
        >
          <div className="bg-white/5 border border-white/10 backdrop-blur-lg rounded-3xl p-6">
            <ul className="flex flex-col gap-5">
              {navItems.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    onClick={() => setIsOpen(false)}
                    className={({ isActive }) =>
                      `block text-base font-medium transition-all duration-300 ${
                        isActive
                          ? "text-cyan-400"
                          : "text-gray-300 hover:text-cyan-400"
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>

            {/* MOBILE BUTTONS */}
            <div className="flex flex-col gap-4 mt-8">
              <Link
                to="/login"
                onClick={() => setIsOpen(false)}
                className="w-full border border-white/10 hover:border-cyan-400 text-center text-gray-300 hover:text-cyan-400 py-3 rounded-2xl transition-all duration-300"
              >
                Login
              </Link>

              <Link
                to="/signup"
                onClick={() => setIsOpen(false)}
                className="w-full bg-cyan-500 hover:bg-cyan-400 text-center text-white py-3 rounded-2xl font-semibold transition-all duration-300"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}