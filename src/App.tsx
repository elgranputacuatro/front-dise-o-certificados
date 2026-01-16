import { CertificateProvider } from './context/CertificateContext';
import { Stepper } from './components/Stepper';
import { Sidebar } from './components/Sidebar';
import { CertificateCanvas } from './components/CertificateCanvas';

function App() {
  return (
    <CertificateProvider>
      <div className="min-h-screen bg-musa-bg">
        <div className="h-screen flex flex-col">
          <header className="bg-white border-b border-musa-border px-6 py-6">
            <Stepper />
          </header>

          <div className="flex-1 flex overflow-hidden">
            <Sidebar />

            <main className="flex-1 p-6 flex items-center justify-center overflow-hidden">
              <div className="w-full h-full max-w-7xl mx-auto">
                <CertificateCanvas />
              </div>
            </main>
          </div>
        </div>
      </div>
    </CertificateProvider>
  );
}

export default App;
