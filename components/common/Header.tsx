
import React from 'react';
import { User } from '../../types';

interface HeaderProps {
  user: User;
  onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ user, onLogout }) => {
  const displayName = user.firstName && user.lastName ? `${user.firstName} ${user.lastName}` : user.username;

  return (
    <header className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <h1 className="text-2xl font-bold text-indigo-600">GMS</h1>
          <div className="flex items-center space-x-4">
            <span className="text-gray-600">
              Xush kelibsiz, <span className="font-semibold">{displayName}</span>
            </span>
            <button
              onClick={onLogout}
              className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors"
            >
              Chiqish
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
