// import React, { useState } from "react";
// import Header from "../../Shared/Hearder";
// import Footer from "../../Shared/Footer";

// const ContactUs = () => {
//   const [formData, setFormData] = useState({
//     name: "",
//     phone: "",
//     email: "",
//     message: "",
//   });
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [submitStatus, setSubmitStatus] = useState(null);

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     setIsSubmitting(true);

//     setTimeout(() => {
//       setSubmitStatus("success");
//       setIsSubmitting(false);
//       setFormData({ name: "", phone: "", email: "", message: "" });
//       setTimeout(() => setSubmitStatus(null), 5000);
//     }, 1500);
//   };

//   return (
//     <>
//       <div className="bg-gradient-to-br from-[#0B1120] via-[#0A0F1A] to-[#06090F] min-h-screen py-20">
//         <div className="container mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="max-w-2xl mx-auto">
//             <div className="text-center mb-10">
//               <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#FFD700]/15 to-[#FFB800]/5 border border-[#FFD700]/30 rounded-full mb-4 backdrop-blur-sm">
//                 <span className="relative flex h-2 w-2">
//                   <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FFD700] opacity-75"></span>
//                   <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FFD700]"></span>
//                 </span>
//                 <span className="text-[#FFD700] text-sm font-semibold tracking-wide">
//                   Get In Touch
//                 </span>
//               </div>
//               <h1 className="text-4xl md:text-5xl font-bold">
//                 <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-300">
//                   Contact Us
//                 </span>
//               </h1>
//               <p className="text-gray-400 mt-4">
//                 Have a question? Fill out the form and we'll get back to you
//                 soon.
//               </p>
//             </div>

//             <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8">
//               <form onSubmit={handleSubmit} className="space-y-5">
//                 <div>
//                   <label className="block text-gray-400 text-sm mb-2">
//                     Your Name *
//                   </label>
//                   <input
//                     type="text"
//                     name="name"
//                     value={formData.name}
//                     onChange={handleChange}
//                     required
//                     className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[#FFD700]/50 transition-all"
//                     placeholder="Enter your name"
//                   />
//                 </div>

//                 <div>
//                   <label className="block text-gray-400 text-sm mb-2">
//                     Phone Number *
//                   </label>
//                   <input
//                     type="tel"
//                     name="phone"
//                     value={formData.phone}
//                     onChange={handleChange}
//                     required
//                     className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[#FFD700]/50 transition-all"
//                     placeholder="+91 12345 67890"
//                   />
//                 </div>

//                 <div>
//                   <label className="block text-gray-400 text-sm mb-2">
//                     Email Address *
//                   </label>
//                   <input
//                     type="email"
//                     name="email"
//                     value={formData.email}
//                     onChange={handleChange}
//                     required
//                     className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[#FFD700]/50 transition-all"
//                     placeholder="hello@example.com"
//                   />
//                 </div>

//                 <div>
//                   <label className="block text-gray-400 text-sm mb-2">
//                     Message *
//                   </label>
//                   <textarea
//                     name="message"
//                     value={formData.message}
//                     onChange={handleChange}
//                     required
//                     rows="5"
//                     className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[#FFD700]/50 transition-all resize-none"
//                     placeholder="Tell us about your project or question..."
//                   ></textarea>
//                 </div>

//                 <button
//                   type="submit"
//                   disabled={isSubmitting}
//                   className="w-full py-3 bg-gradient-to-r from-[#FFD700] to-[#FFB800] text-black font-semibold rounded-xl hover:scale-105 transition-all duration-300 hover:shadow-lg hover:shadow-[#FFD700]/30 disabled:opacity-50 disabled:cursor-not-allowed"
//                 >
//                   {isSubmitting ? (
//                     <span className="flex items-center justify-center gap-2">
//                       <i className="fa fa-spinner fa-spin"></i>
//                       Sending...
//                     </span>
//                   ) : (
//                     <span className="flex items-center justify-center gap-2">
//                       Send Message
//                       <i className="fa fa-paper-plane"></i>
//                     </span>
//                   )}
//                 </button>

//                 {submitStatus === "success" && (
//                   <div className="mt-4 p-3 bg-green-500/20 border border-green-500/50 rounded-xl text-green-400 text-sm text-center">
//                     <i className="fa fa-check-circle mr-2"></i>
//                     Message sent successfully! We'll get back to you soon.
//                   </div>
//                 )}
//               </form>
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default ContactUs;

import React, { useState } from "react";
import Header from "../../Shared/Hearder";
import Footer from "../../Shared/Footer";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setSubmitStatus("success");
      setIsSubmitting(false);
      setFormData({ name: "", phone: "", email: "", message: "" });
      setTimeout(() => setSubmitStatus(null), 5000);
    }, 1500);
  };

  return (
    <>
      <div className="bg-white min-h-screen py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-50 rounded-full mb-4">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
                </span>
                <span className="text-stone-600 text-sm font-medium tracking-wide">
                  Get In Touch
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl font-light tracking-tight">
                <span className="text-stone-800">Contact Us</span>
              </h1>
              <p className="text-stone-500 mt-4 font-light">
                Have a question? Fill out the form and we'll get back to you
                soon.
              </p>
            </div>

            <div className="bg-stone-50 border border-stone-200 rounded-2xl p-8 shadow-sm">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-stone-600 text-sm mb-2 font-medium">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white border border-stone-200 rounded-xl text-stone-800 placeholder-stone-400 focus:outline-none focus:border-amber-400 transition-all"
                    placeholder="Enter your name"
                  />
                </div>

                <div>
                  <label className="block text-stone-600 text-sm mb-2 font-medium">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white border border-stone-200 rounded-xl text-stone-800 placeholder-stone-400 focus:outline-none focus:border-amber-400 transition-all"
                    placeholder="+91 12345 67890"
                  />
                </div>

                <div>
                  <label className="block text-stone-600 text-sm mb-2 font-medium">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white border border-stone-200 rounded-xl text-stone-800 placeholder-stone-400 focus:outline-none focus:border-amber-400 transition-all"
                    placeholder="hello@example.com"
                  />
                </div>

                <div>
                  <label className="block text-stone-600 text-sm mb-2 font-medium">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="5"
                    className="w-full px-4 py-3 bg-white border border-stone-200 rounded-xl text-stone-800 placeholder-stone-400 focus:outline-none focus:border-amber-400 transition-all resize-none"
                    placeholder="Tell us about your project or question..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 bg-stone-800 text-white font-medium rounded-xl hover:bg-amber-600 transition-all duration-300 hover:shadow-lg hover:shadow-amber-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <span className="flex items-center justify-center gap-2">
                      <i className="fa fa-spinner fa-spin"></i>
                      Sending...
                    </span>
                  ) : (
                    <span className="flex items-center justify-center gap-2">
                      Send Message
                      <i className="fa fa-paper-plane"></i>
                    </span>
                  )}
                </button>

                {submitStatus === "success" && (
                  <div className="mt-4 p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-700 text-sm text-center">
                    <i className="fa fa-check-circle mr-2"></i>
                    Message sent successfully! We'll get back to you soon.
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ContactUs;
