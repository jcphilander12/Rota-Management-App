import * as React from "react";
import { cn } from "./utils";

// Simple form components without external dependencies

interface FormProps extends React.FormHTMLAttributes<HTMLFormElement> {
  children: React.ReactNode;
}

interface FormItemProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

interface FormLabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  children: React.ReactNode;
  error?: boolean;
}

interface FormControlProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

interface FormDescriptionProps extends React.HTMLAttributes<HTMLParagraphElement> {
  children: React.ReactNode;
}

interface FormMessageProps extends React.HTMLAttributes<HTMLParagraphElement> {
  children?: React.ReactNode;
  error?: string;
}

function Form({ className, children, ...props }: FormProps) {
  return (
    <form className={cn("space-y-4", className)} {...props}>
      {children}
    </form>
  );
}

function FormItem({ className, children, ...props }: FormItemProps) {
  return (
    <div className={cn("space-y-2", className)} {...props}>
      {children}
    </div>
  );
}

function FormLabel({ className, error, children, ...props }: FormLabelProps) {
  return (
    <label
      className={cn(
        "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
        error && "text-destructive",
        className
      )}
      {...props}
    >
      {children}
    </label>
  );
}

function FormControl({ className, children, ...props }: FormControlProps) {
  return (
    <div className={cn("", className)} {...props}>
      {children}
    </div>
  );
}

function FormDescription({ className, children, ...props }: FormDescriptionProps) {
  return (
    <p className={cn("text-sm text-muted-foreground", className)} {...props}>
      {children}
    </p>
  );
}

function FormMessage({ className, children, error, ...props }: FormMessageProps) {
  const body = error ? error : children;

  if (!body) {
    return null;
  }

  return (
    <p
      className={cn("text-sm font-medium text-destructive", className)}
      {...props}
    >
      {body}
    </p>
  );
}

// Hook for form field context (simplified)
function useFormField() {
  return {
    id: React.useId(),
    name: '',
    formItemId: '',
    formDescriptionId: '',
    formMessageId: '',
    invalid: false,
    isDirty: false,
    isTouched: false,
    error: undefined,
  };
}

// Export a simple FormField component
function FormField({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

export {
  useFormField,
  Form,
  FormItem,
  FormLabel,
  FormControl,
  FormDescription,
  FormMessage,
  FormField,
};