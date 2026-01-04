
import React, { useState, useEffect } from 'react';
import useData from '../../../hooks/useData';
import { Test } from '../../../types';
import Card from '../../common/Card';
import TestForm from './TestForm';

const ManageTests: React.FC = () => {
    const { getTests, deleteTest } = useData();
    const [tests, setTests] = useState<Test[]>([]);
    const [view, setView] = useState<'list' | 'form'>('list');
    const [testToEdit, setTestToEdit] = useState<Test | null>(null);
    const [testToDelete, setTestToDelete] = useState<Test | null>(null);

    const refreshTests = () => {
        setTests(getTests());
    };

    useEffect(() => {
        refreshTests();
    }, [getTests]);

    const handleAddClick = () => {
        setTestToEdit(null);
        setView('form');
    };

    const handleEditClick = (test: Test) => {
        setTestToEdit(test);
        setView('form');
    };

    const handleSave = () => {
        setView('list');
        refreshTests();
    };

    const handleCancel = () => {
        setView('list');
    };

    const handleDelete = () => {
        if (testToDelete) {
            deleteTest(testToDelete.id);
            setTestToDelete(null);
            refreshTests();
        }
    }

    if (view === 'form') {
        return <TestForm testToEdit={testToEdit} onSave={handleSave} onCancel={handleCancel} />;
    }

    return (
        <Card>
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold text-gray-800">Testlarni Boshqarish</h2>
                <button onClick={handleAddClick} className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 flex items-center space-x-2">
                    <span>➕</span>
                    <span>Yangi test qo'shish</span>
                </button>
            </div>
            {tests.length > 0 ? (
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Sarlavha</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Savollar Soni</th>
                                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Amallar</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {tests.map(test => (
                                <tr key={test.id}>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="text-sm font-medium text-gray-900">{test.title}</div>
                                        <div className="text-sm text-gray-500">{test.description}</div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{test.questions.length}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-4">
                                        <button onClick={() => handleEditClick(test)} className="text-xl">✏️</button>
                                        <button onClick={() => setTestToDelete(test)} className="text-xl">🗑️</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            ) : (
                <p className="text-center text-gray-500 py-8">Hali testlar yaratilmagan. "Yangi test qo'shish" tugmasini bosing.</p>
            )}

            {testToDelete && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-lg shadow-xl p-6 max-w-sm w-full">
                        <h3 className="text-lg font-bold">O'chirishni tasdiqlang</h3>
                        <p className="mt-2 text-sm text-gray-600">
                            Haqiqatan ham "{testToDelete.title}" testini o'chirmoqchimisiz? Bu amal ushbu testga oid barcha natijalarni ham o'chirib yuboradi va uni qaytarib bo'lmaydi.
                        </p>
                        <div className="mt-4 flex justify-end space-x-2">
                            <button onClick={() => setTestToDelete(null)} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300">Bekor qilish</button>
                            <button onClick={handleDelete} className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700">O'chirish</button>
                        </div>
                    </div>
                </div>
            )}
        </Card>
    );
};

export default ManageTests;
