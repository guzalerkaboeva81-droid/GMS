
import React, { useState } from 'react';
import Card from '../../common/Card';

const Settings: React.FC = () => {
    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

    const handlePasswordChange = (e: React.FormEvent) => {
        e.preventDefault();
        setMessage(null);
        if (newPassword !== confirmPassword) {
            setMessage({ type: 'error', text: 'Yangi parollar mos kelmadi.' });
            return;
        }
        if (newPassword.length < 6) {
            setMessage({ type: 'error', text: 'Yangi parol kamida 6 belgidan iborat bo\'lishi kerak.' });
            return;
        }

        setMessage({ type: 'success', text: 'Parol muvaffaqiyatli o\'zgartirildi! (Demo)' });
        setCurrentPassword('');
        setNewPassword('');
        setConfirmPassword('');
    };


  return (
    <div className="max-w-xl mx-auto">
        <Card>
            <h2 className="text-2xl font-bold mb-4 text-gray-800">Admin Parolini O'zgartirish</h2>
            <p className="text-sm text-gray-500 mb-4">Eslatma: Bu demo versiya. Parol o'zgarishlari saqlanmaydi.</p>
            {message && (
                <div className={`p-3 rounded-md mb-4 ${message.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                {message.text}
                </div>
            )}
            <form onSubmit={handlePasswordChange} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700">Joriy parol</label>
                    <input
                        type="password"
                        value={currentPassword}
                        onChange={(e) => setCurrentPassword(e.target.value)}
                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm bg-gray-50"
                        required
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Yangi parol</label>
                    <input
                        type="password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm bg-gray-50"
                        required
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Yangi parolni tasdiqlang</label>
                    <input
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm bg-gray-50"
                        required
                    />
                </div>
                <button
                    type="submit"
                    className="w-full bg-indigo-600 text-white py-2 rounded-md hover:bg-indigo-700"
                >
                    Parolni o'zgartirish
                </button>
            </form>
        </Card>
    </div>
  );
};

export default Settings;
