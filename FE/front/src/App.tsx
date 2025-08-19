import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ErrorBoundary from './components/ErrorBoundary.tsx';
import Navigation from './components/Navigation.tsx';
import SearchPage from './pages/SearchPage.tsx';
import AddPropertyPage from './pages/AddPropertyPage.tsx';
import DetailPage from './pages/DetailPage.tsx';
import './App.css';

function App() {
  return (
    <ErrorBoundary>
      <Router>
        <div className="App">
          <Navigation />
          <main>
            <Routes>
              <Route path="/" element={<SearchPage />} />
              <Route path="/add" element={<AddPropertyPage />} />
              <Route path="/property/:id" element={<DetailPage />} />
            </Routes>
          </main>
        </div>
      </Router>
    </ErrorBoundary>
  );
}

export default App;
