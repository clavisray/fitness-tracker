import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useEffect } from "react";
import './App.css'
import Header from './components/Header'
import HomePage from './pages/Homepage/HomePage'
import WorkoutPage from './pages/WorkoutPage'
import LoginPage from './pages/LoginPage'
import AboutPage from './pages/AboutPage'
import Footer from './components/Footer'
import Dashboard from './components/Dashboard'
import UserSettings from './pages/UserSettings'

function App() {

  useEffect(() => {
    const SAVED_MODE = localStorage.getItem("darkMode");

    if(SAVED_MODE === "dark") {

      document.documentElement.classList.add("dark");

    } else if(SAVED_MODE === "light") {

      document.documentElement.classList.remove("dark");

    } else {

      // Jeśli brak w LS sprawdź preferencje
      const PREFERS_DARK = window.matchMedia("(prefers-color-scheme: dark)").matches;

      if(PREFERS_DARK) {

        document.documentElement.classList.add("dark");

      }
    }
  }, []);

  return (
    <BrowserRouter>
      
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/workouts" element={<WorkoutPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/user/settings" element={<UserSettings />} />
        </Routes>
      </main>

      
    </BrowserRouter>
  )
}

export default App