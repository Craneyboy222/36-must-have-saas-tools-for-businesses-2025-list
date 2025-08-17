import React from 'react';
import Head from 'next/head';
import { useAuth } from '../hooks/useAuth';
import { useRouter } from 'next/router';

const Dashboard = () => {
  const { user } = useAuth();
  const router = useRouter();

  React.useEffect(() => {
    if (!user) {
      router.push('/login');
    }
  }, [user, router]);

  return (
    <div className="container mx-auto p-4">
      <Head>
        <title>Dashboard - Enterprise App</title>
      </Head>
      <main>
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="mt-2">Access your projects, tasks, and more.</p>
      </main>
    </div>
  );
};

export default Dashboard;