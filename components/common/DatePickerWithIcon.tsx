// "use client";

// import React from "react";
// import { Calendar } from "lucide-react";
// import DatePicker from "react-datepicker";
// import "react-datepicker/dist/react-datepicker.css";

// type Props = {
//   value?: string | null;
//   onChange: (value: string) => void;
//   placeholder?: string;
//   className?: string;
//   dateFormat?: string;
//   showMonthYearPicker?: boolean;
// };

// export default function DatePickerWithIcon({
//   value,
//   onChange,
//   placeholder,
//   className,
//   dateFormat = "dd/MM/yyyy",
//   showMonthYearPicker = false,
// }: Props) {
//   const parsed = value ? new Date(value) : null;

//   return (
//     <div className={`relative w-full ${className || ""}`}>
//       <DatePicker
//         selected={parsed}
//         onChange={(d: Date | null) => {
//           if (d) onChange(d.toISOString());
//           else onChange("");
//         }}
//         dateFormat={dateFormat}
//         placeholderText={placeholder || "Select date"}
//         className="no-focus w-full rounded-md border border-slate-300 px-10 py-2 text-sm shadow-sm focus:border-primary focus:ring-2 focus:ring-primary"
//         showMonthYearPicker={showMonthYearPicker}
//         showFullMonthYearPicker={showMonthYearPicker}
//       />
//       <Calendar className="absolute left-3 top-2.5 h-5 w-5 text-gray-500 pointer-events-none" />
//     </div>
//   );
// }
