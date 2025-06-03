import React, { useEffect, useState } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from './store';
import { setUserAndSession, clearAuth, setInitialized } from './store/authSlice';
import { supabase } from './services/supabaseClient';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import DashboardPage from './pages/DashboardPage';
import ToolsPage from './pages/ToolsPage';
import { ToastProvider } from './components/ui/use-toast';
import { Toaster } from './components/ui/Toaster'; // For displaying toasts
import { User, Session } from './types';


const App: React.FC = () => {
  const dispatch: AppDispatch = useDispatch();
  const { isInitialized } = useSelector((state: RootState) => state.auth);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== 'undefined' && window.localStorage) {
      const savedMode = localStorage.getItem('darkMode');
      // Ensure window.matchMedia is available (it might not be in SSR or older environments)
      const prefersDark = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)').matches : false;
      return savedMode ? JSON.parse(savedMode) : prefersDark;
    }
    return false; // Default to light mode if localStorage is not available
  });

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.setItem('darkMode', JSON.stringify(isDarkMode));
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => {
    setIsDarkMode((prevMode: boolean) => !prevMode);
  };
  
  useEffect(() => {
    const getSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session && session.user) {
        dispatch(setUserAndSession({ user: session.user as User, session: session as Session }));
      } else {
        dispatch(clearAuth()); 
      }
      dispatch(setInitialized(true));
    };
    getSession();

    const { data: authListener } = supabase.auth.onAuthStateChange(async (_event, session) => {
      if (session && session.user) {
        dispatch(setUserAndSession({ user: session.user as User, session: session as Session }));
      } else {
        dispatch(clearAuth());
      }
      // Ensure initialization is marked true after first auth event if not already.
      // getSession() above should handle initial setInitialized.
      if(!isInitialized && _event !== 'INITIAL_SESSION') { // Avoid redundant setInitialized if getSession already did it.
         dispatch(setInitialized(true));
      } else if (_event === 'INITIAL_SESSION' && !isInitialized) { // Handle if INITIAL_SESSION is the first thing
         dispatch(setInitialized(true));
      }
    });

    return () => {
      authListener?.subscription.unsubscribe();
    };
  }, [dispatch, isInitialized]);


  if (!isInitialized) {
     return (
      <div className="flex items-center justify-center h-screen bg-background text-foreground">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        <p className="ml-4 text-lg">Initializing Application...</p>
      </div>
    );
  }

  return (
    <ToastProvider> 
      <HashRouter>
        <Layout isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode}>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            
            <Route element={<ProtectedRoute />}>
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/tools" element={<ToolsPage />} />
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
            </Route>
            
            <Route path="*" element={<Navigate to="/login" replace />} /> {/* Or a 404 page */}
          </Routes>
        </Layout>
      </HashRouter>
      <Toaster /> {/* Toaster now consumes context from ToastProvider */}
    </ToastProvider>
  );
};

export default App;
