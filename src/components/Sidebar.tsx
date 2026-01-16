import { useCertificate } from '../context/CertificateContext';
import { DesignStep } from './steps/DesignStep';
import { DataStep } from './steps/DataStep';
import { ExportStep } from './steps/ExportStep';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export function Sidebar() {
  const { state, nextStep, prevStep } = useCertificate();

  return (
    <div className="w-96 h-full bg-white border-r border-musa-border overflow-y-auto">
      <div className="p-6">
        {state.currentStep === 1 && <DesignStep />}
        {state.currentStep === 2 && <DataStep />}
        {state.currentStep === 3 && <ExportStep />}

        <div className="flex gap-3 mt-8 pt-6 border-t border-musa-border">
          {state.currentStep > 1 && (
            <button
              onClick={prevStep}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-3 border border-musa-border rounded-lg hover:bg-gray-50 transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
              <span>Anterior</span>
            </button>
          )}

          {state.currentStep < 3 && (
            <button
              onClick={nextStep}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-musa-primary text-white rounded-lg hover:bg-musa-accent transition-colors"
            >
              <span>Siguiente</span>
              <ChevronRight className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
