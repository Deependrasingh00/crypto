import React from "react";
import {
  FaBitcoin,
  FaShieldAlt,
  FaGlobe,
  FaRocket,
  FaUsers,
  FaChartLine,
  FaLock,
  FaMobileAlt,
} from "react-icons/fa";

const stats = [
  { number: "10M+", label: "Active Users" },
  { number: "$15B+", label: "Assets Managed" },
  { number: "150+", label: "Countries Supported" },
  { number: "99.99%", label: "Platform Uptime" },
];

const features = [
  {
    icon: <FaShieldAlt />,
    title: "Secure Transactions",
    desc: "Enterprise-grade encryption and multi-layer security protocols to protect your crypto assets.",
  },
  {
    icon: <FaChartLine />,
    title: "Advanced Trading",
    desc: "Professional trading tools with real-time analytics and market insights.",
  },
  {
    icon: <FaGlobe />,
    title: "Global Access",
    desc: "Trade cryptocurrencies anytime from anywhere with seamless global connectivity.",
  },
  {
    icon: <FaMobileAlt />,
    title: "Mobile Friendly",
    desc: "Fully optimized platform experience across all devices and screen sizes.",
  },
];

const team = [
  {
    name: "Alex Morgan",
    role: "CEO & Founder",
    img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
  },
  {
    name: "Sophia Carter",
    role: "Blockchain Engineer",
    img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
  },
  {
    name: "David Lee",
    role: "Security Expert",
    img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d",
  },
];

export default function Developers() {
  return (
    <div className="bg-[#0B1120] text-white w-full overflow-hidden">
      {/* HERO SECTION */}
      <section className="relative py-24 px-6 lg:px-20">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          {/* LEFT */}
          <div>
            <div className="flex items-center gap-3 text-yellow-400 mb-5">
              <FaBitcoin className="text-3xl" />
              <span className="uppercase tracking-[4px] text-sm font-semibold">
                About Our Platform
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Building The Future Of
              <span className="text-cyan-400"> Crypto Finance</span>
            </h1>

            <p className="text-gray-400 text-lg leading-8 mb-8">
              We are redefining digital finance through secure blockchain
              technology, transparent systems, and innovative crypto solutions.
              Our mission is to empower millions of users worldwide with fast,
              reliable, and secure crypto trading experiences.
            </p>

            <div className="flex flex-wrap gap-5">
              <button className="bg-cyan-500 hover:bg-cyan-400 transition-all duration-300 px-7 py-3 rounded-xl font-semibold">
                Explore Platform
              </button>

              <button className="border border-gray-600 hover:border-cyan-400 hover:text-cyan-400 transition-all duration-300 px-7 py-3 rounded-xl font-semibold">
                Learn More
              </button>
            </div>
          </div>

          {/* RIGHT */}
          <div className="relative">
            <div className="absolute inset-0 bg-cyan-500/20 blur-[120px]"></div>

            <div className="relative bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-8">
              <img
                src="https://images.unsplash.com/photo-1639762681485-074b7f938ba0"
                alt="crypto"
                className="rounded-2xl w-full h-112.5 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="px-6 lg:px-20 pb-20">
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((item, index) => (
            <div
              key={index}
              className="bg-white/5 border border-white/10 rounded-2xl p-8 text-center hover:-translate-y-1.5 transition-all duration-300"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-cyan-400 mb-2">
                {item.number}
              </h2>
              <p className="text-gray-400">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* OUR STORY */}
      <section className="px-6 lg:px-20 py-20 bg-white/3">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <img
              src="https://images.unsplash.com/photo-1621761191319-c6fb62004040"
              alt="story"
              className="rounded-3xl w-full h-125 object-cover"
            />
          </div>

          <div>
            <h2 className="text-4xl font-bold mb-6">
              Our Mission & Vision
            </h2>

            <p className="text-gray-400 leading-8 mb-6">
              Our platform was created with one vision — making cryptocurrency
              accessible, secure, and easy for everyone. We believe blockchain
              technology will transform the financial ecosystem and provide
              freedom to users globally.
            </p>

            <p className="text-gray-400 leading-8 mb-8">
              From beginner investors to professional traders, our ecosystem is
              designed to provide powerful tools, advanced security, and
              seamless transactions across the globe.
            </p>

            <div className="space-y-5">
              <div className="flex gap-4">
                <FaRocket className="text-cyan-400 text-2xl mt-1" />
                <div>
                  <h4 className="font-semibold text-lg">
                    Fast Growing Ecosystem
                  </h4>
                  <p className="text-gray-400">
                    Expanding crypto services with modern blockchain solutions.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <FaLock className="text-cyan-400 text-2xl mt-1" />
                <div>
                  <h4 className="font-semibold text-lg">
                    Trusted Security
                  </h4>
                  <p className="text-gray-400">
                    Multi-factor authentication and asset protection systems.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <FaUsers className="text-cyan-400 text-2xl mt-1" />
                <div>
                  <h4 className="font-semibold text-lg">
                    Community Driven
                  </h4>
                  <p className="text-gray-400">
                    Millions of active users shaping the future together.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="px-6 lg:px-20 py-24">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-5">
              Why Choose Us
            </h2>

            <p className="text-gray-400 max-w-2xl mx-auto leading-7">
              Experience next-generation crypto infrastructure designed for
              modern investors and traders worldwide.
            </p>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8">
            {features.map((item, index) => (
              <div
                key={index}
                className="bg-white/5 border border-white/10 p-8 rounded-3xl hover:border-cyan-400 transition-all duration-300"
              >
                <div className="text-cyan-400 text-4xl mb-6">
                  {item.icon}
                </div>

                <h3 className="text-2xl font-semibold mb-4">
                  {item.title}
                </h3>

                <p className="text-gray-400 leading-7">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section className="px-6 lg:px-20 py-24 bg-white/3">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-5">
              Meet Our Team
            </h2>

            <p className="text-gray-400 max-w-2xl mx-auto">
              A passionate team of blockchain experts, developers, and financial
              innovators building the future of crypto.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {team.map((member, index) => (
              <div
                key={index}
                className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden hover:-translate-y-2 transition-all duration-300"
              >
                <img
                  src={member.img}
                  alt={member.name}
                  className="w-full h-87.5 object-cover"
                />

                <div className="p-7">
                  <h3 className="text-2xl font-semibold mb-2">
                    {member.name}
                  </h3>

                  <p className="text-cyan-400">
                    {member.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 lg:px-20 py-24">
        <div className="max-w-5xl mx-auto text-center bg-linear-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/20 rounded-3xl p-10 md:p-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Start Your Crypto Journey Today
          </h2>

          <p className="text-gray-300 text-lg leading-8 mb-8 max-w-3xl mx-auto">
            Join millions of users investing, trading, and managing digital
            assets on one secure platform.
          </p>

          <button className="bg-cyan-500 hover:bg-cyan-400 px-8 py-4 rounded-xl text-lg font-semibold transition-all duration-300">
            Get Started Now
          </button>
        </div>
      </section>
    </div>
  );
}