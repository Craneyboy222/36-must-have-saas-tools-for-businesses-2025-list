import { useEffect, useState } from 'react';
import axios from 'axios';
import Head from 'next/head';
import { UserList } from '../../components/UserList';
import { Loader } from '../../components/Loader';

const AdminUsersPage = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios
      .get('/api/users')
      .then(response => {
        setUsers(response.data);
        setLoading(false);
      })
      .catch(err => {
        setError(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <Loader />;
  if (error) return <p>Error loading users.</p>;

  return (
    <div>
      <Head>
        <title>Manage Users</title>
      </Head>
      <h1>Manage Users</h1>
      <UserList users={users} />
    </div>
  );
};

export default AdminUsersPage;