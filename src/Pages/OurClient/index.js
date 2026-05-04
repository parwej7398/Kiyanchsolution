// import React, { useEffect, useState, useRef } from "react";
// import img1 from "../../Assets1/1.jpg";
// import img2 from "../../Assets1/2.png";
// import img3 from "../../Assets1/3.jpg";
// import img4 from "../../Assets1/4.jpg";
// import img5 from "../../Assets1/20.jpg";
// import img6 from "../../Assets1/5.jpg";
// import img7 from "../../Assets1/6.jpg";
// import img8 from "../../Assets1/7.jpg";
// import img9 from "../../Assets1/8.jpg";
// import img10 from "../../Assets1/9.jpg";
// import img11 from "../../Assets1/10.jpg";
// import img12 from "../../Assets1/11.jpg";
// import img13 from "../../Assets1/12.jpg";
// import img14 from "../../Assets1/13.jpg";
// import img15 from "../../Assets1/14.jpg";
// import img16 from "../../Assets1/15.jpg";
// import img17 from "../../Assets1/16.jpg";
// import img18 from "../../Assets1/17.jpg";
// import img19 from "../../Assets1/18.jpg";
// import img20 from "../../Assets1/19.png";

// const OurClient = () => {
//   const [visible, setVisible] = useState(false);
//   const [selectedClient, setSelectedClient] = useState(null);
//   const [fullscreenImage, setFullscreenImage] = useState(null);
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

//   const clients = [
//     {
//       src: img1,
//       name: "Rajesh Kumar",
//       alt: "Client 1",
//       profile: "CEO & Founder",
//     },
//     {
//       src: img2,
//       name: "Priya Sharma",
//       alt: "Client 2",
//       profile: "Managing Director",
//     },
//     {
//       src: img3,
//       name: "Amit Patel",
//       alt: "Client 3",
//       profile: "Creative Director",
//     },
//     {
//       src: img4,
//       name: "Neha Gupta",
//       alt: "Client 4",
//       profile: "Digital Strategist",
//     },
//     {
//       src: img5,
//       name: "Vikram Singh",
//       alt: "Client 5",
//       profile: "Innovation Head",
//     },
//     {
//       src: img6,
//       name: "Anjali Mehta",
//       alt: "Client 6",
//       profile: "Corporate Director",
//     },
//     {
//       src: img7,
//       name: "Suresh Reddy",
//       alt: "Client 7",
//       profile: "IT Director",
//     },
//     {
//       src: img8,
//       name: "Divya Jain",
//       alt: "Client 8",
//       profile: "Business Head",
//     },
//     {
//       src: img9,
//       name: "Rahul Nair",
//       alt: "Client 9",
//       profile: "Corporate Advisor",
//     },
//     {
//       src: img10,
//       name: "Kavita Desai",
//       alt: "Client 10",
//       profile: "Brand Strategist",
//     },
//     {
//       src: img11,
//       name: "Arjun Kapoor",
//       alt: "Client 11",
//       profile: "Media Producer",
//     },
//     {
//       src: img12,
//       name: "Meera Iyer",
//       alt: "Client 12",
//       profile: "Tech Lead",
//     },
//     {
//       src: img13,
//       name: "Sanjay Joshi",
//       alt: "Client 13",
//       profile: "Solutions Architect",
//     },
//     {
//       src: img14,
//       name: "Pooja Verma",
//       alt: "Client 14",
//       profile: "Education Specialist",
//     },
//     {
//       src: img15,
//       name: "Vivek Khanna",
//       alt: "Client 15",
//       profile: "Logistics Head",
//     },
//     {
//       src: img16,
//       name: "Shweta Malhotra",
//       alt: "Client 16",
//       profile: "Service Director",
//     },
//     {
//       src: img17,
//       name: "Deepak Chawla",
//       alt: "Client 17",
//       profile: "Research Head",
//     },
//     {
//       src: img18,
//       name: "Monisha Roy",
//       alt: "Client 18",
//       profile: "Brand Manager",
//     },
//     {
//       src: img19,
//       name: "Ajay Thakur",
//       alt: "Client 19",
//       profile: "Corporate Advisor",
//     },
//     {
//       src: img20,
//       name: "Nidhi Saxena",
//       alt: "Client 20",
//       profile: "Strategic Partner",
//     },
//   ];

//   const openModal = (client) => {
//     setSelectedClient(client);
//     document.body.style.overflow = "hidden";
//   };

//   const closeModal = () => {
//     setSelectedClient(null);
//     document.body.style.overflow = "auto";
//   };

//   const openFullscreen = (client, e) => {
//     e.stopPropagation();
//     setFullscreenImage(client);
//     document.body.style.overflow = "hidden";
//   };

//   const closeFullscreen = () => {
//     setFullscreenImage(null);
//     document.body.style.overflow = "auto";
//   };

//   return (
//     <>
//       <section
//         ref={sectionRef}
//         className="relative py-28 overflow-hidden bg-black"
//       >
//         <div className="absolute inset-0">
//           <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[#0A0A0A] via-black to-[#0D1117]"></div>
//           <div className="absolute top-20 left-10 w-80 h-80 bg-[#FFD700]/10 rounded-full blur-3xl animate-pulse"></div>
//           <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#FFD700]/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
//           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#FFD700]/5 rounded-full blur-3xl"></div>

//           <div
//             className="absolute inset-0 opacity-20"
//             style={{
//               backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' xmlns='http://www.w3.org/2000/svg'%3E%3Cdefs%3E%3Cpattern id='grid' width='80' height='80' patternUnits='userSpaceOnUse'%3E%3Cpath d='M 80 0 L 0 0 0 80' fill='none' stroke='rgba(255,215,0,0.05)' stroke-width='1'/%3E%3C/pattern%3E%3C/defs%3E%3Crect width='100%25' height='100%25' fill='url(%23grid)' /%3E%3C/svg%3E")`,
//               backgroundRepeat: "repeat",
//             }}
//           />
//         </div>

//         <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
//           <div
//             className="text-center mb-16"
//             style={{
//               opacity: visible ? 1 : 0,
//               transform: visible ? "translateY(0)" : "translateY(30px)",
//               transition: "all 0.8s cubic-bezier(0.4, 0, 0.2, 1)",
//             }}
//           >
//             <div className="inline-flex items-center gap-3 px-5 py-2.5 bg-gradient-to-r from-[#FFD700]/10 to-transparent border-l-4 border-[#FFD700] rounded-r-full mb-6">
//               <span className="relative flex h-3 w-3">
//                 <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FFD700] opacity-75"></span>
//                 <span className="relative inline-flex rounded-full h-3 w-3 bg-[#FFD700]"></span>
//               </span>
//               <span className="text-[#FFD700] text-sm font-bold tracking-wider uppercase">
//                 Our Valued Partners
//               </span>
//             </div>

//             <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
//               <span className="text-white">Our</span>
//               <span className="text-[#FFD700] ml-4">Clients</span>
//             </h2>

//             <div className="w-24 h-1 bg-gradient-to-r from-[#FFD700] to-transparent mx-auto mb-6"></div>

//             <p className="text-gray-400 text-lg max-w-2xl mx-auto">
//               Click on any client to learn more about our valued partners
//             </p>
//           </div>

//           <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
//             {clients.map((client, index) => (
//               <div
//                 key={index}
//                 onClick={() => openModal(client)}
//                 className="group relative bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-sm border border-white/10 rounded-2xl p-5 transition-all duration-500 hover:scale-105 hover:border-[#FFD700]/50 hover:shadow-2xl hover:shadow-[#FFD700]/10 cursor-pointer"
//                 style={{
//                   opacity: visible ? 1 : 0,
//                   transform: visible ? "translateY(0)" : "translateY(40px)",
//                   transition: `all 0.7s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.03}s`,
//                 }}
//               >
//                 <div className="absolute inset-0 bg-gradient-to-br from-[#FFD700]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>

//                 <div className="relative z-10 flex flex-col items-center">
//                   <div
//                     className="w-28 h-28 rounded-full overflow-hidden border-3 border-[#FFD700]/30 group-hover:border-[#FFD700] transition-all duration-500 mb-3 shadow-lg group-hover:shadow-2xl group-hover:shadow-[#FFD700]/30 cursor-pointer"
//                     onClick={(e) => openFullscreen(client, e)}
//                   >
//                     <img
//                       src={client.src}
//                       alt={client.alt}
//                       className="w-full h-full object-cover transform transition-all duration-500 group-hover:scale-110"
//                     />
//                   </div>

//                   <h3 className="text-white font-semibold text-center text-sm mb-1 group-hover:text-[#FFD700] transition-colors duration-300">
//                     {client.name}
//                   </h3>

//                   <p className="text-gray-500 text-xs text-center group-hover:text-gray-400 transition-colors duration-300">
//                     {client.profile}
//                   </p>

//                   <p className="text-[#FFD700]/60 text-[10px] text-center mt-1">
//                     {client.company}
//                   </p>
//                 </div>

//                 <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-[#FFD700] to-[#FFB800] group-hover:w-full transition-all duration-700 rounded-b-2xl"></div>

//                 <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
//                   <svg
//                     className="w-4 h-4 text-[#FFD700]"
//                     fill="currentColor"
//                     viewBox="0 0 20 20"
//                   >
//                     <path
//                       fillRule="evenodd"
//                       d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
//                       clipRule="evenodd"
//                     />
//                   </svg>
//                 </div>
//               </div>
//             ))}
//           </div>

//           <div
//             className="text-center mt-16"
//             style={{
//               opacity: visible ? 1 : 0,
//               transform: visible ? "translateY(0)" : "translateY(30px)",
//               transition: "all 0.8s ease-out 0.6s",
//             }}
//           >
//             <div className="inline-flex flex-wrap justify-center gap-6 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full px-8 py-4">
//               <div className="flex items-center gap-3">
//                 <svg
//                   className="w-6 h-6 text-[#FFD700]"
//                   fill="currentColor"
//                   viewBox="0 0 20 20"
//                 >
//                   <path
//                     fillRule="evenodd"
//                     d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
//                     clipRule="evenodd"
//                   />
//                 </svg>
//                 <span className="text-white font-semibold">
//                   500+ Happy Clients
//                 </span>
//               </div>
//               <div className="w-px h-8 bg-white/20 hidden sm:block"></div>
//               <div className="flex items-center gap-3">
//                 <svg
//                   className="w-6 h-6 text-[#FFD700]"
//                   fill="currentColor"
//                   viewBox="0 0 20 20"
//                 >
//                   <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
//                 </svg>
//                 <span className="text-white font-semibold">4.9/5 Rating</span>
//               </div>
//               <div className="w-px h-8 bg-white/20 hidden sm:block"></div>
//               <div className="flex items-center gap-3">
//                 <svg
//                   className="w-6 h-6 text-[#FFD700]"
//                   fill="currentColor"
//                   viewBox="0 0 20 20"
//                 >
//                   <path
//                     fillRule="evenodd"
//                     d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z"
//                     clipRule="evenodd"
//                   />
//                 </svg>
//                 <span className="text-white font-semibold">15+ Countries</span>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {selectedClient && (
//         <div
//           className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-lg animate-fadeIn"
//           onClick={closeModal}
//         >
//           <div
//             className="relative max-w-3xl w-full max-h-[90vh] overflow-y-auto bg-gradient-to-br from-[#0A0A0A] to-[#0D1117] rounded-2xl border border-[#FFD700]/30 shadow-2xl shadow-[#FFD700]/20 transform transition-all duration-300 scale-100 animate-slideUp"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <button
//               onClick={closeModal}
//               className="absolute top-4 right-4 text-gray-400 hover:text-[#FFD700] transition-colors duration-300 text-3xl z-10"
//             >
//               ×
//             </button>

//             <div className="p-8">
//               <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
//                 <div
//                   className="relative cursor-pointer group"
//                   onClick={(e) => openFullscreen(selectedClient, e)}
//                 >
//                   <div className="absolute inset-0 rounded-full bg-[#FFD700]/20 blur-2xl group-hover:bg-[#FFD700]/40 transition-all duration-500"></div>
//                   <div className="relative w-40 h-40 rounded-full overflow-hidden border-4 border-[#FFD700] shadow-xl group-hover:scale-105 transition-all duration-500">
//                     <img
//                       src={selectedClient.src}
//                       alt={selectedClient.alt}
//                       className="w-full h-full object-cover"
//                     />
//                   </div>
//                   <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 bg-black/50 rounded-full">
//                     <span className="text-white text-xs font-semibold">
//                       Click to enlarge
//                     </span>
//                   </div>
//                 </div>

//                 <div className="flex-1 text-center md:text-left">
//                   <h2 className="text-2xl md:text-3xl font-bold text-white mb-1">
//                     {selectedClient.name}
//                   </h2>
//                   <p className="text-[#FFD700] font-semibold text-lg mb-1">
//                     {selectedClient.profile}
//                   </p>
//                   <p className="text-gray-400 mb-4">{selectedClient.company}</p>

//                   <p className="text-gray-300 leading-relaxed mb-6">
//                     {selectedClient.description}
//                   </p>

//                   <div className="flex flex-wrap gap-3 justify-center md:justify-start mb-4">
//                     <div className="bg-white/5 rounded-lg px-3 py-1.5">
//                       <p className="text-gray-500 text-xs">Expertise</p>
//                       <p className="text-white text-sm font-semibold">
//                         {selectedClient.expertise}
//                       </p>
//                     </div>
//                     <div className="bg-white/5 rounded-lg px-3 py-1.5">
//                       <p className="text-gray-500 text-xs">Founded</p>
//                       <p className="text-white text-sm font-semibold">
//                         {selectedClient.founded}
//                       </p>
//                     </div>
//                     <div className="bg-white/5 rounded-lg px-3 py-1.5">
//                       <p className="text-gray-500 text-xs">Location</p>
//                       <p className="text-white text-sm font-semibold">
//                         {selectedClient.location}
//                       </p>
//                     </div>
//                     <div className="bg-white/5 rounded-lg px-3 py-1.5">
//                       <p className="text-gray-500 text-xs">Projects</p>
//                       <p className="text-white text-sm font-semibold">
//                         {selectedClient.projects}
//                       </p>
//                     </div>
//                   </div>

//                   <div className="bg-[#FFD700]/10 border-l-4 border-[#FFD700] rounded-r-lg p-4 mt-4">
//                     <p className="text-gray-300 italic text-sm">
//                       "{selectedClient.testimonial}"
//                     </p>
//                     <p className="text-[#FFD700] text-xs mt-2 font-semibold">
//                       - {selectedClient.name}
//                     </p>
//                   </div>
//                 </div>
//               </div>

//               <div className="mt-6 pt-6 border-t border-white/10">
//                 <button
//                   onClick={closeModal}
//                   className="w-full px-6 py-3 bg-gradient-to-r from-[#FFD700] to-[#FFB800] text-black font-bold rounded-xl hover:scale-105 transition-all duration-300"
//                 >
//                   Close
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {fullscreenImage && (
//         <div
//           className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-2xl animate-fadeIn"
//           onClick={closeFullscreen}
//         >
//           <div
//             className="relative max-w-5xl w-full"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <button
//               onClick={closeFullscreen}
//               className="absolute -top-12 right-0 text-gray-400 hover:text-[#FFD700] transition-colors duration-300 text-3xl z-10"
//             >
//               ×
//             </button>

//             <div className="relative rounded-2xl overflow-hidden border-2 border-[#FFD700] shadow-2xl shadow-[#FFD700]/30">
//               <img
//                 src={fullscreenImage.src}
//                 alt={fullscreenImage.alt}
//                 className="w-full h-auto max-h-[85vh] object-contain"
//               />
//             </div>

//             <div className="text-center mt-6">
//               <h3 className="text-white text-2xl font-bold mb-1">
//                 {fullscreenImage.name}
//               </h3>
//               <p className="text-[#FFD700] font-semibold">
//                 {fullscreenImage.profile}
//               </p>
//               <p className="text-gray-400 text-sm">{fullscreenImage.company}</p>
//             </div>
//           </div>
//         </div>
//       )}
//     </>
//   );
// };

// export default OurClient;

import React, { useEffect, useState, useRef } from "react";
import img1 from "../../Assets1/1.jpg";
import img2 from "../../Assets1/2.png";
import img3 from "../../Assets1/3.jpg";
import img4 from "../../Assets1/4.jpg";
import img5 from "../../Assets1/20.jpg";
import img6 from "../../Assets1/5.jpg";
import img7 from "../../Assets1/6.jpg";
import img8 from "../../Assets1/7.jpg";
import img9 from "../../Assets1/8.jpg";
import img10 from "../../Assets1/9.jpg";
import img11 from "../../Assets1/10.jpg";
import img12 from "../../Assets1/11.jpg";
import img13 from "../../Assets1/12.jpg";
import img14 from "../../Assets1/13.jpg";
import img15 from "../../Assets1/14.jpg";
import img16 from "../../Assets1/15.jpg";
import img17 from "../../Assets1/16.jpg";
import img18 from "../../Assets1/17.jpg";
import img19 from "../../Assets1/18.jpg";
import img20 from "../../Assets1/19.png";
import ContactUs from "../ContactUs";

const OurClient = () => {
  const [visible, setVisible] = useState(false);
  const [selectedClient, setSelectedClient] = useState(null);
  const [fullscreenImage, setFullscreenImage] = useState(null);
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

  const clients = [
    {
      src: img1,
      name: "Rajesh Kumar",
      alt: "Client 1",
      profile: "CEO & Founder",
    },
    {
      src: img2,
      name: "Priya Sharma",
      alt: "Client 2",
      profile: "Managing Director",
    },
    {
      src: img3,
      name: "Amit Patel",
      alt: "Client 3",
      profile: "Creative Director",
    },
    {
      src: img4,
      name: "Neha Gupta",
      alt: "Client 4",
      profile: "Digital Strategist",
    },
    {
      src: img5,
      name: "Vikram Singh",
      alt: "Client 5",
      profile: "Innovation Head",
    },
    {
      src: img6,
      name: "Anjali Mehta",
      alt: "Client 6",
      profile: "Corporate Director",
    },
    {
      src: img7,
      name: "Suresh Reddy",
      alt: "Client 7",
      profile: "IT Director",
    },
    {
      src: img8,
      name: "Divya Jain",
      alt: "Client 8",
      profile: "Business Head",
    },
    {
      src: img9,
      name: "Rahul Nair",
      alt: "Client 9",
      profile: "Corporate Advisor",
    },
    {
      src: img10,
      name: "Kavita Desai",
      alt: "Client 10",
      profile: "Brand Strategist",
    },
    {
      src: img11,
      name: "Arjun Kapoor",
      alt: "Client 11",
      profile: "Media Producer",
    },
    {
      src: img12,
      name: "Meera Iyer",
      alt: "Client 12",
      profile: "Tech Lead",
    },
    {
      src: img13,
      name: "Sanjay Joshi",
      alt: "Client 13",
      profile: "Solutions Architect",
    },
    {
      src: img14,
      name: "Pooja Verma",
      alt: "Client 14",
      profile: "Education Specialist",
    },
    {
      src: img15,
      name: "Vivek Khanna",
      alt: "Client 15",
      profile: "Logistics Head",
    },
    {
      src: img16,
      name: "Shweta Malhotra",
      alt: "Client 16",
      profile: "Service Director",
    },
    {
      src: img17,
      name: "Deepak Chawla",
      alt: "Client 17",
      profile: "Research Head",
    },
    {
      src: img18,
      name: "Monisha Roy",
      alt: "Client 18",
      profile: "Brand Manager",
    },
    {
      src: img19,
      name: "Ajay Thakur",
      alt: "Client 19",
      profile: "Corporate Advisor",
    },
    {
      src: img20,
      name: "Nidhi Saxena",
      alt: "Client 20",
      profile: "Strategic Partner",
    },
  ];

  const openModal = (client) => {
    setSelectedClient(client);
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    setSelectedClient(null);
    document.body.style.overflow = "auto";
  };

  const openFullscreen = (client, e) => {
    e.stopPropagation();
    setFullscreenImage(client);
    document.body.style.overflow = "hidden";
  };

  const closeFullscreen = () => {
    setFullscreenImage(null);
    document.body.style.overflow = "auto";
  };

  return (
    <>
      <section
        ref={sectionRef}
        className="relative py-28 overflow-hidden bg-white"
      >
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
                Our Valued Partners
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tight mb-4">
              <span className="text-stone-800">Our</span>
              <span className="text-stone-900 font-semibold ml-4">Clients</span>
            </h2>

            <div className="w-24 h-0.5 bg-stone-400 mx-auto mb-6"></div>

            <p className="text-stone-500 text-lg max-w-2xl mx-auto font-light">
              Click on any client to learn more about our valued partners
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {clients.map((client, index) => (
              <div
                key={index}
                onClick={() => openModal(client)}
                className="group relative bg-white border border-stone-200 rounded-2xl p-5 transition-all duration-500 hover:scale-105 hover:border-amber-300 hover:shadow-xl cursor-pointer"
                style={{
                  opacity: visible ? 1 : 0,
                  transform: visible ? "translateY(0)" : "translateY(40px)",
                  transition: `all 0.7s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.03}s`,
                }}
              >
                <div className="absolute inset-0 bg-amber-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>

                <div className="relative z-10 flex flex-col items-center">
                  <div
                    className="w-28 h-28 rounded-full overflow-hidden border-2 border-stone-200 group-hover:border-amber-400 transition-all duration-500 mb-3 shadow-md group-hover:shadow-xl cursor-pointer"
                    onClick={(e) => openFullscreen(client, e)}
                  >
                    <img
                      src={client.src}
                      alt={client.alt}
                      className="w-full h-full object-cover transform transition-all duration-500 group-hover:scale-110"
                    />
                  </div>

                  <h3 className="text-stone-800 font-medium text-center text-sm mb-1 group-hover:text-amber-600 transition-colors duration-300">
                    {client.name}
                  </h3>

                  <p className="text-stone-500 text-xs text-center group-hover:text-stone-600 transition-colors duration-300">
                    {client.profile}
                  </p>
                </div>

                <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-stone-600 group-hover:w-full transition-all duration-700 rounded-b-2xl"></div>

                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <svg
                    className="w-4 h-4 text-amber-500"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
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
            <div className="inline-flex flex-wrap justify-center gap-6 bg-stone-50 border border-stone-200 rounded-full px-8 py-4">
              <div className="flex items-center gap-3">
                <svg
                  className="w-6 h-6 text-amber-500"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="text-stone-700 font-medium">
                  500+ Happy Clients
                </span>
              </div>
              <div className="w-px h-8 bg-stone-300 hidden sm:block"></div>
              <div className="flex items-center gap-3">
                <svg
                  className="w-6 h-6 text-amber-500"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <span className="text-stone-700 font-medium">4.9/5 Rating</span>
              </div>
              <div className="w-px h-8 bg-stone-300 hidden sm:block"></div>
              <div className="flex items-center gap-3">
                <svg
                  className="w-6 h-6 text-amber-500"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="text-stone-700 font-medium">
                  15+ Countries
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {selectedClient && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/90 backdrop-blur-lg animate-fadeIn"
          onClick={closeModal}
        >
          <div
            className="relative max-w-3xl w-full max-h-[90vh] overflow-y-auto bg-white rounded-2xl border border-stone-200 shadow-2xl transform transition-all duration-300 scale-100 animate-slideUp"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 text-stone-500 hover:text-amber-600 transition-colors duration-300 text-3xl z-10"
            >
              ×
            </button>

            <div className="p-8">
              <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
                <div
                  className="relative cursor-pointer group"
                  onClick={(e) => openFullscreen(selectedClient, e)}
                >
                  <div className="absolute inset-0 rounded-full bg-amber-100/50 blur-2xl group-hover:bg-amber-200/70 transition-all duration-500"></div>
                  <div className="relative w-40 h-40 rounded-full overflow-hidden border-4 border-amber-500 shadow-xl group-hover:scale-105 transition-all duration-500">
                    <img
                      src={selectedClient.src}
                      alt={selectedClient.alt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 bg-stone-900/50 rounded-full">
                    <span className="text-white text-xs font-medium">
                      Click to enlarge
                    </span>
                  </div>
                </div>

                <div className="flex-1 text-center md:text-left">
                  <h2 className="text-2xl md:text-3xl font-light text-stone-800 mb-1">
                    {selectedClient.name}
                  </h2>
                  <p className="text-amber-600 font-medium text-lg mb-1">
                    {selectedClient.profile}
                  </p>

                  <div className="flex flex-wrap gap-2 justify-center md:justify-start mt-4">
                    <div className="bg-stone-100 rounded-lg px-3 py-1.5">
                      <p className="text-stone-500 text-xs">
                        Click to view full details
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-stone-200">
                <button
                  onClick={closeModal}
                  className="w-full px-6 py-3 bg-stone-800 text-white font-medium rounded-xl hover:bg-amber-600 transition-all duration-300 hover:shadow-lg"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {fullscreenImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/95 backdrop-blur-2xl animate-fadeIn"
          onClick={closeFullscreen}
        >
          <div
            className="relative max-w-5xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={closeFullscreen}
              className="absolute -top-12 right-0 text-stone-500 hover:text-amber-500 transition-colors duration-300 text-3xl z-10"
            >
              ×
            </button>

            <div className="relative rounded-2xl overflow-hidden border-2 border-amber-500 shadow-2xl">
              <img
                src={fullscreenImage.src}
                alt={fullscreenImage.alt}
                className="w-full h-auto max-h-[85vh] object-contain"
              />
            </div>

            <div className="text-center mt-6">
              <h3 className="text-white text-2xl font-light mb-1">
                {fullscreenImage.name}
              </h3>
              <p className="text-amber-500 font-medium">
                {fullscreenImage.profile}
              </p>
            </div>
          </div>
        </div>
      )}
      <ContactUs />
    </>
  );
};

export default OurClient;
