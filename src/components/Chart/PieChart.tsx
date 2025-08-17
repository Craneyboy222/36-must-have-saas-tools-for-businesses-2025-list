import React from 'react';
import { Pie } from 'react-chartjs-2';
import 'chart.js/auto';
import { useTheme } from 'next-themes';
import { ChartData, ChartOptions } from 'chart.js';
import LoadingSpinner from '../LoadingSpinner';
import ErrorBoundary from '../ErrorBoundary';

interface PieChartProps {
  data: ChartData<'pie'>;
  options?: ChartOptions<'pie'>;
  loading: boolean;
  error: boolean;
  ariaLabel?: string;
}

const PieChart: React.FC<PieChartProps> = ({ data, options, loading, error, ariaLabel }) => {
  const { theme } = useTheme();
  const chartOptions: ChartOptions<'pie'> = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: !!options?.plugins?.title?.display,
        text: options?.plugins?.title?.text || '',
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            return `${context.label}: ${context.raw}`;
          }
        }
      }
    },
    ...options
  };

  return (
    <ErrorBoundary>
      {loading ? (
        <LoadingSpinner aria-label="Loading pie chart..." />
      ) : error ? (
        <div role="alert" aria-live="assertive" className="text-red-500">
          Failed to load chart data.
        </div>
      ) : (
        <Pie data={data} options={chartOptions} aria-label={ariaLabel || 'Pie chart'} />
      )}
    </ErrorBoundary>
  );
};

export default PieChart;
