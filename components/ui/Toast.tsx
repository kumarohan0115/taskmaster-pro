
import React from 'react';
import { ToastMessage } from '../../types';
import { Button } from './Button'; // Assuming Button component is in the same directory or adjust path

interface ToastProps {
  toast: ToastMessage;
  onDismiss: (id: string) => void;
}

export const Toast: React.FC<ToastProps> = ({ toast, onDismiss }) => {
  const { id, title, description, variant = 'default' } = toast;

  const bgColor = variant === 'destructive' 
    ? 'bg-red-600 dark:bg-red-700' 
    : 'bg-slate-900 dark:bg-slate-200';
  const textColor = variant === 'destructive' 
    ? 'text-white' 
    : 'text-white dark:text-slate-900';

  return (
    <div
      className={`p-4 rounded-md shadow-lg ${bgColor} ${textColor} flex justify-between items-start max-w-sm w-full`}
    >
      <div>
        <h3 className="font-semibold">{title}</h3>
        {description && <p className="text-sm opacity-90">{description}</p>}
      </div>
      <Button
        variant="ghost"
        size="sm"
        onClick={() => onDismiss(id)}
        className={`ml-4 -mr-1 -mt-1 ${variant === 'destructive' ? 'text-red-100 hover:bg-red-700' : 'text-slate-300 dark:text-slate-600 hover:bg-slate-800 dark:hover:bg-slate-300'}`}
      >
        <XIcon className="h-5 w-5" />
      </Button>
    </div>
  );
};

const XIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </svg>
);
