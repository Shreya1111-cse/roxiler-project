import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Header = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="container-fluid">
      <ul>
        <li>
          <Link to="/dashboard">
            <strong>Store Rater</strong>
          </Link>
        </li>
      </ul>
      <ul>
        {user && (
          <>
            <li>
              <Link to="/profile">Profile</Link>
            </li>
            <li>
              <a href="/login" onClick={logout}>Logout</a>
            </li>
          </>
        )}
      </ul>
    </nav>
  );
};

export default Header;