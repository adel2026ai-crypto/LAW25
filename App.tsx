
import React, { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './hooks/useAuth';
import DashboardPage from './pages/DashboardPage';
import LoginPage, { LoginPageSkeleton } from './pages/LoginPage';
import WelcomePage from './pages/WelcomePage';
import { ThemeProvider } from './hooks/useTheme';
import { I18nProvider } from './hooks/useI18n';
import PendingApprovalPage from './pages/PendingApprovalPage';
// The seeder has been removed. Client-side seeding is insecure and causes permission errors.
// Data for manual seeding can be found in `services/seederData.ts`.

const App: React.FC = () => {
  const [showWelcome, setShowWelcome] = useState(true);

  // The automatic client-side seeder has been removed to fix the startup crash
  // caused by "Missing or insufficient permissions". Firestore security rules correctly
  // block unauthenticated writes. Seeding should be a one-time, manual process
  // performed via the Firebase Console or a secure admin script.

  if (showWelcome) {
    return (
      <ThemeProvider>
        <I18nProvider>
           <WelcomePage onStarted={() => setShowWelcome(false)} />
        </I18nProvider>
      </ThemeProvider>
    );
  }
  
  return (
    <ThemeProvider>
      <I18nProvider>
        <AuthProvider>
          <Main />
        </AuthProvider>
      </I18nProvider>
    </ThemeProvider>
  );
};

const Main: React.FC = () => {
  const { user, appUser, loading } = useAuth();

  if (loading) {
    return <LoginPageSkeleton />;
  }

  const renderContent = () => {
    if (!user) {
      return <LoginPage />;
    }
    
    // Admin is also 'approved', so this single condition handles both admins and regular users.
    // The DashboardPage will then decide what to show based on the 'isAdmin' flag.
    if (appUser?.status === 'approved') {
      return <DashboardPage />;
    }
    
    if (appUser?.status === 'pending') {
      return <PendingApprovalPage />;
    }
    
    // Fallback case (e.g., user exists in Auth but not in Firestore, or status is undefined)
    return <PendingApprovalPage />;
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-200">
      {renderContent()}
    </div>
  );
};

export default App;
