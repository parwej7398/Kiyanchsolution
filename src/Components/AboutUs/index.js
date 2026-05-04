// import React, { useEffect, useState } from "react";

// const AboutUs = () => {
//   const [visible, setVisible] = useState(false);

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       (entries) => {
//         if (entries[0].isIntersecting) {
//           setVisible(true);
//         }
//       },
//       { threshold: 0.2 },
//     );

//     const element = document.getElementById("about-section");
//     if (element) observer.observe(element);

//     return () => {
//       if (element) observer.unobserve(element);
//     };
//   }, []);

//   return (
//     <section
//       id="about-section"
//       className="relative py-24 overflow-hidden bg-gradient-to-br from-[#0B1120] via-[#0A0F1A] to-[#06090F]"
//     >
//       <div className="absolute inset-0 opacity-30">
//         <div className="absolute top-20 right-10 w-96 h-96 bg-gradient-to-l from-[#FFD700]/20 to-transparent rounded-full blur-3xl animate-pulse"></div>
//         <div className="absolute bottom-20 left-10 w-80 h-80 bg-gradient-to-r from-[#FFD700]/15 to-[#FFB800]/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
//         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#FFD700]/5 rounded-full blur-3xl"></div>

//         <div
//           className="absolute inset-0 opacity-30"
//           style={{
//             backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' xmlns='http://www.w3.org/2000/svg'%3E%3Cdefs%3E%3Cpattern id='grid' width='60' height='60' patternUnits='userSpaceOnUse'%3E%3Cpath d='M 60 0 L 0 0 0 60' fill='none' stroke='rgba(255,215,0,0.03)' stroke-width='1'/%3E%3C/pattern%3E%3C/defs%3E%3Crect width='100%25' height='100%25' fill='url(%23grid)' /%3E%3C/svg%3E")`,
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
//             transition: "all 0.6s ease-out",
//           }}
//         >
//           <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#FFD700]/15 to-[#FFB800]/5 border border-[#FFD700]/30 rounded-full mb-4 backdrop-blur-sm">
//             <span className="relative flex h-2 w-2">
//               <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FFD700] opacity-75"></span>
//               <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FFD700]"></span>
//             </span>
//             <span className="text-[#FFD700] text-xs md:text-sm font-semibold tracking-wide">
//               About Company
//             </span>
//           </div>
//           <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mt-4">
//             <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-300">
//               Kiyan Ch
//             </span>
//             <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFD700] to-[#FFB800]">
//               {" "}
//               Solutions
//             </span>
//           </h2>
//           <p className="text-gray-400 max-w-2xl mx-auto mt-4 text-lg">
//             Empowering businesses with innovative digital solutions since 2022
//           </p>
//         </div>

//         <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
//           <div
//             className="flex-1"
//             style={{
//               opacity: visible ? 1 : 0,
//               transform: visible ? "translateX(0)" : "translateX(-50px)",
//               transition: "all 0.6s ease-out 0.2s",
//             }}
//           >
//             <div className="relative">
//               <div className="absolute -inset-4 bg-gradient-to-r from-[#FFD700]/20 to-[#FFB800]/10 rounded-3xl blur-xl"></div>
//               <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10">
//                 <img
//                   src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=500&fit=crop"
//                   alt="Kiyan Ch Solutions Team"
//                   className="w-full h-80 md:h-96 object-cover transform transition-transform duration-700 hover:scale-110"
//                 />
//                 <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
//               </div>
//               <div className="absolute -bottom-5 -right-5 bg-gradient-to-r from-[#FFD700] to-[#FFB800] rounded-lg px-4 py-2 shadow-xl animate-float">
//                 <div className="flex items-center gap-2">
//                   <i className="fa fa-star text-black"></i>
//                   <span className="text-black font-bold text-sm">
//                     Since 2022
//                   </span>
//                 </div>
//               </div>
//             </div>
//           </div>

//           <div
//             className="flex-1"
//             style={{
//               opacity: visible ? 1 : 0,
//               transform: visible ? "translateX(0)" : "translateX(50px)",
//               transition: "all 0.6s ease-out 0.4s",
//             }}
//           >
//             <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#FFD700]/15 to-[#FFB800]/5 border border-[#FFD700]/30 rounded-full mb-6 backdrop-blur-sm">
//               <span className="relative flex h-2 w-2">
//                 <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FFD700] opacity-75"></span>
//                 <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FFD700]"></span>
//               </span>
//               <span className="text-[#FFD700] text-xs md:text-sm font-semibold">
//                 Established 2022 · 200+ Clients
//               </span>
//             </div>

//             <h3 className="text-3xl md:text-4xl font-bold mb-4">
//               <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-300">
//                 Welcome to
//               </span>
//               <br />
//               <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFD700] to-[#FFB800]">
//                 Kiyan Ch Solutions
//               </span>
//             </h3>

//             <p className="text-gray-400 text-base md:text-lg leading-relaxed mb-6">
//               Your trusted partner for digital growth — offering cutting-edge
//               marketing, development, and training solutions to elevate your
//               business to the next level.
//             </p>

//             <p className="text-gray-500 leading-relaxed mb-8">
//               We are a premier digital solutions provider dedicated to helping
//               businesses thrive. Our mission is to deliver innovative,
//               results-driven solutions that empower businesses to reach their
//               full potential in the digital age.
//             </p>

//             <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6 border-t border-white/10">
//               <div className="text-center group cursor-pointer">
//                 <div className="text-3xl font-bold bg-gradient-to-r from-[#FFD700] to-[#FFB800] bg-clip-text text-transparent group-hover:scale-110 transition-transform">
//                   2022
//                 </div>
//                 <div className="text-gray-500 text-sm group-hover:text-gray-400 transition-colors">
//                   Year Established
//                 </div>
//               </div>
//               <div className="text-center group cursor-pointer">
//                 <div className="text-3xl font-bold bg-gradient-to-r from-[#FFD700] to-[#FFB800] bg-clip-text text-transparent group-hover:scale-110 transition-transform">
//                   200+
//                 </div>
//                 <div className="text-gray-500 text-sm group-hover:text-gray-400 transition-colors">
//                   Happy Clients
//                 </div>
//               </div>
//               <div className="text-center group cursor-pointer">
//                 <div className="text-3xl font-bold bg-gradient-to-r from-[#FFD700] to-[#FFB800] bg-clip-text text-transparent group-hover:scale-110 transition-transform">
//                   100+
//                 </div>
//                 <div className="text-gray-500 text-sm group-hover:text-gray-400 transition-colors">
//                   Projects Completed
//                 </div>
//               </div>
//               <div className="text-center group cursor-pointer">
//                 <div className="text-3xl font-bold bg-gradient-to-r from-[#FFD700] to-[#FFB800] bg-clip-text text-transparent group-hover:scale-110 transition-transform">
//                   24/7
//                 </div>
//                 <div className="text-gray-500 text-sm group-hover:text-gray-400 transition-colors">
//                   Support Available
//                 </div>
//               </div>
//             </div>

//             <div className="mt-8">
//               <a
//                 href="#contact"
//                 className="group inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-[#FFD700] to-[#FFB800] text-black font-semibold rounded-full hover:scale-105 transition-all duration-300 hover:shadow-lg hover:shadow-[#FFD700]/30"
//               >
//                 Learn More About Us
//                 <i className="fa fa-arrow-right group-hover:translate-x-1 transition-transform duration-300"></i>
//               </a>
//             </div>
//           </div>
//         </div>

//         {/* Vision, Mission, Values Section with Enhanced Icons */}
//         <div
//           className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20"
//           style={{
//             opacity: visible ? 1 : 0,
//             transform: visible ? "translateY(0)" : "translateY(30px)",
//             transition: "all 0.6s ease-out 0.6s",
//           }}
//         >
//           {/* Vision Card */}
//           <div className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 text-center hover:border-[#FFD700]/50 transition-all duration-300 hover:scale-105 hover:shadow-xl cursor-pointer relative overflow-hidden">
//             <div className="absolute top-0 right-0 w-32 h-32 bg-[#FFD700]/5 rounded-full blur-2xl group-hover:bg-[#FFD700]/10 transition-all duration-300"></div>
//             <div className="relative z-10">
//               <div className="w-20 h-20 bg-gradient-to-r from-[#FFD700]/20 to-[#FFB800]/10 rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:bg-gradient-to-r group-hover:from-[#FFD700] group-hover:to-[#FFB800] transition-all duration-300 transform group-hover:rotate-12">
//                 <i className="fa fa-eye text-[#FFD700] text-3xl group-hover:text-black transition-all duration-300"></i>
//               </div>
//               <h4 className="text-white text-xl font-semibold mb-3 group-hover:text-[#FFD700] transition-colors">
//                 Our Vision
//               </h4>
//               <p className="text-gray-400 text-sm leading-relaxed group-hover:text-gray-300">
//                 To be the leading digital solutions provider empowering
//                 businesses worldwide with innovative technology and exceptional
//                 service.
//               </p>
//             </div>
//           </div>

//           {/* Mission Card */}
//           <div className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 text-center hover:border-[#FFD700]/50 transition-all duration-300 hover:scale-105 hover:shadow-xl cursor-pointer relative overflow-hidden">
//             <div className="absolute top-0 right-0 w-32 h-32 bg-[#FFD700]/5 rounded-full blur-2xl group-hover:bg-[#FFD700]/10 transition-all duration-300"></div>
//             <div className="relative z-10">
//               <div className="w-20 h-20 bg-gradient-to-r from-[#FFD700]/20 to-[#FFB800]/10 rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:bg-gradient-to-r group-hover:from-[#FFD700] group-hover:to-[#FFB800] transition-all duration-300 transform group-hover:rotate-12">
//                 <i className="fa fa-bullseye text-[#FFD700] text-3xl group-hover:text-black transition-all duration-300"></i>
//               </div>
//               <h4 className="text-white text-xl font-semibold mb-3 group-hover:text-[#FFD700] transition-colors">
//                 Our Mission
//               </h4>
//               <p className="text-gray-400 text-sm leading-relaxed group-hover:text-gray-300">
//                 Delivering innovative, results-driven digital solutions that
//                 drive real growth and create lasting value for our clients.
//               </p>
//             </div>
//           </div>

//           {/* Values Card */}
//           <div className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 text-center hover:border-[#FFD700]/50 transition-all duration-300 hover:scale-105 hover:shadow-xl cursor-pointer relative overflow-hidden">
//             <div className="absolute top-0 right-0 w-32 h-32 bg-[#FFD700]/5 rounded-full blur-2xl group-hover:bg-[#FFD700]/10 transition-all duration-300"></div>
//             <div className="relative z-10">
//               <div className="w-20 h-20 bg-gradient-to-r from-[#FFD700]/20 to-[#FFB800]/10 rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:bg-gradient-to-r group-hover:from-[#FFD700] group-hover:to-[#FFB800] transition-all duration-300 transform group-hover:rotate-12">
//                 <i className="fa fa-diamond text-[#FFD700] text-3xl group-hover:text-black transition-all duration-300"></i>
//               </div>
//               <h4 className="text-white text-xl font-semibold mb-3 group-hover:text-[#FFD700] transition-colors">
//                 Our Values
//               </h4>
//               <p className="text-gray-400 text-sm leading-relaxed group-hover:text-gray-300">
//                 Integrity, Innovation, Excellence, and Client-Centric Approach —
//                 the core principles that guide everything we do.
//               </p>
//             </div>
//           </div>
//         </div>

//         {/* Additional Core Values Tags */}
//         <div
//           className="flex flex-wrap justify-center gap-3 mt-10"
//           style={{
//             opacity: visible ? 1 : 0,
//             transform: visible ? "translateY(0)" : "translateY(30px)",
//             transition: "all 0.6s ease-out 0.8s",
//           }}
//         >
//           <span className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-gray-400 text-sm hover:border-[#FFD700]/50 hover:text-[#FFD700] transition-all duration-300">
//             Integrity
//           </span>
//           <span className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-gray-400 text-sm hover:border-[#FFD700]/50 hover:text-[#FFD700] transition-all duration-300">
//             Innovation
//           </span>
//           <span className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-gray-400 text-sm hover:border-[#FFD700]/50 hover:text-[#FFD700] transition-all duration-300">
//             Excellence
//           </span>
//           <span className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-gray-400 text-sm hover:border-[#FFD700]/50 hover:text-[#FFD700] transition-all duration-300">
//             Client-Centric
//           </span>
//           <span className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-gray-400 text-sm hover:border-[#FFD700]/50 hover:text-[#FFD700] transition-all duration-300">
//             Quality First
//           </span>
//           <span className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-gray-400 text-sm hover:border-[#FFD700]/50 hover:text-[#FFD700] transition-all duration-300">
//             Transparency
//           </span>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default AboutUs;

import React, { useEffect, useState } from "react";
import ContactUs from "../../Pages/ContactUs";

const AboutUs = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisible(true);
        }
      },
      { threshold: 0.2 },
    );

    const element = document.getElementById("about-section");
    if (element) observer.observe(element);

    return () => {
      if (element) observer.unobserve(element);
    };
  }, []);

  return (
    <>
      <div
        id="about-section"
        className="relative py-24 overflow-hidden bg-white"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-stone-50 via-white to-gray-50"></div>
        <div className="absolute top-20 right-10 w-96 h-96 bg-amber-100 rounded-full blur-3xl opacity-40"></div>
        <div className="absolute bottom-20 left-10 w-80 h-80 bg-stone-100 rounded-full blur-3xl opacity-50"></div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div
            className="text-center mb-16"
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
              <span className="text-stone-600 text-xs md:text-sm font-medium tracking-wide">
                About Company
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tight mt-4">
              <span className="text-stone-800">Kiyan Ch</span>
              <span className="text-stone-900 font-semibold"> Solutions</span>
            </h2>
            <p className="text-stone-500 max-w-2xl mx-auto mt-4 text-lg font-light">
              Empowering businesses with innovative digital solutions since 2022
            </p>
          </div>

          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            <div
              className="flex-1"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? "translateX(0)" : "translateX(-50px)",
                transition: "all 0.6s ease-out 0.2s",
              }}
            >
              <div className="relative">
                <div className="absolute -inset-4 bg-amber-100 rounded-3xl blur-xl opacity-50"></div>
                <div className="relative rounded-2xl overflow-hidden shadow-xl border border-stone-200">
                  <img
                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=500&fit=crop"
                    alt="Kiyan Ch Solutions Team"
                    className="w-full h-80 md:h-96 object-cover transform transition-transform duration-700 hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-black/5 to-transparent"></div>
                </div>
                <div className="absolute -bottom-5 -right-5 bg-stone-800 rounded-lg px-4 py-2 shadow-xl animate-float">
                  <div className="flex items-center gap-2">
                    <i className="fa fa-star text-amber-500"></i>
                    <span className="text-white font-medium text-sm">
                      Since 2022
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div
              className="flex-1"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? "translateX(0)" : "translateX(50px)",
                transition: "all 0.6s ease-out 0.4s",
              }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-50 rounded-full mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
                </span>
                <span className="text-stone-600 text-xs md:text-sm font-medium">
                  Established 2022 · 200+ Clients
                </span>
              </div>

              <h3 className="text-3xl md:text-4xl font-light tracking-tight mb-4">
                <span className="text-stone-800">Welcome to</span>
                <br />
                <span className="text-stone-900 font-semibold">
                  Kiyan Ch Solutions
                </span>
              </h3>

              <p className="text-stone-500 text-base md:text-lg leading-relaxed mb-6 font-light">
                Your trusted partner for digital growth — offering cutting-edge
                marketing, development, and training solutions to elevate your
                business to the next level.
              </p>

              <p className="text-stone-500 leading-relaxed mb-8 font-light">
                We are a premier digital solutions provider dedicated to helping
                businesses thrive. Our mission is to deliver innovative,
                results-driven solutions that empower businesses to reach their
                full potential in the digital age.
              </p>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6 border-t border-stone-200">
                <div className="text-center group cursor-pointer">
                  <div className="text-3xl font-semibold text-stone-800 group-hover:text-amber-600 transition-all group-hover:scale-110 inline-block">
                    2022
                  </div>
                  <div className="text-stone-500 text-sm group-hover:text-stone-600 transition-colors">
                    Year Established
                  </div>
                </div>
                <div className="text-center group cursor-pointer">
                  <div className="text-3xl font-semibold text-stone-800 group-hover:text-amber-600 transition-all group-hover:scale-110 inline-block">
                    200+
                  </div>
                  <div className="text-stone-500 text-sm group-hover:text-stone-600 transition-colors">
                    Happy Clients
                  </div>
                </div>
                <div className="text-center group cursor-pointer">
                  <div className="text-3xl font-semibold text-stone-800 group-hover:text-amber-600 transition-all group-hover:scale-110 inline-block">
                    100+
                  </div>
                  <div className="text-stone-500 text-sm group-hover:text-stone-600 transition-colors">
                    Projects Completed
                  </div>
                </div>
                <div className="text-center group cursor-pointer">
                  <div className="text-3xl font-semibold text-stone-800 group-hover:text-amber-600 transition-all group-hover:scale-110 inline-block">
                    24/7
                  </div>
                  <div className="text-stone-500 text-sm group-hover:text-stone-600 transition-colors">
                    Support Available
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <a
                  href="#contact"
                  className="group inline-flex items-center gap-2 px-8 py-3 bg-stone-800 text-white font-medium rounded-full hover:bg-amber-600 transition-all duration-300 hover:shadow-lg hover:shadow-amber-200"
                >
                  Learn More About Us
                  <i className="fa fa-arrow-right group-hover:translate-x-1 transition-transform duration-300"></i>
                </a>
              </div>
            </div>
          </div>

          <div
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(30px)",
              transition: "all 0.6s ease-out 0.6s",
            }}
          >
            <div className="group bg-stone-50 border border-stone-200 rounded-2xl p-8 text-center hover:border-amber-300 hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-50 rounded-full blur-2xl group-hover:bg-amber-100 transition-all duration-300"></div>
              <div className="relative z-10">
                <div className="w-20 h-20 bg-stone-100 rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:bg-amber-100 transition-all duration-300 transform group-hover:rotate-12">
                  <i className="fa fa-eye text-stone-600 text-3xl group-hover:text-amber-600 transition-all duration-300"></i>
                </div>
                <h4 className="text-stone-800 text-xl font-medium mb-3 group-hover:text-amber-600 transition-colors">
                  Our Vision
                </h4>
                <p className="text-stone-500 text-sm leading-relaxed group-hover:text-stone-600">
                  To be the leading digital solutions provider empowering
                  businesses worldwide with innovative technology and
                  exceptional service.
                </p>
              </div>
            </div>

            <div className="group bg-stone-50 border border-stone-200 rounded-2xl p-8 text-center hover:border-amber-300 hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-50 rounded-full blur-2xl group-hover:bg-amber-100 transition-all duration-300"></div>
              <div className="relative z-10">
                <div className="w-20 h-20 bg-stone-100 rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:bg-amber-100 transition-all duration-300 transform group-hover:rotate-12">
                  <i className="fa fa-bullseye text-stone-600 text-3xl group-hover:text-amber-600 transition-all duration-300"></i>
                </div>
                <h4 className="text-stone-800 text-xl font-medium mb-3 group-hover:text-amber-600 transition-colors">
                  Our Mission
                </h4>
                <p className="text-stone-500 text-sm leading-relaxed group-hover:text-stone-600">
                  Delivering innovative, results-driven digital solutions that
                  drive real growth and create lasting value for our clients.
                </p>
              </div>
            </div>

            <div className="group bg-stone-50 border border-stone-200 rounded-2xl p-8 text-center hover:border-amber-300 hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-50 rounded-full blur-2xl group-hover:bg-amber-100 transition-all duration-300"></div>
              <div className="relative z-10">
                <div className="w-20 h-20 bg-stone-100 rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:bg-amber-100 transition-all duration-300 transform group-hover:rotate-12">
                  <i className="fa fa-diamond text-stone-600 text-3xl group-hover:text-amber-600 transition-all duration-300"></i>
                </div>
                <h4 className="text-stone-800 text-xl font-medium mb-3 group-hover:text-amber-600 transition-colors">
                  Our Values
                </h4>
                <p className="text-stone-500 text-sm leading-relaxed group-hover:text-stone-600">
                  Integrity, Innovation, Excellence, and Client-Centric Approach
                  — the core principles that guide everything we do.
                </p>
              </div>
            </div>
          </div>

          <div
            className="flex flex-wrap justify-center gap-3 mt-10"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(30px)",
              transition: "all 0.6s ease-out 0.8s",
            }}
          >
            <span className="px-4 py-2 bg-stone-50 border border-stone-200 rounded-full text-stone-500 text-sm hover:border-amber-300 hover:text-amber-600 transition-all duration-300">
              Integrity
            </span>
            <span className="px-4 py-2 bg-stone-50 border border-stone-200 rounded-full text-stone-500 text-sm hover:border-amber-300 hover:text-amber-600 transition-all duration-300">
              Innovation
            </span>
            <span className="px-4 py-2 bg-stone-50 border border-stone-200 rounded-full text-stone-500 text-sm hover:border-amber-300 hover:text-amber-600 transition-all duration-300">
              Excellence
            </span>
            <span className="px-4 py-2 bg-stone-50 border border-stone-200 rounded-full text-stone-500 text-sm hover:border-amber-300 hover:text-amber-600 transition-all duration-300">
              Client-Centric
            </span>
            <span className="px-4 py-2 bg-stone-50 border border-stone-200 rounded-full text-stone-500 text-sm hover:border-amber-300 hover:text-amber-600 transition-all duration-300">
              Quality First
            </span>
            <span className="px-4 py-2 bg-stone-50 border border-stone-200 rounded-full text-stone-500 text-sm hover:border-amber-300 hover:text-amber-600 transition-all duration-300">
              Transparency
            </span>
          </div>
        </div>
      </div>
      <ContactUs />
    </>
  );
};

export default AboutUs;
