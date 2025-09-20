import React from 'react';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';

export default function App(){
  return (
    <div className="min-h-screen flex">
      <Sidebar />
      <div className="flex-1 p-6 overflow-auto">
        <Navbar />
        
      </div>
    </div>
  )
}
