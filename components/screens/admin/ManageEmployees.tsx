
import React, { useState } from 'react';
import useData from '../../../hooks/useData';
import Card from '../../common/Card';
import { User } from '../../../types';

// Props for the new, extracted form component
interface AddEditEmployeeFormProps {
  editingUser: User | null;
  message: { type: 'success' | 'error'; text: string } | null;
  onSubmit: (e: React.FormEvent) => void;
  onCancel: () => void;
  firstName: string;
  setFirstName: (value: string) => void;
  lastName: string;
  setLastName: (value: string) => void;
  username: string;
  setUsername: (value: string) => void;
  password: string;
  setPassword: (value: string) => void;
}

// The form component is now defined outside the ManageEmployees component
const AddEditEmployeeForm: React.FC<AddEditEmployeeFormProps> = ({
  editingUser,
  message,
  onSubmit,
  onCancel,
  firstName,
  setFirstName,
  lastName,
  setLastName,
  username,
  setUsername,
  password,
  setPassword,
}) => (
  <Card>
    <h2 className="text-2xl font-bold mb-4 text-gray-800">{editingUser ? "Xodimni tahrirlash" : "Yangi xodim qo'shish"}</h2>
    {message && (
      <div className={`p-3 rounded-md mb-4 ${message.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
        {message.text}
      </div>
    )}
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Ism</label>
            <input
              type="text" value={firstName} onChange={(e) => setFirstName(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 bg-gray-50"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Familiya</label>
            <input
              type="text" value={lastName} onChange={(e) => setLastName(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 bg-gray-50"
            />
          </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Login</label>
        <input
          type="text" value={username} onChange={(e) => setUsername(e.target.value)}
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 bg-gray-50"
          required
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Parol</label>
        <input
          type="password" value={password} onChange={(e) => setPassword(e.target.value)}
          placeholder={editingUser ? 'Joriy parolni saqlash uchun bo\'sh qoldiring' : ''}
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 bg-gray-50"
        />
      </div>
      <div className="flex justify-end space-x-2 pt-2">
          <button type="button" onClick={onCancel} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300">Bekor qilish</button>
          <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700">
              {editingUser ? "Saqlash" : "Qo'shish"}
          </button>
      </div>
    </form>
  </Card>
);


const ManageEmployees: React.FC = () => {
  const { users: employeeList, addUser, updateUser, deleteUser } = useData();
  
  const [isAddFormVisible, setAddFormVisible] = useState(false);
  
  // State for adding/editing
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [editingUser, setEditingUser] = useState<User | null>(null);
  
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [userToDelete, setUserToDelete] = useState<User | null>(null);

  const resetForm = () => {
    setFirstName('');
    setLastName('');
    setUsername('');
    setPassword('');
    setEditingUser(null);
    setAddFormVisible(false);
    setMessage(null);
  };

  const handleEditClick = (user: User) => {
    setEditingUser(user);
    setFirstName(user.firstName || '');
    setLastName(user.lastName || '');
    setUsername(user.username);
    setPassword('');
    setAddFormVisible(true);
    setMessage(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);
    try {
      if (editingUser) {
        const updatedUserData: User = { ...editingUser, username, firstName, lastName };
        if (password) {
            updatedUserData.password = password;
        }
        updateUser(updatedUserData);
        setMessage({ type: 'success', text: `"${username}" ma'lumotlari yangilandi.` });
      } else {
        if (!password) {
            setMessage({ type: 'error', text: 'Yangi xodim uchun parol kiritish majburiy.'});
            return;
        }
        addUser({ username, password, firstName, lastName });
        setMessage({ type: 'success', text: `"${username}" tizimga qo'shildi.` });
      }
      resetForm();
    } catch (error: any) {
      setMessage({ type: 'error', text: error.message });
    }
  };

  const handleDelete = () => {
    if (userToDelete) {
      deleteUser(userToDelete.id);
      setUserToDelete(null);
    }
  };

  return (
    <div>
        {isAddFormVisible ? (
            <AddEditEmployeeForm
                editingUser={editingUser}
                message={message}
                onSubmit={handleSubmit}
                onCancel={resetForm}
                firstName={firstName}
                setFirstName={setFirstName}
                lastName={lastName}
                setLastName={setLastName}
                username={username}
                setUsername={setUsername}
                password={password}
                setPassword={setPassword}
            />
        ) : (
            <Card>
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-2xl font-bold text-gray-800">Xodimlar Ro'yxati</h2>
                    <button onClick={() => setAddFormVisible(true)} className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 flex items-center space-x-2">
                        <span>➕</span>
                        <span>Xodim qo'shish</span>
                    </button>
                </div>
                {employeeList.length > 0 ? (
                    <ul className="divide-y divide-gray-200">
                        {employeeList.map(emp => {
                            const displayName = emp.firstName && emp.lastName ? `${emp.firstName} ${emp.lastName}` : emp.username;
                            return (
                                <li key={emp.id} className="py-3 flex justify-between items-center">
                                    <div>
                                        <p className="text-gray-800 font-medium">{displayName}</p>
                                        {displayName !== emp.username && <p className="text-sm text-gray-500">{emp.username}</p>}
                                    </div>
                                    <div className="space-x-4">
                                        <button onClick={() => handleEditClick(emp)} className="text-xl">✏️</button>
                                        <button onClick={() => setUserToDelete(emp)} className="text-xl">🗑️</button>
                                    </div>
                                </li>
                            );
                        })}
                    </ul>
                ) : (
                    <p className="text-gray-500 text-center py-4">Xodimlar hali qo'shilmagan.</p>
                )}
            </Card>
        )}
        
        {userToDelete && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                <div className="bg-white rounded-lg shadow-xl p-6 max-w-sm w-full">
                    <h3 className="text-lg font-bold">O'chirishni tasdiqlang</h3>
                    <p className="mt-2 text-sm text-gray-600">
                        Haqiqatan ham "{userToDelete.username}" ismli xodimni o'chirmoqchimisiz? Bu amal uning barcha test natijalarini ham o'chirib yuboradi va uni qaytarib bo'lmaydi.
                    </p>
                    <div className="mt-4 flex justify-end space-x-2">
                        <button onClick={() => setUserToDelete(null)} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300">Bekor qilish</button>
                        <button onClick={handleDelete} className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700">O'chirish</button>
                    </div>
                </div>
            </div>
        )}
    </div>
  );
};

export default ManageEmployees;
