// import React, { useState } from "react";

// const Contact = () => {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     subject: "",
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
//       setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
//       setTimeout(() => setSubmitStatus(null), 5000);
//     }, 1500);
//   };

//   const contactInfo = [
//     {
//       icon: "fa-map-marker",
//       title: "Visit Us",
//       details:
//         "Sector -1, Near Ambedkar Chowk, Ballabgarh, Faridabad, Haryana - 121004",
//     },
//     {
//       icon: "fa-phone",
//       title: "Call Us",
//       details: [
//         "Sales Manager: +91 90541 20932",
//         "Founder & CEO (Sampa Mandal): +91 98217 24252",
//       ],
//     },
//     {
//       icon: "fa-envelope",
//       title: "Email Us",
//       details: "kiyanchsolutions@gmail.com",
//       secondary: "support@kiyanchsolutions.in",
//     },
//     {
//       icon: "fa-globe",
//       title: "Visit Website",
//       details: "www.kiyanchsolutions.in",
//     },
//   ];

//   return (
//     <>
//       <div className="bg-gradient-to-br from-[#0B1120] via-[#0A0F1A] to-[#06090F] min-h-screen">
//         <section className="relative py-20 overflow-hidden">
//           <div className="absolute inset-0 opacity-30">
//             <div className="absolute top-20 left-10 w-96 h-96 bg-gradient-to-r from-[#FFD700]/20 to-[#FFB800]/5 rounded-full blur-3xl animate-pulse"></div>
//             <div className="absolute bottom-20 right-10 w-80 h-80 bg-gradient-to-l from-[#FFD700]/15 to-transparent rounded-full blur-3xl animate-pulse delay-1000"></div>
//             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#FFD700]/5 rounded-full blur-3xl"></div>
//           </div>

//           <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
//             <div className="text-center">
//               <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#FFD700]/15 to-[#FFB800]/5 border border-[#FFD700]/30 rounded-full mb-6 backdrop-blur-sm">
//                 <span className="relative flex h-2 w-2">
//                   <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FFD700] opacity-75"></span>
//                   <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FFD700]"></span>
//                 </span>
//                 <span className="text-[#FFD700] text-sm font-semibold tracking-wide">
//                   Get In Touch
//                 </span>
//               </div>
//               <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
//                 <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-300">
//                   Contact Us
//                 </span>
//               </h1>
//               <p className="text-gray-400 text-lg max-w-2xl mx-auto">
//                 Have a question or want to work with us? We'd love to hear from
//                 you.
//               </p>
//             </div>
//           </div>
//         </section>

//         <section className="py-12">
//           <div className="container mx-auto px-4 sm:px-6 lg:px-8">
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//               {contactInfo.map((info, index) => (
//                 <div
//                   key={index}
//                   className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:border-[#FFD700]/50 transition-all duration-300 hover:scale-105 hover:shadow-xl"
//                 >
//                   <div className="w-14 h-14 bg-gradient-to-r from-[#FFD700]/20 to-[#FFB800]/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-gradient-to-r group-hover:from-[#FFD700] group-hover:to-[#FFB800] transition-all duration-300">
//                     <i
//                       className={`fa ${info.icon} text-[#FFD700] text-2xl group-hover:text-black transition-all duration-300`}
//                     ></i>
//                   </div>
//                   <h3 className="text-white text-xl font-semibold mb-3 group-hover:text-[#FFD700] transition-colors">
//                     {info.title}
//                   </h3>
//                   {Array.isArray(info.details) ? (
//                     info.details.map((detail, idx) => (
//                       <p
//                         key={idx}
//                         className="text-gray-400 text-sm mb-1 group-hover:text-gray-300"
//                       >
//                         {detail}
//                       </p>
//                     ))
//                   ) : (
//                     <p className="text-gray-400 text-sm group-hover:text-gray-300">
//                       {info.details}
//                     </p>
//                   )}
//                   {info.secondary && (
//                     <p className="text-gray-500 text-xs mt-1">
//                       {info.secondary}
//                     </p>
//                   )}
//                 </div>
//               ))}
//             </div>
//           </div>
//         </section>

//         <section className="py-12">
//           <div className="container mx-auto px-4 sm:px-6 lg:px-8">
//             <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
//               <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8">
//                 <div className="mb-6">
//                   <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#FFD700]/10 border border-[#FFD700]/30 rounded-full mb-4">
//                     <span className="text-[#FFD700] text-xs font-semibold">
//                       Send Message
//                     </span>
//                   </div>
//                   <h3 className="text-2xl font-bold text-white">Let's Talk</h3>
//                   <p className="text-gray-400 text-sm mt-1">
//                     Fill out the form and we'll get back to you soon.
//                   </p>
//                 </div>

//                 <form onSubmit={handleSubmit} className="space-y-5">
//                   <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
//                     <div>
//                       <label className="block text-gray-400 text-sm mb-2">
//                         Your Name *
//                       </label>
//                       <input
//                         type="text"
//                         name="name"
//                         value={formData.name}
//                         onChange={handleChange}
//                         required
//                         className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[#FFD700]/50 transition-all"
//                         placeholder="John Doe"
//                       />
//                     </div>
//                     <div>
//                       <label className="block text-gray-400 text-sm mb-2">
//                         Email Address *
//                       </label>
//                       <input
//                         type="email"
//                         name="email"
//                         value={formData.email}
//                         onChange={handleChange}
//                         required
//                         className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[#FFD700]/50 transition-all"
//                         placeholder="hello@example.com"
//                       />
//                     </div>
//                   </div>

//                   <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
//                     <div>
//                       <label className="block text-gray-400 text-sm mb-2">
//                         Phone Number
//                       </label>
//                       <input
//                         type="tel"
//                         name="phone"
//                         value={formData.phone}
//                         onChange={handleChange}
//                         className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[#FFD700]/50 transition-all"
//                         placeholder="+91 12345 67890"
//                       />
//                     </div>
//                     <div>
//                       <label className="block text-gray-400 text-sm mb-2">
//                         Subject *
//                       </label>
//                       <input
//                         type="text"
//                         name="subject"
//                         value={formData.subject}
//                         onChange={handleChange}
//                         required
//                         className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[#FFD700]/50 transition-all"
//                         placeholder="How can we help?"
//                       />
//                     </div>
//                   </div>

//                   <div>
//                     <label className="block text-gray-400 text-sm mb-2">
//                       Message *
//                     </label>
//                     <textarea
//                       name="message"
//                       value={formData.message}
//                       onChange={handleChange}
//                       required
//                       rows="5"
//                       className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[#FFD700]/50 transition-all resize-none"
//                       placeholder="Tell us about your project..."
//                     ></textarea>
//                   </div>

//                   <button
//                     type="submit"
//                     disabled={isSubmitting}
//                     className="w-full py-3 bg-gradient-to-r from-[#FFD700] to-[#FFB800] text-black font-semibold rounded-xl hover:scale-105 transition-all duration-300 hover:shadow-lg hover:shadow-[#FFD700]/30 disabled:opacity-50 disabled:cursor-not-allowed"
//                   >
//                     {isSubmitting ? (
//                       <span className="flex items-center justify-center gap-2">
//                         <i className="fa fa-spinner fa-spin"></i>
//                         Sending...
//                       </span>
//                     ) : (
//                       <span className="flex items-center justify-center gap-2">
//                         Send Message
//                         <i className="fa fa-paper-plane"></i>
//                       </span>
//                     )}
//                   </button>

//                   {submitStatus === "success" && (
//                     <div className="mt-4 p-3 bg-green-500/20 border border-green-500/50 rounded-xl text-green-400 text-sm text-center">
//                       <i className="fa fa-check-circle mr-2"></i>
//                       Message sent successfully! We'll get back to you soon.
//                     </div>
//                   )}
//                 </form>
//               </div>

//               <div className="bg-gradient-to-r from-[#FFD700]/10 to-[#FFB800]/5 backdrop-blur-sm border border-[#FFD700]/30 rounded-2xl p-8 text-center flex flex-col items-center justify-center">
//                 <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#FFD700]/20 to-transparent flex items-center justify-center mb-5 border-2 border-[#FFD700]/30">
//                   <i className="fa fa-user-circle text-[#FFD700] text-5xl"></i>
//                 </div>
//                 <h3 className="text-white text-2xl font-bold mb-1">
//                   Sampa Mandal
//                 </h3>
//                 <p className="text-[#FFD700] text-base mb-4">Founder & CEO</p>
//                 <div className="space-y-3 w-full">
//                   <p className="text-gray-300 text-sm flex items-center justify-center gap-2">
//                     <i className="fa fa-phone text-[#FFD700] w-5"></i>
//                     <a
//                       href="tel:+919821724252"
//                       className="hover:text-[#FFD700] transition-colors"
//                     >
//                       +91 98217 24252
//                     </a>
//                   </p>
//                   <p className="text-gray-300 text-sm flex items-center justify-center gap-2">
//                     <i className="fa fa-envelope text-[#FFD700] w-5"></i>
//                     <a
//                       href="mailto:kiyanchsolutions@gmail.com"
//                       className="hover:text-[#FFD700] transition-colors"
//                     >
//                       kiyanchsolutions@gmail.com
//                     </a>
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </section>

//         <section className="py-20">
//           <div className="container mx-auto px-4 sm:px-6 lg:px-8">
//             <div className="bg-gradient-to-r from-[#FFD700]/10 to-[#FFB800]/5 backdrop-blur-sm border border-[#FFD700]/30 rounded-3xl p-12 text-center">
//               <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
//                 Let's Work Together
//               </h2>
//               <p className="text-gray-400 max-w-2xl mx-auto mb-8">
//                 Whether you have a project in mind or just want to say hello,
//                 we'd love to hear from you.
//               </p>
//               <div className="flex flex-col sm:flex-row gap-4 justify-center">
//                 <a
//                   href="tel:+919054120932"
//                   className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-[#FFD700] to-[#FFB800] text-black font-semibold rounded-full hover:scale-105 transition-all duration-300 hover:shadow-lg hover:shadow-[#FFD700]/30"
//                 >
//                   <i className="fa fa-phone"></i>
//                   Call Sales Manager
//                 </a>
//                 <a
//                   href="mailto:kiyanchsolutions@gmail.com"
//                   className="inline-flex items-center gap-2 px-8 py-3 border-2 border-[#FFD700]/50 text-[#FFD700] font-semibold rounded-full hover:bg-[#FFD700] hover:text-black transition-all duration-300"
//                 >
//                   <i className="fa fa-envelope"></i>
//                   Email Us
//                 </a>
//               </div>
//             </div>
//           </div>
//         </section>
//       </div>
//     </>
//   );
// };

// export default Contact;

import React, { useState } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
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
      setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
      setTimeout(() => setSubmitStatus(null), 5000);
    }, 1500);
  };

  const contactInfo = [
    {
      icon: "fa-map-marker",
      title: "Visit Us",
      details:
        "Sector -1, Near Ambedkar Chowk, Ballabgarh, Faridabad, Haryana - 121004",
    },
    {
      icon: "fa-phone",
      title: "Call Us",
      details: [
        "Sales Manager: +91 90541 20932",
        "Founder & CEO (Sampa Mandal): +91 98217 24252",
      ],
    },
    {
      icon: "fa-envelope",
      title: "Email Us",
      details: "kiyanchsolutions@gmail.com",
      secondary: "support@kiyanchsolutions.in",
    },
    {
      icon: "fa-globe",
      title: "Visit Website",
      details: "www.kiyanchsolutions.in",
    },
  ];

  return (
    <>
      <div className="bg-white min-h-screen">
        <section className="relative py-20 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-stone-50 via-white to-gray-50"></div>
          <div className="absolute top-20 left-10 w-96 h-96 bg-amber-100 rounded-full blur-3xl opacity-40"></div>
          <div className="absolute bottom-20 right-10 w-80 h-80 bg-stone-100 rounded-full blur-3xl opacity-50"></div>

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-50 rounded-full mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
                </span>
                <span className="text-stone-600 text-sm font-medium tracking-wide">
                  Get In Touch
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tight mb-6">
                <span className="text-stone-800">Contact Us</span>
              </h1>
              <p className="text-stone-500 text-lg max-w-2xl mx-auto font-light">
                Have a question or want to work with us? We'd love to hear from
                you.
              </p>
            </div>
          </div>
        </section>

        <section className="py-12">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {contactInfo.map((info, index) => (
                <div
                  key={index}
                  className="group bg-stone-50 border border-stone-200 rounded-2xl p-6 hover:border-amber-300 hover:shadow-lg transition-all duration-300 hover:scale-105"
                >
                  <div className="w-14 h-14 bg-stone-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-amber-100 transition-all duration-300">
                    <i
                      className={`fa ${info.icon} text-stone-600 text-2xl group-hover:text-amber-600 transition-all duration-300`}
                    ></i>
                  </div>
                  <h3 className="text-stone-800 text-xl font-medium mb-3 group-hover:text-amber-600 transition-colors">
                    {info.title}
                  </h3>
                  {Array.isArray(info.details) ? (
                    info.details.map((detail, idx) => (
                      <p
                        key={idx}
                        className="text-stone-500 text-sm mb-1 group-hover:text-stone-600"
                      >
                        {detail}
                      </p>
                    ))
                  ) : (
                    <p className="text-stone-500 text-sm group-hover:text-stone-600">
                      {info.details}
                    </p>
                  )}
                  {info.secondary && (
                    <p className="text-stone-400 text-xs mt-1">
                      {info.secondary}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-stone-50 border border-stone-200 rounded-2xl p-8">
                <div className="mb-6">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-50 border border-amber-200 rounded-full mb-4">
                    <span className="text-amber-700 text-xs font-medium">
                      Send Message
                    </span>
                  </div>
                  <h3 className="text-2xl font-medium text-stone-800">
                    Let's Talk
                  </h3>
                  <p className="text-stone-500 text-sm mt-1 font-light">
                    Fill out the form and we'll get back to you soon.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-stone-600 text-sm mb-2">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-white border border-stone-200 rounded-xl text-stone-800 placeholder-stone-400 focus:outline-none focus:border-amber-400 transition-all"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label className="block text-stone-600 text-sm mb-2">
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
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-stone-600 text-sm mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-white border border-stone-200 rounded-xl text-stone-800 placeholder-stone-400 focus:outline-none focus:border-amber-400 transition-all"
                        placeholder="+91 12345 67890"
                      />
                    </div>
                    <div>
                      <label className="block text-stone-600 text-sm mb-2">
                        Subject *
                      </label>
                      <input
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-white border border-stone-200 rounded-xl text-stone-800 placeholder-stone-400 focus:outline-none focus:border-amber-400 transition-all"
                        placeholder="How can we help?"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-stone-600 text-sm mb-2">
                      Message *
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows="5"
                      className="w-full px-4 py-3 bg-white border border-stone-200 rounded-xl text-stone-800 placeholder-stone-400 focus:outline-none focus:border-amber-400 transition-all resize-none"
                      placeholder="Tell us about your project..."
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

              <div className="bg-stone-800 rounded-2xl p-8 text-center flex flex-col items-center justify-center shadow-xl">
                <div className="w-24 h-24 rounded-full bg-stone-700 flex items-center justify-center mb-5 border-2 border-amber-500">
                  <i className="fa fa-user-circle text-amber-500 text-5xl"></i>
                </div>
                <h3 className="text-white text-2xl font-medium mb-1">
                  Sampa Mandal
                </h3>
                <p className="text-amber-500 text-base mb-4 font-medium">
                  Founder & CEO
                </p>
                <div className="space-y-4 w-full">
                  <p className="text-stone-300 text-sm flex items-center justify-center gap-3">
                    <i className="fa fa-phone text-amber-500 w-5"></i>
                    <a
                      href="tel:+919821724252"
                      className="hover:text-amber-400 transition-colors"
                    >
                      +91 98217 24252
                    </a>
                  </p>
                  <p className="text-stone-300 text-sm flex items-center justify-center gap-3">
                    <i className="fa fa-envelope text-amber-500 w-5"></i>
                    <a
                      href="mailto:kiyanchsolutions@gmail.com"
                      className="hover:text-amber-400 transition-colors"
                    >
                      kiyanchsolutions@gmail.com
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-stone-800 rounded-3xl p-12 text-center shadow-xl">
              <h2 className="text-3xl md:text-4xl font-light text-white mb-4">
                Let's Work Together
              </h2>
              <p className="text-stone-300 max-w-2xl mx-auto mb-8 font-light">
                Whether you have a project in mind or just want to say hello,
                we'd love to hear from you.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="tel:+919054120932"
                  className="inline-flex items-center gap-2 px-8 py-3 bg-amber-500 text-white font-medium rounded-full hover:bg-amber-600 transition-all duration-300 hover:shadow-lg hover:shadow-amber-200"
                >
                  <i className="fa fa-phone"></i>
                  Call Sales Manager
                </a>
                <a
                  href="mailto:kiyanchsolutions@gmail.com"
                  className="inline-flex items-center gap-2 px-8 py-3 border-2 border-amber-500 text-amber-500 font-medium rounded-full hover:bg-amber-500 hover:text-white transition-all duration-300"
                >
                  <i className="fa fa-envelope"></i>
                  Email Us
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Contact;
