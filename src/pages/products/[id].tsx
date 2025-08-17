import React from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import { useAuth } from '../../hooks/useAuth';

const ProductDetail = () => {
  const { query } = useRouter();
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
        <title>Product Detail - Enterprise App</title>
      </Head>
      <main>
        <h1 className="text-2xl font-bold">Product Detail</h1>
        <p>Product ID: {query.id}</p>
      </main>
    </div>
  );
};

export default ProductDetail;