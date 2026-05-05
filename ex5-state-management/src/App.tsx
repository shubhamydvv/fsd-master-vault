import { useState, createContext, useContext, ReactNode } from 'react';

interface AppState {
  theme: 'light' | 'dark';
  user: string | null;
  toggleTheme: () => void;
  login: (name: string) => void;
  logout: () => void;
}

const AppContext = createContext<AppState | undefined>(undefined);

const AppProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const [user, setUser] = useState<string | null>(null);
  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');
  const login = (name: string) => setUser(name);
  const logout = () => setUser(null);

  return (
    <AppContext.Provider value={{ theme, user, toggleTheme, login, logout }}>
      <div className={`min-h-screen ${theme === 'dark' ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'}`}>
        {children}
      </div>
    </AppContext.Provider>
  );
};

const useAppState = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppState must be used within AppProvider');
  return context;
};

const Header = () => {
  const { theme, user, toggleTheme, logout } = useAppState();
  return (
    <header className="p-4 border-b border-gray-700 flex justify-between items-center">
      <h2 className="text-xl font-bold">State Management Lab</h2>
      <div className="flex gap-4 items-center">
        <button onClick={toggleTheme} className="p-2 border rounded">
          {theme === 'light' ? '🌙' : '☀️'}
        </button>
        {user && (
          <div className="flex gap-2 items-center">
            <span>{user}</span>
            <button onClick={logout} className="text-red-500 underline text-sm">Logout</button>
          </div>
        )}
      </div>
    </header>
  );
};

const MainContent = () => {
  const { user, login } = useAppState();
  const [nameInput, setNameInput] = useState('');
  return (
    <main className="p-8 flex flex-col items-center">
      {!user ? (
        <div className="p-6 border border-gray-700 rounded-lg max-w-sm w-full text-center">
          <h3 className="text-2xl mb-4">Welcome</h3>
          <input 
            type="text" 
            placeholder="Your Name" 
            value={nameInput} 
            onChange={(e) => setNameInput(e.target.value)} 
            className="w-full p-2 mb-4 bg-transparent border border-gray-700 rounded"
          />
          <button onClick={() => login(nameInput)} className="w-full py-2 bg-blue-600 rounded">Login</button>
        </div>
      ) : (
        <div className="text-center">
          <h3 className="text-4xl font-bold mb-4">Hello, {user}!</h3>
          <p className="opacity-70">This experiment demonstrates global state management using React Context API.</p>
        </div>
      )}
    </main>
  );
};

function App() {
  return (
    <AppProvider>
      <Header />
      <MainContent />
    </AppProvider>
  );
}

export default App;
