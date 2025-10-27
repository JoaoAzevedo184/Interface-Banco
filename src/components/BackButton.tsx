import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

interface BackButtonProps {
  color?: 'gray' | 'white';
}

const BackButton: React.FC<BackButtonProps> = ({ color = 'gray' }) => {
  const navigate = useNavigate();
  const colorClass = color === 'white' 
    ? 'text-white hover:text-gray-200' 
    : 'text-gray-600 hover:text-gray-800';
  
  return (
    <button 
      onClick={() => navigate(-1)}
      className={`${colorClass} transition-colors`}
    >
      <ChevronRight className="rotate-180" size={24} />
    </button>
  );
};

export default BackButton;