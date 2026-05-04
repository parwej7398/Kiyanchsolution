import React, { useEffect, useState, useRef } from "react";
import ContactUs from "../ContactUs";

const OurServices = () => {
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

  const services = [
    {
      icon: "fa-bullhorn",
      title: "Digital Marketing",
      desc: "Strategic SEO, social media mastery, PPC campaigns, and compelling content that drives real results.",
      stats: "150+ Projects",
      color: "from-orange-500 to-red-500",
    },
    {
      icon: "fa-video-camera",
      title: "Video Production",
      desc: "Cinematic storytelling through professional video production and strategic promotion across platforms.",
      stats: "85+ Campaigns",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: "fa-film",
      title: "Commercial Photography",
      desc: "Stunning visual narratives for brands, products, and events with professional-grade photography.",
      stats: "200+ Shoots",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: "fa-microphone",
      title: "Podcast Production",
      desc: "End-to-end podcast solutions from concept to distribution, making your voice heard globally.",
      stats: "45+ Shows",
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: "fa-laptop-code",
      title: "Web Development",
      desc: "Custom, responsive websites and e-commerce solutions built with cutting-edge technologies.",
      stats: "120+ Websites",
      color: "from-indigo-500 to-blue-500",
    },
    {
      icon: "fa-mobile",
      title: "App Development",
      desc: "Native and cross-platform mobile applications with seamless user experiences and robust backend.",
      stats: "65+ Apps",
      color: "from-rose-500 to-pink-500",
    },
    {
      icon: "fa-apple",
      title: "iOS & Android Apps",
      desc: "Premium mobile solutions for both platforms with modern UI/UX and high-performance code.",
      stats: "40+ Mobile Apps",
      color: "from-slate-600 to-slate-800",
    },
    {
      icon: "fa-briefcase",
      title: "Internship Program",
      desc: "6 months intensive training with ₹1,500 fee and ₹6,000 monthly stipend. Hands-on experience.",
      stats: "500+ Interns",
      color: "from-amber-500 to-orange-500",
    },
    {
      icon: "fa-graduation-cap",
      title: "DM Certification",
      desc: "3 months comprehensive digital marketing course with ₹8,000 fee and placement assistance.",
      stats: "300+ Graduates",
      color: "from-teal-500 to-cyan-500",
    },
  ];

  return (
    <>
      <div ref={sectionRef} className="relative py-28 overflow-hidden bg-white">
        <div className="absolute inset-0 bg-gradient-to-br from-stone-50 via-white to-gray-50"></div>
        <div className="absolute top-20 left-10 w-80 h-80 bg-amber-100 rounded-full blur-3xl opacity-30"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-stone-100 rounded-full blur-3xl opacity-40"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-amber-50 rounded-full blur-3xl opacity-30"></div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div
            className="text-center mb-16"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(30px)",
              transition: "all 0.8s cubic-bezier(0.4, 0, 0.2, 1)",
            }}
          >
            <div className="inline-flex items-center gap-3 px-6 py-2.5 bg-amber-50 rounded-full mb-6 shadow-sm">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500"></span>
              </span>
              <span className="text-stone-600 text-sm font-medium tracking-wide uppercase">
                What We Offer
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tight mb-4">
              <span className="text-stone-800">Our</span>
              <span className="text-stone-900 font-semibold ml-4">
                Premium Services
              </span>
            </h2>

            <div className="w-24 h-0.5 bg-gradient-to-r from-amber-400 to-transparent mx-auto mb-6"></div>

            <p className="text-stone-500 text-lg max-w-2xl mx-auto font-light">
              Delivering excellence through innovative solutions tailored to
              your business needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="group relative bg-white border border-stone-200 rounded-2xl overflow-hidden transition-all duration-500 hover:scale-105 hover:border-amber-300 hover:shadow-2xl cursor-pointer"
                style={{
                  opacity: visible ? 1 : 0,
                  transform: visible ? "translateY(0)" : "translateY(40px)",
                  transition: `all 0.7s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.05}s`,
                }}
              >
                <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-amber-50 to-transparent rounded-full blur-2xl group-hover:scale-150 transition-all duration-700"></div>

                <div className="p-8 relative z-10">
                  <div
                    className={`w-16 h-16 bg-gradient-to-br ${service.color} rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:shadow-xl transition-all duration-500 group-hover:scale-110`}
                  >
                    <i
                      className={`fa ${service.icon} text-3xl text-white transition-all duration-500`}
                    ></i>
                  </div>

                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-stone-800 text-xl font-semibold group-hover:text-amber-600 transition-colors duration-300">
                      {service.title}
                    </h3>
                    <span className="text-xs font-medium text-amber-600 bg-amber-50 px-3 py-1 rounded-full group-hover:bg-amber-100 transition-all duration-300">
                      {service.stats}
                    </span>
                  </div>

                  <p className="text-stone-500 text-sm leading-relaxed mb-6 group-hover:text-stone-700 transition-colors duration-300">
                    {service.desc}
                  </p>

                  <div className="flex items-center justify-between pt-4 border-t border-stone-100">
                    <span className="text-amber-600 text-sm font-medium opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-[-10px] group-hover:translate-x-0 flex items-center gap-1">
                      Learn More
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </span>
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <svg
                          key={i}
                          className="w-4 h-4 text-amber-400 fill-current"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r from-amber-500 to-orange-500 group-hover:w-full transition-all duration-700"></div>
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
            <button className="group relative overflow-hidden px-10 py-4 bg-gradient-to-r from-stone-800 to-stone-900 text-white font-medium rounded-full hover:from-amber-600 hover:to-amber-700 transition-all duration-500 hover:scale-105 hover:shadow-xl hover:shadow-amber-200">
              <span className="relative z-10 flex items-center gap-3">
                View All Services
                <svg
                  className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </span>
            </button>
          </div>

          <div
            className="mt-20 pt-8 border-t border-stone-200"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(30px)",
              transition: "all 0.8s ease-out 0.7s",
            }}
          >
            <div className="flex flex-wrap justify-center gap-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-amber-600">500+</div>
                <div className="text-stone-500 text-sm">Projects Completed</div>
              </div>
              <div className="w-px h-12 bg-stone-300 hidden sm:block"></div>
              <div className="text-center">
                <div className="text-3xl font-bold text-amber-600">200+</div>
                <div className="text-stone-500 text-sm">Happy Clients</div>
              </div>
              <div className="w-px h-12 bg-stone-300 hidden sm:block"></div>
              <div className="text-center">
                <div className="text-3xl font-bold text-amber-600">98%</div>
                <div className="text-stone-500 text-sm">Satisfaction Rate</div>
              </div>
              <div className="w-px h-12 bg-stone-300 hidden sm:block"></div>
              <div className="text-center">
                <div className="text-3xl font-bold text-amber-600">24/7</div>
                <div className="text-stone-500 text-sm">Support Available</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <ContactUs />
    </>
  );
};

export default OurServices;
