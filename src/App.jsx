import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/pages/Home';
import About from './components/pages/About';
import UsersList from './components/pages/UsersList';
import UserDetail from './components/pages/UserDetail';
// App.css removed


function App() {
  return (
    <div className="flex flex-col min-h-screen bg-bg text-text font-sans">
      <Navbar />
      <main className="flex-1 w-full max-w-7xl mx-auto p-8 box-border">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/users" element={<UsersList />} />
          <Route path="/users/:id" element={<UserDetail />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
