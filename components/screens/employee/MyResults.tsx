
import React, { useState, useEffect, useMemo } from 'react';
import { User, TestResult, Test } from '../../../types';
import useData from '../../../hooks/useData';
import Card from '../../common/Card';

interface MyResultsProps {
  user: User;
}

const MyResults: React.FC<MyResultsProps> = ({ user }) => {
  const { getResultsByUserId, getTests } = useData();
  const [results, setResults] = useState<TestResult[]>([]);
  const [tests, setTests] = useState<Test[]>([]);

  useEffect(() => {
    setResults(getResultsByUserId(user.id));
    setTests(getTests());
  }, [getResultsByUserId, getTests, user.id]);

  const resultsWithDetails = useMemo(() => {
    return results.map(result => {
      const test = tests.find(t => t.id === result.testId);
      return {
        ...result,
        testTitle: test?.title || "Noma'lum test",
      };
    }).sort((a,b) => new Date(b.dateTaken).getTime() - new Date(a.dateTaken).getTime());
  }, [results, tests]);

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6 text-gray-800">Mening Natijalarim</h2>
      {resultsWithDetails.length > 0 ? (
        <Card>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Test Sarlavhasi</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Natija</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Foiz</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Sana</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {resultsWithDetails.map(res => (
                  <tr key={res.id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{res.testTitle}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{res.score} / {res.totalQuestions}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <div className="flex items-center">
                        <div className="w-24 bg-gray-200 rounded-full h-2.5">
                            <div className="bg-indigo-600 h-2.5 rounded-full" style={{width: `${(res.score / res.totalQuestions) * 100}%`}}></div>
                        </div>
                        <span className="ml-3 font-medium">{((res.score / res.totalQuestions) * 100).toFixed(0)}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{new Date(res.dateTaken).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      ) : (
        <Card>
          <p className="text-gray-500 text-center">Siz hali hech qanday test bajarmadingiz.</p>
        </Card>
      )}
    </div>
  );
};

export default MyResults;
