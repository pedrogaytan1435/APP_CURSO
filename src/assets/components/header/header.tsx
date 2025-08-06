import React from "react";
import { Link } from "react-router-dom";
import './header.css';
import viteLogo from '/vite.svg'

const Header: React.FC = () => {
    return(
        <header className="header">
            <div className="container">
                <div className="logo">
                    <img src={viteLogo} alt="logo" />
                </div>
                <nav className="nav">
                    <Link to="/" className="link">Home</Link>
                    <Link to="/pokedex" className="link">Pokedex</Link>
                    <Link to="/about" className="link">About</Link>
                </nav>
            </div>    
        </header>
    );
};

export default Header;