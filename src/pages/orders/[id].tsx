import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import axios from 'axios';
import Head from 'next/head';
import { OrderDetail } from '../../components/OrderDetail';
import { Loader } from '../../components/Loader';

const OrderDetailPage = () => {
  const router = useRouter();
  const { id } = router.query;
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (id) {
      axios
        .get(`/api/orders/${id}`)
        .then(response => {
          setOrder(response.data);
          setLoading(false);
        })
        .catch(err => {
          setError(err);
          setLoading(false);
        });
    }
  }, [id]);

  if (loading) return <Loader />;
  if (error) return <p>Error loading order details.</p>;

  return (
    <div>
      <Head>
        <title>Order {id} Details</title>
      </Head>
      <h1>Order Details</h1>
      {order && <OrderDetail order={order} />}
    </div>
  );
};

export default OrderDetailPage;