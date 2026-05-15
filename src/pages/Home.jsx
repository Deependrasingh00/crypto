import React from "react";
import { Link } from "react-router-dom";
import {
  FaBitcoin,
  FaChartLine,
  FaShieldAlt,
  FaGlobe,
  FaArrowRight,
} from "react-icons/fa";

import CryptoCards from "./Cards";
import Graph from "./Graph";

function Home() {
  return (
    <div className="bg-[#0B1120] text-white overflow-hidden">
     
      <section className="relative px-6 md:px-12 lg:px-20 py-20">
      
        <div className="absolute top-10 left-10 w-72 h-72 bg-cyan-500/20 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-10 right-10 w-72 h-72 bg-blue-500/20 blur-[120px] rounded-full"></div>

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center relative z-10">
         
          <div>
            <div className="flex items-center gap-3 text-cyan-400 mb-5">
              <FaBitcoin className="text-3xl" />
              <span className="uppercase tracking-[4px] text-sm font-semibold">
                Crypto Trading Platform
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold leading-tight">
              The Future <br />
              Of Finance <br />
              <span className="text-cyan-400">Starts Here.</span>
            </h1>

            <p className="text-gray-400 text-lg leading-8 mt-6 max-w-xl">
              Buy, sell and trade cryptocurrencies on a secure and modern
              platform trusted by millions of investors worldwide. Fast,
              reliable and built for the future.
            </p>

            <div className="flex flex-wrap gap-5 mt-8">
              <Link
                to="/login"
                className="bg-cyan-500 hover:bg-cyan-400 transition-all duration-300 px-8 py-4 rounded-2xl font-semibold flex items-center gap-2"
              >
                Get Started
                <FaArrowRight />
              </Link>

              <button className="border border-white/20 hover:border-cyan-400 hover:text-cyan-400 transition-all duration-300 px-8 py-4 rounded-2xl font-semibold">
                Explore Markets
              </button>
            </div>
          </div>

         
          <div className="relative">
            <div className="absolute inset-0 bg-cyan-500/20 blur-[100px]"></div>

            <div className="relative bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-6">
              <img
                src="https://images.ctfassets.net/o10es7wu5gm1/NwN4qP0kizrOvWSJm9fhC/900e0f0eb28c040f6bcafb74cdf4f4a8/Group_1547769260__1_.png"
                alt="crypto"
                className="w-full object-contain"
              />
            </div>
          </div>
        </div>
      </section>

     
      <section className="px-6 md:px-12 lg:px-20 py-24 bg-white/3">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold leading-tight">
            The Most Trusted <br />
            <span className="text-cyan-400">
              Crypto Exchange Platform
            </span>
          </h2>

          <p className="text-gray-400 text-lg max-w-3xl mx-auto mt-6 leading-8">
            Millions of users trust our platform for secure transactions,
            advanced trading tools, and reliable crypto asset management across
            the globe.
          </p>

          {/* FEATURES */}
          <div className="grid md:grid-cols-3 gap-8 mt-16">
            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 hover:border-cyan-400 transition-all duration-300">
              <FaShieldAlt className="text-5xl text-cyan-400 mx-auto mb-6" />

              <h3 className="text-2xl font-semibold mb-4">
                Secure Trading
              </h3>

              <p className="text-gray-400 leading-7">
                Multi-layer encryption and advanced security protocols to keep
                your digital assets protected.
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 hover:border-cyan-400 transition-all duration-300">
              <FaChartLine className="text-5xl text-cyan-400 mx-auto mb-6" />

              <h3 className="text-2xl font-semibold mb-4">
                Real-Time Analytics
              </h3>

              <p className="text-gray-400 leading-7">
                Track market trends and monitor live cryptocurrency prices with
                professional tools.
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 hover:border-cyan-400 transition-all duration-300">
              <FaGlobe className="text-5xl text-cyan-400 mx-auto mb-6" />

              <h3 className="text-2xl font-semibold mb-4">
                Global Access
              </h3>

              <p className="text-gray-400 leading-7">
                Trade cryptocurrencies seamlessly from anywhere in the world
                across multiple devices.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CARDS SECTION */}
      <section className="px-6 md:px-12 lg:px-20 py-24">
        <div className="max-w-7xl mx-auto">
          <div className="mb-14 text-center">
            <h2 className="text-4xl font-bold">
              Explore Crypto Assets
            </h2>

            <p className="text-gray-400 mt-4 text-lg">
              Discover top-performing cryptocurrencies and market trends.
            </p>
          </div>

          <CryptoCards />
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="px-6 md:px-12 lg:px-20 py-24">
        <div className="max-w-6xl mx-auto text-center bg-linear-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/20 rounded-3xl p-10 md:p-16">
          <h2 className="text-4xl md:text-5xl font-bold leading-tight">
            Ready To Start Your <br />
            Crypto Journey?
          </h2>

          <p className="text-gray-300 text-lg leading-8 max-w-3xl mx-auto mt-6">
            Join millions of investors using our platform to trade, invest, and
            grow their digital assets securely.
          </p>

          <Link
            to="/login"
            className="inline-block mt-8 bg-cyan-500 hover:bg-cyan-400 transition-all duration-300 px-10 py-4 rounded-2xl font-semibold"
          >
            Start Trading
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Home;