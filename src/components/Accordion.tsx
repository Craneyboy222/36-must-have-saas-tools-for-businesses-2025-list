import React, { useState } from 'react';

interface AccordionProps {
  title: string;
  content: React.ReactNode;
}

const Accordion: React.FC<AccordionProps> = ({ title, content }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleOpen = () => setIsOpen(!isOpen);

  return (
    <div className="accordion-component">
      <button onClick={toggleOpen} className="w-full text-left bg-gray-200 p-2" aria-expanded={isOpen}>
        {title}
      </button>
      {isOpen && <div className="p-2 border-t">{content}</div>}
    </div>
  );
};

export default Accordion;