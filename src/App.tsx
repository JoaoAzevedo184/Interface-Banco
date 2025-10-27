import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Transfer from './pages/Transfer';
import Cards from './pages/Cards';
import Extract from './pages/Extract';
import Payment from './pages/Payment';
import './App.css';

const App: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Navigate to="/home" replace />} />
        <Route path="home" element={<Home />} />
        <Route path="transfer" element={<Transfer />} />
        <Route path="cards" element={<Cards />} />
        <Route path="extract" element={<Extract />} />
        <Route path="payment" element={<Payment />} />
        <Route path="*" element={<Navigate to="/home" replace />} />
      </Route>
    </Routes>
  );
};

export default App;