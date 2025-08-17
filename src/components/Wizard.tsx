import React, { useState } from 'react';
import Stepper from './Stepper';

interface WizardProps {
  steps: React.ReactNode[];
}

const Wizard: React.FC<WizardProps> = ({ steps }) => {
  const [currentStep, setCurrentStep] = useState(0);

  const nextStep = () => setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1));
  const prevStep = () => setCurrentStep((prev) => Math.max(prev - 1, 0));

  return (
    <div>
      <Stepper steps={steps.map((_, index) => `Step ${index + 1}`)} currentStep={currentStep} />
      <div className="mt-4">{steps[currentStep]}</div>
      <div className="mt-4 flex justify-between">
        <button onClick={prevStep} disabled={currentStep === 0} aria-label="Previous Step">
          Previous
        </button>
        <button onClick={nextStep} disabled={currentStep === steps.length - 1} aria-label="Next Step">
          Next
        </button>
      </div>
    </div>
  );
};

export default Wizard;
