// import React, { useEffect, useRef, useState } from "react";
// import AboutUs from "../AboutUs";
// import Company from "../Company";
// import Testimonial2 from "../../Pages/Testimonial2";
// import ContactUs from "../../Pages/ContactUs";

// const FrontPage = () => {
//   const [isVisible, setIsVisible] = useState(false);
//   const sectionRef = useRef(null);

//   const stats = [
//     { value: "$4.2B+", label: "Assets Managed" },
//     { value: "97%", label: "Client Satisfaction" },
//     { value: "12+", label: "Years Experience" },
//     { value: "150+", label: "Expert Advisors" },
//     { value: "50K+", label: "Happy Clients" },
//     { value: "24/7", label: "Support Available" },
//   ];

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) {
//           setIsVisible(true);
//           observer.disconnect();
//         }
//       },
//       { threshold: 0.2 },
//     );

//     if (sectionRef.current) {
//       observer.observe(sectionRef.current);
//     }

//     return () => {
//       if (sectionRef.current) {
//         observer.unobserve(sectionRef.current);
//       }
//     };
//   }, []);

//   return (
//     <>
//       <div
//         ref={sectionRef}
//         className="relative min-h-screen bg-gradient-to-br from-[#0A0A0A] via-[#0D1117] to-[#000000] overflow-hidden"
//       >
//         <div className="absolute inset-0 opacity-40">
//           <div className="absolute top-20 left-10 w-96 h-96 bg-[#FFD700]/10 rounded-full blur-3xl animate-pulse"></div>
//           <div className="absolute bottom-20 right-10 w-[500px] h-[500px] bg-[#FFD700]/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
//           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#FFD700]/5 rounded-full blur-3xl"></div>

//           <div
//             className="absolute inset-0 opacity-30"
//             style={{
//               backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' xmlns='http://www.w3.org/2000/svg'%3E%3Cdefs%3E%3Cpattern id='grid' width='80' height='80' patternUnits='userSpaceOnUse'%3E%3Cpath d='M 80 0 L 0 0 0 80' fill='none' stroke='rgba(255,215,0,0.04)' stroke-width='1'/%3E%3C/pattern%3E%3C/defs%3E%3Crect width='100%25' height='100%25' fill='url(%23grid)' /%3E%3C/svg%3E")`,
//               backgroundRepeat: "repeat",
//             }}
//           ></div>
//         </div>

//         <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-24 relative z-10">
//           <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
//             <div
//               className={`flex-1 text-center lg:text-left transition-all duration-1000 ease-out ${
//                 isVisible
//                   ? "opacity-100 translate-x-0"
//                   : "opacity-0 -translate-x-20"
//               }`}
//             >
//               <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-[#FFD700]/10 to-transparent border-l-4 border-[#FFD700] rounded-r-full mb-8">
//                 <span className="relative flex h-2.5 w-2.5">
//                   <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FFD700] opacity-75"></span>
//                   <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#FFD700]"></span>
//                 </span>
//                 <span className="text-[#FFD700] text-xs md:text-sm font-semibold tracking-wider uppercase">
//                   Trusted Since 2012 · 50,000+ Clients Worldwide
//                 </span>
//               </div>

//               <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6">
//                 <span className="text-white">Grow Your</span>
//                 <br />
//                 <span className="relative inline-block">
//                   <span className="text-[#FFD700] relative z-10">Wealth</span>
//                   <svg
//                     className="absolute -bottom-2 left-0 w-full h-3"
//                     viewBox="0 0 200 10"
//                     preserveAspectRatio="none"
//                   >
//                     <path
//                       d="M0,5 Q50,0 100,5 T200,5"
//                       stroke="#FFD700"
//                       strokeWidth="2"
//                       fill="none"
//                       strokeLinecap="round"
//                     />
//                   </svg>
//                 </span>
//                 <br />
//                 <span className="text-white">With Confidence</span>
//               </h1>

//               <p className="text-gray-400 text-base md:text-lg leading-relaxed max-w-xl mx-auto lg:mx-0 mb-10">
//                 Experience premium financial solutions with VaultEdge.
//                 Data-driven strategies, personalized guidance, and unparalleled
//                 expertise to secure your financial future.
//               </p>

//               <div className="flex flex-col sm:flex-row gap-5 justify-center lg:justify-start mb-12">
//                 <button className="group relative px-8 py-3.5 bg-[#FFD700] text-black font-bold rounded-full overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-[#FFD700]/40 text-center">
//                   <span className="relative z-10 flex items-center justify-center gap-2">
//                     Get Started Now
//                     <svg
//                       className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300"
//                       fill="none"
//                       stroke="currentColor"
//                       viewBox="0 0 24 24"
//                     >
//                       <path
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                         strokeWidth={2}
//                         d="M14 5l7 7m0 0l-7 7m7-7H3"
//                       />
//                     </svg>
//                   </span>
//                 </button>
//                 <button className="group px-8 py-3.5 border-2 border-[#FFD700] text-[#FFD700] font-bold rounded-full hover:bg-[#FFD700] hover:text-black transition-all duration-300 hover:scale-105 hover:shadow-lg flex items-center justify-center gap-2 text-center">
//                   Watch Demo
//                   <svg
//                     className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300"
//                     fill="none"
//                     stroke="currentColor"
//                     viewBox="0 0 24 24"
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       strokeWidth={2}
//                       d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
//                     />
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       strokeWidth={2}
//                       d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
//                     />
//                   </svg>
//                 </button>
//               </div>

//               <div className="flex items-center justify-center lg:justify-start gap-6">
//                 <div className="flex -space-x-3">
//                   {[1, 2, 3, 4].map((i) => (
//                     <div
//                       key={i}
//                       className="w-10 h-10 rounded-full border-2 border-[#FFD700] bg-gradient-to-br from-gray-700 to-gray-900 overflow-hidden"
//                     >
//                       <div className="w-full h-full bg-gradient-to-br from-[#FFD700]/20 to-transparent"></div>
//                     </div>
//                   ))}
//                 </div>
//                 <div className="text-left">
//                   <p className="text-white font-bold text-sm">
//                     Trusted by 50,000+
//                   </p>
//                   <p className="text-gray-500 text-xs">Investors worldwide</p>
//                 </div>
//               </div>
//             </div>

//             <div
//               className={`flex-1 relative flex justify-center items-center transition-all duration-1000 ease-out delay-300 ${
//                 isVisible
//                   ? "opacity-100 translate-x-0"
//                   : "opacity-0 translate-x-20"
//               }`}
//             >
//               <div className="relative w-full max-w-md lg:max-w-lg">
//                 <div className="absolute -inset-4 bg-gradient-to-r from-[#FFD700]/30 to-transparent rounded-3xl blur-2xl"></div>

//                 <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border border-[#FFD700]/30">
//                   <img
//                     src="https://images.unsplash.com/photo-1579621970795-87facc2f976d?w=600&h=500&fit=crop"
//                     alt="Wealth Management"
//                     className="w-full h-80 md:h-96 object-cover transform transition-transform duration-700 hover:scale-110"
//                   />
//                   <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
//                 </div>

//                 <div
//                   className="absolute -bottom-6 -left-6 z-20 rounded-xl overflow-hidden shadow-2xl border-2 border-[#FFD700] w-32 h-32 md:w-40 md:h-40 transition-all duration-500 hover:scale-110 hover:rotate-3 cursor-pointer"
//                   style={{
//                     backgroundImage:
//                       "url('https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=300&h=300&fit=crop')",
//                     backgroundSize: "cover",
//                     backgroundPosition: "center",
//                   }}
//                 >
//                   <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
//                   <div className="absolute bottom-2 left-2 right-2">
//                     <p className="text-white text-xs font-bold">Expert Team</p>
//                   </div>
//                 </div>

//                 <div className="absolute -top-6 -right-6 z-20 bg-black/90 backdrop-blur-md rounded-xl p-4 shadow-2xl border border-[#FFD700] flex items-center gap-3 animate-float">
//                   <div className="w-10 h-10 rounded-full bg-[#FFD700]/20 flex items-center justify-center">
//                     <svg
//                       className="w-5 h-5 text-[#FFD700]"
//                       fill="none"
//                       stroke="currentColor"
//                       viewBox="0 0 24 24"
//                     >
//                       <path
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                         strokeWidth={2}
//                         d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
//                       />
//                     </svg>
//                   </div>
//                   <div>
//                     <strong className="block text-xl font-bold text-[#FFD700]">
//                       +18.4%
//                     </strong>
//                     <span className="text-gray-400 text-xs">
//                       Avg. Annual Returns
//                     </span>
//                   </div>
//                 </div>

//                 <div className="absolute bottom-12 -right-4 z-20 bg-black/90 backdrop-blur-md rounded-xl p-3 shadow-2xl border border-[#FFD700]/50 flex items-center gap-2">
//                   <div className="flex items-center gap-1">
//                     {[1, 2, 3, 4, 5].map((i) => (
//                       <svg
//                         key={i}
//                         className="w-3 h-3 text-[#FFD700] fill-current"
//                         viewBox="0 0 20 20"
//                       >
//                         <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
//                       </svg>
//                     ))}
//                   </div>
//                   <span className="text-white text-xs font-semibold">
//                     4.9/5
//                   </span>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce z-20">
//           <div className="w-6 h-10 rounded-full border-2 border-white/30 flex justify-center">
//             <div className="w-1 h-2 bg-[#FFD700] rounded-full mt-2 animate-scroll"></div>
//           </div>
//         </div>

//         <div className="absolute bottom-0 left-0 w-full overflow-hidden bg-black/80 backdrop-blur-lg border-t border-[#FFD700]/30 py-5">
//           <div className="inline-flex whitespace-nowrap animate-scroll-right-to-left">
//             {stats.map((stat, index) => (
//               <div
//                 key={index}
//                 className="inline-flex items-center gap-10 mx-10"
//               >
//                 <div className="text-center group cursor-pointer">
//                   <strong className="text-xl md:text-2xl font-bold text-[#FFD700] group-hover:scale-110 transition-transform inline-block">
//                     {stat.value}
//                   </strong>
//                   <span className="text-gray-400 text-sm ml-2 group-hover:text-gray-300 transition-colors">
//                     {stat.label}
//                   </span>
//                 </div>
//                 <div className="w-px h-8 bg-gradient-to-b from-transparent via-[#FFD700]/50 to-transparent"></div>
//               </div>
//             ))}
//           </div>
//         </div>

//         <div className="absolute inset-0 pointer-events-none overflow-hidden">
//           <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-[#FFD700] rounded-full opacity-40 animate-ping"></div>
//           <div className="absolute top-3/4 right-1/3 w-2 h-2 bg-[#FFD700] rounded-full opacity-30 animate-ping delay-700"></div>
//           <div className="absolute bottom-1/3 left-1/2 w-1.5 h-1.5 bg-[#FFD700] rounded-full opacity-35 animate-ping delay-1000"></div>
//           <div className="absolute top-1/2 left-3/4 w-1 h-1 bg-[#FFD700] rounded-full opacity-25 animate-ping delay-500"></div>
//         </div>
//       </div>
//       <AboutUs />
//       <Company />
//       <Testimonial2 />
//       <ContactUs />
//     </>
//   );
// };

// export default FrontPage;

import React, { useEffect, useRef, useState } from "react";
import AboutUs from "../AboutUs";
import Company from "../Company";
import Testimonial2 from "../../Pages/Testimonial2";
import ContactUs from "../../Pages/ContactUs";

const FrontPage = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  const stats = [
    { value: "$4.2B+", label: "Assets Managed" },
    { value: "97%", label: "Client Satisfaction" },
    { value: "12+", label: "Years Experience" },
    { value: "150+", label: "Expert Advisors" },
    { value: "50K+", label: "Happy Clients" },
    { value: "24/7", label: "Support Available" },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = `
      @keyframes scroll-right-to-left {
        0% {
          transform: translateX(0);
        }
        100% {
          transform: translateX(-50%);
        }
      }
      .animate-scroll-right-to-left {
        animation: scroll-right-to-left 25s linear infinite;
      }
      .animate-scroll-right-to-left:hover {
        animation-play-state: paused;
      }
      @keyframes float {
        0%, 100% {
          transform: translateY(0px);
        }
        50% {
          transform: translateY(-10px);
        }
      }
      .animate-float {
        animation: float 3s ease-in-out infinite;
      }
      @keyframes scroll {
        0% {
          transform: translateY(0);
          opacity: 1;
        }
        100% {
          transform: translateY(8px);
          opacity: 0;
        }
      }
      .animate-scroll {
        animation: scroll 1.5s ease-in-out infinite;
      }
    `;
    document.head.appendChild(style);
    return () => {
      document.head.removeChild(style);
    };
  }, []);

  return (
    <>
      <div
        ref={sectionRef}
        className="relative min-h-screen bg-white overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-gray-50"></div>

        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-100 rounded-full blur-3xl opacity-30"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-stone-100 rounded-full blur-3xl opacity-40"></div>

        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-transparent via-transparent to-gray-100/50"></div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-24 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            <div
              className={`flex-1 text-center lg:text-left transition-all duration-1000 ease-out ${
                isVisible
                  ? "opacity-100 translate-x-0"
                  : "opacity-0 -translate-x-20"
              }`}
            >
              <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-amber-50 rounded-full mb-8">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
                </span>
                <span className="text-stone-600 text-xs md:text-sm font-medium tracking-wide">
                  Trusted Since 2012 · 50,000+ Clients Worldwide
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light tracking-tight leading-tight mb-6">
                <span className="text-stone-800">Grow Your</span>
                <br />
                <span className="text-stone-900 font-semibold relative inline-block">
                  Wealth
                  <svg
                    className="absolute -bottom-2 left-0 w-full"
                    height="4"
                    viewBox="0 0 200 4"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M0,2 Q50,0 100,2 T200,2"
                      stroke="#f59e0b"
                      strokeWidth="2"
                      fill="none"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
                <br />
                <span className="text-stone-800">With Confidence</span>
              </h1>

              <p className="text-stone-500 text-base md:text-lg font-light leading-relaxed max-w-xl mx-auto lg:mx-0 mb-10">
                Experience premium financial solutions with VaultEdge.
                Data-driven strategies, personalized guidance, and unparalleled
                expertise to secure your financial future.
              </p>

              <div className="flex flex-col sm:flex-row gap-5 justify-center lg:justify-start mb-12">
                <button className="group px-8 py-3.5 bg-stone-900 text-white font-medium rounded-full transition-all duration-300 hover:bg-amber-600 hover:shadow-xl hover:shadow-amber-200 text-center">
                  <span className="flex items-center justify-center gap-2">
                    Get Started Now
                    <svg
                      className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M14 5l7 7m0 0l-7 7m7-7H3"
                      />
                    </svg>
                  </span>
                </button>
                <button className="group px-8 py-3.5 border border-stone-300 text-stone-700 font-medium rounded-full hover:bg-stone-100 hover:border-stone-400 transition-all duration-300 flex items-center justify-center gap-2 text-center">
                  Watch Demo
                  <svg
                    className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </button>
              </div>

              <div className="flex items-center justify-center lg:justify-start gap-6">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="w-10 h-10 rounded-full border-2 border-white bg-gradient-to-br from-stone-200 to-stone-300 overflow-hidden shadow-sm"
                    >
                      <div className="w-full h-full bg-gradient-to-br from-amber-100 to-transparent"></div>
                    </div>
                  ))}
                </div>
                <div className="text-left">
                  <p className="text-stone-800 font-medium text-sm">
                    Trusted by 50,000+
                  </p>
                  <p className="text-stone-400 text-xs">Investors worldwide</p>
                </div>
              </div>
            </div>

            <div
              className={`flex-1 relative flex justify-center items-center transition-all duration-1000 ease-out delay-300 ${
                isVisible
                  ? "opacity-100 translate-x-0"
                  : "opacity-0 translate-x-20"
              }`}
            >
              <div className="relative w-full max-w-md lg:max-w-lg">
                <div className="absolute -inset-4 bg-gradient-to-r from-amber-200/20 to-transparent rounded-3xl blur-2xl"></div>

                <div className="relative z-10 rounded-2xl overflow-hidden shadow-xl border border-stone-200">
                  <img
                    src="https://images.unsplash.com/photo-1579621970795-87facc2f976d?w=600&h=500&fit=crop"
                    alt="Wealth Management"
                    className="w-full h-80 md:h-96 object-cover transform transition-transform duration-700 hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/5 to-transparent"></div>
                </div>

                <div
                  className="absolute -bottom-6 -left-6 z-20 rounded-xl overflow-hidden shadow-xl border-2 border-white w-32 h-32 md:w-40 md:h-40 transition-all duration-500 hover:scale-110 hover:rotate-3 cursor-pointer"
                  style={{
                    backgroundImage:
                      "url('https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=300&h=300&fit=crop')",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                  <div className="absolute bottom-2 left-2 right-2">
                    <p className="text-white text-xs font-medium">
                      Expert Team
                    </p>
                  </div>
                </div>

                <div className="absolute -top-6 -right-6 z-20 bg-white backdrop-blur-md rounded-xl p-4 shadow-xl border border-stone-200 flex items-center gap-3 animate-float">
                  <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center">
                    <svg
                      className="w-5 h-5 text-amber-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                      />
                    </svg>
                  </div>
                  <div>
                    <strong className="block text-xl font-semibold text-stone-900">
                      +18.4%
                    </strong>
                    <span className="text-stone-500 text-xs">
                      Avg. Annual Returns
                    </span>
                  </div>
                </div>

                <div className="absolute bottom-12 -right-4 z-20 bg-white backdrop-blur-md rounded-xl p-3 shadow-xl border border-stone-200 flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <svg
                        key={i}
                        className="w-3 h-3 text-amber-500 fill-current"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <span className="text-stone-700 text-xs font-medium">
                    4.9/5
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce z-20">
          <div className="w-6 h-10 rounded-full border-2 border-stone-300 flex justify-center">
            <div className="w-1 h-2 bg-amber-500 rounded-full mt-2 animate-scroll"></div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 w-full overflow-hidden bg-white/95 backdrop-blur-sm border-t border-stone-200 py-5">
          <div className="inline-flex whitespace-nowrap animate-scroll-right-to-left">
            {[...stats, ...stats].map((stat, index) => (
              <div
                key={index}
                className="inline-flex items-center gap-10 mx-10"
              >
                <div className="text-center group cursor-pointer">
                  <strong className="text-xl md:text-2xl font-semibold text-stone-800 group-hover:text-amber-600 transition-colors inline-block">
                    {stat.value}
                  </strong>
                  <span className="text-stone-500 text-sm ml-2 group-hover:text-stone-700 transition-colors">
                    {stat.label}
                  </span>
                </div>
                <div className="w-px h-8 bg-gradient-to-b from-transparent via-stone-300 to-transparent"></div>
              </div>
            ))}
          </div>
        </div>

        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-amber-400 rounded-full opacity-40 animate-ping"></div>
          <div className="absolute top-3/4 right-1/3 w-2 h-2 bg-amber-300 rounded-full opacity-30 animate-ping delay-700"></div>
          <div className="absolute bottom-1/3 left-1/2 w-1.5 h-1.5 bg-amber-400 rounded-full opacity-35 animate-ping delay-1000"></div>
          <div className="absolute top-1/2 left-3/4 w-1 h-1 bg-amber-300 rounded-full opacity-25 animate-ping delay-500"></div>
        </div>
      </div>
      <AboutUs />
      <Company />
      <Testimonial2 />
      <ContactUs />
    </>
  );
};

export default FrontPage;
