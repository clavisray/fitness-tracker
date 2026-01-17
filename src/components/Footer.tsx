import { Link } from 'react-router-dom'
import './components.css'

function Footer() {
    return (
        <div className="footer-root">
            <nav className="footer-nav">
                <Link to="/about">About us</Link>
            </nav>
        </div>
    )
}

export default Footer