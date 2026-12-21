import React from 'react';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/common';

/**
 * Dashboard Page (Institution Portal)
 * 
 * Main landing page for authenticated institution users.
 * Displays overview of institution data and quick actions.
 * 
 * Features to implement:
 * - Institution stats (tests administered, results, etc.)
 * - Quick actions (create test, view results, manage team)
 * - Recent activity feed
 * - Navigation to other sections
 * 
 * Currently a placeholder - full implementation in Phase 1b
 */
export const Dashboard: React.FC = () => {
  const { authenticatedUser } = useAuth();

  if (!authenticatedUser) {
    return null;
  }

  return (
    <div className="p-8 max-w-6xl mx-auto">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-text-primary mb-2">
          Welcome back, {authenticatedUser.username}
        </h1>
        <p className="text-text-secondary">
          Manage tests, results, and team members
        </p>
      </div>

      {/* Stats Grid - Placeholder */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {/* Stat Card 1 */}
        <div className="bg-surface rounded-lg shadow-md p-6 border border-border-subtle">
          <p className="text-text-secondary text-sm font-medium mb-2">Total Tests</p>
          <p className="text-4xl font-bold text-brand-primary mb-2">0</p>
          <p className="text-text-muted text-xs">This month</p>
        </div>

        {/* Stat Card 2 */}
        <div className="bg-surface rounded-lg shadow-md p-6 border border-border-subtle">
          <p className="text-text-secondary text-sm font-medium mb-2">Test Takers</p>
          <p className="text-4xl font-bold text-brand-secondary mb-2">0</p>
          <p className="text-text-muted text-xs">Active</p>
        </div>

        {/* Stat Card 3 */}
        <div className="bg-surface rounded-lg shadow-md p-6 border border-border-subtle">
          <p className="text-text-secondary text-sm font-medium mb-2">Average Score</p>
          <p className="text-4xl font-bold text-brand-success mb-2">-</p>
          <p className="text-text-muted text-xs">Last 30 days</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-surface-brand rounded-lg p-6 mb-12">
        <h2 className="text-xl font-bold text-text-primary mb-4">Quick Actions</h2>
        <div className="flex flex-wrap gap-4">
          <Button variant="primary">
            Create New Test
          </Button>
          <Button variant="secondary">
            View Results
          </Button>
          <Button variant="secondary">
            Manage Team
          </Button>
          <Button variant="secondary">
            View Settings
          </Button>
        </div>
      </div>

      {/* Placeholder Content */}
      <div className="bg-surface rounded-lg shadow-md p-8 border-2 border-dashed border-border-subtle">
        <p className="text-text-secondary text-center">
          Dashboard content to be implemented. See IMPLEMENTATION-CHECKLIST.md for details.
        </p>
      </div>
    </div>
  );
};

export default Dashboard;
