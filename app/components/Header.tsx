"use client";

import { useState } from "react";
import { Search, Zap, Menu, X } from "lucide-react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Zap className="h-8 w-8 text-primary-500" />
            <span className="ml-2 text-xl font-bold text-gray-900 dark:text-white">
              AI Pulse
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <a href="#" className="text-gray-700 dark:text-gray-300 hover:text-primary-500 dark:hover:text-primary-400 font-medium">
              Latest
            </a>
            <a href="#" className="text-gray-700 dark:text-gray-300 hover:text-primary-500 dark:hover:text-primary-400 font-medium">
              Models
            </a>
            <a href="#" className="text-gray-700 dark:text-gray-300 hover:text-primary-500 dark:hover:text-primary-400 font-medium">
              Agents
            </a>
            <a href="#" className="text-gray-700 dark:text-gray-300 hover:text-primary-500 dark:hover:text-primary-400 font-medium">
              Industry
            </a>
          </nav>

          {/* Search & Mobile Menu */}
          <div className="flex items-center space-x-4">
            <button className="p-2 text-gray-500 hover:text-primary-500">
              <Search className="h-5 w-5" />
            </button>
            <button
              className="md:hidden p-2 text-gray-500"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200 dark:border-gray-700">
            <nav className="flex flex-col space-y-4">
              <a href="#" className="text-gray-700 dark:text-gray-300 font-medium">Latest</a>
              <a href="#" className="text-gray-700 dark:text-gray-300 font-medium">Models</a>
              <a href="#" className="text-gray-700 dark:text-gray-300 font-medium">Agents</a>
              <a href="#" className="text-gray-700 dark:text-gray-300 font-medium">Industry</a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}