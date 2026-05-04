import React, { useEffect, useState, useRef } from "react";
import Header from "../../Shared/Hearder";
import Footer from "../../Shared/Footer";

const About = () => {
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
      { threshold: 0.1 },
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

  const trainingPrograms = [
    {
      icon: "fa-briefcase",
      title: "Internship Training",
      duration: "6 Months",
      fee: "₹1,500/-",
      stipend: "₹6,000/- monthly",
      features: [
        "Hands-on experience",
        "Industry expert mentorship",
        "Live projects",
        "Certificate upon completion",
      ],
      buttonText: "Apply Now",
    },
    {
      icon: "fa-graduation-cap",
      title: "Digital Marketing Course",
      duration: "3 Months",
      fee: "₹8,000/-",
      stipend: null,
      features: [
        "Complete digital marketing training",
        "SEO, Social Media, PPC",
        "Practical assignments",
        "Industry recognized certification",
      ],
      buttonText: "Enroll Now",
    },
  ];

  return (
    <>
      <div ref={sectionRef} className="bg-white min-h-screen">
        <section className="relative py-24 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-stone-50 via-white to-gray-50"></div>
          <div className="absolute top-20 right-20 w-96 h-96 bg-amber-100 rounded-full blur-3xl opacity-40"></div>
          <div className="absolute bottom-20 left-20 w-80 h-80 bg-stone-100 rounded-full blur-3xl opacity-50"></div>

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-50 rounded-full mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
                </span>
                <span className="text-stone-600 text-sm font-medium tracking-wide">
                  Welcome to
                </span>
              </div>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-light tracking-tight mb-6">
                <span className="text-stone-800">Kiyan Ch</span>
                <br />
                <span className="text-stone-900 font-semibold">Solutions</span>
              </h1>
              <p className="text-stone-500 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed font-light">
                Your trusted partner for digital growth — offering cutting-edge
                marketing, development, and training solutions to elevate your
                business to the next level.
              </p>
            </div>
          </div>
        </section>

        <section className="py-12">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                {
                  value: "2022",
                  label: "Year Established",
                  icon: "fa-calendar",
                },
                { value: "200+", label: "Happy Clients", icon: "fa-users" },
                {
                  value: "100+",
                  label: "Projects Completed",
                  icon: "fa-trophy",
                },
                {
                  value: "24/7",
                  label: "Customer Support",
                  icon: "fa-headphones",
                },
              ].map((stat, idx) => (
                <div
                  key={idx}
                  className="group bg-stone-50 border border-stone-200 rounded-2xl p-6 text-center hover:border-amber-300 hover:shadow-lg transition-all duration-300 hover:scale-105"
                >
                  <div className="w-14 h-14 bg-stone-100 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:bg-amber-100 transition-all duration-300">
                    <i
                      className={`fa ${stat.icon} text-amber-600 text-xl group-hover:text-amber-700 transition-all duration-300`}
                    ></i>
                  </div>
                  <div className="text-3xl font-semibold text-stone-800 mb-1">
                    {stat.value}
                  </div>
                  <div className="text-stone-500 text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row items-center gap-12 bg-stone-50 border border-stone-200 rounded-3xl p-8 md:p-12 shadow-sm">
              <div className="flex-shrink-0">
                <div className="w-48 h-48 md:w-56 md:h-56 rounded-full bg-stone-100 flex items-center justify-center border-4 border-amber-200 shadow-md">
                  <i className="fa fa-user-circle text-amber-600 text-7xl md:text-8xl"></i>
                </div>
              </div>
              <div className="flex-1 text-center md:text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-50 border border-amber-200 rounded-full mb-4">
                  <span className="text-amber-700 text-xs font-medium">
                    Leadership
                  </span>
                </div>
                <h2 className="text-3xl md:text-4xl font-semibold text-stone-800 mb-2">
                  Miss Sampa Mandal
                </h2>
                <p className="text-amber-600 text-lg mb-4 font-medium">
                  Founder & CEO
                </p>
                <p className="text-stone-600 leading-relaxed font-light">
                  With a vision to transform the digital landscape, Miss Sampa
                  Mandal founded Kiyan Ch Solutions in 2022. Under her dynamic
                  leadership, the company has grown to serve over 200+ happy
                  clients with innovative digital solutions. Her passion for
                  technology and commitment to excellence drives the team to
                  deliver world-class services.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-stone-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-50 rounded-full mb-4">
                <span className="text-amber-700 text-sm font-medium">
                  Learn & Earn
                </span>
              </div>
              <h2 className="text-3xl md:text-4xl font-semibold text-stone-800">
                Training Programs
              </h2>
              <p className="text-stone-500 max-w-2xl mx-auto mt-4 font-light">
                Kickstart your career with our industry-focused training
                programs
              </p>
            </div>

            <div className="flex flex-col lg:flex-row gap-8 justify-center">
              {trainingPrograms.map((program, idx) => (
                <div
                  key={idx}
                  className="flex-1 bg-white border border-stone-200 rounded-2xl p-8 hover:border-amber-300 hover:shadow-xl transition-all duration-300 hover:scale-105"
                >
                  <div className="w-20 h-20 bg-amber-50 rounded-full flex items-center justify-center mx-auto mb-4">
                    <i
                      className={`fa ${program.icon} text-amber-600 text-3xl`}
                    ></i>
                  </div>
                  <h3 className="text-stone-800 text-2xl font-semibold text-center mb-2">
                    {program.title}
                  </h3>
                  <div className="text-amber-600 text-4xl font-semibold text-center mb-4">
                    {program.duration}
                  </div>

                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between items-center py-2 border-b border-stone-200">
                      <span className="text-stone-500">Course Fee</span>
                      <span className="text-stone-800 font-medium">
                        {program.fee}
                      </span>
                    </div>
                    {program.stipend && (
                      <div className="flex justify-between items-center py-2 border-b border-stone-200">
                        <span className="text-stone-500">Monthly Stipend</span>
                        <span className="text-amber-600 font-medium">
                          {program.stipend}
                        </span>
                      </div>
                    )}
                    <div className="pt-3">
                      <p className="text-stone-600 text-sm mb-2 font-medium">
                        What You'll Get:
                      </p>
                      <ul className="space-y-1">
                        {program.features.map((feature, i) => (
                          <li
                            key={i}
                            className="text-stone-500 text-sm flex items-center gap-2"
                          >
                            <i className="fa fa-check-circle text-amber-500 text-xs"></i>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <a
                    href="/contact"
                    className="block text-center px-6 py-3 bg-stone-800 text-white font-medium rounded-xl hover:bg-amber-600 transition-all duration-300 hover:shadow-lg"
                  >
                    {program.buttonText}{" "}
                    <i className="fa fa-arrow-right ml-2"></i>
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-semibold text-stone-800">
                Why Choose{" "}
                <span className="text-stone-900">Kiyan Ch Solutions</span>
              </h2>
              <p className="text-stone-500 max-w-2xl mx-auto mt-4 font-light">
                What makes us the preferred digital partner for businesses
                worldwide
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  icon: "fa-users",
                  title: "Expert Team",
                  desc: "20+ IT professionals with vast industry experience",
                },
                {
                  icon: "fa-clock-o",
                  title: "On-Time Delivery",
                  desc: "Timely project completion with quality assurance",
                },
                {
                  icon: "fa-shield-alt",
                  title: "Secure Solutions",
                  desc: "Bank-grade security with 256-bit encryption",
                },
                {
                  icon: "fa-headphones",
                  title: "24/7 Support",
                  desc: "Round-the-clock technical support for all clients",
                },
                {
                  icon: "fa-thumbs-up",
                  title: "Client Satisfaction",
                  desc: "97% client satisfaction rate",
                },
                {
                  icon: "fa-money",
                  title: "Best Pricing",
                  desc: "Competitive pricing with maximum value",
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="flex gap-4 p-5 bg-stone-50 border border-stone-200 rounded-xl hover:border-amber-300 hover:shadow-lg transition-all duration-300 hover:scale-105"
                >
                  <div className="w-12 h-12 bg-amber-50 rounded-lg flex items-center justify-center flex-shrink-0">
                    <i className={`fa ${item.icon} text-amber-600 text-xl`}></i>
                  </div>
                  <div>
                    <h4 className="text-stone-800 font-medium mb-1">
                      {item.title}
                    </h4>
                    <p className="text-stone-500 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-stone-800 rounded-3xl p-12 text-center shadow-xl">
              <h2 className="text-3xl md:text-4xl font-semibold text-white mb-4">
                Ready to Grow Your Business?
              </h2>
              <p className="text-stone-300 max-w-2xl mx-auto mb-8 font-light">
                Let's discuss how Kiyan Ch Solutions can help you achieve your
                digital goals
              </p>
              <a
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-3 bg-amber-500 text-white font-medium rounded-full hover:bg-amber-600 transition-all duration-300 hover:shadow-lg hover:shadow-amber-200"
              >
                Get In Touch Today
                <i className="fa fa-arrow-right"></i>
              </a>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default About;
