import React from 'react';
import classNames from 'classnames';
import { AiOutlineClose } from 'react-icons/ai';

type AlertProps = {
  type: 'success' | 'error' | 'info' | 'warning';
  message: string;
  onClose: () => void;
};

const Alert: React.FC<AlertProps> = ({ type, message, onClose }) => {
  const alertClass = classNames('p-4 rounded-md flex items-center justify-between', {
    'bg-green-100 text-green-700': type === 'success',
    'bg-red-100 text-red-700': type === 'error',
    'bg-blue-100 text-blue-700': type === 'info',
    'bg-yellow-100 text-yellow-700': type === 'warning',
  });

  return (
    <div className={alertClass} role="alert" aria-live="assertive">
      <span>{message}</span>
      <button onClick={onClose} aria-label="Close alert">
        <AiOutlineClose className="text-lg" />
      </button>
    </div>
  );
};

export default Alert;