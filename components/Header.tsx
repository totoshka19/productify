
import React from 'react';
import { NavLink } from 'react-router-dom';
import { BoxIcon } from './Icons';

const Header: React.FC = () => {
  const activeLinkClass = 'bg-blue-600 text-white';
  const inactiveLinkClass = 'text-white hover:bg-blue-800';

  return (
    <header className="bg-blue-700 dark:bg-slate-800 shadow-md sticky top-0 z-50">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <NavLink to="/" className="flex-shrink-0 flex items-center gap-2 text-white font-bold text-xl">
              <BoxIcon />
              Productify
            </NavLink>
          </div>
          <div className="flex items-center space-x-4">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive ? activeLinkClass : inactiveLinkClass}`
              }
            >
              Products
            </NavLink>
            <NavLink
              to="/create-product"
              className={({ isActive }) =>
                `px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive ? activeLinkClass : inactiveLinkClass}`
              }
            >
              Create Product
            </NavLink>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
