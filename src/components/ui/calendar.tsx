import * as React from "react";
import { cn } from "./utils";
import { Button } from "./button";

// Simple icon components
const ChevronLeft = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <polyline points="15,18 9,12 15,6" />
  </svg>
);

const ChevronRight = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <polyline points="9,18 15,12 9,6" />
  </svg>
);

interface CalendarProps {
  mode?: "single" | "multiple" | "range";
  selected?: Date | Date[];
  onSelect?: (date: Date | Date[] | undefined) => void;
  className?: string;
  disabled?: (date: Date) => boolean;
  modifiers?: Record<string, (date: Date) => boolean>;
  modifiersClassNames?: Record<string, string>;
}

function Calendar({
  mode = "single",
  selected,
  onSelect,
  className,
  disabled,
  modifiers = {},
  modifiersClassNames = {},
  ...props
}: CalendarProps) {
  const [currentMonth, setCurrentMonth] = React.useState(new Date());
  
  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];
  
  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  
  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();
    
    const days = [];
    
    // Previous month's trailing days
    const prevMonth = new Date(year, month - 1, 0);
    for (let i = startingDayOfWeek - 1; i >= 0; i--) {
      const day = prevMonth.getDate() - i;
      days.push({
        date: new Date(year, month - 1, day),
        isCurrentMonth: false,
        day
      });
    }
    
    // Current month's days
    for (let day = 1; day <= daysInMonth; day++) {
      days.push({
        date: new Date(year, month, day),
        isCurrentMonth: true,
        day
      });
    }
    
    // Next month's leading days
    const totalCells = Math.ceil(days.length / 7) * 7;
    const remainingCells = totalCells - days.length;
    for (let day = 1; day <= remainingCells; day++) {
      days.push({
        date: new Date(year, month + 1, day),
        isCurrentMonth: false,
        day
      });
    }
    
    return days;
  };
  
  const isSelected = (date: Date) => {
    if (!selected) return false;
    
    if (mode === "single") {
      return selected instanceof Date && 
        date.toDateString() === selected.toDateString();
    }
    
    if (mode === "multiple" && Array.isArray(selected)) {
      return selected.some(d => d.toDateString() === date.toDateString());
    }
    
    return false;
  };
  
  const isToday = (date: Date) => {
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };
  
  const handleDateClick = (date: Date) => {
    if (disabled?.(date)) return;
    
    if (mode === "single") {
      onSelect?.(date);
    } else if (mode === "multiple") {
      const currentSelected = Array.isArray(selected) ? selected : [];
      const isAlreadySelected = currentSelected.some(d => d.toDateString() === date.toDateString());
      
      if (isAlreadySelected) {
        onSelect?.(currentSelected.filter(d => d.toDateString() !== date.toDateString()));
      } else {
        onSelect?.([...currentSelected, date]);
      }
    }
  };
  
  const navigateMonth = (direction: 'prev' | 'next') => {
    setCurrentMonth(prev => {
      const newMonth = new Date(prev);
      if (direction === 'prev') {
        newMonth.setMonth(prev.getMonth() - 1);
      } else {
        newMonth.setMonth(prev.getMonth() + 1);
      }
      return newMonth;
    });
  };
  
  const days = getDaysInMonth(currentMonth);
  const weeks = [];
  for (let i = 0; i < days.length; i += 7) {
    weeks.push(days.slice(i, i + 7));
  }
  
  return (
    <div className={cn("p-3", className)} {...props}>
      <div className="flex flex-col gap-4">
        {/* Header */}
        <div className="flex justify-center pt-1 relative items-center w-full">
          <Button
            variant="outline"
            className="absolute left-1 h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100"
            onClick={() => navigateMonth('prev')}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          
          <div className="text-sm font-medium">
            {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
          </div>
          
          <Button
            variant="outline"
            className="absolute right-1 h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100"
            onClick={() => navigateMonth('next')}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
        
        {/* Calendar */}
        <div className="w-full border-collapse">
          {/* Day headers */}
          <div className="flex">
            {dayNames.map((day) => (
              <div
                key={day}
                className="text-muted-foreground rounded-md w-8 font-normal text-[0.8rem] text-center"
              >
                {day}
              </div>
            ))}
          </div>
          
          {/* Date grid */}
          {weeks.map((week, weekIndex) => (
            <div key={weekIndex} className="flex w-full mt-2">
              {week.map((dayObj, dayIndex) => {
                const { date, isCurrentMonth, day } = dayObj;
                const isDateSelected = isSelected(date);
                const isDateToday = isToday(date);
                const isDisabled = disabled?.(date);
                
                // Apply modifiers
                let modifierClasses = '';
                Object.entries(modifiers).forEach(([name, predicate]) => {
                  if (predicate(date)) {
                    modifierClasses += ` ${modifiersClassNames[name] || ''}`;
                  }
                });
                
                return (
                  <div
                    key={dayIndex}
                    className="relative p-0 text-center text-sm"
                  >
                    <Button
                      variant="ghost"
                      className={cn(
                        "h-8 w-8 p-0 font-normal",
                        !isCurrentMonth && "text-muted-foreground opacity-50",
                        isDateSelected && "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground",
                        isDateToday && !isDateSelected && "bg-accent text-accent-foreground",
                        isDisabled && "text-muted-foreground opacity-50 cursor-not-allowed",
                        modifierClasses
                      )}
                      onClick={() => handleDateClick(date)}
                      disabled={isDisabled}
                    >
                      {day}
                    </Button>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export { Calendar };