
import React from 'react';

interface StarRatingProps {
  value: number;
  onChange: (value: number) => void;
  label: string;
  description: string;
}

const StarRating: React.FC<StarRatingProps> = ({ value, onChange, label, description }) => {
  return (
    <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm transition-all hover:shadow-md">
      <div className="mb-4">
        <h4 className="text-lg font-semibold text-gray-900">{label}</h4>
        <p className="text-sm text-gray-500">{description}</p>
      </div>
      <div className="flex gap-2">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => onChange(star)}
            className={`w-10 h-10 flex items-center justify-center rounded-lg transition-all ${
              value >= star
                ? 'bg-yellow-100 text-yellow-500 scale-110'
                : 'bg-gray-50 text-gray-300 hover:bg-gray-100'
            }`}
          >
            <svg
              className={`w-6 h-6 ${value >= star ? 'fill-current' : 'fill-none'}`}
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
          </button>
        ))}
      </div>
    </div>
  );
};

export default StarRating;
