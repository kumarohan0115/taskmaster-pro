import React from 'react';
import { Toast } from './Toast';
import { ToastContext, ToastContextType }  from './use-toast'; // Import context

export const Toaster: React.FC = () => {
  const context = React.useContext<ToastContextType | undefined>(ToastContext);

  if (!context) {
    // This should not happen if Toaster is used within ToastProvider
    // console.warn("Toaster used outside of ToastProvider or context is undefined");
    return null; 
  }

  const { toasts, removeToast } = context;

  if (!toasts.length) {
    return null;
  }

  return (
    <div className="fixed bottom-0 right-0 p-4 space-y-2 max-w-sm w-full z-50">
      {toasts.map((toast) => (
        <Toast key={toast.id} toast={toast} onDismiss={removeToast} />
      ))}
    </div>
  );
};
