import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import TopHeader from './TopHeader';
import './AppLayout.css';

export default function AppLayout() {
  return (
    <div className="app-container">
      <div className="radar-bg"></div>
      <div className="satellite-orbiter"></div>
      <Sidebar />
      <div className="main-content">
        <TopHeader />
        <main className="page-content animate-fade-in">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
