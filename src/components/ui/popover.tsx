import * as React from "react";
import { cn } from "./utils";

interface PopoverProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  children: React.ReactNode;
}

interface PopoverContentProps extends React.HTMLAttributes<HTMLDivElement> {
  align?: "start" | "center" | "end";
  side?: "top" | "right" | "bottom" | "left";
  sideOffset?: number;
  children: React.ReactNode;
}

const PopoverContext = React.createContext<{
  open: boolean;
  onOpenChange: (open: boolean) => void;
}>({
  open: false,
  onOpenChange: () => {},
});

function Popover({ open = false, onOpenChange = () => {}, children }: PopoverProps) {
  return (
    <PopoverContext.Provider value={{ open, onOpenChange }}>
      <div className="relative inline-block">
        {children}
      </div>
    </PopoverContext.Provider>
  );
}

function PopoverTrigger({ asChild, children, ...props }: { 
  asChild?: boolean; 
  children: React.ReactNode 
} & React.ComponentProps<"button">) {
  const { open, onOpenChange } = React.useContext(PopoverContext);
  
  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children, {
      ...children.props,
      onClick: () => onOpenChange(!open),
    });
  }
  
  return (
    <button onClick={() => onOpenChange(!open)} {...props}>
      {children}
    </button>
  );
}

function PopoverContent({ 
  className, 
  align = "center", 
  side = "bottom", 
  sideOffset = 4, 
  children, 
  ...props 
}: PopoverContentProps) {
  const { open, onOpenChange } = React.useContext(PopoverContext);
  
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element;
      if (!target.closest('[data-popover-content]') && !target.closest('button')) {
        onOpenChange(false);
      }
    };

    if (open) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [open, onOpenChange]);

  if (!open) return null;

  const alignmentClasses = {
    start: "left-0",
    center: "left-1/2 transform -translate-x-1/2",
    end: "right-0"
  };

  const sideClasses = {
    top: "bottom-full mb-1",
    right: "left-full ml-1 top-0",
    bottom: "top-full mt-1",
    left: "right-full mr-1 top-0"
  };

  return (
    <div
      data-popover-content
      className={cn(
        "absolute z-50 w-72 rounded-md border bg-popover text-popover-foreground p-4 shadow-md animate-in fade-in-0 zoom-in-95",
        alignmentClasses[align],
        sideClasses[side],
        className
      )}
      style={{ marginTop: side === 'bottom' ? sideOffset : undefined }}
      {...props}
    >
      {children}
    </div>
  );
}

function PopoverAnchor({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

export { Popover, PopoverTrigger, PopoverContent, PopoverAnchor };