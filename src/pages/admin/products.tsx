import { useEffect, useState } from 'react';
import axios from 'axios';
import Head from 'next/head';
import { ProductList } from '../../components/ProductList';
import { Loader } from '../../components/Loader';

const AdminProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios
      .get('/api/products')
      .then(response => {
        setProducts(response.data);
        setLoading(false);
      })
      .catch(err => {
        setError(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <Loader />;
  if (error) return <p>Error loading products.</p>;

  return (
    <div>
      <Head>
        <title>Manage Products</title>
      </Head>
      <h1>Manage Products</h1>
      <ProductList products={products} />
    </div>
  );
};

export default AdminProductsPage;