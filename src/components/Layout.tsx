import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header';
import BottomNavigation from './BottomNavigation';

const Layout: React.FC = () => {
  return (
    <div className="min-vh-100 bg-warning bg-gradient pb-5">
      <Header />
      
      <div className="container py-4">
        <Outlet />
      </div>

      <BottomNavigation />
    </div>
  );
};

export default Layout;
