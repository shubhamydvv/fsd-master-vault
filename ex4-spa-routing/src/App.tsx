import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

const Home = () => <div className="p-8"><h1 className="text-3xl font-bold">Home Page</h1></div>;
const About = () => <div className="p-8"><h1 className="text-3xl font-bold">About Page</h1></div>;

function App() {
  return (
    <BrowserRouter>
      <nav className="p-4 bg-gray-100 flex gap-4">
        <Link to="/" className="text-blue-500 font-bold">Home</Link>
        <Link to="/about" className="text-blue-500 font-bold">About</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
