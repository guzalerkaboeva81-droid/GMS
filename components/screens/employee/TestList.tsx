
import React, { useState, useEffect, useMemo } from 'react';
import useData from '../../../hooks/useData';
import { Test, User, TestResult } from '../../../types';
import Card from '../../common/Card';

interface TestListProps {
  onStartTest: (test: Test) => void;
  user: User;
}

const TestList: React.FC<TestListProps> = ({ onStartTest, user }) => {
  const { getTests, getResultsByUserId } = useData();
  const [tests, setTests] = useState<Test[]>([]);
  const [userResults, setUserResults] = useState<TestResult[]>([]);

  useEffect(() => {
    setTests(getTests());
    setUserResults(getResultsByUserId(user.id));
  }, [getTests, getResultsByUserId, user.id]);

  const completedTestIds = useMemo(() => new Set(userResults.map(r => r.testId)), [userResults]);

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6 text-gray-800">Mavjud Testlar</h2>
      {tests.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tests.map(test => {
            const isCompleted = completedTestIds.has(test.id);
            const result = isCompleted ? userResults.find(r => r.testId === test.id) : null;
            return (
              <Card key={test.id} className="flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold text-indigo-700">{test.title}</h3>
                  <p className="text-gray-600 mt-2 mb-4">{test.description}</p>
                  <p className="text-sm text-gray-500">{test.questions.length} ta savol</p>
                </div>
                <div className="mt-4">
                  {isCompleted ? (
                    <div className="text-center p-2 rounded-md bg-green-100 text-green-800 font-semibold">
                      Bajarilgan: {result?.score}/{result?.totalQuestions}
                    </div>
                  ) : (
                    <button
                      onClick={() => onStartTest(test)}
                      className="w-full bg-indigo-600 text-white py-2 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
                    >
                      Testni Boshlash
                    </button>
                  )}
                </div>
              </Card>
            );
          })}
        </div>
      ) : (
        <Card>
          <p className="text-gray-500 text-center">Hozirda testlar mavjud emas.</p>
        </Card>
      )}
    </div>
  );
};

export default TestList;
