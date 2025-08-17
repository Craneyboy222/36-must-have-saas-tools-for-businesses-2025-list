import { useEffect, useState } from 'react';
import axios from 'axios';
import Head from 'next/head';
import { CategoryList } from '../components/CategoryList';
import { Loader } from '../components/Loader';

const CategoriesPage = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios
      .get('/api/categories')
      .then(response => {
        setCategories(response.data);
        setLoading(false);
      })
      .catch(err => {
        setError(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <Loader />;
  if (error) return <p>Error loading categories.</p>;

  return (
    <div>
      <Head>
        <title>Categories</title>
      </Head>
      <h1>Categories</h1>
      <CategoryList categories={categories} />
    </div>
  );
};

export default CategoriesPage;