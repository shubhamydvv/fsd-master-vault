import './App.css';

function App() {
  return (
    <div className="glass-container h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 to-purple-600">
      <div className="glass-card p-12 bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl shadow-2xl text-white max-w-md w-full">
        <h1 className="text-4xl font-bold mb-6">Glassmorphism UI</h1>
        <p className="mb-8 opacity-90 text-lg">
          Experimenting with modern translucent design systems and backdrop filters.
        </p>
        <button className="w-full py-4 bg-white/30 hover:bg-white/40 border border-white/50 rounded-xl font-semibold transition-all">
          Explore Effects
        </button>
      </div>
    </div>
  );
}

export default App;
