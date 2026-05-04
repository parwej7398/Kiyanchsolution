// import React, { useState } from "react";
// import { Link } from "react-router-dom";
// import "@fortawesome/fontawesome-free/css/all.min.css";

// const Footer = () => {
//   const currentYear = new Date().getFullYear();
//   const [openSection, setOpenSection] = useState(null);

//   const toggleSection = (section) => {
//     setOpenSection(openSection === section ? null : section);
//   };

//   const sections = [
//     {
//       id: "quickLinks",
//       title: "Quick Links",
//       links: [
//         { name: "Home", path: "/" },
//         { name: "About Us", path: "/about" },
//         { name: "PortFolio", path: "/portfolio" },
//         { name: "Client Feedback", path: "/feedback" },
//         { name: "Contact", path: "/contact" },
//       ],
//     },
//     {
//       id: "Internship&Traning",
//       title: "Internship&Traning",
//       links: [
//         { name: "Digital Marketing", path: "/portfolio/digital-marketing" },
//         { name: "Video Production", path: "/portfolio/video-production" },
//         {
//           name: "Commercial Photography",
//           path: "/portfolio/commercial-photography",
//         },
//         { name: "Podcast Production", path: "/portfolio/podcast-production" },
//         { name: "Web Development", path: "/portfolio/web-development" },
//         { name: "App Development", path: "/portfolio/app-development" },
//       ],
//     },
//     {
//       id: "getInTouch",
//       title: "Get In Touch",
//       contacts: [
//         {
//           icon: "fas fa-map-marker-alt",
//           text: "Sector -1, Near Ambedkar Chowk, Ballabgarh, Faridabad, Haryana - 121004",
//         },
//         { icon: "fas fa-phone-alt", text: "+91 90541 20932" },
//         { icon: "fas fa-envelope", text: "kiyanchsolutions@gmail.com" },
//         { icon: "far fa-clock", text: "Mon–Sat, 10am – 7pm" },
//       ],
//     },
//   ];

//   return (
//     <>
//       <footer className="bg-gradient-to-b from-[#0A0A0A] via-[#0A0A0A] to-[#050505] border-t border-[#FFD700]/20 pt-16 pb-0 relative">
//         <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
//           <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-12">
//             <div className="mb-6 lg:mb-0">
//               <div className="ve-footer-brand">
//                 <Link to="/" className="flex items-center gap-2 mb-4">
//                   <div className="relative">
//                     <span className="text-3xl font-bold bg-gradient-to-r from-[#FFD700] to-[#FFED4E] bg-clip-text text-transparent">
//                       Kiyan
//                     </span>
//                     <div className="absolute -top-1 -right-2 w-1.5 h-1.5 bg-[#FFD700] rounded-full shadow-[0_0_8px_#FFD700]"></div>
//                   </div>
//                   <span className="text-xl font-light tracking-wide text-white/90">
//                     Ch{" "}
//                     <strong className="font-bold text-[#FFD700]">
//                       Solutions
//                     </strong>
//                   </span>
//                 </Link>
//                 <p className="text-gray-400 text-sm leading-relaxed mb-6 border-l-2 border-[#FFD700] pl-4">
//                   Empowering businesses with innovative digital solutions since
//                   2022.
//                 </p>
//                 <div className="flex gap-3">
//                   {[
//                     {
//                       icon: "fab fa-facebook-f",
//                       label: "Facebook",
//                       url: "https://facebook.com",
//                     },
//                     {
//                       icon: "fab fa-twitter",
//                       label: "Twitter",
//                       url: "https://twitter.com",
//                     },
//                     {
//                       icon: "fab fa-linkedin-in",
//                       label: "LinkedIn",
//                       url: "https://linkedin.com",
//                     },
//                     {
//                       icon: "fab fa-instagram",
//                       label: "Instagram",
//                       url: "https://instagram.com",
//                     },
//                   ].map((social, idx) => (
//                     <a
//                       key={idx}
//                       href={social.url}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-[#FFD700] hover:text-black hover:shadow-lg hover:shadow-[#FFD700]/25 transition-all duration-300"
//                       aria-label={social.label}
//                     >
//                       <i className={social.icon}></i>
//                     </a>
//                   ))}
//                 </div>
//               </div>
//             </div>

//             <div className="mb-6 lg:mb-0">
//               <h5 className="text-white text-lg font-semibold mb-5 relative inline-block after:content-[''] after:absolute after:bottom-[-10px] after:left-0 after:w-10 after:h-[2px] after:bg-gradient-to-r after:from-[#FFD700] after:to-transparent">
//                 Quick Links
//               </h5>
//               <ul className="space-y-3">
//                 {sections[0].links.map((link, idx) => (
//                   <li key={idx}>
//                     <Link
//                       to={link.path}
//                       className="text-gray-400 hover:text-[#FFD700] transition-all duration-300 text-sm flex items-center gap-2 group"
//                     >
//                       <span className="w-0 group-hover:w-1.5 h-0.5 bg-[#FFD700] transition-all duration-300"></span>
//                       {link.name}
//                     </Link>
//                   </li>
//                 ))}
//               </ul>
//             </div>

//             <div className="mb-6 lg:mb-0">
//               <h5 className="text-white text-lg font-semibold mb-5 relative inline-block after:content-[''] after:absolute after:bottom-[-10px] after:left-0 after:w-10 after:h-[2px] after:bg-gradient-to-r after:from-[#FFD700] after:to-transparent">
//                 Internship&Traning
//               </h5>
//               <ul className="space-y-2.5">
//                 {sections[1].links.map((item, idx) => (
//                   <li key={idx}>
//                     <Link
//                       to={item.path}
//                       className="text-gray-400 hover:text-[#FFD700] transition-all duration-300 text-sm flex items-center gap-2 group"
//                     >
//                       <div className="w-1 h-1 rounded-full bg-[#FFD700]/0 group-hover:bg-[#FFD700] transition-all duration-300"></div>
//                       {item.name}
//                     </Link>
//                   </li>
//                 ))}
//               </ul>
//               <div className="mt-5 pt-3 border-t border-white/10">
//                 <Link
//                   to="/portfolio"
//                   className="text-[#FFD700] text-xs hover:gap-2 flex items-center gap-1 group transition-all duration-300"
//                 >
//                   View All Projects
//                   <i className="fas fa-arrow-right text-[10px] group-hover:translate-x-1 transition-transform"></i>
//                 </Link>
//               </div>
//             </div>

//             <div className="mb-6 lg:mb-0">
//               <h5 className="text-white text-lg font-semibold mb-5 relative inline-block after:content-[''] after:absolute after:bottom-[-10px] after:left-0 after:w-10 after:h-[2px] after:bg-gradient-to-r after:from-[#FFD700] after:to-transparent">
//                 Get In Touch
//               </h5>
//               <ul className="space-y-4">
//                 {sections[2].contacts.map((contact, idx) => (
//                   <li
//                     key={idx}
//                     className="flex gap-3 text-gray-400 text-sm group"
//                   >
//                     <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-[#FFD700]/10 transition-all duration-300">
//                       <i
//                         className={`${contact.icon} text-[#FFD700] text-sm`}
//                       ></i>
//                     </div>
//                     <span className="flex-1 group-hover:text-white transition-colors duration-300 leading-relaxed">
//                       {contact.text}
//                     </span>
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           </div>

//           <div className="md:hidden space-y-3 mb-12">
//             <div className="text-center pb-6 border-b border-white/10 bg-gradient-to-br from-white/5 to-transparent rounded-2xl p-6">
//               <Link
//                 to="/"
//                 className="flex items-center justify-center gap-2 mb-4"
//               >
//                 <span className="text-2xl font-bold bg-gradient-to-r from-[#FFD700] to-[#FFED4E] bg-clip-text text-transparent">
//                   Kiyan
//                 </span>
//                 <span className="text-xl font-light tracking-wide text-white/90">
//                   Ch{" "}
//                   <strong className="font-bold text-[#FFD700]">
//                     Solutions
//                   </strong>
//                 </span>
//               </Link>
//               <p className="text-gray-400 text-sm leading-relaxed mb-4">
//                 Empowering businesses with innovative digital solutions since
//                 2022.
//               </p>
//               <div className="flex justify-center gap-3">
//                 {[
//                   "fab fa-facebook-f",
//                   "fab fa-twitter",
//                   "fab fa-linkedin-in",
//                   "fab fa-instagram",
//                 ].map((icon, idx) => (
//                   <a
//                     key={idx}
//                     href="#"
//                     className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-gray-400 hover:bg-[#FFD700] hover:text-black transition-all duration-300"
//                     aria-label={`Social ${idx + 1}`}
//                   >
//                     <i className={icon}></i>
//                   </a>
//                 ))}
//               </div>
//             </div>

//             <div className="border-b border-white/10 bg-white/5 rounded-xl overflow-hidden">
//               <button
//                 onClick={() => toggleSection("quickLinks")}
//                 className="w-full flex justify-between items-center p-5 text-left hover:bg-white/5 transition-colors"
//                 aria-label="Toggle Quick Links"
//               >
//                 <h5 className="text-white text-lg font-semibold">
//                   Quick Links
//                 </h5>
//                 <i
//                   className={`fas fa-chevron-${openSection === "quickLinks" ? "up" : "down"} text-[#FFD700] transition-transform duration-300 ${openSection === "quickLinks" ? "rotate-180" : ""}`}
//                 ></i>
//               </button>
//               <div
//                 className={`overflow-hidden transition-all duration-300 ease-in-out ${openSection === "quickLinks" ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}
//               >
//                 <div className="px-5 pb-5 space-y-3">
//                   {sections[0].links.map((link, idx) => (
//                     <Link
//                       key={idx}
//                       to={link.path}
//                       className="block text-gray-400 hover:text-[#FFD700] transition-colors duration-300 text-sm py-1"
//                     >
//                       {link.name}
//                     </Link>
//                   ))}
//                 </div>
//               </div>
//             </div>

//             <div className="border-b border-white/10 bg-white/5 rounded-xl overflow-hidden">
//               <button
//                 onClick={() => toggleSection("portfolio")}
//                 className="w-full flex justify-between items-center p-5 text-left hover:bg-white/5 transition-colors"
//                 aria-label="Toggle Portfolio"
//               >
//                 <h5 className="text-white text-lg font-semibold flex items-center gap-2">
//                   Internship&Traning
//                 </h5>
//                 <i
//                   className={`fas fa-chevron-${openSection === "portfolio" ? "up" : "down"} text-[#FFD700] transition-transform duration-300 ${openSection === "portfolio" ? "rotate-180" : ""}`}
//                 ></i>
//               </button>
//               <div
//                 className={`overflow-hidden transition-all duration-300 ease-in-out ${openSection === "portfolio" ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"}`}
//               >
//                 <div className="px-5 pb-5 space-y-3">
//                   {sections[1].links.map((item, idx) => (
//                     <Link
//                       key={idx}
//                       to={item.path}
//                       className="block text-gray-400 hover:text-[#FFD700] transition-colors duration-300 text-sm py-1"
//                     >
//                       {item.name}
//                     </Link>
//                   ))}
//                   <div className="pt-2">
//                     <Link
//                       to="/portfolio"
//                       className="text-[#FFD700] text-sm hover:underline flex items-center gap-2"
//                     >
//                       Browse Complete Portfolio
//                       <i className="fas fa-arrow-right text-xs"></i>
//                     </Link>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <div className="border-b border-white/10 bg-white/5 rounded-xl overflow-hidden">
//               <button
//                 onClick={() => toggleSection("getInTouch")}
//                 className="w-full flex justify-between items-center p-5 text-left hover:bg-white/5 transition-colors"
//                 aria-label="Toggle Get In Touch"
//               >
//                 <h5 className="text-white text-lg font-semibold">
//                   Get In Touch
//                 </h5>
//                 <i
//                   className={`fas fa-chevron-${openSection === "getInTouch" ? "up" : "down"} text-[#FFD700] transition-transform duration-300 ${openSection === "getInTouch" ? "rotate-180" : ""}`}
//                 ></i>
//               </button>
//               <div
//                 className={`overflow-hidden transition-all duration-300 ease-in-out ${openSection === "getInTouch" ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}
//               >
//                 <div className="px-5 pb-5 space-y-4">
//                   {sections[2].contacts.map((contact, idx) => (
//                     <div key={idx} className="flex gap-3 text-gray-400 text-sm">
//                       <i
//                         className={`${contact.icon} text-[#FFD700] mt-1 w-5`}
//                       ></i>
//                       <span className="break-words flex-1">{contact.text}</span>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className="border-t border-white/10 py-6 mt-8">
//           <div className="container mx-auto px-4 sm:px-6 lg:px-8">
//             <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
//               <p className="text-gray-500 text-sm">
//                 Copyright © {currentYear} Kiyan Ch Solutions. All Rights
//                 Reserved.
//               </p>
//               <ul className="flex gap-6">
//                 <li>
//                   <Link
//                     to="/privacy-policy"
//                     className="text-gray-500 hover:text-[#FFD700] transition-colors duration-300 text-sm"
//                   >
//                     Privacy Policy
//                   </Link>
//                 </li>
//                 <li>
//                   <Link
//                     to="/terms"
//                     className="text-gray-500 hover:text-[#FFD700] transition-colors duration-300 text-sm"
//                   >
//                     Terms of Use
//                   </Link>
//                 </li>
//                 <li>
//                   <Link
//                     to="/cookie-policy"
//                     className="text-gray-500 hover:text-[#FFD700] transition-colors duration-300 text-sm"
//                   >
//                     Cookie Policy
//                   </Link>
//                 </li>
//               </ul>
//             </div>
//           </div>
//         </div>
//       </footer>
//     </>
//   );
// };

// export default Footer;

import React, { useState } from "react";
import { Link } from "react-router-dom";
import "@fortawesome/fontawesome-free/css/all.min.css";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [openSection, setOpenSection] = useState(null);

  const toggleSection = (section) => {
    setOpenSection(openSection === section ? null : section);
  };

  const sections = [
    {
      id: "quickLinks",
      title: "Quick Links",
      links: [
        { name: "Home", path: "/" },
        { name: "About Us", path: "/about_us" },
        { name: "Portfolio", path: "/portfolio" },
        { name: "Our Client", path: "/our_client" },
        { name: "Client Feedback", path: "/client_feedback" },
        { name: "Internship & Training", path: "/internship" },
        { name: "Contact", path: "/contact" },
      ],
    },
    {
      id: "ourServices",
      title: "Our Services",
      links: [
        { name: "Digital Marketing", path: "/our_services/digital-marketing" },
        { name: "Video Production", path: "/our_services/video-production" },
        {
          name: "Commercial Photography",
          path: "/our_services/commercial-photography",
        },
        {
          name: "Podcast Production",
          path: "/our_services/podcast-production",
        },
        { name: "Web Development", path: "/our_services/web-development" },
        { name: "App Development", path: "/our_services/app-development" },
      ],
    },
    {
      id: "getInTouch",
      title: "Get In Touch",
      contacts: [
        {
          icon: "fas fa-map-marker-alt",
          text: "Sector -1, Near Ambedkar Chowk, Ballabgarh, Faridabad, Haryana - 121004",
        },
        { icon: "fas fa-phone-alt", text: "+91 90541 20932" },
        { icon: "fas fa-envelope", text: "kiyanchsolutions@gmail.com" },
        { icon: "far fa-clock", text: "Mon–Sat, 10am – 7pm" },
      ],
    },
  ];

  return (
    <footer className="bg-white border-t border-stone-200 pt-16 pb-0 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-12">
          <div className="mb-6 lg:mb-0">
            <div className="ve-footer-brand">
              <Link to="/" className="flex items-center gap-2 mb-4">
                <div className="relative">
                  <span className="text-3xl font-light text-stone-800">
                    Kiyan
                  </span>
                  <div className="absolute -top-1 -right-2 w-1.5 h-1.5 bg-amber-500 rounded-full"></div>
                </div>
                <span className="text-xl font-light tracking-wide text-stone-600">
                  Ch{" "}
                  <strong className="font-semibold text-stone-800">
                    Solutions
                  </strong>
                </span>
              </Link>
              <p className="text-stone-500 text-sm leading-relaxed mb-6 border-l-2 border-amber-400 pl-4">
                Empowering businesses with innovative digital solutions since
                2022.
              </p>
              <div className="flex gap-3">
                {[
                  {
                    icon: "fab fa-facebook-f",
                    label: "Facebook",
                    url: "https://facebook.com",
                  },
                  {
                    icon: "fab fa-twitter",
                    label: "Twitter",
                    url: "https://twitter.com",
                  },
                  {
                    icon: "fab fa-linkedin-in",
                    label: "LinkedIn",
                    url: "https://linkedin.com",
                  },
                  {
                    icon: "fab fa-instagram",
                    label: "Instagram",
                    url: "https://instagram.com",
                  },
                ].map((social, idx) => (
                  <a
                    key={idx}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-stone-100 flex items-center justify-center text-stone-500 hover:bg-stone-800 hover:text-white transition-all duration-300"
                    aria-label={social.label}
                  >
                    <i className={social.icon}></i>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="mb-6 lg:mb-0">
            <h5 className="text-stone-800 text-lg font-medium mb-5 relative inline-block after:content-[''] after:absolute after:bottom-[-10px] after:left-0 after:w-10 after:h-[2px] after:bg-stone-400">
              Quick Links
            </h5>
            <ul className="space-y-3">
              {sections[0].links.map((link, idx) => (
                <li key={idx}>
                  <Link
                    to={link.path}
                    className="text-stone-500 hover:text-stone-800 transition-all duration-300 text-sm flex items-center gap-2 group"
                  >
                    <span className="w-0 group-hover:w-1.5 h-0.5 bg-stone-500 transition-all duration-300"></span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="mb-6 lg:mb-0">
            <h5 className="text-stone-800 text-lg font-medium mb-5 relative inline-block after:content-[''] after:absolute after:bottom-[-10px] after:left-0 after:w-10 after:h-[2px] after:bg-stone-400">
              Our Services
            </h5>
            <ul className="space-y-2.5">
              {sections[1].links.map((item, idx) => (
                <li key={idx}>
                  <Link
                    to={item.path}
                    className="text-stone-500 hover:text-stone-800 transition-all duration-300 text-sm flex items-center gap-2 group"
                  >
                    <div className="w-1 h-1 rounded-full bg-stone-300 group-hover:bg-stone-600 transition-all duration-300"></div>
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-5 pt-3 border-t border-stone-200">
              <Link
                to="/portfolio"
                className="text-stone-600 text-xs hover:gap-2 flex items-center gap-1 group transition-all duration-300"
              >
                View All Projects
                <i className="fas fa-arrow-right text-[10px] group-hover:translate-x-1 transition-transform"></i>
              </Link>
            </div>
          </div>

          <div className="mb-6 lg:mb-0">
            <h5 className="text-stone-800 text-lg font-medium mb-5 relative inline-block after:content-[''] after:absolute after:bottom-[-10px] after:left-0 after:w-10 after:h-[2px] after:bg-stone-400">
              Get In Touch
            </h5>
            <ul className="space-y-4">
              {sections[2].contacts.map((contact, idx) => (
                <li
                  key={idx}
                  className="flex gap-3 text-stone-500 text-sm group"
                >
                  <div className="w-8 h-8 rounded-lg bg-stone-100 flex items-center justify-center group-hover:bg-stone-200 transition-all duration-300">
                    <i className={`${contact.icon} text-stone-600 text-sm`}></i>
                  </div>
                  <span className="flex-1 group-hover:text-stone-800 transition-colors duration-300 leading-relaxed">
                    {contact.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="md:hidden space-y-3 mb-12">
          <div className="text-center pb-6 border-b border-stone-200 bg-stone-50 rounded-2xl p-6">
            <Link
              to="/"
              className="flex items-center justify-center gap-2 mb-4"
            >
              <span className="text-2xl font-light text-stone-800">Kiyan</span>
              <span className="text-xl font-light tracking-wide text-stone-600">
                Ch{" "}
                <strong className="font-semibold text-stone-800">
                  Solutions
                </strong>
              </span>
            </Link>
            <p className="text-stone-500 text-sm leading-relaxed mb-4">
              Empowering businesses with innovative digital solutions since
              2022.
            </p>
            <div className="flex justify-center gap-3">
              {[
                "fab fa-facebook-f",
                "fab fa-twitter",
                "fab fa-linkedin-in",
                "fab fa-instagram",
              ].map((icon, idx) => (
                <a
                  key={idx}
                  href="#"
                  className="w-10 h-10 rounded-full bg-stone-100 flex items-center justify-center text-stone-500 hover:bg-stone-800 hover:text-white transition-all duration-300"
                  aria-label={`Social ${idx + 1}`}
                >
                  <i className={icon}></i>
                </a>
              ))}
            </div>
          </div>

          <div className="border-b border-stone-200 bg-stone-50 rounded-xl overflow-hidden">
            <button
              onClick={() => toggleSection("quickLinks")}
              className="w-full flex justify-between items-center p-5 text-left hover:bg-stone-100 transition-colors"
              aria-label="Toggle Quick Links"
            >
              <h5 className="text-stone-800 text-lg font-medium">
                Quick Links
              </h5>
              <i
                className={`fas fa-chevron-${openSection === "quickLinks" ? "up" : "down"} text-stone-600 transition-transform duration-300 ${openSection === "quickLinks" ? "rotate-180" : ""}`}
              ></i>
            </button>
            <div
              className={`overflow-hidden transition-all duration-300 ease-in-out ${openSection === "quickLinks" ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}
            >
              <div className="px-5 pb-5 space-y-3">
                {sections[0].links.map((link, idx) => (
                  <Link
                    key={idx}
                    to={link.path}
                    className="block text-stone-500 hover:text-stone-800 transition-colors duration-300 text-sm py-1"
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="border-b border-stone-200 bg-stone-50 rounded-xl overflow-hidden">
            <button
              onClick={() => toggleSection("ourServices")}
              className="w-full flex justify-between items-center p-5 text-left hover:bg-stone-100 transition-colors"
              aria-label="Toggle Our Services"
            >
              <h5 className="text-stone-800 text-lg font-medium flex items-center gap-2">
                Our Services
              </h5>
              <i
                className={`fas fa-chevron-${openSection === "ourServices" ? "up" : "down"} text-stone-600 transition-transform duration-300 ${openSection === "ourServices" ? "rotate-180" : ""}`}
              ></i>
            </button>
            <div
              className={`overflow-hidden transition-all duration-300 ease-in-out ${openSection === "ourServices" ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"}`}
            >
              <div className="px-5 pb-5 space-y-3">
                {sections[1].links.map((item, idx) => (
                  <Link
                    key={idx}
                    to={item.path}
                    className="block text-stone-500 hover:text-stone-800 transition-colors duration-300 text-sm py-1"
                  >
                    {item.name}
                  </Link>
                ))}
                <div className="pt-2">
                  <Link
                    to="/portfolio"
                    className="text-stone-600 text-sm hover:underline flex items-center gap-2"
                  >
                    Browse Complete Portfolio
                    <i className="fas fa-arrow-right text-xs"></i>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="border-b border-stone-200 bg-stone-50 rounded-xl overflow-hidden">
            <button
              onClick={() => toggleSection("getInTouch")}
              className="w-full flex justify-between items-center p-5 text-left hover:bg-stone-100 transition-colors"
              aria-label="Toggle Get In Touch"
            >
              <h5 className="text-stone-800 text-lg font-medium">
                Get In Touch
              </h5>
              <i
                className={`fas fa-chevron-${openSection === "getInTouch" ? "up" : "down"} text-stone-600 transition-transform duration-300 ${openSection === "getInTouch" ? "rotate-180" : ""}`}
              ></i>
            </button>
            <div
              className={`overflow-hidden transition-all duration-300 ease-in-out ${openSection === "getInTouch" ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}
            >
              <div className="px-5 pb-5 space-y-4">
                {sections[2].contacts.map((contact, idx) => (
                  <div key={idx} className="flex gap-3 text-stone-500 text-sm">
                    <i
                      className={`${contact.icon} text-stone-600 mt-1 w-5`}
                    ></i>
                    <span className="break-words flex-1">{contact.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-stone-200 py-6 mt-8 bg-stone-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
            <p className="text-stone-500 text-sm">
              Copyright © {currentYear} Kiyan Ch Solutions. All Rights Reserved.
            </p>
            <ul className="flex gap-6">
              <li>
                <Link
                  to="/privacy-policy"
                  className="text-stone-500 hover:text-stone-800 transition-colors duration-300 text-sm"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/terms"
                  className="text-stone-500 hover:text-stone-800 transition-colors duration-300 text-sm"
                >
                  Terms of Use
                </Link>
              </li>
              <li>
                <Link
                  to="/cookie-policy"
                  className="text-stone-500 hover:text-stone-800 transition-colors duration-300 text-sm"
                >
                  Cookie Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
