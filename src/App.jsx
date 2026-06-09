import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import CreateTask from "./pages/CreateTask";
import EditTask from "./pages/EditTask";
import DeleteTask from "./pages/DeleteTask";

export default function App() {
  // Read theme preference from localStorage or default to dark (isLightTheme = false)
  const [isLightTheme, setIsLightTheme] = useState(() => {
    const saved = localStorage.getItem("velotask_light_theme");
    return saved === "true";
  });

  // Apply light-theme class to body
  useEffect(() => {
    if (isLightTheme) {
      document.body.classList.add("light-theme");
    } else {
      document.body.classList.remove("light-theme");
    }
    localStorage.setItem("velotask_light_theme", String(isLightTheme));
  }, [isLightTheme]);

  const toggleTheme = () => {
    setIsLightTheme((prev) => !prev);
  };

  return (
    <BrowserRouter>
      <div className="app-wrapper">
        <Navbar isLightTheme={isLightTheme} toggleTheme={toggleTheme} />
        
        <main className="app-container">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/create" element={<CreateTask />} />
            <Route path="/edit/:id" element={<EditTask />} />
            <Route path="/delete/:id" element={<DeleteTask />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
