
import React from 'react';
import { Nominee } from '../types';
import { NOMINEES } from '../constants';

interface NomineeGridProps {
  selectedId: string;
  onSelect: (id: string) => void;
}

const NomineeGrid: React.FC<NomineeGridProps> = ({ selectedId, onSelect }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {NOMINEES.map((nominee) => (
        <button
          key={nominee.id}
          onClick={() => onSelect(nominee.id)}
          className={`relative group flex flex-col items-center p-4 rounded-2xl transition-all duration-300 border-2 ${
            selectedId === nominee.id
              ? 'border-indigo-600 bg-indigo-50 ring-4 ring-indigo-100'
              : 'border-transparent bg-white hover:border-gray-200 hover:shadow-lg'
          }`}
        >
          <div className="relative w-32 h-32 mb-4 overflow-hidden rounded-full border-4 border-white shadow-md">
            <img
              src={nominee.imageUrl}
              alt={nominee.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
            {selectedId === nominee.id && (
              <div className="absolute inset-0 bg-indigo-600/20 flex items-center justify-center">
                <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
            )}
          </div>
          <h3 className="text-lg font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">
            {nominee.name}
          </h3>
          <p className="text-sm text-gray-500">{nominee.role}</p>
        </button>
      ))}
    </div>
  );
};

export default NomineeGrid;
