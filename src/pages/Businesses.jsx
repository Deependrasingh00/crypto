import React from "react";
import {
  FaChartLine,
  FaShieldAlt,
  FaGlobe,
  FaArrowRight,
  FaBitcoin,
} from "react-icons/fa";

function Businesses() {
  const services = [
    {
      title: "Crypto Payments",
      description:
        "Accept crypto payments globally with secure and lightning-fast transactions.",
      icon: <FaBitcoin />,
    },
    {
      title: "Secure Trading",
      description:
        "Enterprise-grade trading infrastructure with advanced security systems.",
      icon: <FaShieldAlt />,
    },
    {
      title: "Global Expansion",
      description:
        "Scale your business internationally with blockchain-powered finance.",
      icon: <FaGlobe />,
    },
  ];

  const businessSolutions = [
    {
      title: "Institutional Trading",
      description:
        "Professional trading tools and analytics built for large organizations and enterprises.",
      image:
        "https://images.unsplash.com/photo-1559526324-593bc073d938?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "Business Wallet",
      description:
        "Manage digital assets securely with multi-layer authentication and protection.",
      image:
        "https://images.unsplash.com/photo-1639762681057-408e52192e55?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "Blockchain Solutions",
      description:
        "Custom blockchain integration solutions designed for modern companies.",
      image:
        "https://images.unsplash.com/photo-1621761191319-c6fb62004040?q=80&w=1200&auto=format&fit=crop",
    },
  ];

  return (
    <div className="bg-[#020817] text-white overflow-hidden">
      {/* HERO SECTION */}
      <section className="relative px-6 md:px-10 lg:px-20 pt-24 pb-24">
        {/* BLUR EFFECTS */}
        <div className="absolute top-0 left-0 w-72 h-72 bg-cyan-500/10 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-0 right-0 w-72 h-72 bg-blue-500/10 blur-[120px] rounded-full"></div>

        <div className="relative z-10 max-w-6xl mx-auto text-center">
          <div className="inline-block px-5 py-2 rounded-full border border-cyan-400/20 bg-cyan-500/10 text-cyan-400 text-sm font-medium mb-8">
            BUSINESS SOLUTIONS
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold leading-tight">
            Enhance Your Business <br />
            With <span className="text-cyan-400">CryptoX</span>
          </h1>

          <p className="text-gray-400 text-lg mt-8 max-w-3xl mx-auto leading-8">
            Powerful crypto infrastructure and financial solutions for modern
            businesses, startups, and enterprises worldwide.
          </p>

          <button className="mt-10 bg-cyan-500 hover:bg-cyan-400 px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 shadow-lg shadow-cyan-500/20">
            Start Your Journey
          </button>
        </div>
      </section>

      {/* SERVICES */}
      <section className="px-6 md:px-10 lg:px-20 pb-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-lg hover:border-cyan-400/40 hover:-translate-y-2 transition-all duration-300"
            >
              <div className="w-16 h-16 rounded-2xl bg-cyan-500/10 border border-cyan-400/20 flex items-center justify-center text-cyan-400 text-2xl mb-6">
                {service.icon}
              </div>

              <h2 className="text-2xl font-bold mb-4">
                {service.title}
              </h2>

              <p className="text-gray-400 leading-7">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* BUSINESS SOLUTIONS */}
      <section className="px-6 md:px-10 lg:px-20 pb-28">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold">
              Business Solutions
            </h2>

            <p className="text-gray-400 mt-5 text-lg">
              Built for startups, enterprises and modern organizations.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {businessSolutions.map((item, index) => (
              <div
                key={index}
                className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden backdrop-blur-lg hover:border-cyan-400/30 transition-all duration-300 hover:-translate-y-2"
              >
                <div className="overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-64 object-cover hover:scale-110 transition-all duration-500"
                  />
                </div>

                <div className="p-8">
                  <h3 className="text-2xl font-bold mb-4">
                    {item.title}
                  </h3>

                  <p className="text-gray-400 leading-7">
                    {item.description}
                  </p>

                  <button className="mt-6 flex items-center gap-3 text-cyan-400 hover:gap-4 transition-all duration-300">
                    Learn More
                    <FaArrowRight />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="px-6 md:px-10 lg:px-20 pb-28">
        <div className="max-w-6xl mx-auto bg-linear-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-400/20 rounded-[40px] p-10 md:p-16 text-center backdrop-blur-lg">
          <h2 className="text-4xl md:text-5xl font-bold leading-tight">
            Ready To Scale <br />
            Your Crypto Business?
          </h2>

          <p className="text-gray-400 text-lg mt-6 max-w-3xl mx-auto leading-8">
            Join thousands of businesses already using CryptoX to power their
            digital finance infrastructure.
          </p>

          <button className="mt-10 bg-cyan-500 hover:bg-cyan-400 px-10 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 shadow-lg shadow-cyan-500/20">
            Get Started Now
          </button>
        </div>
      </section>
    </div>
  );
}

export default Businesses;