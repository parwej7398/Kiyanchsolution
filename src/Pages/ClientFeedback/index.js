// import React, { useState, useEffect, useRef } from "react";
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

// const ClientFeedback = () => {
//   const [selectedImage, setSelectedImage] = useState(null);
//   const [visible, setVisible] = useState(false);
//   const sectionRef = useRef(null);

//   const images = [
//     img1,
//     img2,
//     img3,
//     img4,
//     img5,
//     img6,
//     img7,
//     img8,
//     img9,
//     img10,
//     img11,
//     img12,
//     img13,
//     img14,
//     img15,
//     img16,
//     img17,
//     img18,
//     img19,
//     img20,
//   ];

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       (entries) => {
//         if (entries[0].isIntersecting) {
//           setVisible(true);
//         }
//       },
//       { threshold: 0.1 },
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
//         className="bg-gradient-to-br from-[#0B1120] via-[#0A0F1A] to-[#06090F] min-h-screen py-16"
//       >
//         <div className="container mx-auto px-4 sm:px-6 lg:px-8">
//           <div
//             className="text-center mb-12"
//             style={{
//               opacity: visible ? 1 : 0,
//               transform: visible ? "translateY(0)" : "translateY(30px)",
//               transition: "all 0.6s ease-out",
//             }}
//           >
//             <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold">
//               <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-300">
//                 Client
//               </span>
//               <br />
//               <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFD700] to-[#FFB800]">
//                 Feedback
//               </span>
//             </h1>
//           </div>

//           <div
//             className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
//             style={{
//               opacity: visible ? 1 : 0,
//               transform: visible ? "translateY(0)" : "translateY(30px)",
//               transition: "all 0.6s ease-out 0.2s",
//             }}
//           >
//             {images.map((image, index) => (
//               <div
//                 key={index}
//                 className="group relative rounded-xl overflow-hidden border border-white/10 hover:border-[#FFD700]/50 transition-all duration-300 hover:scale-105 cursor-pointer"
//                 onClick={() => setSelectedImage(image)}
//               >
//                 <img
//                   src={image}
//                   alt={`Project ${index + 1}`}
//                   className="w-full h-48 md:h-56 object-cover transition-transform duration-500 group-hover:scale-110"
//                 />
//                 <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300">
//                   <div className="absolute bottom-3 left-3 right-3">
//                     <p className="text-white text-xs font-semibold">
//                       Project {index + 1}
//                     </p>
//                     <p className="text-gray-300 text-xs">Click to view</p>
//                   </div>
//                 </div>
//                 <div className="absolute top-2 right-2 w-7 h-7 bg-[#FFD700]/90 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
//                   <i className="fa fa-search text-black text-xs"></i>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//         {selectedImage && (
//           <div
//             className="fixed inset-0 bg-black/95 backdrop-blur-md z-50 flex items-center justify-center p-4"
//             onClick={() => setSelectedImage(null)}
//           >
//             <div className="relative max-w-5xl w-full">
//               <button
//                 onClick={() => setSelectedImage(null)}
//                 className="absolute -top-12 right-0 text-white text-3xl hover:text-[#FFD700] transition-colors"
//               >
//                 <i className="fa fa-times"></i>
//               </button>
//               <img
//                 src={selectedImage}
//                 alt="Preview"
//                 className="w-full h-auto max-h-[85vh] object-contain rounded-2xl border-2 border-[#FFD700]/30"
//               />
//               <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/60 backdrop-blur-sm px-4 py-2 rounded-full">
//                 <p className="text-white text-sm">Click anywhere to close</p>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>
//     </>
//   );
// };

// export default ClientFeedback;

// import React, { useState, useEffect, useRef } from "react";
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

// const ClientFeedback = () => {
//   const [selectedImage, setSelectedImage] = useState(null);
//   const [visible, setVisible] = useState(false);
//   const sectionRef = useRef(null);

//   const images = [
//     img1,
//     img2,
//     img3,
//     img4,
//     img5,
//     img6,
//     img7,
//     img8,
//     img9,
//     img10,
//     img11,
//     img12,
//     img13,
//     img14,
//     img15,
//     img16,
//     img17,
//     img18,
//     img19,
//     img20,
//   ];

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       (entries) => {
//         if (entries[0].isIntersecting) {
//           setVisible(true);
//         }
//       },
//       { threshold: 0.1 },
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
//         className="bg-gradient-to-br from-[#0B1120] via-[#0A0F1A] to-[#06090F] min-h-screen py-16"
//       >
//         <div className="container mx-auto px-4 sm:px-6 lg:px-8">
//           <div
//             className="text-center mb-12"
//             style={{
//               opacity: visible ? 1 : 0,
//               transform: visible ? "translateY(0)" : "translateY(30px)",
//               transition: "all 0.6s ease-out",
//             }}
//           >
//             <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold">
//               <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-300">
//                 Client
//               </span>
//               <br />
//               <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFD700] to-[#FFB800]">
//                 Feedback
//               </span>
//             </h1>
//           </div>

//           <div
//             className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
//             style={{
//               opacity: visible ? 1 : 0,
//               transform: visible ? "translateY(0)" : "translateY(30px)",
//               transition: "all 0.6s ease-out 0.2s",
//             }}
//           >
//             {images.map((image, index) => (
//               <div
//                 key={index}
//                 className="group relative rounded-xl overflow-hidden border border-white/10 hover:border-[#FFD700]/50 transition-all duration-300 hover:scale-105 cursor-pointer"
//                 onClick={() => setSelectedImage(image)}
//               >
//                 <img
//                   src={image}
//                   alt={`Project ${index + 1}`}
//                   className="w-full h-48 md:h-56 object-cover transition-transform duration-500 group-hover:scale-110"
//                 />
//                 <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300">
//                   <div className="absolute bottom-3 left-3 right-3">
//                     <p className="text-white text-xs font-semibold">
//                       Project {index + 1}
//                     </p>
//                     <p className="text-gray-300 text-xs">Click to view</p>
//                   </div>
//                 </div>
//                 <div className="absolute top-2 right-2 w-7 h-7 bg-[#FFD700]/90 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
//                   <i className="fa fa-search text-black text-xs"></i>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//         {selectedImage && (
//           <div
//             className="fixed inset-0 bg-black/95 backdrop-blur-md z-50 flex items-center justify-center p-4"
//             onClick={() => setSelectedImage(null)}
//           >
//             <div className="relative max-w-5xl w-full">
//               <button
//                 onClick={() => setSelectedImage(null)}
//                 className="absolute -top-12 right-0 text-white text-3xl hover:text-[#FFD700] transition-colors"
//               >
//                 <i className="fa fa-times"></i>
//               </button>
//               <img
//                 src={selectedImage}
//                 alt="Preview"
//                 className="w-full h-auto max-h-[85vh] object-contain rounded-2xl border-2 border-[#FFD700]/30"
//               />
//               <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/60 backdrop-blur-sm px-4 py-2 rounded-full">
//                 <p className="text-white text-sm">Click anywhere to close</p>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>
//     </>
//   );
// };

// export default ClientFeedback;

import React, { useState, useEffect, useRef } from "react";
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

const ClientFeedback = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef(null);

  const images = [
    img1,
    img2,
    img3,
    img4,
    img5,
    img6,
    img7,
    img8,
    img9,
    img10,
    img11,
    img12,
    img13,
    img14,
    img15,
    img16,
    img17,
    img18,
    img19,
    img20,
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisible(true);
        }
      },
      { threshold: 0.1 },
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

  return (
    <>
      <div ref={sectionRef} className="bg-white min-h-screen py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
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
              <span className="text-stone-600 text-xs md:text-sm font-medium tracking-wide">
                What Our Clients Say
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tight">
              <span className="text-stone-800">Client</span>
              <br />
              <span className="text-stone-900 font-semibold">Feedback</span>
            </h1>
          </div>

          <div
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(30px)",
              transition: "all 0.6s ease-out 0.2s",
            }}
          >
            {images.map((image, index) => (
              <div
                key={index}
                className="group relative rounded-xl overflow-hidden border border-stone-200 hover:border-amber-300 shadow-sm hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer"
                onClick={() => setSelectedImage(image)}
              >
                <img
                  src={image}
                  alt={`Project ${index + 1}`}
                  className="w-full h-48 md:h-56 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <div className="absolute bottom-3 left-3 right-3">
                    <p className="text-white text-xs font-medium">
                      Project {index + 1}
                    </p>
                    <p className="text-stone-300 text-xs">Click to view</p>
                  </div>
                </div>
                <div className="absolute top-2 right-2 w-7 h-7 bg-amber-500 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <i className="fa fa-search text-white text-xs"></i>
                </div>
              </div>
            ))}
          </div>
        </div>

        {selectedImage && (
          <div
            className="fixed inset-0 bg-stone-900/95 backdrop-blur-md z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <div className="relative max-w-5xl w-full">
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute -top-12 right-0 text-stone-400 text-3xl hover:text-amber-500 transition-colors"
              >
                <i className="fa fa-times"></i>
              </button>
              <img
                src={selectedImage}
                alt="Preview"
                className="w-full h-auto max-h-[85vh] object-contain rounded-2xl border-2 border-amber-500/30 shadow-2xl"
              />
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-stone-800/80 backdrop-blur-sm px-4 py-2 rounded-full">
                <p className="text-stone-300 text-sm">
                  Click anywhere to close
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
      <ContactUs />
    </>
  );
};

export default ClientFeedback;
