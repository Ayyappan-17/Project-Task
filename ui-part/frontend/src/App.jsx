import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import DateView from './pages/DateView';
import GalleryView from './pages/GalleryView';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/date" element={<DateView />} />
            <Route path="/gallery" element={<GalleryView />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;