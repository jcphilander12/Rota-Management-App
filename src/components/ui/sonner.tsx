import * as React from "react";

interface ToastProps {
  id: string;
  title?: string;
  description?: string;
  variant?: "default" | "destructive";
  duration?: number;
}

interface ToasterProps {
  position?: "top-left" | "top-right" | "bottom-left" | "bottom-right";
  theme?: "light" | "dark" | "system";
}

const ToastContext = React.createContext<{
  toasts: ToastProps[];
  addToast: (toast: Omit<ToastProps, 'id'>) => void;
  removeToast: (id: string) => void;
}>({
  toasts: [],
  addToast: () => {},
  removeToast: () => {},
});

function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = React.useState<ToastProps[]>([]);

  const addToast = React.useCallback((toast: Omit<ToastProps, 'id'>) => {
    const id = Math.random().toString(36).substr(2, 9);
    const newToast = { ...toast, id };
    setToasts(prev => [...prev, newToast]);

    // Auto remove toast after duration
    const duration = toast.duration ?? 4000;
    if (duration > 0) {
      setTimeout(() => {
        setToasts(prev => prev.filter(t => t.id !== id));
      }, duration);
    }
  }, []);

  const removeToast = React.useCallback((id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  // Set global context for toast function
  React.useEffect(() => {
    globalToastContext = { addToast };
  }, [addToast]);

  return (
    <ToastContext.Provider value={{ toasts, addToast, removeToast }}>
      {children}
    </ToastContext.Provider>
  );
}

function Toast({ toast, onClose }: { toast: ToastProps; onClose: () => void }) {
  return (
    <div
      className={`relative pointer-events-auto w-full max-w-sm overflow-hidden rounded-lg border shadow-lg transition-all ${
        toast.variant === 'destructive' 
          ? 'border-destructive bg-destructive text-destructive-foreground' 
          : 'bg-background border-border'
      }`}
    >
      <div className="p-4">
        {toast.title && (
          <div className="text-sm font-semibold">{toast.title}</div>
        )}
        {toast.description && (
          <div className="mt-1 text-sm opacity-90">{toast.description}</div>
        )}
      </div>
      <button
        onClick={onClose}
        className="absolute top-2 right-2 opacity-60 hover:opacity-100 transition-opacity"
      >
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
}

function Toaster({ position = "top-right" }: ToasterProps) {
  const { toasts, removeToast } = React.useContext(ToastContext);

  const positionClasses = {
    "top-left": "top-4 left-4",
    "top-right": "top-4 right-4", 
    "bottom-left": "bottom-4 left-4",
    "bottom-right": "bottom-4 right-4",
  };

  return (
    <div className={`fixed z-50 flex flex-col gap-2 pointer-events-none ${positionClasses[position]}`}>
      {toasts.map((toast) => (
        <Toast
          key={toast.id}
          toast={toast}
          onClose={() => removeToast(toast.id)}
        />
      ))}
    </div>
  );
}

// Hook to use toast
function useToast() {
  const context = React.useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
}

// Simple toast function for compatibility
let globalToastContext: {
  addToast: (toast: Omit<ToastProps, 'id'>) => void;
} | null = null;

const toast = {
  success: (message: string) => {
    globalToastContext?.addToast({
      title: 'Success',
      description: message,
      variant: 'default'
    });
  },
  error: (message: string) => {
    globalToastContext?.addToast({
      title: 'Error',
      description: message,
      variant: 'destructive'
    });
  },
  info: (message: string) => {
    globalToastContext?.addToast({
      title: 'Info',
      description: message,
      variant: 'default'
    });
  }
};

export { Toaster, ToastProvider, useToast, toast };