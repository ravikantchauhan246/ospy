import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { HomePage } from './components/HomePage';
import { WebsiteDashboard } from './components/WebsiteDashboard';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/dashboard/:websiteName" element={<WebsiteDashboard />} />
      </Routes>
    </Router>
  );
}

export default App;
