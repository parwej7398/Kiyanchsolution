// import React, { useEffect, useState, useRef } from "react";

// const Portfolio = () => {
//   const [visible, setVisible] = useState(false);
//   const sectionRef = useRef(null);

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) {
//             setVisible(true);
//           }
//         });
//       },
//       { threshold: 0.2 },
//     );

//     if (sectionRef.current) {
//       observer.observe(sectionRef.current);
//     }

//     setVisible(true);

//     return () => {
//       if (sectionRef.current) {
//         observer.unobserve(sectionRef.current);
//       }
//     };
//   }, []);

//   const portfolioItems = [
//     {
//       icon: "fa-bullhorn",
//       title: "Digital Marketing",
//       desc: "Strategic SEO, social media mastery, PPC campaigns, and compelling content that drives real results.",
//       stats: "150+ Projects",
//     },
//     {
//       icon: "fa-video-camera",
//       title: "Video Production",
//       desc: "Cinematic storytelling through professional video production and strategic promotion across platforms.",
//       stats: "85+ Campaigns",
//     },
//     {
//       icon: "fa-film",
//       title: "Commercial Photography",
//       desc: "Stunning visual narratives for brands, products, and events with professional-grade photography.",
//       stats: "200+ Shoots",
//     },
//     {
//       icon: "fa-microphone",
//       title: "Podcast Production",
//       desc: "End-to-end podcast solutions from concept to distribution, making your voice heard globally.",
//       stats: "45+ Shows",
//     },
//     {
//       icon: "fa-laptop-code",
//       title: "Web Development",
//       desc: "Custom, responsive websites and e-commerce solutions built with cutting-edge technologies.",
//       stats: "120+ Websites",
//     },
//     {
//       icon: "fa-mobile",
//       title: "App Development",
//       desc: "Native and cross-platform mobile applications with seamless user experiences and robust backend.",
//       stats: "65+ Apps",
//     },
//     {
//       icon: "fa-apple",
//       title: "iOS & Android Apps",
//       desc: "Premium mobile solutions for both platforms with modern UI/UX and high-performance code.",
//       stats: "40+ Mobile Apps",
//     },
//     {
//       icon: "fa-briefcase",
//       title: "Internship Program",
//       desc: "6 months intensive training with ₹1,500 fee and ₹6,000 monthly stipend. Hands-on experience.",
//       stats: "500+ Interns",
//     },
//     {
//       icon: "fa-graduation-cap",
//       title: "DM Certification",
//       desc: "3 months comprehensive digital marketing course with ₹8,000 fee and placement assistance.",
//       stats: "300+ Graduates",
//     },
//   ];

//   return (
//     <section
//       ref={sectionRef}
//       className="relative py-28 overflow-hidden bg-black"
//     >
//       <div className="absolute inset-0">
//         <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[#0A0A0A] via-black to-[#0D1117]"></div>
//         <div className="absolute top-20 left-10 w-80 h-80 bg-[#FFD700]/10 rounded-full blur-3xl animate-pulse"></div>
//         <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#FFD700]/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
//         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#FFD700]/5 rounded-full blur-3xl"></div>

//         <div
//           className="absolute inset-0 opacity-20"
//           style={{
//             backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' xmlns='http://www.w3.org/2000/svg'%3E%3Cdefs%3E%3Cpattern id='grid' width='80' height='80' patternUnits='userSpaceOnUse'%3E%3Cpath d='M 80 0 L 0 0 0 80' fill='none' stroke='rgba(255,215,0,0.05)' stroke-width='1'/%3E%3C/pattern%3E%3C/defs%3E%3Crect width='100%25' height='100%25' fill='url(%23grid)' /%3E%3C/svg%3E")`,
//             backgroundRepeat: "repeat",
//           }}
//         />
//       </div>

//       <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
//         <div
//           className="text-center mb-16"
//           style={{
//             opacity: visible ? 1 : 0,
//             transform: visible ? "translateY(0)" : "translateY(30px)",
//             transition: "all 0.8s cubic-bezier(0.4, 0, 0.2, 1)",
//           }}
//         >
//           <div className="inline-flex items-center gap-3 px-5 py-2.5 bg-gradient-to-r from-[#FFD700]/10 to-transparent border-l-4 border-[#FFD700] rounded-r-full mb-6">
//             <span className="relative flex h-3 w-3">
//               <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FFD700] opacity-75"></span>
//               <span className="relative inline-flex rounded-full h-3 w-3 bg-[#FFD700]"></span>
//             </span>
//             <span className="text-[#FFD700] text-sm font-bold tracking-wider uppercase">
//               Our Excellence
//             </span>
//           </div>

//           <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
//             <span className="text-white">Featured</span>
//             <span className="text-[#FFD700] ml-4">Portfolio</span>
//           </h2>

//           <div className="w-24 h-1 bg-gradient-to-r from-[#FFD700] to-transparent mx-auto mb-6"></div>

//           <p className="text-gray-400 text-lg max-w-2xl mx-auto">
//             Discover our success stories and innovative solutions that have
//             transformed businesses worldwide
//           </p>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//           {portfolioItems.map((item, index) => (
//             <div
//               key={index}
//               className="group relative bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden transition-all duration-500 hover:scale-105 hover:border-[#FFD700]/50 hover:shadow-2xl hover:shadow-[#FFD700]/10 cursor-pointer"
//               style={{
//                 opacity: visible ? 1 : 0,
//                 transform: visible ? "translateY(0)" : "translateY(40px)",
//                 transition: `all 0.7s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.1}s`,
//               }}
//             >
//               <div className="absolute top-0 right-0 w-32 h-32 bg-[#FFD700]/5 rounded-full blur-2xl group-hover:bg-[#FFD700]/10 transition-all duration-500"></div>

//               <div className="p-8">
//                 <div className="w-16 h-16 bg-gradient-to-br from-[#FFD700]/20 to-[#FFD700]/5 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-[#FFD700] transition-all duration-500 group-hover:shadow-lg group-hover:shadow-[#FFD700]/30">
//                   <i
//                     className={`fa ${item.icon} text-3xl text-[#FFD700] group-hover:text-black transition-all duration-500`}
//                   ></i>
//                 </div>

//                 <div className="flex items-center justify-between mb-3">
//                   <h3 className="text-white text-xl font-bold group-hover:text-[#FFD700] transition-colors duration-300">
//                     {item.title}
//                   </h3>
//                   <span className="text-xs font-bold text-[#FFD700] bg-[#FFD700]/10 px-2 py-1 rounded-full">
//                     {item.stats}
//                   </span>
//                 </div>

//                 <p className="text-gray-400 text-sm leading-relaxed mb-6 group-hover:text-gray-300 transition-colors duration-300">
//                   {item.desc}
//                 </p>

//                 <div className="flex items-center justify-between pt-4 border-t border-white/10">
//                   <span className="text-[#FFD700] text-sm font-semibold opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-[-10px] group-hover:translate-x-0">
//                     View Project →
//                   </span>
//                   <div className="flex gap-1">
//                     {[...Array(5)].map((_, i) => (
//                       <svg
//                         key={i}
//                         className="w-4 h-4 text-[#FFD700] fill-current opacity-60 group-hover:opacity-100 transition-opacity duration-300"
//                         viewBox="0 0 20 20"
//                       >
//                         <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
//                       </svg>
//                     ))}
//                   </div>
//                 </div>
//               </div>

//               <div className="absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r from-[#FFD700] to-[#FFB800] group-hover:w-full transition-all duration-700"></div>
//             </div>
//           ))}
//         </div>

//         <div
//           className="text-center mt-16"
//           style={{
//             opacity: visible ? 1 : 0,
//             transform: visible ? "translateY(0)" : "translateY(30px)",
//             transition: "all 0.8s ease-out 0.6s",
//           }}
//         >
//           <button className="group relative overflow-hidden px-10 py-4 bg-transparent border-2 border-[#FFD700] text-[#FFD700] font-bold rounded-full hover:bg-[#FFD700] hover:text-black transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-[#FFD700]/30">
//             <span className="relative z-10 flex items-center gap-3">
//               View All Projects
//               <svg
//                 className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300"
//                 fill="none"
//                 stroke="currentColor"
//                 viewBox="0 0 24 24"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth={2}
//                   d="M17 8l4 4m0 0l-4 4m4-4H3"
//                 />
//               </svg>
//             </span>
//           </button>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Portfolio;

import React, { useEffect, useState, useRef } from "react";
import ContactUs from "../ContactUs";

const Portfolio = () => {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
          }
        });
      },
      { threshold: 0.2 },
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    setVisible(true);

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const portfolioItems = [
    {
      icon: "fa-bullhorn",
      title: "Digital Marketing",
      desc: "Strategic SEO, social media mastery, PPC campaigns, and compelling content that drives real results.",
      stats: "150+ Projects",
    },
    {
      icon: "fa-video-camera",
      title: "Video Production",
      desc: "Cinematic storytelling through professional video production and strategic promotion across platforms.",
      stats: "85+ Campaigns",
    },
    {
      icon: "fa-film",
      title: "Commercial Photography",
      desc: "Stunning visual narratives for brands, products, and events with professional-grade photography.",
      stats: "200+ Shoots",
    },
    {
      icon: "fa-microphone",
      title: "Podcast Production",
      desc: "End-to-end podcast solutions from concept to distribution, making your voice heard globally.",
      stats: "45+ Shows",
    },
    {
      icon: "fa-laptop-code",
      title: "Web Development",
      desc: "Custom, responsive websites and e-commerce solutions built with cutting-edge technologies.",
      stats: "120+ Websites",
    },
    {
      icon: "fa-mobile",
      title: "App Development",
      desc: "Native and cross-platform mobile applications with seamless user experiences and robust backend.",
      stats: "65+ Apps",
    },
    {
      icon: "fa-apple",
      title: "iOS & Android Apps",
      desc: "Premium mobile solutions for both platforms with modern UI/UX and high-performance code.",
      stats: "40+ Mobile Apps",
    },
    {
      icon: "fa-briefcase",
      title: "Internship Program",
      desc: "6 months intensive training with ₹1,500 fee and ₹6,000 monthly stipend. Hands-on experience.",
      stats: "500+ Interns",
    },
    {
      icon: "fa-graduation-cap",
      title: "DM Certification",
      desc: "3 months comprehensive digital marketing course with ₹8,000 fee and placement assistance.",
      stats: "300+ Graduates",
    },
  ];

  return (
    <>
      <div ref={sectionRef} className="relative py-28 overflow-hidden bg-white">
        <div className="absolute inset-0 bg-gradient-to-br from-stone-50 via-white to-gray-50"></div>
        <div className="absolute top-20 left-10 w-80 h-80 bg-amber-100 rounded-full blur-3xl opacity-40"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-stone-100 rounded-full blur-3xl opacity-50"></div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div
            className="text-center mb-16"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(30px)",
              transition: "all 0.8s cubic-bezier(0.4, 0, 0.2, 1)",
            }}
          >
            <div className="inline-flex items-center gap-3 px-5 py-2.5 bg-amber-50 rounded-r-full mb-6">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500"></span>
              </span>
              <span className="text-stone-600 text-sm font-medium tracking-wide uppercase">
                Our Excellence
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tight mb-4">
              <span className="text-stone-800">Featured</span>
              <span className="text-stone-900 font-semibold ml-4">
                Portfolio
              </span>
            </h2>

            <div className="w-24 h-0.5 bg-stone-400 mx-auto mb-6"></div>

            <p className="text-stone-500 text-lg max-w-2xl mx-auto font-light">
              Discover our success stories and innovative solutions that have
              transformed businesses worldwide
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {portfolioItems.map((item, index) => (
              <div
                key={index}
                className="group relative bg-white border border-stone-200 rounded-2xl overflow-hidden transition-all duration-500 hover:scale-105 hover:border-amber-300 hover:shadow-xl cursor-pointer"
                style={{
                  opacity: visible ? 1 : 0,
                  transform: visible ? "translateY(0)" : "translateY(40px)",
                  transition: `all 0.7s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.1}s`,
                }}
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-amber-50 rounded-full blur-2xl group-hover:bg-amber-100 transition-all duration-500"></div>

                <div className="p-8">
                  <div className="w-16 h-16 bg-stone-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-stone-800 transition-all duration-500 group-hover:shadow-lg">
                    <i
                      className={`fa ${item.icon} text-3xl text-stone-600 group-hover:text-white transition-all duration-500`}
                    ></i>
                  </div>

                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-stone-800 text-xl font-medium group-hover:text-stone-900 transition-colors duration-300">
                      {item.title}
                    </h3>
                    <span className="text-xs font-medium text-stone-600 bg-stone-100 px-2 py-1 rounded-full">
                      {item.stats}
                    </span>
                  </div>

                  <p className="text-stone-500 text-sm leading-relaxed mb-6 group-hover:text-stone-600 transition-colors duration-300">
                    {item.desc}
                  </p>

                  <div className="flex items-center justify-between pt-4 border-t border-stone-200">
                    <span className="text-stone-600 text-sm font-medium opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-[-10px] group-hover:translate-x-0">
                      View Project →
                    </span>
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <svg
                          key={i}
                          className="w-4 h-4 text-stone-400 fill-current group-hover:text-stone-600 transition-opacity duration-300"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-stone-600 group-hover:w-full transition-all duration-700"></div>
              </div>
            ))}
          </div>

          <div
            className="text-center mt-16"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(30px)",
              transition: "all 0.8s ease-out 0.6s",
            }}
          >
            <button className="group relative overflow-hidden px-10 py-4 bg-transparent border-2 border-stone-800 text-stone-800 font-medium rounded-full hover:bg-stone-800 hover:text-white transition-all duration-500 hover:scale-105 hover:shadow-lg">
              <span className="relative z-10 flex items-center gap-3">
                View All Projects
                <svg
                  className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </span>
            </button>
          </div>
        </div>
      </div>
      <ContactUs />
    </>
  );
};

export default Portfolio;
