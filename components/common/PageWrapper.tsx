import React, { ReactNode } from "react";

const PageWrapper = ({ children }: { children: ReactNode }) => {
  return (
    <div className="absolute inset-0 h-full w-full bg-white bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] print:bg-transparent print:bg-none">
      <div
        aria-hidden="true"
        className="absolute inset-0 grid grid-cols-2 -space-x-52 opacity-40 pointer-events-none print:hidden"
      >
        <div className="blur-[106px] h-56 bg-gradient-to-br from-primary-300 to-purple-400"></div>
        <div className="blur-[106px] h-32 bg-gradient-to-r from-cyan-400 to-sky-300"></div>
      </div>
      {children}
    </div>
  );
};

// export default PageWrapper;

// import React, { ReactNode } from "react";

// const PageWrapper = ({ children }: { children: ReactNode }) => {
//   return (
//     <div
//       className="
//         min-h-screen w-full
//         bg-[linear-gradient(180deg,#fb7185_0%,#fda4af_35%,#fecdd3_65%,#fff1f2_100%)]
//       "
//     >
//       {children}
//     </div>
//   );
// };

// export default PageWrapper;


// import React, { ReactNode } from "react";

// const PageWrapper = ({ children }: { children: ReactNode }) => {
//   return (
//     <div className="relative min-h-screen w-full overflow-hidden bg-[#fff1f2]">
      
//       {/* Animated gradient background */}
//       <div
//         aria-hidden="true"
//         className="
//           absolute inset-0
//           bg-[linear-gradient(180deg,#ef4444,#fb7185,#fda4af,#fecdd3,#fff1f2)]
//           bg-[length:100%_200%]
//           animate-gradientMove
//         "
//       />

//       {/* Page content */}
//       <div className="relative z-10">
//         {children}
//       </div>
//     </div>
//   );
// };

 export default PageWrapper;
