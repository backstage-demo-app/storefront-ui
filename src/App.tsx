import { Routes, Route } from 'react-router-dom';
import './App.css';

function Home() {
  return (
    <div className="container">
      <header className="header">
        <h1>storefront-ui</h1>
        <p>storefront</p>
      </header>
      <main className="main">
        <div className="card">
          <h2>Welcome</h2>
          <p>
            This application was scaffolded using a Backstage Software Template.
            Edit <code>src/App.tsx</code> and save to see the changes.
          </p>
        </div>
        <div className="card">
          <h2>Resources</h2>
          <ul>
            <li><a href="https://react.dev" target="_blank" rel="noopener noreferrer">React Documentation</a></li>
            <li><a href="https://vitejs.dev" target="_blank" rel="noopener noreferrer">Vite Documentation</a></li>
            <li><a href="https://backstage.io" target="_blank" rel="noopener noreferrer">Backstage Documentation</a></li>
          </ul>
        </div>
      </main>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
    </Routes>
  );
}

export default App;
