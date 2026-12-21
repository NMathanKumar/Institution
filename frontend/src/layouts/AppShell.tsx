import React, { ReactNode } from 'react';

/**
 * AppShell Layout Component
 * 
 * Layout wrapper for authenticated pages.
 * Provides consistent structure for all protected routes:
 * - Navigation/Sidebar (to be implemented)
 * - Main content area
 * - Footer (optional)
 * 
 * This layout is applied to all routes wrapped with ProtectedRoute.
 * 
 * @param children - Page content to render within the shell
 */
interface AppShellProps {
  children: ReactNode;
}

export const AppShell: React.FC<AppShellProps> = ({ children }) => {
  return (
    <div className="flex h-screen bg-surface">
      {/* Sidebar - To be implemented */}
      {/* <Sidebar /> */}

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header - To be implemented */}
        {/* <Header /> */}

        {/* Page Content */}
        <div className="flex-1 overflow-auto">
          {children}
        </div>

        {/* Footer - Optional */}
        {/* <Footer /> */}
      </main>
    </div>
  );
};

export default AppShell;
