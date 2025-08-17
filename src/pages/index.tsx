import React from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { useAuth } from '../hooks/useAuth';

const Home = () => {
  const router = useRouter();
  const { user } = useAuth();

  React.useEffect(() => {
    if (!user) {
      router.push('/login');
    }
  }, [user, router]);

  return (
    <div className="container mx-auto p-4">
      <Head>
        <title>Enterprise App</title>
      </Head>
      <main>
        <h1 className="text-2xl font-bold">Welcome to the Enterprise App</h1>
        <p className="mt-2">Manage your projects efficiently with our suite of tools.</p>
      </main>
    </div>
  );
};

export default Home;