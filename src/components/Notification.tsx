import React from 'react';
import { AiOutlineClose } from 'react-icons/ai';

interface NotificationProps {
  title: string;
  message: string;
  onClose: () => void;
}

const Notification: React.FC<NotificationProps> = ({ title, message, onClose }) => {
  return (
    <div className="border-l-4 border-blue-500 bg-blue-50 p-4 mb-4" role="alert">
      <div className="flex justify-between items-start">
        <div>
          <p className="font-bold">{title}</p>
          <p>{message}</p>
        </div>
        <button onClick={onClose} aria-label="Close notification">
          <AiOutlineClose />
        </button>
      </div>
    </div>
  );
};

export default Notification;