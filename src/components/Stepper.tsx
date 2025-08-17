import React from 'react';

interface StepperProps {
  steps: string[];
  currentStep: number;
}

const Stepper: React.FC<StepperProps> = ({ steps, currentStep }) => {
  return (
    <div className="flex items-center">
      {steps.map((step, index) => (
        <div key={index} className="flex items-center">
          <div
            className={`rounded-full w-8 h-8 flex items-center justify-center border-2 ${
              index <= currentStep ? 'bg-blue-500' : 'bg-gray-200'
            }`}
            aria-current={index === currentStep ? 'step' : undefined}
          >
            {index + 1}
          </div>
          {index < steps.length - 1 && <div className="flex-1 border-t-2 border-gray-300 mx-2" />}
        </div>
      ))}
    </div>
  );
};

export default Stepper;
