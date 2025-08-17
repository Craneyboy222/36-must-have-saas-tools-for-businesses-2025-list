import { useEffect, useState } from 'react';
import axios from 'axios';
import Head from 'next/head';
import { AnalyticsDashboard } from '../../components/AnalyticsDashboard';
import { Loader } from '../../components/Loader';

const AdminAnalyticsPage = () => {
  const [analyticsData, setAnalyticsData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios
      .get('/api/analytics')
      .then(response => {
        setAnalyticsData(response.data);
        setLoading(false);
      })
      .catch(err => {
        setError(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <Loader />;
  if (error) return <p>Error loading analytics data.</p>;

  return (
    <div>
      <Head>
        <title>Analytics</title>
      </Head>
      <h1>Analytics</h1>
      {analyticsData && <AnalyticsDashboard data={analyticsData} />}
    </div>
  );
};

export default AdminAnalyticsPage;