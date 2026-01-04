
import React, { useState } from 'react';
import TestList from './employee/TestList';
import SolveTest from './employee/SolveTest';
import { User, Test } from '../../types';
import MyResults from './employee/MyResults';
import Rating from './employee/Rating';
import Settings from './employee/Settings';

interface EmployeeDashboardProps {
    user: User;
}

const EmployeeDashboard: React.FC<EmployeeDashboardProps> = ({ user }) => {
    const [selectedTest, setSelectedTest] = useState<Test | null>(null);
    const [view, setView] = useState<'tests' | 'my-results' | 'rating' | 'settings'>('tests');

    const handleStartTest = (test: Test) => {
        setSelectedTest(test);
    };

    const handleFinishTest = () => {
        setSelectedTest(null);
        setView('my-results');
    };

    if (selectedTest) {
        return <SolveTest test={selectedTest} user={user} onFinish={handleFinishTest} />;
    }

    const TabButton: React.FC<{ viewName: typeof view, label: string }> = ({ viewName, label }) => (
        <button 
            onClick={() => setView(viewName)} 
            className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors focus:outline-none flex items-center space-x-2 ${
                view === viewName 
                ? 'bg-white border-b-2 border-indigo-500 text-indigo-600' 
                : 'text-gray-500 hover:text-gray-700'
            }`}
        >
            {label}
        </button>
    );

    return (
        <div className="max-w-7xl mx-auto">
            <div className="border-b border-gray-200 mb-6">
                <div className="flex space-x-4 -mb-px">
                    <TabButton viewName="tests" label="✍️ Test Yechish" />
                    <TabButton viewName="my-results" label="🏆 Mening Natijalarim" />
                    <TabButton viewName="rating" label="📈 Reyting" />
                    <TabButton viewName="settings" label="⚙️ Sozlamalar" />
                </div>
            </div>
            {view === 'tests' && <TestList onStartTest={handleStartTest} user={user} />}
            {view === 'my-results' && <MyResults user={user} />}
            {view === 'rating' && <Rating />}
            {view === 'settings' && <Settings user={user} />}
        </div>
    );
};

export default EmployeeDashboard;
