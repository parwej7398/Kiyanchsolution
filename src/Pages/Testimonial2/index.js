// import React, { useState, useEffect } from "react";
// import img1 from "../../Assets/WhatsApp Image 2026-04-30 at 4.41.47 PM (1).jpeg";
// import img2 from "../../Assets/WhatsApp Image 2026-04-30 at 4.41.47 PM (2).jpeg";
// import img3 from "../../Assets/WhatsApp Image 2026-04-30 at 4.41.47 PM.jpeg";
// import img4 from "../../Assets/WhatsApp Image 2026-04-30 at 4.41.48 PM (1).jpeg";
// import img5 from "../../Assets/WhatsApp Image 2026-04-30 at 4.41.48 PM (2).jpeg";
// import img6 from "../../Assets/WhatsApp Image 2026-04-30 at 4.41.48 PM.jpeg";
// import img7 from "../../Assets/WhatsApp Image 2026-04-30 at 4.41.49 PM (1).jpeg";
// import img8 from "../../Assets/WhatsApp Image 2026-04-30 at 4.41.49 PM (2).jpeg";
// import img9 from "../../Assets/WhatsApp Image 2026-04-30 at 4.41.49 PM.jpeg";
// import img10 from "../../Assets/WhatsApp Image 2026-04-30 at 4.41.50 PM (1).jpeg";
// import img11 from "../../Assets/WhatsApp Image 2026-04-30 at 4.41.50 PM (2).jpeg";
// import img12 from "../../Assets/WhatsApp Image 2026-04-30 at 4.41.50 PM.jpeg";
// import img13 from "../../Assets/WhatsApp Image 2026-04-30 at 4.41.51 PM (1).jpeg";
// import img14 from "../../Assets/WhatsApp Image 2026-04-30 at 4.41.51 PM.jpeg";
// import img15 from "../../Assets/WhatsApp Image 2026-04-30 at 4.41.52 PM.jpeg";
// import img16 from "../../Assets/WhatsApp Image 2026-04-30 at 4.41.53 PM (1).jpeg";
// import img17 from "../../Assets/WhatsApp Image 2026-04-30 at 4.41.53 PM (2).jpeg";
// import img18 from "../../Assets/WhatsApp Image 2026-04-30 at 4.41.53 PM.jpeg";

// const Testimonial2 = () => {
//   const [currentIndex, setCurrentIndex] = useState(0);
//   const [selectedImage, setSelectedImage] = useState(null);
//   const [isAutoPlaying, setIsAutoPlaying] = useState(true);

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
//   ];

//   const totalImages = images.length;

//   useEffect(() => {
//     let interval;
//     if (isAutoPlaying) {
//       interval = setInterval(() => {
//         setCurrentIndex((prevIndex) => (prevIndex + 1) % totalImages);
//       }, 3000);
//     }
//     return () => clearInterval(interval);
//   }, [isAutoPlaying, totalImages]);

//   const goToPrevious = () => {
//     setIsAutoPlaying(false);
//     setCurrentIndex((prevIndex) => (prevIndex - 1 + totalImages) % totalImages);
//     setTimeout(() => setIsAutoPlaying(true), 5000);
//   };

//   const goToNext = () => {
//     setIsAutoPlaying(false);
//     setCurrentIndex((prevIndex) => (prevIndex + 1) % totalImages);
//     setTimeout(() => setIsAutoPlaying(true), 5000);
//   };

//   const goToSlide = (index) => {
//     setIsAutoPlaying(false);
//     setCurrentIndex(index);
//     setTimeout(() => setIsAutoPlaying(true), 5000);
//   };

//   return (
//     <div className="bg-gradient-to-br from-[#0B1120] via-[#0A0F1A] to-[#06090F] min-h-screen py-16">
//       <div className="text-center mb-12">
//         <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#FFD700]/15 to-[#FFB800]/5 border border-[#FFD700]/30 rounded-full mb-4 backdrop-blur-sm">
//           <span className="relative flex h-2 w-2">
//             <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FFD700] opacity-75"></span>
//             <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FFD700]"></span>
//           </span>
//           <span className="text-[#FFD700] text-sm font-semibold tracking-wide">
//             Our Testimonial
//           </span>
//         </div>
//         <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold">
//           <br />
//           <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFD700] to-[#FFB800]">
//             Testimonial
//           </span>
//         </h1>
//       </div>

//       <section className="py-6">
//         <div className="container mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl overflow-hidden">
//             <div
//               className="relative cursor-pointer group"
//               onClick={() => setSelectedImage(images[currentIndex])}
//             >
//               <img
//                 src={images[currentIndex]}
//                 alt={`Testimonial ${currentIndex + 1}`}
//                 className="w-full h-[500px] md:h-[600px] lg:h-[650px] object-contain bg-black/30"
//               />

//               <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300">
//                 <div className="absolute bottom-6 left-0 right-0 text-center">
//                   <p className="text-white text-lg font-semibold">
//                     Project {currentIndex + 1} of {totalImages}
//                   </p>
//                   <p className="text-gray-300 text-sm">
//                     Click to view full size
//                   </p>
//                 </div>
//               </div>

//               <div className="absolute top-4 right-4 w-10 h-10 bg-[#FFD700]/90 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
//                 <i className="fa fa-search text-black text-base"></i>
//               </div>
//             </div>

//             <button
//               onClick={goToPrevious}
//               className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/50 backdrop-blur-sm border border-white/20 text-[#FFD700] hover:bg-[#FFD700] hover:text-black transition-all duration-300 flex items-center justify-center z-10"
//             >
//               <i className="fa fa-chevron-left text-xl"></i>
//             </button>
//             <button
//               onClick={goToNext}
//               className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/50 backdrop-blur-sm border border-white/20 text-[#FFD700] hover:bg-[#FFD700] hover:text-black transition-all duration-300 flex items-center justify-center z-10"
//             >
//               <i className="fa fa-chevron-right text-xl"></i>
//             </button>

//             <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1 z-10">
//               <div className="w-2 h-2 rounded-full bg-[#FFD700] animate-pulse"></div>
//               <span className="text-gray-400 text-xs ml-1">Auto-sliding</span>
//             </div>
//           </div>

//           <div className="mt-8">
//             <div className="flex justify-center gap-3 flex-wrap">
//               {images.map((_, index) => (
//                 <button
//                   key={index}
//                   onClick={() => goToSlide(index)}
//                   className={`transition-all duration-300 rounded-full ${
//                     currentIndex === index
//                       ? "w-10 h-2 bg-[#FFD700]"
//                       : "w-2 h-2 bg-white/30 hover:bg-white/50"
//                   }`}
//                 />
//               ))}
//             </div>
//             <div className="text-center mt-4">
//               <span className="text-gray-500 text-sm">
//                 {currentIndex + 1} / {totalImages}
//               </span>
//             </div>
//           </div>

//           <div className="flex justify-center mt-6 gap-2">
//             <div className="flex gap-1">
//               <div className="w-2 h-2 rounded-full bg-[#FFD700]"></div>
//               <div className="w-2 h-2 rounded-full bg-white/20"></div>
//               <div className="w-2 h-2 rounded-full bg-white/20"></div>
//             </div>
//             <span className="text-gray-500 text-sm ml-2">
//               ← Auto-sliding every 3 seconds →
//             </span>
//           </div>
//         </div>
//       </section>

//       {selectedImage && (
//         <div
//           className="fixed inset-0 bg-black/95 backdrop-blur-md z-50 flex items-center justify-center p-4 animate-fadeIn"
//           onClick={() => setSelectedImage(null)}
//         >
//           <div className="relative max-w-6xl w-full">
//             <button
//               onClick={() => setSelectedImage(null)}
//               className="absolute -top-14 right-0 text-white text-3xl hover:text-[#FFD700] transition-colors"
//             >
//               <i className="fa fa-times"></i>
//             </button>
//             <img
//               src={selectedImage}
//               alt="Preview"
//               className="w-full h-auto max-h-[85vh] object-contain rounded-2xl border-2 border-[#FFD700]/30"
//             />
//             <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/60 backdrop-blur-sm px-4 py-2 rounded-full">
//               <p className="text-white text-sm">Click anywhere to close</p>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Testimonial2;

import React, { useState, useEffect } from "react";
import img1 from "../../Assets/WhatsApp Image 2026-04-30 at 4.41.47 PM (1).jpeg";
import img2 from "../../Assets/WhatsApp Image 2026-04-30 at 4.41.47 PM (2).jpeg";
import img3 from "../../Assets/WhatsApp Image 2026-04-30 at 4.41.47 PM.jpeg";
import img4 from "../../Assets/WhatsApp Image 2026-04-30 at 4.41.48 PM (1).jpeg";
import img5 from "../../Assets/WhatsApp Image 2026-04-30 at 4.41.48 PM (2).jpeg";
import img6 from "../../Assets/WhatsApp Image 2026-04-30 at 4.41.48 PM.jpeg";
import img7 from "../../Assets/WhatsApp Image 2026-04-30 at 4.41.49 PM (1).jpeg";
import img8 from "../../Assets/WhatsApp Image 2026-04-30 at 4.41.49 PM (2).jpeg";
import img9 from "../../Assets/WhatsApp Image 2026-04-30 at 4.41.49 PM.jpeg";
import img10 from "../../Assets/WhatsApp Image 2026-04-30 at 4.41.50 PM (1).jpeg";
import img11 from "../../Assets/WhatsApp Image 2026-04-30 at 4.41.50 PM (2).jpeg";
import img12 from "../../Assets/WhatsApp Image 2026-04-30 at 4.41.50 PM.jpeg";
import img13 from "../../Assets/WhatsApp Image 2026-04-30 at 4.41.51 PM (1).jpeg";
import img14 from "../../Assets/WhatsApp Image 2026-04-30 at 4.41.51 PM.jpeg";
import img15 from "../../Assets/WhatsApp Image 2026-04-30 at 4.41.52 PM.jpeg";
import img16 from "../../Assets/WhatsApp Image 2026-04-30 at 4.41.53 PM (1).jpeg";
import img17 from "../../Assets/WhatsApp Image 2026-04-30 at 4.41.53 PM (2).jpeg";
import img18 from "../../Assets/WhatsApp Image 2026-04-30 at 4.41.53 PM.jpeg";

const Testimonial2 = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedImage, setSelectedImage] = useState(null);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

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
  ];

  const totalImages = images.length;

  useEffect(() => {
    let interval;
    if (isAutoPlaying) {
      interval = setInterval(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % totalImages);
      }, 3000);
    }
    return () => clearInterval(interval);
  }, [isAutoPlaying, totalImages]);

  const goToPrevious = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prevIndex) => (prevIndex - 1 + totalImages) % totalImages);
    setTimeout(() => setIsAutoPlaying(true), 5000);
  };

  const goToNext = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prevIndex) => (prevIndex + 1) % totalImages);
    setTimeout(() => setIsAutoPlaying(true), 5000);
  };

  const goToSlide = (index) => {
    setIsAutoPlaying(false);
    setCurrentIndex(index);
    setTimeout(() => setIsAutoPlaying(true), 5000);
  };

  return (
    <div className="bg-white min-h-screen py-16">
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-50 rounded-full mb-4">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
          </span>
          <span className="text-stone-600 text-sm font-medium tracking-wide">
            Our Testimonial
          </span>
        </div>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tight">
          <br />
          <span className="text-stone-900 font-semibold">Testimonial</span>
        </h1>
      </div>

      <section className="py-6">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative bg-stone-50 border border-stone-200 rounded-3xl overflow-hidden shadow-lg">
            <div
              className="relative cursor-pointer group flex items-center justify-center min-h-[400px] md:min-h-[500px] lg:min-h-[600px]"
              onClick={() => setSelectedImage(images[currentIndex])}
            >
              <img
                src={images[currentIndex]}
                alt={`Testimonial ${currentIndex + 1}`}
                className="w-full h-full max-h-[600px] object-contain bg-stone-100"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-stone-900/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300">
                <div className="absolute bottom-6 left-0 right-0 text-center">
                  <p className="text-white text-lg font-medium">
                    Project {currentIndex + 1} of {totalImages}
                  </p>
                  <p className="text-stone-200 text-sm">
                    Click to view full size
                  </p>
                </div>
              </div>

              <div className="absolute top-4 right-4 w-10 h-10 bg-stone-800/80 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                <i className="fa fa-search text-white text-base"></i>
              </div>
            </div>

            <button
              onClick={goToPrevious}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/80 backdrop-blur-sm border border-stone-200 text-stone-600 hover:bg-stone-800 hover:text-white transition-all duration-300 flex items-center justify-center z-10 shadow-md"
            >
              <i className="fa fa-chevron-left text-xl"></i>
            </button>
            <button
              onClick={goToNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/80 backdrop-blur-sm border border-stone-200 text-stone-600 hover:bg-stone-800 hover:text-white transition-all duration-300 flex items-center justify-center z-10 shadow-md"
            >
              <i className="fa fa-chevron-right text-xl"></i>
            </button>

            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1 z-10">
              <div className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></div>
              <span className="text-stone-500 text-xs ml-1">Auto-sliding</span>
            </div>
          </div>

          <div className="mt-8">
            <div className="flex justify-center gap-3 flex-wrap">
              {images.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`transition-all duration-300 rounded-full ${
                    currentIndex === index
                      ? "w-10 h-2 bg-stone-800"
                      : "w-2 h-2 bg-stone-300 hover:bg-stone-400"
                  }`}
                />
              ))}
            </div>
            <div className="text-center mt-4">
              <span className="text-stone-500 text-sm">
                {currentIndex + 1} / {totalImages}
              </span>
            </div>
          </div>

          <div className="flex justify-center mt-6 gap-2">
            <div className="flex gap-1">
              <div className="w-2 h-2 rounded-full bg-stone-800"></div>
              <div className="w-2 h-2 rounded-full bg-stone-300"></div>
              <div className="w-2 h-2 rounded-full bg-stone-300"></div>
            </div>
            <span className="text-stone-500 text-sm ml-2">
              ← Auto-sliding every 3 seconds →
            </span>
          </div>
        </div>
      </section>

      {selectedImage && (
        <div
          className="fixed inset-0 bg-stone-900/95 backdrop-blur-md z-50 flex items-center justify-center p-4 animate-fadeIn"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-6xl w-full">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-14 right-0 text-stone-400 text-3xl hover:text-amber-500 transition-colors"
            >
              <i className="fa fa-times"></i>
            </button>
            <img
              src={selectedImage}
              alt="Preview"
              className="w-full h-auto max-h-[85vh] object-contain rounded-2xl border-2 border-amber-500/30 shadow-2xl"
            />
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-stone-800/80 backdrop-blur-sm px-4 py-2 rounded-full">
              <p className="text-stone-300 text-sm">Click anywhere to close</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Testimonial2;
