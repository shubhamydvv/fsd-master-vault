import { useState, useMemo, useCallback, memo } from 'react';

const HeavyList = memo(({ items, onItemClick }: { items: string[], onItemClick: (item: string) => void }) => {
  console.log('Rendering HeavyList...');
  return (
    <ul className="space-y-2 mt-4">
      {items.map((item, index) => (
        <li key={index} onClick={() => onItemClick(item)} className="p-3 bg-white border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
          {item}
        </li>
      ))}
    </ul>
  );
});

function App() {
  const [count, setCount] = useState(0);
  const [query, setQuery] = useState('');

  const allItems = useMemo(() => [
    'Optimization', 'Memoization', 'Performance', 'React', 'Virtualization',
    'Lazy Loading', 'Code Splitting', 'Hydration', 'Suspense', 'Profiling'
  ], []);

  const filteredItems = useMemo(() => {
    console.log('Filtering items...');
    return allItems.filter(item => item.toLowerCase().includes(query.toLowerCase()));
  }, [allItems, query]);

  const handleItemClick = useCallback((item: string) => {
    alert(`Clicked: ${item}`);
  }, []);

  return (
    <div className="max-w-2xl mx-auto py-12 px-6">
      <h1 className="text-3xl font-extrabold mb-4">Experiment 5: Performance Optimization</h1>
      <p className="text-gray-600 mb-8">Using <code>memo</code>, <code>useMemo</code>, and <code>useCallback</code>.</p>

      <div className="space-y-6">
        <input 
          type="text" 
          placeholder="Filter items..." 
          value={query} 
          onChange={(e) => setQuery(e.target.value)} 
          className="w-full p-4 border border-gray-300 rounded-xl shadow-sm"
        />
        
        <div className="p-6 bg-indigo-50 rounded-2xl border border-indigo-100 flex items-center justify-between">
          <div>
            <p className="text-indigo-900 font-medium text-lg">Unrelated State (Count): {count}</p>
          </div>
          <button onClick={() => setCount(c => c + 1)} className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors shadow-lg">
            Increment
          </button>
        </div>

        <div className="mt-8">
          <h3 className="text-xl font-bold">Resource Items</h3>
          <HeavyList items={filteredItems} onItemClick={handleItemClick} />
        </div>
      </div>
    </div>
  );
}

export default App;
