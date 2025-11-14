"use client";
import { useState } from 'react';

export default function Home() {
  const [expression, setExpression] = useState('');
  const [result, setResult] = useState('');

  const handleButtonClick = (value: string) => {
    if (value === '=') {
      evaluateExpression();
    } else if (value === 'C') {
      setExpression('');
      setResult('');
    } else {
      setExpression((prev) => prev + value);
    }
  };

  const evaluateExpression = async () => {
    try {
      const response = await fetch('http://127.0.0.1:5001/calculate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ expression }),
      });
      const data = await response.json();
      if (response.ok) {
        setResult(data.result);
      } else {
        setResult(`Error: ${data.error}`);
      }
    } catch (error) {
      setResult('Error: Could not connect to backend');
      console.error('Error:', error);
    }
  };

  const buttons = [
    '7', '8', '9', '/',
    '4', '5', '6', '*',
    '1', '2', '3', '-',
    'C', '0', '=', '+',
  ];

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-gray-100 dark:bg-gray-900">
      <div className="calculator bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6">
        <div className="display bg-gray-200 dark:bg-gray-700 text-right p-4 mb-4 rounded-md text-3xl font-mono text-gray-900 dark:text-white">
          <div className="expression text-gray-600 dark:text-gray-400 text-lg">{expression}</div>
          <div className="result font-bold">{result || '0'}</div>
        </div>
        <div className="grid grid-cols-4 gap-4">
          {buttons.map((button) => (
            <button
              key={button}
              onClick={() => handleButtonClick(button)}
              className={`
                p-4 rounded-lg text-2xl font-semibold
                transition-all duration-200 ease-in-out transform
                ${
                  ['/', '*', '-', '+', '='].includes(button)
                    ? 'bg-orange-500 hover:bg-orange-600 active:scale-95 text-white'
                    : 'bg-gray-300 hover:bg-gray-400 active:scale-95 dark:bg-gray-600 dark:hover:bg-gray-500 dark:text-white'
                }
                ${button === 'C' ? 'bg-red-500 hover:bg-red-600 active:scale-95 text-white' : ''}
              `}
            >
              {button}
            </button>
          ))}
        </div>
      </div>
    </main>
  );
}