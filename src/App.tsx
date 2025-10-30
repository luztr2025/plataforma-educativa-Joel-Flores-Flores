import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Videos from './pages/Videos';
import Articles from './pages/Articles';


function App() {
  return (
    <BrowserRouter>
      <nav
        style={{
          display: 'flex',
          gap: '20px',
          padding: '10px',
          backgroundColor: '#f0f0f0',
        }}
      >
        <Link to="/">Home</Link>
        <Link to="/videos">Videos</Link>
        <Link to="/acerca-de">About</Link>
        <Link to="/articles">Articles</Link>

      </nav>

      <Routes>
  <Route path="/" element={<Home />} />
  <Route path="/videos" element={<Videos />} />
  <Route path="/articles" element={<Articles />} />
  <Route path="/articles/:id" element={<ArticleDetail />} />
  <Route path="/acerca-de" element={<About />} />
</Routes>
    </BrowserRouter>
  );
}

export default App;
