
import React, { useState } from 'react';
import Card from '../../common/Card';
import { User } from '../../../types';
import useData from '../../../hooks/useData';

interface SettingsProps {
    user: User;
}

const Settings: React.FC<SettingsProps> = ({ user }) => {
    const { updateUser } = useData();
    const [firstName, setFirstName] = useState(user.firstName || '');
    const [lastName, setLastName] = useState(user.lastName || '');
    const [message, setMessage] = useState<{type: 'success' | 'error', text: string} | null>(null);

    const handleNameUpdate = (e: React.FormEvent) => {
        e.preventDefault();
        try {
            updateUser({ ...user, firstName, lastName });
            setMessage({ type: 'success', text: "Ismingiz muvaffaqiyatli yangilandi."});
        } catch (error: any) {
            setMessage({ type: 'error', text: "Ismni yangilashda xatolik." });
        }
    };

    return (
        <div>
            <h2 className="text-3xl font-bold mb-6 text-gray-800">Sozlamalar</h2>
            <div className="max-w-xl mx-auto">
                <Card>
                    <h3 className="text-xl font-bold text-gray-800 mb-4">Mening Profilim</h3>
                    {message && <p className={`p-2 mb-4 rounded-md text-sm ${message.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-700'}`}>{message.text}</p>}
                    <form onSubmit={handleNameUpdate} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Ism</label>
                            <input
                                type="text" value={firstName} onChange={(e) => setFirstName(e.target.value)}
                                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm bg-gray-50"
                            />
                        </div>
                         <div>
                            <label className="block text-sm font-medium text-gray-700">Familiya</label>
                            <input
                                type="text" value={lastName} onChange={(e) => setLastName(e.target.value)}
                                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm bg-gray-50"
                            />
                        </div>
                        <button type="submit" className="w-full px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700">O'zgarishlarni Saqlash</button>
                    </form>
                </Card>
            </div>
        </div>
    );
};

export default Settings;
