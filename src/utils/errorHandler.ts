// Centralized error handling utilities
import React from 'react';
import { ERROR_MESSAGES } from './constants';

export interface AppError {
  code: string;
  message: string;
  details?: any;
  timestamp: string;
  stack?: string;
}

export class CustomError extends Error {
  public code: string;
  public details?: any;
  public timestamp: string;

  constructor(code: string, message: string, details?: any) {
    super(message);
    this.name = 'CustomError';
    this.code = code;
    this.details = details;
    this.timestamp = new Date().toISOString();
    
    // Maintains proper stack trace for where our error was thrown
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, CustomError);
    }
  }
}

// Error types
export const ERROR_CODES = {
  VALIDATION_ERROR: 'VALIDATION_ERROR',
  AUTHENTICATION_ERROR: 'AUTHENTICATION_ERROR',
  AUTHORIZATION_ERROR: 'AUTHORIZATION_ERROR',
  NOT_FOUND_ERROR: 'NOT_FOUND_ERROR',
  NETWORK_ERROR: 'NETWORK_ERROR',
  SERVER_ERROR: 'SERVER_ERROR',
  CLIENT_ERROR: 'CLIENT_ERROR',
  RATE_LIMIT_ERROR: 'RATE_LIMIT_ERROR',
  FILE_ERROR: 'FILE_ERROR',
  DATA_ERROR: 'DATA_ERROR'
} as const;

// Error logger
export class ErrorLogger {
  private static errors: AppError[] = [];

  static log(error: Error | CustomError | string, context?: string): void {
    const appError: AppError = {
      code: error instanceof CustomError ? error.code : 'UNKNOWN_ERROR',
      message: typeof error === 'string' ? error : error.message,
      details: {
        context,
        ...(error instanceof CustomError ? error.details : {}),
        originalError: error instanceof Error ? {
          name: error.name,
          stack: error.stack
        } : undefined
      },
      timestamp: new Date().toISOString(),
      stack: error instanceof Error ? error.stack : undefined
    };

    this.errors.unshift(appError);
    
    // Keep only the last 100 errors in memory
    if (this.errors.length > 100) {
      this.errors = this.errors.slice(0, 100);
    }

    // Log to console in development
    if (process.env.NODE_ENV === 'development') {
      console.error('Application Error:', appError);
    }

    // In production, you might want to send this to an error reporting service
    // like Sentry, LogRocket, or similar
    this.reportError(appError);
  }

  static getErrors(): AppError[] {
    return [...this.errors];
  }

  static clearErrors(): void {
    this.errors = [];
  }

  private static reportError(error: AppError): void {
    // This is where you would integrate with error reporting services
    // For now, we'll just store in localStorage for demo purposes
    try {
      const existingErrors = JSON.parse(localStorage.getItem('app_errors') || '[]');
      existingErrors.unshift(error);
      
      // Keep only last 50 errors in localStorage
      const recentErrors = existingErrors.slice(0, 50);
      localStorage.setItem('app_errors', JSON.stringify(recentErrors));
    } catch (e) {
      console.error('Failed to store error in localStorage:', e);
    }
  }
}

// Error handlers for specific scenarios
export const handleApiError = (error: any, context?: string): CustomError => {
  let customError: CustomError;

  if (error.response) {
    // Server responded with error status
    const status = error.response.status;
    const data = error.response.data;

    switch (status) {
      case 400:
        customError = new CustomError(
          ERROR_CODES.CLIENT_ERROR,
          data?.message || ERROR_MESSAGES.VALIDATION,
          { status, data, context }
        );
        break;
      case 401:
        customError = new CustomError(
          ERROR_CODES.AUTHENTICATION_ERROR,
          ERROR_MESSAGES.UNAUTHORIZED,
          { status, data, context }
        );
        break;
      case 403:
        customError = new CustomError(
          ERROR_CODES.AUTHORIZATION_ERROR,
          ERROR_MESSAGES.FORBIDDEN,
          { status, data, context }
        );
        break;
      case 404:
        customError = new CustomError(
          ERROR_CODES.NOT_FOUND_ERROR,
          ERROR_MESSAGES.NOT_FOUND,
          { status, data, context }
        );
        break;
      case 429:
        customError = new CustomError(
          ERROR_CODES.RATE_LIMIT_ERROR,
          ERROR_MESSAGES.RATE_LIMIT,
          { status, data, context }
        );
        break;
      case 500:
      default:
        customError = new CustomError(
          ERROR_CODES.SERVER_ERROR,
          data?.message || ERROR_MESSAGES.GENERIC,
          { status, data, context }
        );
    }
  } else if (error.request) {
    // Network error
    customError = new CustomError(
      ERROR_CODES.NETWORK_ERROR,
      ERROR_MESSAGES.NETWORK,
      { context }
    );
  } else {
    // Other error
    customError = new CustomError(
      ERROR_CODES.CLIENT_ERROR,
      error.message || ERROR_MESSAGES.GENERIC,
      { context }
    );
  }

  ErrorLogger.log(customError, context);
  return customError;
};

export const handleValidationError = (field: string, value: any, rule: string): CustomError => {
  const error = new CustomError(
    ERROR_CODES.VALIDATION_ERROR,
    `Validation failed for field '${field}': ${rule}`,
    { field, value, rule }
  );
  
  ErrorLogger.log(error, 'Validation');
  return error;
};

export const handleFileError = (fileName: string, error: string): CustomError => {
  const customError = new CustomError(
    ERROR_CODES.FILE_ERROR,
    `File error for '${fileName}': ${error}`,
    { fileName, error }
  );
  
  ErrorLogger.log(customError, 'File Processing');
  return customError;
};

export const handleDataError = (operation: string, data: any, error: string): CustomError => {
  const customError = new CustomError(
    ERROR_CODES.DATA_ERROR,
    `Data error during '${operation}': ${error}`,
    { operation, data, error }
  );
  
  ErrorLogger.log(customError, 'Data Processing');
  return customError;
};

// Error boundary helper
export const createErrorBoundary = (fallbackComponent: React.ComponentType<{ error: Error }>) => {
  return class ErrorBoundary extends React.Component<
    { children: React.ReactNode },
    { hasError: boolean; error: Error | null }
  > {
    constructor(props: { children: React.ReactNode }) {
      super(props);
      this.state = { hasError: false, error: null };
    }

    static getDerivedStateFromError(error: Error) {
      return { hasError: true, error };
    }

    componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
      ErrorLogger.log(error, 'React Error Boundary');
      console.error('Error caught by boundary:', error, errorInfo);
    }

    render() {
      if (this.state.hasError && this.state.error) {
        return React.createElement(fallbackComponent, { error: this.state.error });
      }

      return this.props.children;
    }
  };
};

// Utility functions
export const isCustomError = (error: any): error is CustomError => {
  return error instanceof CustomError;
};

export const getErrorMessage = (error: any): string => {
  if (typeof error === 'string') return error;
  if (isCustomError(error)) return error.message;
  if (error instanceof Error) return error.message;
  return ERROR_MESSAGES.GENERIC;
};

export const getErrorCode = (error: any): string => {
  if (isCustomError(error)) return error.code;
  return 'UNKNOWN_ERROR';
};

// Async error wrapper
export const withErrorHandling = <T extends any[], R>(
  fn: (...args: T) => Promise<R>,
  context?: string
) => {
  return async (...args: T): Promise<R> => {
    try {
      return await fn(...args);
    } catch (error) {
      const handledError = handleApiError(error, context);
      throw handledError;
    }
  };
};

// Try-catch wrapper for sync functions
export const tryCatch = <T extends any[], R>(
  fn: (...args: T) => R,
  fallback: R,
  context?: string
) => {
  return (...args: T): R => {
    try {
      return fn(...args);
    } catch (error) {
      ErrorLogger.log(error instanceof Error ? error : new Error(String(error)), context);
      return fallback;
    }
  };
};

// Default error fallback component
export const DefaultErrorFallback: React.FC<{ error: Error }> = ({ error }) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center space-x-3 mb-4">
          <div className="flex-shrink-0">
            <svg className="w-8 h-8 text-red-500" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
          </div>
          <div>
            <h3 className="text-lg font-medium text-gray-900">Application Error</h3>
          </div>
        </div>
        
        <div className="mb-4">
          <p className="text-sm text-gray-600 mb-2">
            Something went wrong. Please try refreshing the page.
          </p>
          <details className="text-xs text-gray-500">
            <summary className="cursor-pointer hover:text-gray-700">
              Technical Details
            </summary>
            <pre className="mt-2 p-2 bg-gray-50 rounded overflow-auto whitespace-pre-wrap">
              {error.message}
            </pre>
          </details>
        </div>
        
        <div className="flex space-x-3">
          <button
            onClick={() => window.location.reload()}
            className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md text-sm font-medium hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            Refresh Page
          </button>
          <button
            onClick={() => window.history.back()}
            className="flex-1 bg-gray-300 text-gray-700 py-2 px-4 rounded-md text-sm font-medium hover:bg-gray-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
          >
            Go Back
          </button>
        </div>
      </div>
    </div>
  );
};

export default ErrorLogger;