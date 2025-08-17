import React from 'react';
import Head from 'next/head';
import { useAuth } from '../hooks/useAuth';
import { useRouter } from 'next/router';

const Orders = () => {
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
        <title>Orders - Enterprise App</title>
      </Head>
      <main>
        <h1 className="text-2xl font-bold">Orders</h1>
        <p className="mt-2">Manage your orders here.</p>
      </main>
    </div>
  );
};

export default Orders;