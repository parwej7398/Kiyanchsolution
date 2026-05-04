// import React, { useState, useEffect } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import logo from "../../Assets/Logo.jpeg";

// const Header = () => {
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
//   const [scrolled, setScrolled] = useState(false);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const handleScroll = () => {
//       setScrolled(window.scrollY > 20);
//     };
//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   const handleGetStarted = () => {
//     navigate("/contact");
//     setMobileMenuOpen(false);
//   };

//   return (
//     <div className="">
//       <header
//         className={`fixed top-0 w-full z-50 transition-all duration-700 ${
//           scrolled
//             ? "bg-[#0A0A0A]/95 backdrop-blur-2xl border-b border-[#FFD700]/30 shadow-2xl shadow-[#FFD700]/5"
//             : "bg-gradient-to-b from-black/80 to-transparent"
//         }`}
//       >
//         <div className="w-full mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="flex items-center justify-between h-16 md:h-20">
//             <Link to="/" className="flex items-center gap-1 group relative">
//               <div className="absolute inset-0 rounded-full bg-[#FFD700]/30 blur-xl group-hover:bg-[#FFD700]/50 transition-all duration-500"></div>
//               <img
//                 src={logo}
//                 alt="Logo"
//                 className="relative h-10 w-10 md:h-16 md:w-16 rounded-full object-cover border-2 border-[#FFD700] shadow-[0_0_20px_rgba(255,215,0,0.4)] group-hover:shadow-[0_0_30px_rgba(255,215,0,0.7)] group-hover:scale-105 transition-all duration-500"
//               />
//             </Link>

//             <nav className="hidden lg:block">
//               <ul className="flex items-center gap-8 xl:gap-10">
//                 <li>
//                   <Link
//                     to="/"
//                     className="relative text-white/80 hover:text-[#FFD700] transition-all duration-300 text-sm font-medium tracking-wide group"
//                   >
//                     Home
//                     <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#FFD700] rounded-full transition-all duration-300 group-hover:w-full"></span>
//                   </Link>
//                 </li>
//                 <li>
//                   <Link
//                     to="/about_us"
//                     className="relative text-white/80 hover:text-[#FFD700] transition-all duration-300 text-sm font-medium tracking-wide group"
//                   >
//                     About Us
//                     <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#FFD700] rounded-full transition-all duration-300 group-hover:w-full"></span>
//                   </Link>
//                 </li>
//                 <li>
//                   <Link
//                     to="/portfolio"
//                     className="relative text-white/80 hover:text-[#FFD700] transition-all duration-300 text-sm font-medium tracking-wide group"
//                   >
//                     Portfolio
//                     <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#FFD700] rounded-full transition-all duration-300 group-hover:w-full"></span>
//                   </Link>
//                 </li>
//                 <li>
//                   <Link
//                     to="/our_client"
//                     className="relative text-white/80 hover:text-[#FFD700] transition-all duration-300 text-sm font-medium tracking-wide group"
//                   >
//                     Our Client
//                     <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#FFD700] rounded-full transition-all duration-300 group-hover:w-full"></span>
//                   </Link>
//                 </li>
//                 <li>
//                   <Link
//                     to="/client_feedback"
//                     className="relative text-white/80 hover:text-[#FFD700] transition-all duration-300 text-sm font-medium tracking-wide group"
//                   >
//                     Client Feedback
//                     <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#FFD700] rounded-full transition-all duration-300 group-hover:w-full"></span>
//                   </Link>
//                 </li>
//                 <li>
//                   <Link
//                     to="/internship"
//                     className="relative text-white/80 hover:text-[#FFD700] transition-all duration-300 text-sm font-medium tracking-wide group"
//                   >
//                     Internship & Training
//                     <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#FFD700] rounded-full transition-all duration-300 group-hover:w-full"></span>
//                   </Link>
//                 </li>
//                 <li>
//                   <Link
//                     to="/contact"
//                     className="relative text-white/80 hover:text-[#FFD700] transition-all duration-300 text-sm font-medium tracking-wide group"
//                   >
//                     Contact Us
//                     <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#FFD700] rounded-full transition-all duration-300 group-hover:w-full"></span>
//                   </Link>
//                 </li>
//               </ul>
//             </nav>

//             <div className="hidden lg:block">
//               <button
//                 onClick={handleGetStarted}
//                 className="group relative overflow-hidden px-7 py-3 bg-[#FFD700] text-black text-sm font-bold rounded-full transition-all duration-500 hover:scale-105 hover:shadow-[0_10px_30px_rgba(255,215,0,0.5)]"
//               >
//                 <span className="relative z-10 flex items-center gap-2">
//                   Get Started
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
//                       d="M14 5l7 7m0 0l-7 7m7-7H3"
//                     />
//                   </svg>
//                 </span>
//                 <div className="absolute inset-0 bg-[#FFED4A] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
//               </button>
//             </div>

//             <button
//               onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
//               className="lg:hidden relative w-10 h-10 flex flex-col items-center justify-center gap-1.5 rounded-lg hover:bg-white/10 transition-all duration-300 group"
//             >
//               <span
//                 className={`w-6 h-0.5 bg-[#FFD700] rounded-full transition-all duration-300 ${mobileMenuOpen ? "rotate-45 translate-y-2" : ""}`}
//               ></span>
//               <span
//                 className={`w-6 h-0.5 bg-[#FFD700] rounded-full transition-all duration-300 ${mobileMenuOpen ? "opacity-0" : ""}`}
//               ></span>
//               <span
//                 className={`w-6 h-0.5 bg-[#FFD700] rounded-full transition-all duration-300 ${mobileMenuOpen ? "-rotate-45 -translate-y-2" : ""}`}
//               ></span>
//             </button>
//           </div>
//         </div>
//       </header>

//       <div
//         className={`fixed top-0 right-0 h-full w-full max-w-sm bg-black/95 backdrop-blur-2xl z-40 transform transition-all duration-700 ease-out shadow-2xl border-l border-[#FFD700]/20 ${mobileMenuOpen ? "translate-x-0" : "translate-x-full"} lg:hidden`}
//       >
//         <div className="flex flex-col h-full pt-20 px-6">
//           <button
//             onClick={() => setMobileMenuOpen(false)}
//             className="absolute top-5 right-5 text-4xl text-[#FFD700] hover:text-white transition-all duration-300 hover:rotate-90 hover:scale-110"
//           >
//             ×
//           </button>

//           <div className="flex justify-center mb-10">
//             <div className="relative">
//               <div className="absolute inset-0 rounded-full bg-[#FFD700]/20 blur-2xl"></div>
//               <img
//                 src={logo}
//                 alt="Logo"
//                 className="relative h-24 w-24 rounded-full object-cover border-2 border-[#FFD700] shadow-[0_0_30px_rgba(255,215,0,0.4)]"
//               />
//             </div>
//           </div>

//           <ul className="flex flex-col gap-1">
//             <li>
//               <Link
//                 to="/"
//                 onClick={() => setMobileMenuOpen(false)}
//                 className="block text-white/90 text-lg font-medium hover:text-[#FFD700] transition-all duration-300 py-3 px-4 rounded-lg hover:bg-white/5 hover:pl-6"
//               >
//                 Home
//               </Link>
//             </li>
//             <li>
//               <Link
//                 to="/about_us"
//                 onClick={() => setMobileMenuOpen(false)}
//                 className="block text-white/90 text-lg font-medium hover:text-[#FFD700] transition-all duration-300 py-3 px-4 rounded-lg hover:bg-white/5 hover:pl-6"
//               >
//                 About Us
//               </Link>
//             </li>
//             <li>
//               <Link
//                 to="/portfolio"
//                 onClick={() => setMobileMenuOpen(false)}
//                 className="block text-white/90 text-lg font-medium hover:text-[#FFD700] transition-all duration-300 py-3 px-4 rounded-lg hover:bg-white/5 hover:pl-6"
//               >
//                 Portfolio
//               </Link>
//             </li>
//             <li>
//               <Link
//                 to="/our_client"
//                 onClick={() => setMobileMenuOpen(false)}
//                 className="block text-white/90 text-lg font-medium hover:text-[#FFD700] transition-all duration-300 py-3 px-4 rounded-lg hover:bg-white/5 hover:pl-6"
//               >
//                 Our Client
//               </Link>
//             </li>
//             <li>
//               <Link
//                 to="/client_feedback"
//                 onClick={() => setMobileMenuOpen(false)}
//                 className="block text-white/90 text-lg font-medium hover:text-[#FFD700] transition-all duration-300 py-3 px-4 rounded-lg hover:bg-white/5 hover:pl-6"
//               >
//                 Client Feedback
//               </Link>
//             </li>
//             <li>
//               <Link
//                 to="/internship"
//                 onClick={() => setMobileMenuOpen(false)}
//                 className="block text-white/90 text-lg font-medium hover:text-[#FFD700] transition-all duration-300 py-3 px-4 rounded-lg hover:bg-white/5 hover:pl-6"
//               >
//                 Internship & Training
//               </Link>
//             </li>
//             <li>
//               <Link
//                 to="/contact"
//                 onClick={() => setMobileMenuOpen(false)}
//                 className="block text-white/90 text-lg font-medium hover:text-[#FFD700] transition-all duration-300 py-3 px-4 rounded-lg hover:bg-white/5 hover:pl-6"
//               >
//                 Contact Us
//               </Link>
//             </li>
//           </ul>

//           <div className="mt-10 pt-6">
//             <button
//               onClick={handleGetStarted}
//               className="group relative overflow-hidden w-full px-6 py-3.5 bg-[#FFD700] text-black font-bold rounded-xl transition-all duration-500 hover:scale-105 hover:shadow-[0_10px_30px_rgba(255,215,0,0.4)]"
//             >
//               <span className="relative z-10 flex items-center justify-center gap-2">
//                 Get Started
//                 <svg
//                   className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300"
//                   fill="none"
//                   stroke="currentColor"
//                   viewBox="0 0 24 24"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth={2}
//                     d="M14 5l7 7m0 0l-7 7m7-7H3"
//                   />
//                 </svg>
//               </span>
//             </button>
//           </div>

//           <div className="mt-auto pb-8 text-center">
//             <p className="text-white/40 text-xs">© 2024 All Rights Reserved</p>
//           </div>
//         </div>
//       </div>

//       {mobileMenuOpen && (
//         <div
//           className="fixed inset-0 bg-black/80 backdrop-blur-sm z-30 lg:hidden animate-fadeIn"
//           onClick={() => setMobileMenuOpen(false)}
//         />
//       )}
//     </div>
//   );
// };

// export default Header;

import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import logo from "../../Assets/Logo.jpeg";

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleGetStarted = () => {
    navigate("/contact");
    setMobileMenuOpen(false);
  };

  return (
    <div>
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-700 ${
          scrolled
            ? "bg-white/95 backdrop-blur-2xl border-b border-stone-200 shadow-lg"
            : "bg-gradient-to-b from-white via-white/95 to-transparent"
        }`}
      >
        <div className="w-full mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            <Link to="/" className="flex items-center gap-1 group relative">
              <div className="absolute inset-0 rounded-full bg-amber-100/50 blur-xl group-hover:bg-amber-200/70 transition-all duration-500"></div>
              <img
                src={logo}
                alt="Logo"
                className="relative h-10 w-10 md:h-16 md:w-16 rounded-full object-cover border-2 border-stone-300 shadow-md group-hover:shadow-xl group-hover:scale-105 transition-all duration-500"
              />
            </Link>

            <nav className="hidden lg:block">
              <ul className="flex items-center gap-6 xl:gap-7">
                <li>
                  <Link
                    to="/"
                    className="relative text-stone-600 hover:text-stone-900 transition-all duration-300 text-sm font-medium tracking-wide group"
                  >
                    Home
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-stone-400 rounded-full transition-all duration-300 group-hover:w-full"></span>
                  </Link>
                </li>
                <li>
                  <Link
                    to="/about_us"
                    className="relative text-stone-600 hover:text-stone-900 transition-all duration-300 text-sm font-medium tracking-wide group"
                  >
                    About Us
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-stone-400 rounded-full transition-all duration-300 group-hover:w-full"></span>
                  </Link>
                </li>
                <li>
                  <Link
                    to="/our_services"
                    className="relative text-stone-600 hover:text-stone-900 transition-all duration-300 text-sm font-medium tracking-wide group"
                  >
                    Services
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-stone-400 rounded-full transition-all duration-300 group-hover:w-full"></span>
                  </Link>
                </li>
                <li>
                  <Link
                    to="/portfolio"
                    className="relative text-stone-600 hover:text-stone-900 transition-all duration-300 text-sm font-medium tracking-wide group"
                  >
                    Portfolio
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-stone-400 rounded-full transition-all duration-300 group-hover:w-full"></span>
                  </Link>
                </li>
                <li>
                  <Link
                    to="/our_client"
                    className="relative text-stone-600 hover:text-stone-900 transition-all duration-300 text-sm font-medium tracking-wide group"
                  >
                    Our Client
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-stone-400 rounded-full transition-all duration-300 group-hover:w-full"></span>
                  </Link>
                </li>
                <li>
                  <Link
                    to="/client_feedback"
                    className="relative text-stone-600 hover:text-stone-900 transition-all duration-300 text-sm font-medium tracking-wide group"
                  >
                    Client Feedback
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-stone-400 rounded-full transition-all duration-300 group-hover:w-full"></span>
                  </Link>
                </li>
                <li>
                  <Link
                    to="/internship"
                    className="relative text-stone-600 hover:text-stone-900 transition-all duration-300 text-sm font-medium tracking-wide group"
                  >
                    Internship
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-stone-400 rounded-full transition-all duration-300 group-hover:w-full"></span>
                  </Link>
                </li>
                <li>
                  <Link
                    to="/contact"
                    className="relative text-stone-600 hover:text-stone-900 transition-all duration-300 text-sm font-medium tracking-wide group"
                  >
                    Contact Us
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-stone-400 rounded-full transition-all duration-300 group-hover:w-full"></span>
                  </Link>
                </li>
              </ul>
            </nav>

            <div className="hidden lg:block">
              <button
                onClick={handleGetStarted}
                className="group relative overflow-hidden px-7 py-3 bg-stone-800 text-white text-sm font-medium rounded-full transition-all duration-500 hover:bg-amber-600 hover:shadow-xl hover:shadow-amber-200"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Get Started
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
            </div>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden relative w-10 h-10 flex flex-col items-center justify-center gap-1.5 rounded-lg hover:bg-stone-100 transition-all duration-300 group z-50"
            >
              <span
                className={`w-6 h-0.5 bg-stone-700 rounded-full transition-all duration-300 ${mobileMenuOpen ? "rotate-45 translate-y-2" : ""}`}
              ></span>
              <span
                className={`w-6 h-0.5 bg-stone-700 rounded-full transition-all duration-300 ${mobileMenuOpen ? "opacity-0" : ""}`}
              ></span>
              <span
                className={`w-6 h-0.5 bg-stone-700 rounded-full transition-all duration-300 ${mobileMenuOpen ? "-rotate-45 -translate-y-2" : ""}`}
              ></span>
            </button>
          </div>
        </div>
      </header>

      <div
        className={`fixed top-0 right-0 h-full w-full max-w-sm bg-white backdrop-blur-2xl z-40 transform transition-all duration-700 ease-out shadow-2xl border-l border-stone-200 ${mobileMenuOpen ? "translate-x-0" : "translate-x-full"} lg:hidden`}
      >
        <div className="flex flex-col h-full pt-20 px-6">
          <div className="flex justify-center mb-10">
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-amber-100/50 blur-2xl"></div>
              <img
                src={logo}
                alt="Logo"
                className="relative h-24 w-24 rounded-full object-cover border-2 border-stone-300 shadow-lg"
              />
            </div>
          </div>

          <ul className="flex flex-col gap-1">
            <li>
              <Link
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-stone-700 text-lg font-medium hover:text-stone-900 transition-all duration-300 py-3 px-4 rounded-lg hover:bg-stone-50 hover:pl-6"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/about_us"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-stone-700 text-lg font-medium hover:text-stone-900 transition-all duration-300 py-3 px-4 rounded-lg hover:bg-stone-50 hover:pl-6"
              >
                About Us
              </Link>
            </li>
            <li>
              <Link
                to="/our_services"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-stone-700 text-lg font-medium hover:text-stone-900 transition-all duration-300 py-3 px-4 rounded-lg hover:bg-stone-50 hover:pl-6"
              >
                Services
              </Link>
            </li>
            <li>
              <Link
                to="/portfolio"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-stone-700 text-lg font-medium hover:text-stone-900 transition-all duration-300 py-3 px-4 rounded-lg hover:bg-stone-50 hover:pl-6"
              >
                Portfolio
              </Link>
            </li>
            <li>
              <Link
                to="/our_client"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-stone-700 text-lg font-medium hover:text-stone-900 transition-all duration-300 py-3 px-4 rounded-lg hover:bg-stone-50 hover:pl-6"
              >
                Our Client
              </Link>
            </li>
            <li>
              <Link
                to="/client_feedback"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-stone-700 text-lg font-medium hover:text-stone-900 transition-all duration-300 py-3 px-4 rounded-lg hover:bg-stone-50 hover:pl-6"
              >
                Client Feedback
              </Link>
            </li>
            <li>
              <Link
                to="/internship"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-stone-700 text-lg font-medium hover:text-stone-900 transition-all duration-300 py-3 px-4 rounded-lg hover:bg-stone-50 hover:pl-6"
              >
                Internship
              </Link>
            </li>
            <li>
              <Link
                to="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-stone-700 text-lg font-medium hover:text-stone-900 transition-all duration-300 py-3 px-4 rounded-lg hover:bg-stone-50 hover:pl-6"
              >
                Contact Us
              </Link>
            </li>
          </ul>

          <div className="mt-10 pt-6">
            <button
              onClick={handleGetStarted}
              className="group relative overflow-hidden w-full px-6 py-3.5 bg-stone-800 text-white font-medium rounded-xl transition-all duration-500 hover:bg-amber-600 hover:shadow-xl hover:shadow-amber-200"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                Get Started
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
          </div>

          <div className="mt-auto pb-8 text-center">
            <p className="text-stone-400 text-xs">© 2024 All Rights Reserved</p>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-30 lg:hidden animate-fadeIn"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}
    </div>
  );
};

export default Header;
