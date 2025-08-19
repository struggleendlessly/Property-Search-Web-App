import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css'; // Assuming you have a CSS file for header styles

const Header: React.FC = () => {
  return (
    <header className="App-header">
      <h1>Property Search</h1>
      <nav>
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/search">Search Properties</Link>
          </li>
          <li>
            <Link to="/add">Add Property</Link>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;