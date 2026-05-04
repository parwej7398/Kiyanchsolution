// import React, { useEffect, useState, useRef } from "react";

// const Testimonial = () => {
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

//   const testimonials = [
//     {
//       id: 1,
//       name: "Alex Morgan",
//       role: "Entrepreneur",
//       content:
//         "VaultEdge transformed how I manage my finances. My portfolio has grown by 22% in just 18 months. Incredible service!",
//       rating: 5,
//       delay: "0s",
//     },
//     {
//       id: 2,
//       name: "Sarah Patel",
//       role: "Marketing Director",
//       content:
//         "The retirement planning team at VaultEdge gave me total peace of mind. Professional, responsive, and results-driven.",
//       rating: 5,
//       delay: "0.2s",
//     },
//     {
//       id: 3,
//       name: "James Liu",
//       role: "Business Owner",
//       content:
//         "Switched from our old firm and couldn't be happier. Their tax advisory alone saved us thousands in the first year.",
//       rating: 5,
//       delay: "0.4s",
//     },
//   ];

//   return (
//     <section
//       ref={sectionRef}
//       className="relative py-24 overflow-hidden bg-gradient-to-br from-[#0B1120] via-[#0A0F1A] to-[#06090F]"
//     >
//       {/* Animated Background Elements */}
//       <div className="absolute inset-0 opacity-30">
//         <div className="absolute top-20 right-10 w-96 h-96 bg-gradient-to-l from-[#FFD700]/20 to-transparent rounded-full blur-3xl animate-pulse"></div>
//         <div className="absolute bottom-20 left-10 w-80 h-80 bg-gradient-to-r from-[#FFD700]/15 to-[#FFB800]/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
//         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#FFD700]/5 rounded-full blur-3xl"></div>

//         {/* Grid Pattern Overlay */}
//         <div
//           className="absolute inset-0 opacity-40"
//           style={{
//             backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' xmlns='http://www.w3.org/2000/svg'%3E%3Cdefs%3E%3Cpattern id='grid' width='60' height='60' patternUnits='userSpaceOnUse'%3E%3Cpath d='M 60 0 L 0 0 0 60' fill='none' stroke='rgba(255,215,0,0.03)' stroke-width='1'/%3E%3C/pattern%3E%3C/defs%3E%3Crect width='100%25' height='100%25' fill='url(%23grid)' /%3E%3C/svg%3E")`,
//             backgroundRepeat: "repeat",
//           }}
//         />
//       </div>

//       <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
//         {/* Section Header */}
//         <div
//           className="text-center mb-12"
//           style={{
//             opacity: visible ? 1 : 0,
//             transform: visible ? "translateY(0)" : "translateY(30px)",
//             transition: "all 0.6s ease-out",
//           }}
//         >
//           <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#FFD700]/15 to-[#FFB800]/5 border border-[#FFD700]/30 rounded-full mb-4 backdrop-blur-sm">
//             <span className="relative flex h-2 w-2">
//               <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FFD700] opacity-75"></span>
//               <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FFD700]"></span>
//             </span>
//             <span className="text-[#FFD700] text-sm font-semibold tracking-wide">
//               Client Stories
//             </span>
//           </div>
//           <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
//             <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-300">
//               What Our
//             </span>
//             <br />
//             <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFD700] to-[#FFB800]">
//               Clients Say
//             </span>
//           </h2>
//           <p className="text-gray-400 max-w-2xl mx-auto mt-4">
//             Hear from our satisfied clients who have experienced exceptional
//             financial growth with us
//           </p>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {testimonials.map((testimonial, index) => (
//             <div
//               key={testimonial.id}
//               className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:border-[#FFD700]/50 transition-all duration-500 hover:scale-105 hover:shadow-xl relative overflow-hidden cursor-pointer"
//               style={{
//                 opacity: visible ? 1 : 0,
//                 transform: visible ? "translateY(0)" : "translateY(30px)",
//                 transition: `all 0.6s ease-out ${0.2 + index * 0.1}s`,
//               }}
//             >
//               <div className="flex gap-1 mb-4">
//                 {[...Array(testimonial.rating)].map((_, i) => (
//                   <i key={i} className="fa fa-star text-[#FFD700] text-lg"></i>
//                 ))}
//               </div>

//               <div className="mb-4">
//                 <i className="fa fa-quote-left text-[#FFD700]/20 text-5xl"></i>
//               </div>

//               <p className="text-gray-300 text-base leading-relaxed mb-6 italic">
//                 "{testimonial.content}"
//               </p>

//               <div className="flex items-center gap-4 pt-4 border-t border-white/10">
//                 <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#FFD700]/20 to-[#FFB800]/10 flex items-center justify-center">
//                   <i className="fa fa-user-circle text-[#FFD700] text-2xl"></i>
//                 </div>
//                 <div>
//                   <h4 className="text-white font-semibold group-hover:text-[#FFD700] transition-colors">
//                     {testimonial.name}
//                   </h4>
//                   <p className="text-gray-500 text-sm">{testimonial.role}</p>
//                 </div>
//               </div>

//               <div className="absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r from-[#FFD700] to-[#FFB800] group-hover:w-full transition-all duration-500 rounded-b-2xl"></div>
//             </div>
//           ))}
//         </div>

//         <div
//           className="flex flex-wrap items-center justify-center gap-8 md:gap-12 mt-16 pt-8 border-t border-white/10"
//           style={{
//             opacity: visible ? 1 : 0,
//             transform: visible ? "translateY(0)" : "translateY(30px)",
//             transition: "all 0.6s ease-out 0.6s",
//           }}
//         >
//           <div className="flex items-center gap-2 group cursor-pointer">
//             <i className="fa fa-smile-o text-[#FFD700] text-xl group-hover:scale-110 transition-transform"></i>
//             <span className="text-gray-400 text-sm group-hover:text-[#FFD700] transition-colors">
//               98% Satisfaction
//             </span>
//           </div>
//           <div className="w-px h-5 bg-gradient-to-b from-transparent via-[#FFD700]/30 to-transparent hidden sm:block"></div>
//           <div className="flex items-center gap-2 group cursor-pointer">
//             <i className="fa fa-users text-[#FFD700] text-xl group-hover:scale-110 transition-transform"></i>
//             <span className="text-gray-400 text-sm group-hover:text-[#FFD700] transition-colors">
//               50,000+ Clients
//             </span>
//           </div>
//           <div className="w-px h-5 bg-gradient-to-b from-transparent via-[#FFD700]/30 to-transparent hidden sm:block"></div>
//           <div className="flex items-center gap-2 group cursor-pointer">
//             <i className="fa fa-trophy text-[#FFD700] text-xl group-hover:scale-110 transition-transform"></i>
//             <span className="text-gray-400 text-sm group-hover:text-[#FFD700] transition-colors">
//               Award Winning
//             </span>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Testimonial;

import React, { useEffect, useState, useRef } from "react";

const Testimonial = () => {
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

  const testimonials = [
    {
      id: 1,
      name: "Alex Morgan",
      role: "Entrepreneur",
      content:
        "VaultEdge transformed how I manage my finances. My portfolio has grown by 22% in just 18 months. Incredible service!",
      rating: 5,
      delay: "0s",
    },
    {
      id: 2,
      name: "Sarah Patel",
      role: "Marketing Director",
      content:
        "The retirement planning team at VaultEdge gave me total peace of mind. Professional, responsive, and results-driven.",
      rating: 5,
      delay: "0.2s",
    },
    {
      id: 3,
      name: "James Liu",
      role: "Business Owner",
      content:
        "Switched from our old firm and couldn't be happier. Their tax advisory alone saved us thousands in the first year.",
      rating: 5,
      delay: "0.4s",
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative py-24 overflow-hidden bg-white"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-stone-50 via-white to-gray-50"></div>
      <div className="absolute top-20 right-10 w-96 h-96 bg-amber-100 rounded-full blur-3xl opacity-40"></div>
      <div className="absolute bottom-20 left-10 w-80 h-80 bg-stone-100 rounded-full blur-3xl opacity-50"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div
          className="text-center mb-12"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(30px)",
            transition: "all 0.6s ease-out",
          }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-50 rounded-full mb-4">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
            </span>
            <span className="text-stone-600 text-sm font-medium tracking-wide">
              Client Stories
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-light tracking-tight">
            <span className="text-stone-800">What Our</span>
            <br />
            <span className="text-stone-900 font-semibold">Clients Say</span>
          </h2>
          <p className="text-stone-500 max-w-2xl mx-auto mt-4 font-light">
            Hear from our satisfied clients who have experienced exceptional
            financial growth with us
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className="group bg-stone-50 border border-stone-200 rounded-2xl p-8 hover:border-amber-300 hover:shadow-lg transition-all duration-500 hover:scale-105 relative overflow-hidden cursor-pointer"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(30px)",
                transition: `all 0.6s ease-out ${0.2 + index * 0.1}s`,
              }}
            >
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <i key={i} className="fa fa-star text-amber-500 text-lg"></i>
                ))}
              </div>

              <div className="mb-4">
                <i className="fa fa-quote-left text-stone-300 text-5xl"></i>
              </div>

              <p className="text-stone-600 text-base leading-relaxed mb-6 italic">
                "{testimonial.content}"
              </p>

              <div className="flex items-center gap-4 pt-4 border-t border-stone-200">
                <div className="w-12 h-12 rounded-full bg-stone-100 flex items-center justify-center">
                  <i className="fa fa-user-circle text-stone-500 text-2xl"></i>
                </div>
                <div>
                  <h4 className="text-stone-800 font-medium group-hover:text-amber-600 transition-colors">
                    {testimonial.name}
                  </h4>
                  <p className="text-stone-500 text-sm">{testimonial.role}</p>
                </div>
              </div>

              <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-stone-600 group-hover:w-full transition-all duration-500 rounded-b-2xl"></div>
            </div>
          ))}
        </div>

        <div
          className="flex flex-wrap items-center justify-center gap-8 md:gap-12 mt-16 pt-8 border-t border-stone-200"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(30px)",
            transition: "all 0.6s ease-out 0.6s",
          }}
        >
          <div className="flex items-center gap-2 group cursor-pointer">
            <i className="fa fa-smile-o text-stone-500 text-xl group-hover:text-amber-600 group-hover:scale-110 transition-all"></i>
            <span className="text-stone-500 text-sm group-hover:text-stone-700 transition-colors">
              98% Satisfaction
            </span>
          </div>
          <div className="w-px h-5 bg-gradient-to-b from-transparent via-stone-300 to-transparent hidden sm:block"></div>
          <div className="flex items-center gap-2 group cursor-pointer">
            <i className="fa fa-users text-stone-500 text-xl group-hover:text-amber-600 group-hover:scale-110 transition-all"></i>
            <span className="text-stone-500 text-sm group-hover:text-stone-700 transition-colors">
              50,000+ Clients
            </span>
          </div>
          <div className="w-px h-5 bg-gradient-to-b from-transparent via-stone-300 to-transparent hidden sm:block"></div>
          <div className="flex items-center gap-2 group cursor-pointer">
            <i className="fa fa-trophy text-stone-500 text-xl group-hover:text-amber-600 group-hover:scale-110 transition-all"></i>
            <span className="text-stone-500 text-sm group-hover:text-stone-700 transition-colors">
              Award Winning
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
