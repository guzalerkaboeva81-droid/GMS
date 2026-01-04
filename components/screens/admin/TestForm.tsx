
import React, { useState, useEffect } from 'react';
import { Question, Test } from '../../../types';
import useData from '../../../hooks/useData';
import Card from '../../common/Card';

interface TestFormProps {
    testToEdit: Test | null;
    onSave: () => void;
    onCancel: () => void;
}

const TestForm: React.FC<TestFormProps> = ({ testToEdit, onSave, onCancel }) => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [questions, setQuestions] = useState<(Omit<Question, 'id'> & { id?: string })[]>([]);
    const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
    const { addTest, updateTest } = useData();

    useEffect(() => {
        if (testToEdit) {
            setTitle(testToEdit.title);
            setDescription(testToEdit.description);
            setQuestions(testToEdit.questions);
        }
    }, [testToEdit]);

    const addQuestion = () => {
        setQuestions([...questions, {
            questionText: '',
            options: [
                { id: `opt_${Date.now()}_1`, text: '' },
                { id: `opt_${Date.now()}_2`, text: '' },
            ],
            correctOptionId: ''
        }]);
    };

    const handleQuestionChange = (qIndex: number, value: string) => {
        const newQuestions = [...questions];
        newQuestions[qIndex].questionText = value;
        setQuestions(newQuestions);
    };

    const handleOptionChange = (qIndex: number, oIndex: number, value: string) => {
        const newQuestions = [...questions];
        newQuestions[qIndex].options[oIndex].text = value;
        setQuestions(newQuestions);
    };

    const handleCorrectOptionChange = (qIndex: number, optionId: string) => {
        const newQuestions = [...questions];
        newQuestions[qIndex].correctOptionId = optionId;
        setQuestions(newQuestions);
    }

    const addOption = (qIndex: number) => {
        const newQuestions = [...questions];
        newQuestions[qIndex].options.push({ id: `opt_${Date.now()}`, text: '' });
        setQuestions(newQuestions);
    }

    const removeOption = (qIndex: number, oIndex: number) => {
        const newQuestions = [...questions];
        newQuestions[qIndex].options.splice(oIndex, 1);
        setQuestions(newQuestions);
    }

    const removeQuestion = (qIndex: number) => {
        const newQuestions = [...questions];
        newQuestions.splice(qIndex, 1);
        setQuestions(newQuestions);
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setMessage(null);

        if (!title || !description || questions.length === 0) {
            setMessage({ type: 'error', text: "Iltimos, barcha maydonlarni to'ldiring va kamida bitta savol qo'shing." });
            return;
        }
        for (const q of questions) {
            if (!q.questionText || q.options.some(o => !o.text) || !q.correctOptionId) {
                setMessage({ type: 'error', text: "Iltimos, har bir savol uchun barcha maydonlarni to'ldiring." });
                return;
            }
        }

        const testData = {
            title,
            description,
            questions: questions.map(q => ({ ...q, id: q.id || `q_${Date.now()}_${Math.random()}` }))
        };

        if (testToEdit) {
            updateTest({ ...testData, id: testToEdit.id });
        } else {
            addTest(testData);
        }
        
        onSave();
    };

    return (
        <Card>
            <h2 className="text-2xl font-bold mb-4 text-gray-800">{testToEdit ? "Testni Tahrirlash" : "Yangi Test Yaratish"}</h2>
            {message && (
                <div className={`p-3 rounded-md mb-4 ${message.type === 'error' ? 'bg-red-100 text-red-800' : ''}`}>
                    {message.text}
                </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700">Test Sarlavhasi</label>
                    <input
                        type="text" value={title} onChange={(e) => setTitle(e.target.value)}
                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 bg-gray-50"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Test Tavsifi</label>
                    <textarea
                        value={description} onChange={(e) => setDescription(e.target.value)}
                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 bg-gray-50"
                        rows={3}
                    />
                </div>

                <div className="space-y-4 border border-gray-200 p-4 rounded-md">
                    <h3 className="text-lg font-medium text-gray-900">Savollar</h3>
                     <p className="text-sm text-gray-500">Saqlashdan oldin ushbu testga bir nechta savol qo'shish uchun "Savol qo'shish" tugmasidan foydalaning.</p>
                    {questions.map((q, qIndex) => (
                        <div key={qIndex} className="p-4 border border-gray-200 rounded-md bg-white">
                            <div className="flex justify-between items-center mb-2">
                                <label className="block text-sm font-medium text-gray-700">Savol {qIndex + 1}</label>
                                <button type="button" onClick={() => removeQuestion(qIndex)} className="text-red-500 hover:text-red-700 text-sm">O'chirish</button>
                            </div>
                            <input
                                type="text" placeholder="Savol matnini kiriting" value={q.questionText} onChange={(e) => handleQuestionChange(qIndex, e.target.value)}
                                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm bg-gray-50"
                            />
                            <div className="mt-4 space-y-2">
                                <h4 className="text-sm font-medium text-gray-600">Variantlar (to'g'ri javobni tanlang)</h4>
                                {q.options.map((opt, oIndex) => (
                                    <div key={opt.id} className="flex items-center space-x-2">
                                        <input
                                            type="radio" name={`correct_opt_${qIndex}`} checked={q.correctOptionId === opt.id} onChange={() => handleCorrectOptionChange(qIndex, opt.id)}
                                            className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300"
                                        />
                                        <input
                                            type="text" placeholder={`Variant ${oIndex + 1}`} value={opt.text} onChange={(e) => handleOptionChange(qIndex, oIndex, e.target.value)}
                                            className="block w-full px-2 py-1 border border-gray-300 rounded-md text-sm bg-gray-50"
                                        />
                                        {q.options.length > 2 && <button type="button" onClick={() => removeOption(qIndex, oIndex)} className="text-red-500 hover:text-red-700 text-xs">X</button>}
                                    </div>
                                ))}
                                <button type="button" onClick={() => addOption(qIndex)} className="text-indigo-600 hover:text-indigo-800 text-sm mt-2">+ Variant qo'shish</button>
                            </div>
                        </div>
                    ))}
                    <button
                        type="button" onClick={addQuestion}
                        className="w-full mt-2 px-4 py-2 border-2 border-dashed border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 flex items-center justify-center space-x-2"
                    >
                        <span>➕</span>
                        <span>Savol qo'shish</span>
                    </button>
                </div>

                <div className="flex justify-end space-x-2">
                    <button type="button" onClick={onCancel} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300">
                        Bekor qilish
                    </button>
                    <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700">
                        {testToEdit ? "O'zgarishlarni saqlash" : "Testni yaratish"}
                    </button>
                </div>
            </form>
        </Card>
    );
};

export default TestForm;
