
import React, { useState, useMemo } from 'react';
import useData from '../../../hooks/useData';
import { Test } from '../../../types';
import Card from '../../common/Card';

const Rating: React.FC = () => {
    const { getTests, getResults, getUsers } = useData();
    const [selectedTest, setSelectedTest] = useState<Test | null>(null);

    const tests = useMemo(() => getTests(), [getTests]);
    const results = useMemo(() => getResults(), [getResults]);
    const users = useMemo(() => getUsers(), [getUsers]);

    const resultsForSelectedTest = useMemo(() => {
        if (!selectedTest) return [];
        
        return results
            .filter(r => r.testId === selectedTest.id)
            .map(result => {
                const user = users.find(u => u.id === result.userId);
                const displayName = user?.firstName && user.lastName ? `${user.firstName} ${user.lastName}` : user?.username || "Noma'lum foydalanuvchi";
                return {
                    ...result,
                    displayName,
                    percentage: (result.score / result.totalQuestions) * 100,
                };
            })
            .sort((a, b) => b.score - a.score);
    }, [selectedTest, results, users]);

    if (selectedTest) {
        return (
            <div>
                 <button onClick={() => setSelectedTest(null)} className="mb-4 px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 flex items-center space-x-2">
                    <span>⬅️</span>
                    <span>Testlar Ro'yxatiga Qaytish</span>
                </button>
                <Card>
                    <h2 className="text-2xl font-bold text-gray-800">Reyting: {selectedTest.title}</h2>
                    <p className="text-gray-500 mb-4">{selectedTest.description}</p>
                    {resultsForSelectedTest.length > 0 ? (
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">O'rin</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Ism</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Natija</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Sana</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {resultsForSelectedTest.map((res, index) => (
                                    <tr key={res.id}>
                                        <td className="px-6 py-4 text-sm font-medium text-gray-900">{index + 1}</td>
                                        <td className="px-6 py-4 text-sm text-gray-800">{res.displayName}</td>
                                        <td className="px-6 py-4 text-sm text-gray-500">{res.score}/{res.totalQuestions} ({res.percentage.toFixed(0)}%)</td>
                                        <td className="px-6 py-4 text-sm text-gray-500">{new Date(res.dateTaken).toLocaleDateString()}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    ) : <p className="text-center py-8 text-gray-500">Bu testni hali hech kim yechmagan.</p>}
                </Card>
            </div>
        )
    }

    return (
        <div>
            <h2 className="text-3xl font-bold mb-6 text-gray-800">Reytinglarni Ko'rish</h2>
            <p className="text-gray-600 mb-4">Reytingni ko'rish uchun testni tanlang.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {tests.map(test => (
                    <Card key={test.id} className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => setSelectedTest(test)}>
                        <h3 className="text-xl font-bold text-indigo-700">{test.title}</h3>
                        <p className="text-gray-600 mt-2">{test.questions.length} ta savol</p>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default Rating;
