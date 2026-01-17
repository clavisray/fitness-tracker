import { Link } from 'react-router-dom'
// import { useState } from 'react'
import "./components.css"

// const [isLogin, setIsLogin] = useState(false);


function Header() {
  return (
    <header className="header">
      <nav className="header-nav">
        <Link to="/">Home</Link>
        <Link to="/workouts">Workouts</Link>
        <Link to="/dashboard">Dashboard</Link>
      </nav>
      <div className='header-center'>
        <h1>Fitness tracker</h1>
      </div>
      <div className="header-buttons">
        <Link to="/login">
          <button className="header-login">Login</button>
        </Link>
        <Link to="/register">
          <button className="header-register">Sign Up</button>
        </Link>
      </div>
    </header>
  )
}
export default Header