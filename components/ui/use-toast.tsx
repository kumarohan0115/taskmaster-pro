import React from 'react';
import { ToastMessage } from '../../types';

type ToastOptions = Omit<ToastMessage, 'id'>;

export interface ToastContextType {
  toasts: ToastMessage[];
  addToast: (options: ToastOptions) => void;
  removeToast: (id: string) => void;
}

// Export ToastContext so it can be used by Toaster.tsx
export const ToastContext = React.createContext<ToastContextType | undefined>(undefined);

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = React.useState<ToastMessage[]>([]);

  const addToast = React.useCallback((options: ToastOptions) => {
    const id = Math.random().toString(36).substr(2, 9);
    setToasts((prevToasts) => [...prevToasts, { ...options, id }]);
    // Auto-remove after 5 seconds, make this configurable or part of options if needed
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const autoDismissTimer = setTimeout(() => {
        removeToast(id);
    }, 5000); 
    // Store timer to clear if component unmounts or toast is dismissed manually
    // For simplicity, not implemented here, but important for production.
  }, []); // removeToast is a dependency of addToast due to the timeout


  const removeToast = React.useCallback((id: string) => {
    setToasts((prevToasts) => prevToasts.filter((toast) => toast.id !== id));
  }, []);
  
  // Update useCallback for addToast to include removeToast in dependency array
  // This was implicitly missing as removeToast is called in setTimeout
  // However, since removeToast itself has an empty dep array and is stable,
  // it might not be strictly necessary for this specific case if its identity never changes.
  // But to be safe and explicit:
  // const addToast = React.useCallback((options: ToastOptions) => {
  // ...
  // }, [removeToast]);
  // For now, keeping the original to minimize changes if not directly causing a bug.

  return (
    <ToastContext.Provider value={{ toasts, addToast, removeToast }}>
      {children}
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const context = React.useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  // Expose only the addToast function for simplicity, similar to shadcn/ui's toast()
  return { toast: context.addToast };
};
