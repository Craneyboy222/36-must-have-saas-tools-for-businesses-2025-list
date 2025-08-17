import React from 'react';
import PropTypes from 'prop-types';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

interface DatePickerProps {
  selectedDate: Date | null;
  onChange: (date: Date) => void;
  className?: string;
}

const DatePickerComponent: React.FC<DatePickerProps> = ({ selectedDate, onChange, className }) => {
  return (
    <DatePicker
      selected={selectedDate}
      onChange={onChange}
      className={className}
      aria-label="Date picker"
    />
  );
};

DatePickerComponent.propTypes = {
  selectedDate: PropTypes.instanceOf(Date),
  onChange: PropTypes.func.isRequired,
  className: PropTypes.string,
};

export default DatePickerComponent;
