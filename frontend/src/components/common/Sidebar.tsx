import React, { useState } from 'react';
import { BarChart3, Users, Briefcase, Settings, Menu, X } from "lucide-react";

const Sidebar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleSidebar = () => setIsOpen(!isOpen);

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={toggleSidebar}
        className="fixed top-4 left-4 z-30 p-2 bg-white rounded-lg shadow lg:hidden"
        aria-label="Toggle menu"
      >
        <Menu className="w-6 h-6 text-gray-700" />
      </button>

      {/* Mobile Sidebar Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black bg-opacity-50 lg:hidden"
          onClick={toggleSidebar}
        />
      )}

      {/* Sidebar Container */}
      <div
        className={`fixed left-0 top-0 w-64 h-full bg-gray-400 border-r border-gray-200 z-50 transform transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0 lg:block`}
      >
        <div className="p-6">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-bold text-gray-900">CRM Dashboard</h1>
            </div>
            
            {/* Close button for mobile */}
            <button 
              onClick={toggleSidebar}
              className="lg:hidden p-1 text-gray-500 hover:text-gray-700"
              aria-label="Close menu"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-2">
            <a href="#" className="flex items-center gap-3 px-3 py-2 text-blue-600 bg-blue-50 rounded-lg font-medium">
              <BarChart3 className="w-5 h-5" />
              Dashboard
            </a>
            <a href="#" className="flex items-center gap-3 px-3 py-2 text-gray-50 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors">
              <Users className="w-5 h-5" />
              Customers
            </a>
            <a href="#" className="flex items-center gap-3 px-3 py-2 text-gray-50 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors">
              <Briefcase className="w-5 h-5" />
              Campaigns
            </a>
            <a href="#" className="flex items-center gap-3 px-3 py-2 text-gray-50 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors">
              <Settings className="w-5 h-5" />
              Settings
            </a>
          </nav>
        </div>
      </div>
    </>
  );
};

export default Sidebar;