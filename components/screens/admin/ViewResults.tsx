
import React, { useEffect, useState, useMemo } from 'react';
import useData from '../../../hooks/useData';
import Card from '../../common/Card';
import { TestResult, User, Test } from '../../../types';

const ViewResults: React.FC = () => {
  const { getResults, getUsers, getTests } = useData();
  const [results, setResults] = useState<TestResult[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [tests, setTests] = useState<Test[]>([]);

  useEffect(() => {
    setResults(getResults());
    setUsers(getUsers());
    setTests(getTests());
  }, [getResults, getUsers, getTests]);

  const resultsWithDetails = useMemo(() => {
    return results.map(result => {
      const user = users.find(u => u.id === result.userId);
      const test = tests.find(t => t.id === result.testId);
      const percentage = result.totalQuestions > 0 ? (result.score / result.totalQuestions) * 100 : 0;
      return {
        ...result,
        username: user?.username || "Noma'lum foydalanuvchi",
        testTitle: test?.title || "Noma'lum test",
        percentage,
        status: percentage >= 70 ? "O'tdi" : "Yiqildi",
      };
    }).sort((a,b) => new Date(b.dateTaken).getTime() - new Date(a.dateTaken).getTime());
  }, [results, users, tests]);

  return (
    <Card>
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Barcha Test Natijalari</h2>
      {resultsWithDetails.length > 0 ? (
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Xodim</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Test</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Natija</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Foiz</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Holat</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Sana</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {resultsWithDetails.map(res => (
                <tr key={res.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{res.username}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{res.testTitle}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{res.score} / {res.totalQuestions}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {res.percentage.toFixed(0)}%
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      res.status === "O'tdi" ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    }`}>
                      {res.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{new Date(res.dateTaken).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="text-gray-500 text-center py-8">Hozircha test natijalari mavjud emas.</p>
      )}
    </Card>
  );
};

export default ViewResults;
