import { useCertificate } from '../context/CertificateContext';

const steps = [
  { number: 1, label: 'Diseño' },
  { number: 2, label: 'Datos' },
  { number: 3, label: 'Exportar' },
];

export function Stepper() {
  const { state, setCurrentStep } = useCertificate();

  return (
    <div className="flex items-center justify-center gap-8 mb-8">
      {steps.map((step, index) => (
        <div key={step.number} className="flex items-center">
          <button
            onClick={() => setCurrentStep(step.number)}
            className={`flex items-center justify-center w-12 h-12 rounded-full font-semibold transition-all ${
              state.currentStep === step.number
                ? 'bg-musa-primary text-white shadow-lg'
                : state.currentStep > step.number
                ? 'bg-musa-accent text-white'
                : 'bg-gray-300 text-gray-600'
            }`}
          >
            {step.number}
          </button>
          {index < steps.length - 1 && (
            <div
              className={`w-16 h-1 mx-2 transition-all ${
                state.currentStep > step.number
                  ? 'bg-musa-accent'
                  : 'bg-gray-300'
              }`}
            />
          )}
        </div>
      ))}
    </div>
  );
}
