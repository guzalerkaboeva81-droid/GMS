
import { useState, useCallback } from 'react';
import { User, Test, TestResult, Role } from '../types';

const useData = () => {
  const getFromStorage = <T,>(key: string): T[] => {
    try {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error(`Failed to parse ${key} from localStorage`, error);
      return [];
    }
  };

  const saveToStorage = <T,>(key: string, data: T[]) => {
    localStorage.setItem(key, JSON.stringify(data));
  };

  const [users, setUsers] = useState<User[]>(() => getFromStorage<User>('gms_users'));
  const [tests, setTests] = useState<Test[]>(() => getFromStorage<Test>('gms_tests'));
  const [results, setResults] = useState<TestResult[]>(() => getFromStorage<TestResult>('gms_results'));

  const addUser = useCallback((newUser: Omit<User, 'id' | 'role'>) => {
    const allUsers = getFromStorage<User>('gms_users');
    if (allUsers.some(u => u.username === newUser.username)) {
      throw new Error('Bunday foydalanuvchi nomi mavjud.');
    }
    const userWithId: User = { ...newUser, id: `user_${Date.now()}`, role: Role.EMPLOYEE };
    const updatedUsers = [...allUsers, userWithId];
    saveToStorage('gms_users', updatedUsers);
    setUsers(updatedUsers);
  }, []);
  
  const updateUser = useCallback((updatedUser: User) => {
    const allUsers = getFromStorage<User>('gms_users');
    const userIndex = allUsers.findIndex(u => u.id === updatedUser.id);
    if (userIndex === -1) {
        throw new Error('Foydalanuvchi topilmadi.');
    }
    allUsers[userIndex] = updatedUser;
    saveToStorage('gms_users', allUsers);
    setUsers(allUsers);
    
    const currentUserData = localStorage.getItem('gms_currentUser');
    if(currentUserData){
        const currentUser = JSON.parse(currentUserData) as User;
        if(currentUser.id === updatedUser.id){
            localStorage.setItem('gms_currentUser', JSON.stringify(updatedUser));
        }
    }
  }, []);

  const deleteUser = useCallback((userId: string) => {
    let allUsers = getFromStorage<User>('gms_users');
    let allResults = getFromStorage<TestResult>('gms_results');

    const updatedUsers = allUsers.filter(u => u.id !== userId);
    const updatedResults = allResults.filter(r => r.userId !== userId);

    saveToStorage('gms_users', updatedUsers);
    saveToStorage('gms_results', updatedResults);
    setUsers(updatedUsers);
    setResults(updatedResults);
  }, []);


  const addTest = useCallback((newTest: Omit<Test, 'id'>) => {
    const allTests = getFromStorage<Test>('gms_tests');
    const testWithId: Test = { ...newTest, id: `test_${Date.now()}` };
    const updatedTests = [...allTests, testWithId];
    saveToStorage('gms_tests', updatedTests);
    setTests(updatedTests);
  }, []);

  const updateTest = useCallback((updatedTest: Test) => {
    const allTests = getFromStorage<Test>('gms_tests');
    const testIndex = allTests.findIndex(t => t.id === updatedTest.id);
    if (testIndex === -1) {
        throw new Error('Test topilmadi.');
    }
    allTests[testIndex] = updatedTest;
    saveToStorage('gms_tests', allTests);
    setTests(allTests);
  }, []);

  const deleteTest = useCallback((testId: string) => {
    let allTests = getFromStorage<Test>('gms_tests');
    let allResults = getFromStorage<TestResult>('gms_results');

    const updatedTests = allTests.filter(t => t.id !== testId);
    const updatedResults = allResults.filter(r => r.testId !== testId);
    
    saveToStorage('gms_tests', updatedTests);
    saveToStorage('gms_results', updatedResults);
    setTests(updatedTests);
    setResults(updatedResults);
  }, []);

  const addResult = useCallback((newResult: Omit<TestResult, 'id'>) => {
    const allResults = getFromStorage<TestResult>('gms_results');
    const resultWithId: TestResult = { ...newResult, id: `result_${Date.now()}` };
    const updatedResults = [...allResults, resultWithId];
    saveToStorage('gms_results', updatedResults);
    setResults(updatedResults);
  }, []);

  const getUsers = useCallback(() => getFromStorage<User>('gms_users'), []);
  const getTests = useCallback(() => getFromStorage<Test>('gms_tests'), []);
  const getResults = useCallback(() => getFromStorage<TestResult>('gms_results'), []);
  const getTestById = useCallback((id: string) => {
      const allTests = getFromStorage<Test>('gms_tests');
      return allTests.find(t => t.id === id);
  }, []);
    const getResultsByUserId = useCallback((userId: string) => {
    const allResults = getFromStorage<TestResult>('gms_results');
    return allResults.filter(r => r.userId === userId);
  }, []);


  return { 
    users, 
    tests, 
    results, 
    addUser, 
    updateUser,
    deleteUser,
    addTest,
    updateTest, 
    deleteTest,
    addResult,
    getUsers,
    getTests,
    getResults,
    getTestById,
    getResultsByUserId
  };
};

export default useData;
