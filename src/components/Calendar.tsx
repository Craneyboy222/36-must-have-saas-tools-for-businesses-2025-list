import React from 'react';
import PropTypes from 'prop-types';
import { Calendar as ReactCalendar } from 'react-calendar';

interface CalendarProps {
  onChange: (date: Date) => void;
  className?: string;
}

const Calendar: React.FC<CalendarProps> = ({ onChange, className }) => {
  return (
    <div className={className} aria-label="Calendar">
      <ReactCalendar onChange={onChange} />
    </div>
  );
};

Calendar.propTypes = {
  onChange: PropTypes.func.isRequired,
  className: PropTypes.string,
};

export default Calendar;
