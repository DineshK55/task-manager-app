import React from "react";
import { NavLink } from "react-router-dom";
import { CheckSquare, Plus, LayoutGrid, Sun, Moon } from "lucide-react";

export default function Navbar({ isLightTheme, toggleTheme }) {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <NavLink to="/" className="navbar-brand">
          <CheckSquare size={28} className="brand-icon" style={{ strokeWidth: 2.5 }} />
          <span>VeloTask</span>
        </NavLink>

        <nav className="navbar-nav">
          <NavLink 
            to="/" 
            className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
            end
          >
            <LayoutGrid size={18} />
            <span>Dashboard</span>
          </NavLink>
          
          <NavLink 
            to="/create" 
            className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
          >
            <Plus size={18} />
            <span>Create Task</span>
          </NavLink>

          <button 
            onClick={toggleTheme} 
            className="theme-toggle-btn"
            title={isLightTheme ? "Switch to Dark Mode" : "Switch to Light Mode"}
            aria-label="Toggle Theme"
          >
            {isLightTheme ? <Moon size={18} /> : <Sun size={18} />}
          </button>
        </nav>
      </div>
    </header>
  );
}
