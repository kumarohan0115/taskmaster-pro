
import React from 'react';

interface PasswordStrengthIndicatorProps {
  password?: string;
}

const PasswordStrengthIndicator: React.FC<PasswordStrengthIndicatorProps> = ({ password = "" }) => {
  const getStrength = (pass: string) => {
    let score = 0;
    if (!pass) return 0;

    if (pass.length >= 8) score++;
    if (pass.length >= 12) score++;
    if (/[A-Z]/.test(pass)) score++;
    if (/[a-z]/.test(pass)) score++;
    if (/[0-9]/.test(pass)) score++;
    if (/[^A-Za-z0-9]/.test(pass)) score++;
    
    if (pass.length < 8 && score > 1) score = 1;
    return Math.min(score, 4);
  };

  const strength = getStrength(password);

  const strengthLabels = ['Very Weak', 'Weak', 'Okay', 'Good', 'Strong'];
  const strengthColors = [
    'bg-red-500',
    'bg-red-500',
    'bg-yellow-500',
    'bg-lime-500',
    'bg-green-500'
  ];
  
  const currentScoreForLabel = Math.min(strength, strengthLabels.length -1);


  return (
    <div className="mt-2">
      <div className="flex space-x-1 h-2 rounded-full overflow-hidden">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className={`flex-1 rounded ${
              index < strength ? strengthColors[currentScoreForLabel] : 'bg-gray-300 dark:bg-gray-600'
            }`}
          />
        ))}
      </div>
      {password && (
        <p className={`text-xs mt-1 ${
            strength === 0 ? 'text-red-500' : 
            strength === 1 ? 'text-red-500' :
            strength === 2 ? 'text-yellow-600 dark:text-yellow-400' :
            strength === 3 ? 'text-lime-600 dark:text-lime-400' :
            'text-green-600 dark:text-green-400'
        }`}>
          Strength: {strengthLabels[currentScoreForLabel]}
        </p>
      )}
    </div>
  );
};

export default PasswordStrengthIndicator;
