import { useState } from 'react';

const withLogging = (WrappedComponent: any) => {
  return (props: any) => {
    console.log(`Rendering ${WrappedComponent.name} with props:`, props);
    return <WrappedComponent {...props} />;
  };
};

const SimpleCard = ({ title, content }: { title: string, content: string }) => (
  <div className="p-6 border border-gray-300 rounded-xl shadow-sm mb-6 bg-white">
    <h3 className="text-xl font-bold text-indigo-600 mb-2">{title}</h3>
    <p className="text-gray-700 leading-relaxed">{content}</p>
  </div>
);

const LoggedCard = withLogging(SimpleCard);

const MouseTracker = ({ render }: { render: (pos: { x: number, y: number }) => JSX.Element }) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const handleMouseMove = (event: React.MouseEvent) => {
    setPosition({ x: event.clientX, y: event.clientY });
  };
  return (
    <div className="h-64 border-2 border-dashed border-gray-300 rounded-2xl flex items-center justify-center bg-gray-50 relative overflow-hidden" onMouseMove={handleMouseMove}>
      {render(position)}
    </div>
  );
};

function App() {
  return (
    <div className="max-w-3xl mx-auto py-12 px-6 font-sans">
      <header className="mb-12 border-b-2 border-gray-100 pb-6">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-2">Experiment 8: Advanced React Patterns</h1>
        <p className="text-lg text-gray-600">Exploring Higher-Order Components and Render Props.</p>
      </header>

      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
          <span className="w-8 h-8 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center text-sm">1</span>
          Higher-Order Component Pattern
        </h2>
        <LoggedCard title="HOC Pattern Implementation" content="This component is wrapped by withLogging which tracks its render lifecycle." />
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
          <span className="w-8 h-8 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-sm">2</span>
          Render Prop Pattern
        </h2>
        <MouseTracker render={({ x, y }) => (
          <div className="bg-white px-8 py-4 rounded-full shadow-lg border border-gray-200 z-10 pointer-events-none">
            <p className="font-mono text-gray-800 text-lg">
              Mouse Coordinates: <span className="text-indigo-600 font-bold">{x}, {y}</span>
            </p>
          </div>
        )} />
      </section>
    </div>
  );
}

export default App;
