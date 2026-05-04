import React, { useEffect, useState } from "react";

const Company = () => {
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

    const element = document.getElementById("company-section");
    if (element) observer.observe(element);

    return () => {
      if (element) observer.unobserve(element);
    };
  }, []);

  return (
    <section
      id="company-section"
      className="relative py-24 overflow-hidden bg-white"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-stone-50 via-white to-gray-50"></div>
      <div className="absolute top-20 left-10 w-96 h-96 bg-amber-100 rounded-full blur-3xl opacity-40"></div>
      <div className="absolute bottom-20 right-10 w-80 h-80 bg-stone-100 rounded-full blur-3xl opacity-50"></div>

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
              Company Highlights
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-light tracking-tight mt-4">
            <span className="text-stone-800">Why Choose</span>
            <br />
            <span className="text-stone-900 font-semibold">
              Kiyan Ch Solutions
            </span>
          </h2>
          <p className="text-stone-500 max-w-2xl mx-auto mt-4 text-lg font-light">
            We combine expertise, innovation, and dedication to deliver
            exceptional results
          </p>
        </div>

        <div
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(30px)",
            transition: "all 0.6s ease-out 0.2s",
          }}
        >
          <div className="group bg-stone-50 border border-stone-200 rounded-2xl p-6 text-center hover:border-amber-300 hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer">
            <div className="text-4xl font-semibold text-stone-800 mb-2 group-hover:text-amber-600 transition-all group-hover:scale-110 inline-block">
              2022
            </div>
            <div className="text-stone-500 text-sm group-hover:text-stone-600 transition-colors">
              Year of Establishment
            </div>
          </div>
          <div className="group bg-stone-50 border border-stone-200 rounded-2xl p-6 text-center hover:border-amber-300 hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer">
            <div className="text-4xl font-semibold text-stone-800 mb-2 group-hover:text-amber-600 transition-all group-hover:scale-110 inline-block">
              200+
            </div>
            <div className="text-stone-500 text-sm group-hover:text-stone-600 transition-colors">
              Clients Worldwide
            </div>
          </div>
          <div className="group bg-stone-50 border border-stone-200 rounded-2xl p-6 text-center hover:border-amber-300 hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer">
            <div className="text-4xl font-semibold text-stone-800 mb-2 group-hover:text-amber-600 transition-all group-hover:scale-110 inline-block">
              100+
            </div>
            <div className="text-stone-500 text-sm group-hover:text-stone-600 transition-colors">
              Projects Delivered
            </div>
          </div>
          <div className="group bg-stone-50 border border-stone-200 rounded-2xl p-6 text-center hover:border-amber-300 hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer">
            <div className="text-4xl font-semibold text-stone-800 mb-2 group-hover:text-amber-600 transition-all group-hover:scale-110 inline-block">
              24/7
            </div>
            <div className="text-stone-500 text-sm group-hover:text-stone-600 transition-colors">
              Customer Support
            </div>
          </div>
        </div>

        <div
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(30px)",
            transition: "all 0.6s ease-out 0.4s",
          }}
        >
          <div className="space-y-6">
            <div className="group flex gap-5 p-5 bg-stone-50 border border-stone-200 rounded-2xl hover:border-amber-300 hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer">
              <div className="w-14 h-14 bg-stone-100 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-amber-100 transition-all duration-300">
                <i className="fa fa-users text-stone-600 text-2xl group-hover:text-amber-600 transition-all duration-300"></i>
              </div>
              <div>
                <h4 className="text-stone-800 text-lg font-medium mb-1 group-hover:text-amber-600 transition-colors">
                  Expert Team
                </h4>
                <p className="text-stone-500 text-sm group-hover:text-stone-600">
                  20+ IT professionals with vast industry experience
                </p>
              </div>
            </div>

            <div className="group flex gap-5 p-5 bg-stone-50 border border-stone-200 rounded-2xl hover:border-amber-300 hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer">
              <div className="w-14 h-14 bg-stone-100 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-amber-100 transition-all duration-300">
                <i className="fa fa-code text-stone-600 text-2xl group-hover:text-amber-600 transition-all duration-300"></i>
              </div>
              <div>
                <h4 className="text-stone-800 text-lg font-medium mb-1 group-hover:text-amber-600 transition-colors">
                  Latest Technologies
                </h4>
                <p className="text-stone-500 text-sm group-hover:text-stone-600">
                  Cutting-edge solutions using modern tech stacks
                </p>
              </div>
            </div>

            <div className="group flex gap-5 p-5 bg-stone-50 border border-stone-200 rounded-2xl hover:border-amber-300 hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer">
              <div className="w-14 h-14 bg-stone-100 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-amber-100 transition-all duration-300">
                <i className="fa fa-clock-o text-stone-600 text-2xl group-hover:text-amber-600 transition-all duration-300"></i>
              </div>
              <div>
                <h4 className="text-stone-800 text-lg font-medium mb-1 group-hover:text-amber-600 transition-colors">
                  On-Time Delivery
                </h4>
                <p className="text-stone-500 text-sm group-hover:text-stone-600">
                  Timely project completion with quality assurance
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="group flex gap-5 p-5 bg-stone-50 border border-stone-200 rounded-2xl hover:border-amber-300 hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer">
              <div className="w-14 h-14 bg-stone-100 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-amber-100 transition-all duration-300">
                <i className="fa fa-shield-alt text-stone-600 text-2xl group-hover:text-amber-600 transition-all duration-300"></i>
              </div>
              <div>
                <h4 className="text-stone-800 text-lg font-medium mb-1 group-hover:text-amber-600 transition-colors">
                  Secure Solutions
                </h4>
                <p className="text-stone-500 text-sm group-hover:text-stone-600">
                  Bank-grade security with 256-bit encryption
                </p>
              </div>
            </div>

            <div className="group flex gap-5 p-5 bg-stone-50 border border-stone-200 rounded-2xl hover:border-amber-300 hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer">
              <div className="w-14 h-14 bg-stone-100 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-amber-100 transition-all duration-300">
                <i className="fa fa-headphones text-stone-600 text-2xl group-hover:text-amber-600 transition-all duration-300"></i>
              </div>
              <div>
                <h4 className="text-stone-800 text-lg font-medium mb-1 group-hover:text-amber-600 transition-colors">
                  Quick Support
                </h4>
                <p className="text-stone-500 text-sm group-hover:text-stone-600">
                  24/7 technical support for all clients
                </p>
              </div>
            </div>

            <div className="group flex gap-5 p-5 bg-stone-50 border border-stone-200 rounded-2xl hover:border-amber-300 hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer">
              <div className="w-14 h-14 bg-stone-100 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-amber-100 transition-all duration-300">
                <i className="fa fa-thumbs-up text-stone-600 text-2xl group-hover:text-amber-600 transition-all duration-300"></i>
              </div>
              <div>
                <h4 className="text-stone-800 text-lg font-medium mb-1 group-hover:text-amber-600 transition-colors">
                  Client Satisfaction
                </h4>
                <p className="text-stone-500 text-sm group-hover:text-stone-600">
                  97% client satisfaction rate
                </p>
              </div>
            </div>
          </div>
        </div>

        <div
          className="flex flex-wrap items-center justify-center gap-6 md:gap-12 mt-16 pt-8 border-t border-stone-200"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(30px)",
            transition: "all 0.6s ease-out 0.6s",
          }}
        >
          <div className="flex items-center gap-2 group cursor-pointer">
            <i className="fa fa-trophy text-amber-500 text-lg group-hover:scale-110 transition-transform"></i>
            <span className="text-stone-500 text-sm group-hover:text-stone-700 transition-colors">
              Award Winning
            </span>
          </div>
          <div className="w-px h-5 bg-gradient-to-b from-transparent via-stone-300 to-transparent hidden sm:block"></div>
          <div className="flex items-center gap-2 group cursor-pointer">
            <i className="fa fa-check-circle text-amber-500 text-lg group-hover:scale-110 transition-transform"></i>
            <span className="text-stone-500 text-sm group-hover:text-stone-700 transition-colors">
              ISO Certified
            </span>
          </div>
          <div className="w-px h-5 bg-gradient-to-b from-transparent via-stone-300 to-transparent hidden sm:block"></div>
          <div className="flex items-center gap-2 group cursor-pointer">
            <i className="fa fa-globe text-amber-500 text-lg group-hover:scale-110 transition-transform"></i>
            <span className="text-stone-500 text-sm group-hover:text-stone-700 transition-colors">
              Global Presence
            </span>
          </div>
          <div className="w-px h-5 bg-gradient-to-b from-transparent via-stone-300 to-transparent hidden sm:block"></div>
          <div className="flex items-center gap-2 group cursor-pointer">
            <i className="fa fa-money text-amber-500 text-lg group-hover:scale-110 transition-transform"></i>
            <span className="text-stone-500 text-sm group-hover:text-stone-700 transition-colors">
              Best Pricing
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Company;
