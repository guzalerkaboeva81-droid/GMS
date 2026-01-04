
import React, { useState } from 'react';
import ManageTests from './admin/ManageTests';
import ManageEmployees from './admin/ManageEmployees';
import ViewResults from './admin/ViewResults';
import Settings from './admin/Settings';

type AdminTab = 'manageTests' | 'manageEmployees' | 'viewResults' | 'settings';

const AdminDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AdminTab>('manageTests');

  const renderTabContent = () => {
    switch (activeTab) {
      case 'manageTests':
        return <ManageTests />;
      case 'manageEmployees':
        return <ManageEmployees />;
      case 'viewResults':
        return <ViewResults />;
      case 'settings':
        return <Settings />;
      default:
        return null;
    }
  };

  const TabButton: React.FC<{ tabName: AdminTab, label: string }> = ({ tabName, label }) => (
    <button
      onClick={() => setActiveTab(tabName)}
      className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors focus:outline-none flex items-center space-x-2 ${
        activeTab === tabName
          ? 'bg-white border-b-2 border-indigo-500 text-indigo-600'
          : 'text-gray-500 hover:text-gray-700'
      }`}
    >
      {label}
    </button>
  );

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-6 border-b border-gray-200">
        <div className="flex space-x-4 -mb-px">
            <TabButton tabName="manageTests" label="📝 Testlar" />
            <TabButton tabName="manageEmployees" label="👥 Xodimlar" />
            <TabButton tabName="viewResults" label="📊 Natijalar" />
            <TabButton tabName="settings" label="⚙️ Sozlamalar" />
        </div>
      </div>
      <div>{renderTabContent()}</div>
    </div>
  );
};

export default AdminDashboard;
