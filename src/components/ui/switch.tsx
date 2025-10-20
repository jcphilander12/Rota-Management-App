import * as React from "react";
import { cn } from "./utils";

interface SwitchProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
}

const Switch = React.forwardRef<HTMLInputElement, SwitchProps>(
  ({ className, checked, onCheckedChange, onChange, ...props }, ref) => {
    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      const newChecked = event.target.checked;
      onCheckedChange?.(newChecked);
      onChange?.(event);
    };

    return (
      <label className="relative inline-flex items-center cursor-pointer">
        <input
          type="checkbox"
          className="sr-only"
          checked={checked}
          onChange={handleChange}
          ref={ref}
          {...props}
        />
        <div
          className={cn(
            "relative w-8 h-[1.15rem] rounded-full border border-transparent transition-all duration-200",
            "focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2",
            checked 
              ? "bg-primary" 
              : "bg-switch-background",
            className
          )}
        >
          <div
            className={cn(
              "absolute top-0.5 left-0.5 w-4 h-4 bg-card rounded-full transition-transform duration-200",
              checked ? "translate-x-[calc(100%-2px)]" : "translate-x-0"
            )}
          />
        </div>
      </label>
    );
  }
);

Switch.displayName = "Switch";

export { Switch };