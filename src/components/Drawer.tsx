import React from 'react';
import { Transition } from '@headlessui/react';

interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const Drawer: React.FC<DrawerProps> = ({ isOpen, onClose, children }) => {
  return (
    <Transition show={isOpen}>
      <div className="fixed inset-0 overflow-hidden z-50">
        <div className="absolute inset-0 bg-black opacity-50" aria-hidden="true" onClick={onClose} />
        <div className="fixed inset-y-0 right-0 max-w-full flex">
          <div className="w-screen max-w-md">
            <div className="h-full flex flex-col bg-white shadow-xl overflow-y-scroll">
              <button className="p-4 text-lg" onClick={onClose} aria-label="Close Drawer">Close</button>
              {children}
            </div>
          </div>
        </div>
      </div>
    </Transition>
  );
};

export default Drawer;
