import React, { useState, useEffect, createContext, useMemo } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';

import Header from './components/Header.tsx';
import HomePage from './pages/HomePage.tsx';
import ListingPage from './pages/ListingPage.tsx';
import AddListingPage from './pages/AddListingPage.tsx';
import ChatPage from './pages/ChatPage.tsx';
import LoginPage from './pages/LoginPage.tsx';
import SignupPage from './pages/SignupPage.tsx';
import SettingsPage from './pages/SettingsPage.tsx';
import AdminPage from './pages/AdminPage.tsx';
import FavoritesPage from './pages/FavoritesPage.tsx';
import ProfilePage from './pages/ProfilePage.tsx';
import Spinner from './components/Spinner.tsx';

import { getUserById, toggleFavorite as apiToggleFavorite } from './services/api.tsx';
import type { User } from './types.tsx';
import { ThemeContext, type Theme } from './contexts/ThemeContext.tsx';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [theme, setTheme] = useState<Theme>(() => {
    return (localStorage.getItem('theme') as Theme) || 'light';
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  return (
    <HashRouter>
      <Header />
      {/* باقي الكود حق الراوتس */}
    </HashRouter>
  );
};

export default App;