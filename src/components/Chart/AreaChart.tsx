import React from 'react';
import { Line } from 'react-chartjs-2';
import 'chart.js/auto';
import { useTheme } from 'next-themes';
import { ChartData, ChartOptions } from 'chart.js';
import LoadingSpinner from '../LoadingSpinner';
import ErrorBoundary from '../ErrorBoundary';

interface AreaChartProps {
  data: ChartData<'line'>;
  options?: ChartOptions<'line'>;
  loading: boolean;
  error: boolean;
  ariaLabel?: string;
}

const AreaChart: React.FC<AreaChartProps> = ({ data, options, loading, error, ariaLabel }) => {
  const { theme } = useTheme();
  const chartOptions: ChartOptions<'line'> = {
    responsive: true,
    scales: {
      x: {
        type: 'time',
        time: {
          unit: 'month'
        }
      },
      y: {
        beginAtZero: true
      }
    },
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
        <LoadingSpinner aria-label="Loading area chart..." />
      ) : error ? (
        <div role="alert" aria-live="assertive" className="text-red-500">
          Failed to load chart data.
        </div>
      ) : (
        <Line data={data} options={chartOptions} aria-label={ariaLabel || 'Area chart'} />
      )}
    </ErrorBoundary>
  );
};

export default AreaChart;
