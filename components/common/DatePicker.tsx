
// "use client";

// import * as React from "react";
// import { format } from "date-fns";
// import { CalendarIcon } from "lucide-react";
// import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
// import { Button } from "@/components/ui/button";
// import { Calendar } from "@/components/ui/calendar";

// export interface DatePickerProps {
//   /** Current value (ISO string like "2025-10" or "2025-10-26") */
//   value?: string;
//   /** Called when user picks a date (returns formatted string) */
//   onChange: (date: string) => void;
//   /** Optional label for accessibility */
//   label?: string;
//   /** If true, allows selecting only Month & Year (e.g., for certificates) */
//   showMonthYearPicker?: boolean;
// }

// /**
//  * DatePicker with month-year-only mode or full date mode.
//  */
// const DatePicker: React.FC<DatePickerProps> = ({
//   value,
//   onChange,
//   label,
//   showMonthYearPicker = false,
// }) => {
//   const [date, setDate] = React.useState<Date | undefined>(
//     value ? new Date(value) : undefined
//   );

//   React.useEffect(() => {
//     if (value && !isNaN(new Date(value).getTime())) {
//       setDate(new Date(value));
//     }
//   }, [value]);

//   const handleSelect = (selected: Date | undefined) => {
//     if (selected) {
//       const formatted = showMonthYearPicker
//         ? format(selected, "yyyy-MM") // only Month/Year
//         : format(selected, "yyyy-MM-dd"); // full date
//       setDate(selected);
//       onChange(formatted);
//     }
//   };

//   return (
//     <div className="flex flex-col gap-2">
//       {label && <label className="text-sm font-medium text-gray-700">{label}</label>}

//       <Popover>
//         <PopoverTrigger asChild>
//           <Button
//             variant="outline"
//             className={`w-full justify-start text-left font-normal ${
//               !date ? "text-muted-foreground" : ""
//             }`}
//           >
//             <CalendarIcon className="mr-2 h-4 w-4" />
//             {date ? (
//               showMonthYearPicker ? (
//                 format(date, "MMM yyyy") // month-year display
//               ) : (
//                 format(date, "PPP") // full date
//               )
//             ) : (
//               <span>Select date</span>
//             )}
//           </Button>
//         </PopoverTrigger>

//         <PopoverContent className="w-auto p-0 bg-white shadow-lg rounded-md">
//           <Calendar
//             mode="single"
//             selected={date}
//             onSelect={handleSelect}
//             initialFocus
//             // ✅ valid prop values for react-day-picker v8+
//             captionLayout={showMonthYearPicker ? "dropdown" : "label"}
//           />
//         </PopoverContent>
//       </Popover>
//     </div>
//   );
// };

// export default DatePicker;
