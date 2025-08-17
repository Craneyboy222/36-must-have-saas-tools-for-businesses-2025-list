import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useAuth } from '../hooks/useAuth';
import { useRouter } from 'next/router';

const Products = () => {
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
        <title>Products - Enterprise App</title>
      </Head>
      <main>
        <h1 className="text-2xl font-bold">Products</h1>
        <ul className="mt-4">
          <li>
            <Link href="/products/1">
              <a className="text-blue-500 hover:underline">Product 1</a>
            </Link>
          </li>
          <li>
            <Link href="/products/2">
              <a className="text-blue-500 hover:underline">Product 2</a>
            </Link>
          </li>
        </ul>
      </main>
    </div>
  );
};

export default Products;