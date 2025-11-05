
import React from 'react';
import { Stage } from '../types';
import StageCard from './StageCard';

interface FlowchartProps {
  processData: Stage[];
}

const ArrowDownIcon: React.FC = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-8 w-8 text-blue-300"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M16 17l-4 4m0 0l-4-4m4 4V3" />
  </svg>
);

const Flowchart: React.FC<FlowchartProps> = ({ processData }) => {
  return (
    <div className="flex flex-col items-center space-y-4">
      {processData.map((stage, index) => (
        <React.Fragment key={stage.id}>
          <StageCard stage={stage} />
          {index < processData.length - 1 && (
            <div className="my-2">
              <ArrowDownIcon />
            </div>
          )}
        </React.Fragment>
      ))}
    </div>
  );
};

export default Flowchart;
