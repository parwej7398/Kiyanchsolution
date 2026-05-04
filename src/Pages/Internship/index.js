// import React, { useEffect, useState, useRef } from "react";
// import { useNavigate } from "react-router-dom";

// const Internship = () => {
//   const [visible, setVisible] = useState(false);
//   const sectionRef = useRef(null);
//   const navigate = useNavigate();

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

//     return () => {
//       if (sectionRef.current) {
//         observer.unobserve(sectionRef.current);
//       }
//     };
//   }, []);

//   const handleRegister = () => {
//     navigate("/contact");
//   };

//   const programs = [
//     {
//       title: "Digital Marketing Internship",
//       duration: "3 Months",
//       originalPrice: 4999,
//       offerPrice: 999,
//       discount: "80% OFF",
//       features: [
//         "SEO & SEM Training",
//         "Social Media Marketing",
//         "Content Creation",
//         "Email Marketing",
//         "Analytics & Reporting",
//         "Live Project Work",
//       ],
//       icon: "fa-bullhorn",
//     },
//     {
//       title: "Web Development Internship",
//       duration: "3 Months",
//       originalPrice: 5999,
//       offerPrice: 999,
//       discount: "83% OFF",
//       features: [
//         "HTML/CSS/JavaScript",
//         "React.js Training",
//         "Node.js Basics",
//         "Database Management",
//         "API Integration",
//         "Portfolio Development",
//       ],
//       icon: "fa-laptop-code",
//     },
//     {
//       title: "Data Science Internship",
//       duration: "3 Months",
//       originalPrice: 6999,
//       offerPrice: 999,
//       discount: "86% OFF",
//       features: [
//         "Python Programming",
//         "Data Analytics",
//         "Machine Learning Basics",
//         "SQL & Database",
//         "Data Visualization",
//         "Real-world Projects",
//       ],
//       icon: "fa-chart-line",
//     },
//   ];

//   const benefits = [
//     {
//       icon: "fa-certificate",
//       title: "Industry Certificate",
//       desc: "Get certified after completion",
//     },
//     {
//       icon: "fa-briefcase",
//       title: "Live Projects",
//       desc: "Work on real-world projects",
//     },
//     {
//       icon: "fa-user-tie",
//       title: "Expert Mentorship",
//       desc: "Learn from industry experts",
//     },
//     {
//       icon: "fa-calendar-alt",
//       title: "Flexible Schedule",
//       desc: "Weekend & evening batches",
//     },
//     {
//       icon: "fa-handshake",
//       title: "Placement Support",
//       desc: "100% job assistance",
//     },
//     {
//       icon: "fa-laptop",
//       title: "Free Resources",
//       desc: "Study materials & tools",
//     },
//   ];

//   return (
//     <>
//       <section
//         ref={sectionRef}
//         className="relative py-20 md:py-28 overflow-hidden bg-black"
//       >
//         <div className="absolute inset-0">
//           <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[#0A0A0A] via-black to-[#0D1117]"></div>
//           <div className="absolute top-20 left-10 w-80 h-80 bg-[#FFD700]/15 rounded-full blur-3xl animate-pulse"></div>
//           <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#FFD700]/8 rounded-full blur-3xl animate-pulse delay-1000"></div>
//           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#FFD700]/5 rounded-full blur-3xl"></div>
//           <div
//             className="absolute inset-0 opacity-30"
//             style={{
//               backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' xmlns='http://www.w3.org/2000/svg'%3E%3Cdefs%3E%3Cpattern id='grid' width='80' height='80' patternUnits='userSpaceOnUse'%3E%3Cpath d='M 80 0 L 0 0 0 80' fill='none' stroke='rgba(255,215,0,0.03)' stroke-width='1'/%3E%3C/pattern%3E%3C/defs%3E%3Crect width='100%25' height='100%25' fill='url(%23grid)' /%3E%3C/svg%3E")`,
//               backgroundRepeat: "repeat",
//             }}
//           />
//         </div>

//         <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
//           <div
//             className="text-center mb-12 md:mb-16"
//             style={{
//               opacity: visible ? 1 : 0,
//               transform: visible ? "translateY(0)" : "translateY(30px)",
//               transition: "all 0.8s cubic-bezier(0.4, 0, 0.2, 1)",
//             }}
//           >
//             <div className="inline-flex items-center gap-3 px-6 py-2 bg-gradient-to-r from-[#FFD700]/15 to-transparent border-l-4 border-[#FFD700] rounded-r-full mb-6">
//               <span className="relative flex h-3 w-3">
//                 <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FFD700] opacity-75"></span>
//                 <span className="relative inline-flex rounded-full h-3 w-3 bg-[#FFD700]"></span>
//               </span>
//               <span className="text-[#FFD700] text-xs md:text-sm font-bold tracking-wider uppercase">
//                 Limited Period Offer
//               </span>
//             </div>

//             <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
//               <span className="text-white">Start Your</span>
//               <span className="text-[#FFD700] mx-3">Career</span>
//               <span className="text-white">With Us</span>
//             </h1>
//             <div className="w-24 h-1 bg-gradient-to-r from-[#FFD700] to-transparent mx-auto mb-6"></div>
//             <p className="text-gray-400 text-base md:text-lg max-w-2xl mx-auto">
//               Industry-leading internship programs designed to launch your
//               career
//             </p>
//           </div>

//           <div
//             className="mb-16"
//             style={{
//               opacity: visible ? 1 : 0,
//               transform: visible ? "translateY(0)" : "translateY(30px)",
//               transition: "all 0.8s cubic-bezier(0.4, 0, 0.2, 1) 0.1s",
//             }}
//           >
//             <div className="bg-gradient-to-r from-[#FFD700]/10 to-transparent border border-[#FFD700]/30 rounded-2xl p-6 md:p-8 text-center">
//               <div className="inline-block bg-[#FFD700] text-black px-4 py-1 rounded-full text-sm font-bold mb-4 animate-pulse">
//                 🔥 BIGGEST OFFER OF THE YEAR 🔥
//               </div>
//               <h2 className="text-3xl md:text-4xl font-bold mb-3">
//                 <span className="text-white">All Internships at Just</span>
//                 <span className="text-[#FFD700] mx-2">₹999</span>
//                 <span className="text-gray-500 text-xl line-through">
//                   ₹5999
//                 </span>
//               </h2>
//               <p className="text-gray-400">
//                 Limited seats available! Offer ends soon. Register now and get
//                 free certification + placement assistance.
//               </p>
//             </div>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-16">
//             {programs.map((program, index) => (
//               <div
//                 key={index}
//                 className="group relative bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden transition-all duration-500 hover:scale-105 hover:border-[#FFD700]/60 hover:shadow-2xl hover:shadow-[#FFD700]/20"
//                 style={{
//                   opacity: visible ? 1 : 0,
//                   transform: visible ? "translateY(0)" : "translateY(40px)",
//                   transition: `all 0.7s cubic-bezier(0.4, 0, 0.2, 1) ${0.2 + index * 0.1}s`,
//                 }}
//               >
//                 <div className="absolute top-0 right-0 bg-gradient-to-l from-[#FFD700] to-[#FFB800] text-black px-4 py-1 rounded-bl-2xl text-xs font-bold z-10">
//                   {program.discount}
//                 </div>
//                 <div className="absolute inset-0 bg-gradient-to-br from-[#FFD700]/8 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

//                 <div className="p-6 md:p-8">
//                   <div className="w-16 h-16 bg-gradient-to-br from-[#FFD700]/20 to-[#FFD700]/5 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-[#FFD700] transition-all duration-500">
//                     <i
//                       className={`fa ${program.icon} text-3xl text-[#FFD700] group-hover:text-black transition-all duration-500`}
//                     ></i>
//                   </div>

//                   <h3 className="text-white text-xl md:text-2xl font-bold mb-2 group-hover:text-[#FFD700] transition-colors">
//                     {program.title}
//                   </h3>
//                   <p className="text-gray-400 text-sm mb-4">
//                     {program.duration} Program
//                   </p>

//                   <div className="mb-4">
//                     <span className="text-gray-500 text-sm line-through">
//                       ₹{program.originalPrice}
//                     </span>
//                     <span className="text-[#FFD700] text-3xl font-bold ml-3">
//                       ₹{program.offerPrice}
//                     </span>
//                     <span className="text-gray-500 text-sm ml-2">only</span>
//                   </div>

//                   <ul className="space-y-2 mb-6">
//                     {program.features.map((feature, idx) => (
//                       <li
//                         key={idx}
//                         className="flex items-center gap-2 text-gray-300 text-sm"
//                       >
//                         <svg
//                           className="w-4 h-4 text-[#FFD700]"
//                           fill="currentColor"
//                           viewBox="0 0 20 20"
//                         >
//                           <path
//                             fillRule="evenodd"
//                             d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
//                             clipRule="evenodd"
//                           />
//                         </svg>
//                         {feature}
//                       </li>
//                     ))}
//                   </ul>

//                   <button
//                     onClick={handleRegister}
//                     className="w-full px-6 py-3 bg-gradient-to-r from-[#FFD700] to-[#FFB800] text-black font-bold rounded-xl hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2"
//                   >
//                     Apply Now <i className="fa fa-arrow-right"></i>
//                   </button>
//                 </div>
//               </div>
//             ))}
//           </div>

//           <div
//             className="mb-16"
//             style={{
//               opacity: visible ? 1 : 0,
//               transform: visible ? "translateY(0)" : "translateY(30px)",
//               transition: "all 0.8s cubic-bezier(0.4, 0, 0.2, 1) 0.4s",
//             }}
//           >
//             <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
//               <span className="text-white">Why Choose</span>
//               <span className="text-[#FFD700] ml-3">Our Internship?</span>
//             </h2>
//             <div className="w-24 h-1 bg-gradient-to-r from-[#FFD700] to-transparent mx-auto mb-12"></div>

//             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//               {benefits.map((benefit, index) => (
//                 <div
//                   key={index}
//                   className="flex items-start gap-4 p-4 bg-white/5 rounded-xl border border-white/10 hover:border-[#FFD700]/40 transition-all duration-300 hover:scale-105"
//                   style={{
//                     opacity: visible ? 1 : 0,
//                     transform: visible ? "translateY(0)" : "translateY(30px)",
//                     transition: `all 0.7s cubic-bezier(0.4, 0, 0.2, 1) ${0.5 + index * 0.05}s`,
//                   }}
//                 >
//                   <div className="w-12 h-12 bg-[#FFD700]/20 rounded-xl flex items-center justify-center flex-shrink-0">
//                     <i
//                       className={`fa ${benefit.icon} text-[#FFD700] text-xl`}
//                     ></i>
//                   </div>
//                   <div>
//                     <h3 className="text-white font-semibold mb-1">
//                       {benefit.title}
//                     </h3>
//                     <p className="text-gray-400 text-sm">{benefit.desc}</p>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>

//           <div
//             style={{
//               opacity: visible ? 1 : 0,
//               transform: visible ? "translateY(0)" : "translateY(30px)",
//               transition: "all 0.8s cubic-bezier(0.4, 0, 0.2, 1) 0.6s",
//             }}
//           >
//             <div className="bg-gradient-to-r from-[#FFD700]/5 to-transparent border border-[#FFD700]/20 rounded-2xl p-8 md:p-10 text-center">
//               <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
//                 Ready to Start Your Journey?
//               </h3>
//               <p className="text-gray-400 mb-6">
//                 Limited seats available. Grab your spot now at just ₹999!
//               </p>
//               <div className="flex flex-col sm:flex-row gap-4 justify-center">
//                 <button
//                   onClick={handleRegister}
//                   className="px-8 py-3 bg-gradient-to-r from-[#FFD700] to-[#FFB800] text-black font-bold rounded-xl hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2"
//                 >
//                   Register Now <i className="fa fa-arrow-right"></i>
//                 </button>
//                 <button
//                   onClick={handleRegister}
//                   className="px-8 py-3 border-2 border-[#FFD700] text-[#FFD700] font-bold rounded-xl hover:bg-[#FFD700] hover:text-black transition-all duration-300"
//                 >
//                   Download Brochure
//                 </button>
//               </div>
//               <p className="text-gray-500 text-xs mt-6">
//                 *Terms and conditions apply. Offer valid for limited period
//                 only.
//               </p>
//             </div>
//           </div>
//         </div>
//       </section>
//     </>
//   );
// };

// export default Internship;

import React, { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";

const Internship = () => {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef(null);
  const navigate = useNavigate();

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

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const handleRegister = () => {
    navigate("/contact");
  };

  const programs = [
    {
      title: "Digital Marketing Internship",
      duration: "3 Months",
      originalPrice: 4999,
      offerPrice: 999,
      discount: "80% OFF",
      features: [
        "SEO & SEM Training",
        "Social Media Marketing",
        "Content Creation",
        "Email Marketing",
        "Analytics & Reporting",
        "Live Project Work",
      ],
      icon: "fa-bullhorn",
    },
    {
      title: "Web Development Internship",
      duration: "3 Months",
      originalPrice: 5999,
      offerPrice: 999,
      discount: "83% OFF",
      features: [
        "HTML/CSS/JavaScript",
        "React.js Training",
        "Node.js Basics",
        "Database Management",
        "API Integration",
        "Portfolio Development",
      ],
      icon: "fa-laptop-code",
    },
    {
      title: "Data Science Internship",
      duration: "3 Months",
      originalPrice: 6999,
      offerPrice: 999,
      discount: "86% OFF",
      features: [
        "Python Programming",
        "Data Analytics",
        "Machine Learning Basics",
        "SQL & Database",
        "Data Visualization",
        "Real-world Projects",
      ],
      icon: "fa-chart-line",
    },
  ];

  const benefits = [
    {
      icon: "fa-certificate",
      title: "Industry Certificate",
      desc: "Get certified after completion",
    },
    {
      icon: "fa-briefcase",
      title: "Live Projects",
      desc: "Work on real-world projects",
    },
    {
      icon: "fa-user-tie",
      title: "Expert Mentorship",
      desc: "Learn from industry experts",
    },
    {
      icon: "fa-calendar-alt",
      title: "Flexible Schedule",
      desc: "Weekend & evening batches",
    },
    {
      icon: "fa-handshake",
      title: "Placement Support",
      desc: "100% job assistance",
    },
    {
      icon: "fa-laptop",
      title: "Free Resources",
      desc: "Study materials & tools",
    },
  ];

  return (
    <>
      <section
        ref={sectionRef}
        className="relative py-20 md:py-28 overflow-hidden bg-white"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-stone-50 via-white to-gray-50"></div>
        <div className="absolute top-20 left-10 w-80 h-80 bg-amber-100 rounded-full blur-3xl opacity-30"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-stone-100 rounded-full blur-3xl opacity-40"></div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div
            className="text-center mb-12 md:mb-16"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(30px)",
              transition: "all 0.8s cubic-bezier(0.4, 0, 0.2, 1)",
            }}
          >
            <div className="inline-flex items-center gap-3 px-6 py-2 bg-amber-50 rounded-r-full mb-6">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500"></span>
              </span>
              <span className="text-stone-600 text-xs md:text-sm font-medium tracking-wider uppercase">
                Limited Period Offer
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tight mb-4">
              <span className="text-stone-800">Start Your</span>
              <span className="text-stone-900 font-semibold mx-3">Career</span>
              <span className="text-stone-800">With Us</span>
            </h1>
            <div className="w-24 h-0.5 bg-stone-400 mx-auto mb-6"></div>
            <p className="text-stone-500 text-base md:text-lg max-w-2xl mx-auto font-light">
              Industry-leading internship programs designed to launch your
              career
            </p>
          </div>

          <div
            className="mb-16"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(30px)",
              transition: "all 0.8s cubic-bezier(0.4, 0, 0.2, 1) 0.1s",
            }}
          >
            <div className="bg-stone-800 rounded-2xl p-6 md:p-8 text-center shadow-xl">
              <div className="inline-block bg-amber-500 text-white px-4 py-1 rounded-full text-sm font-medium mb-4">
                🔥 BIGGEST OFFER OF THE YEAR 🔥
              </div>
              <h2 className="text-3xl md:text-4xl font-light mb-3">
                <span className="text-white">All Internships at Just</span>
                <span className="text-amber-500 font-semibold mx-2">₹999</span>
                <span className="text-stone-400 text-xl line-through">
                  ₹5999
                </span>
              </h2>
              <p className="text-stone-400">
                Limited seats available! Offer ends soon. Register now and get
                free certification + placement assistance.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-16">
            {programs.map((program, index) => (
              <div
                key={index}
                className="group relative bg-white border border-stone-200 rounded-2xl overflow-hidden transition-all duration-500 hover:scale-105 hover:border-amber-300 hover:shadow-xl"
                style={{
                  opacity: visible ? 1 : 0,
                  transform: visible ? "translateY(0)" : "translateY(40px)",
                  transition: `all 0.7s cubic-bezier(0.4, 0, 0.2, 1) ${0.2 + index * 0.1}s`,
                }}
              >
                <div className="absolute top-0 right-0 bg-stone-800 text-white px-4 py-1 rounded-bl-2xl text-xs font-medium z-10">
                  {program.discount}
                </div>

                <div className="p-6 md:p-8">
                  <div className="w-16 h-16 bg-stone-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-stone-800 transition-all duration-500">
                    <i
                      className={`fa ${program.icon} text-3xl text-stone-600 group-hover:text-white transition-all duration-500`}
                    ></i>
                  </div>

                  <h3 className="text-stone-800 text-xl md:text-2xl font-medium mb-2 group-hover:text-stone-900 transition-colors">
                    {program.title}
                  </h3>
                  <p className="text-stone-500 text-sm mb-4">
                    {program.duration} Program
                  </p>

                  <div className="mb-4">
                    <span className="text-stone-400 text-sm line-through">
                      ₹{program.originalPrice}
                    </span>
                    <span className="text-stone-800 text-3xl font-semibold ml-3">
                      ₹{program.offerPrice}
                    </span>
                    <span className="text-stone-500 text-sm ml-2">only</span>
                  </div>

                  <ul className="space-y-2 mb-6">
                    {program.features.map((feature, idx) => (
                      <li
                        key={idx}
                        className="flex items-center gap-2 text-stone-600 text-sm"
                      >
                        <svg
                          className="w-4 h-4 text-amber-500"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <button
                    onClick={handleRegister}
                    className="w-full px-6 py-3 bg-stone-800 text-white font-medium rounded-xl hover:bg-amber-600 hover:text-white transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    Apply Now <i className="fa fa-arrow-right"></i>
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div
            className="mb-16"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(30px)",
              transition: "all 0.8s cubic-bezier(0.4, 0, 0.2, 1) 0.4s",
            }}
          >
            <h2 className="text-3xl md:text-4xl font-light tracking-tight text-center mb-4">
              <span className="text-stone-800">Why Choose</span>
              <span className="text-stone-900 font-semibold ml-3">
                Our Internship?
              </span>
            </h2>
            <div className="w-24 h-0.5 bg-stone-400 mx-auto mb-12"></div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {benefits.map((benefit, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 p-4 bg-stone-50 rounded-xl border border-stone-200 hover:border-amber-300 hover:shadow-md transition-all duration-300 hover:scale-105"
                  style={{
                    opacity: visible ? 1 : 0,
                    transform: visible ? "translateY(0)" : "translateY(30px)",
                    transition: `all 0.7s cubic-bezier(0.4, 0, 0.2, 1) ${0.5 + index * 0.05}s`,
                  }}
                >
                  <div className="w-12 h-12 bg-amber-50 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-amber-100 transition-colors">
                    <i
                      className={`fa ${benefit.icon} text-amber-600 text-xl`}
                    ></i>
                  </div>
                  <div>
                    <h3 className="text-stone-800 font-medium mb-1">
                      {benefit.title}
                    </h3>
                    <p className="text-stone-500 text-sm">{benefit.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(30px)",
              transition: "all 0.8s cubic-bezier(0.4, 0, 0.2, 1) 0.6s",
            }}
          >
            <div className="bg-stone-800 rounded-2xl p-8 md:p-10 text-center shadow-xl">
              <h3 className="text-2xl md:text-3xl font-light text-white mb-3">
                Ready to Start Your Journey?
              </h3>
              <p className="text-stone-400 mb-6">
                Limited seats available. Grab your spot now at just ₹999!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={handleRegister}
                  className="px-8 py-3 bg-amber-500 text-white font-medium rounded-xl hover:bg-amber-600 transition-all duration-300 flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
                >
                  Register Now <i className="fa fa-arrow-right"></i>
                </button>
                <button
                  onClick={handleRegister}
                  className="px-8 py-3 border-2 border-amber-500 text-amber-500 font-medium rounded-xl hover:bg-amber-500 hover:text-white transition-all duration-300"
                >
                  Download Brochure
                </button>
              </div>
              <p className="text-stone-500 text-xs mt-6">
                *Terms and conditions apply. Offer valid for limited period
                only.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Internship;
