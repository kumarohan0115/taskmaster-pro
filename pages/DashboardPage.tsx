
import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Link } from 'react-router-dom';

const DashboardPage: React.FC = () => {
  const { user } = useSelector((state: RootState) => state.auth);

  const userName = user?.user_metadata?.full_name || user?.email;

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Dashboard</h1>
      <Card>
        <CardHeader>
          <CardTitle>Welcome, {userName || 'User'}!</CardTitle>
          <CardDescription>This is your personalized dashboard.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <p>You are successfully logged in. From here, you can manage your account or navigate to other tools.</p>
          <div>
            <Button asChild>
              <Link to="/tools">Go to Task Manager</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
       <Card>
        <CardHeader>
          <CardTitle>User Information</CardTitle>
        </CardHeader>
        <CardContent>
          {user && (
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><strong>User ID:</strong> {user.id}</li>
              <li><strong>Email:</strong> {user.email}</li>
              <li><strong>Name:</strong> {user.user_metadata?.full_name || 'Not provided'}</li>
              <li><strong>Last Sign In:</strong> {user.last_sign_in_at ? new Date(user.last_sign_in_at).toLocaleString() : 'N/A'}</li>
              <li><strong>Account Created:</strong> {user.created_at ? new Date(user.created_at).toLocaleString() : 'N/A'}</li>
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default DashboardPage;
