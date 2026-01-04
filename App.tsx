
import React from 'react';
import useAuth from './hooks/useAuth';
import LoginScreen from './components/screens/LoginScreen';
import AdminDashboard from './components/screens/AdminDashboard';
import EmployeeDashboard from './components/screens/EmployeeDashboard';
import { Role } from './types';
import Header from './components/common/Header';

const App: React.FC = () => {
  const { currentUser, login, logout } = useAuth();

  const renderContent = () => {
    if (!currentUser) {
      return <LoginScreen onLogin={login} />;
    }

    return (
      <>
        <Header user={currentUser} onLogout={logout} />
        <main className="p-4 sm:p-6 lg:p-8">
          {currentUser.role === Role.ADMIN && <AdminDashboard />}
          {currentUser.role === Role.EMPLOYEE && <EmployeeDashboard user={currentUser} />}
        </main>
      </>
    );
  };

  return (
    <div className="min-h-screen bg-gray-100 text-gray-800">
      {renderContent()}
    </div>
  );
};

export default App;
