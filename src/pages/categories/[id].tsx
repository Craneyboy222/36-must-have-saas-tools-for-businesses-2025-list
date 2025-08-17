import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import axios from 'axios';
import Head from 'next/head';
import { CategoryDetail } from '../../components/CategoryDetail';
import { Loader } from '../../components/Loader';

const CategoryDetailPage = () => {
  const router = useRouter();
  const { id } = router.query;
  const [category, setCategory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (id) {
      axios
        .get(`/api/categories/${id}`)
        .then(response => {
          setCategory(response.data);
          setLoading(false);
        })
        .catch(err => {
          setError(err);
          setLoading(false);
        });
    }
  }, [id]);

  if (loading) return <Loader />;
  if (error) return <p>Error loading category details.</p>;

  return (
    <div>
      <Head>
        <title>Category {id} Details</title>
      </Head>
      <h1>Category Details</h1>
      {category && <CategoryDetail category={category} />}
    </div>
  );
};

export default CategoryDetailPage;