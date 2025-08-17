import { useEffect, useState } from 'react';
import axios from 'axios';
import Head from 'next/head';
import { OrderList } from '../../components/OrderList';
import { Loader } from '../../components/Loader';

const AdminOrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios
      .get('/api/orders')
      .then(response => {
        setOrders(response.data);
        setLoading(false);
      })
      .catch(err => {
        setError(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <Loader />;
  if (error) return <p>Error loading orders.</p>;

  return (
    <div>
      <Head>
        <title>Manage Orders</title>
      </Head>
      <h1>Manage Orders</h1>
      <OrderList orders={orders} />
    </div>
  );
};

export default AdminOrdersPage;