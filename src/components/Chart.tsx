import React from 'react';
import { Bar } from 'react-chartjs-2';
import PropTypes from 'prop-types';

type ChartType = 'bar' | 'line' | 'pie';

interface ChartProps {
  data: any;
  type: ChartType;
  options?: any;
  className?: string;
}

const Chart: React.FC<ChartProps> = ({ data, type, options, className }) => {
  const renderChart = () => {
    switch (type) {
      case 'bar':
        return <Bar data={data} options={options} className={className} aria-label="Bar chart" />;
      // Additional chart types can be added here
      default:
        return null;
    }
  };

  return <div>{renderChart()}</div>;
};

Chart.propTypes = {
  data: PropTypes.object.isRequired,
  type: PropTypes.string.isRequired,
  options: PropTypes.object,
  className: PropTypes.string,
};

export default Chart;
