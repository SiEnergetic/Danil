
import React from 'react';
import { Stage } from '../types';

interface StageCardProps {
  stage: Stage;
}

const UserGroupIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor">
    <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0110 9c-1.55 0-2.958.427-4.122 1.165a6.97 6.97 0 00-1.5 4.33c0 .34.024.673.07 1h10.86zM16 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0114 9c-.237 0-.469.02-.7.055a6.964 6.964 0 00-1.858 3.482 4.982 4.982 0 011.608 1.465A6.97 6.97 0 0016 16c0 .34.024.673.07 1h.93zM4 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5.01 5.01 0 012 9c.237 0 .469.02.7.055a6.964 6.964 0 001.858 3.482 4.982 4.982 0 01-1.608 1.465A6.97 6.97 0 004 16c0 .34.024.673.07 1H3.07z" />
  </svg>
);

const ClipboardListIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor">
    <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
    <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd" />
  </svg>
);

const SwitchHorizontalIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
  </svg>
);

const StageCard: React.FC<StageCardProps> = ({ stage }) => {
  return (
    <div className="w-full max-w-3xl bg-white border border-gray-200 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden">
      <div className="p-5">
        <div className="flex items-center space-x-4">
          <div className="flex-shrink-0 bg-blue-600 text-white rounded-full h-12 w-12 flex items-center justify-center font-bold text-xl">
            {stage.id}
          </div>
          <h3 className="text-lg font-bold text-gray-800">{stage.title}</h3>
        </div>
      </div>
      <div className="bg-gray-50 px-5 py-4 border-t border-gray-200">
        <div className="space-y-4">
          
          {/* Performer Section */}
          <div>
            <div className="flex items-center text-sm font-semibold text-gray-600 mb-2">
              <UserGroupIcon className="h-5 w-5 mr-2 text-blue-500" />
              <span>Кто выполняет:</span>
            </div>
            <p className="text-gray-700 ml-7">{stage.performer}</p>
          </div>
          
          {/* Description Section */}
          <div>
            <div className="flex items-center text-sm font-semibold text-gray-600 mb-2">
              <ClipboardListIcon className="h-5 w-5 mr-2 text-green-500" />
              <span>Что происходит:</span>
            </div>
            <ul className="list-disc list-inside space-y-1 ml-7 text-gray-700">
              {stage.description.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
          
          {/* Data Flow Section */}
          <div>
            <div className="flex items-center text-sm font-semibold text-gray-600 mb-2">
              <SwitchHorizontalIcon className="h-5 w-5 mr-2 text-purple-500" />
              <span>Потоки данных:</span>
            </div>
            <p className="text-gray-700 font-mono text-xs bg-gray-100 p-2 rounded-md ml-7">
              {stage.dataFlow}
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default StageCard;
