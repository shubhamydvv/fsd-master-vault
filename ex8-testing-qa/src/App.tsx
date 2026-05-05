import { useState } from 'react';

export const Counter = () => {
  const [count, setCount] = useState(0);
  return (
    <div className="p-10 bg-gray-100 rounded-3xl text-center shadow-inner">
      <h2 data-testid="count-display" className="text-6xl font-black text-gray-900 mb-8">Count: {count}</h2>
      <div className="flex gap-4 justify-center">
        <button onClick={() => setCount(c => c + 1)} data-testid="increment-btn" className="px-8 py-3 bg-green-500 text-white rounded-xl font-bold hover:bg-green-600 transform transition active:scale-95 shadow-lg">Increment</button>
        <button onClick={() => setCount(c => c - 1)} data-testid="decrement-btn" className="px-8 py-3 bg-red-500 text-white rounded-xl font-bold hover:bg-red-600 transform transition active:scale-95 shadow-lg">Decrement</button>
      </div>
    </div>
  );
};

function App() {
  return (
    <div className="max-w-4xl mx-auto py-16 px-6">
      <h1 className="text-5xl font-extrabold mb-6 tracking-tight">Experiment 7: Testing and QA</h1>
      <p className="text-xl text-gray-600 mb-12">Implementation of testable components and unit test structures.</p>

      <div className="grid md:grid-cols-2 gap-12">
        <section>
          <h3 className="text-2xl font-bold mb-6">Component Under Test</h3>
          <Counter />
        </section>

        <section>
          <h3 className="text-2xl font-bold mb-6">Test Example (App.test.tsx)</h3>
          <div className="bg-gray-900 text-indigo-300 p-6 rounded-3xl overflow-x-auto shadow-2xl font-mono text-sm leading-relaxed">
            <pre>
{`import { render, screen, fireEvent } from '@testing-library/react';
import { Counter } from './App';

test('increments counter on button click', () => {
  render(<Counter />);
  const btn = screen.getByTestId('increment-btn');
  const display = screen.getByTestId('count-display');
  fireEvent.click(btn);
  expect(display.textContent).toBe('Count: 1');
});`}
            </pre>
          </div>
        </section>
      </div>
    </div>
  );
}

export default App;
