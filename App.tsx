
import React, { useState } from 'react';
import { legalEntityProcess, individualProcess } from './constants';
import Flowchart from './components/Flowchart';

type ProcessType = 'legal' | 'individual';

const App: React.FC = () => {
  const [activeProcess, setActiveProcess] = useState<ProcessType>('legal');

  const header = "💼 Бизнес-процесс: Формирование полезного отпуска электрической энергии";
  const subHeader = "(Типовая модель для компаний группы ПАО «Россети»)";

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-blue-800">
            {header}
          </h1>
          <p className="text-sm sm:text-base text-gray-500 mt-2">
            {subHeader}
          </p>
        </header>

        <div className="flex justify-center mb-8">
          <div className="flex bg-blue-100 rounded-full p-1 shadow-inner">
            <button
              onClick={() => setActiveProcess('legal')}
              className={`px-4 sm:px-6 py-2 text-sm sm:text-base font-semibold rounded-full transition-all duration-300 ${
                activeProcess === 'legal'
                  ? 'bg-white text-blue-700 shadow-md'
                  : 'text-blue-600 hover:bg-blue-200'
              }`}
            >
              Юридические лица
            </button>
            <button
              onClick={() => setActiveProcess('individual')}
              className={`px-4 sm:px-6 py-2 text-sm sm:text-base font-semibold rounded-full transition-all duration-300 ${
                activeProcess === 'individual'
                  ? 'bg-white text-blue-700 shadow-md'
                  : 'text-blue-600 hover:bg-blue-200'
              }`}
            >
              Физические лица
            </button>
          </div>
        </div>

        <main>
          {activeProcess === 'legal' ? (
            <Flowchart processData={legalEntityProcess} />
          ) : (
            <Flowchart processData={individualProcess} />
          )}
        </main>
      </div>
    </div>
  );
};

export default App;
