import React from "react";
import {
  FaGlobe,
  FaShieldAlt,
  FaBuilding,
  FaMagic,
  FaArrowRight,
} from "react-icons/fa";

const cards = [
  {
    id: 1,
    title: "The largest public crypto company",
    description:
      "In April 2021, Coinbase became the largest publicly traded crypto company in the world. That means we operate with more financial transparency.",
    icon: <FaGlobe className="text-blue-600 text-3xl" />,
  },
  {
    id: 2,
    title: "Your assets are secure",
    description:
      "Your crypto is your crypto. Coinbase doesn't use or lend your assets without your permission and offers advanced security programs.",
    icon: <FaShieldAlt className="text-blue-600 text-3xl" />,
  },
  {
    id: 3,
    title: "Trusted by millions",
    description:
      "Millions of users trust our platform for buying, selling, and storing digital assets with ease and confidence.",
    icon: <FaBuilding className="text-blue-600 text-3xl" />,
  },
  {
    id: 4,
    title: "Simple & powerful tools",
    description:
      "Access intuitive crypto tools, insights, and advanced trading features designed for both beginners and professionals.",
    icon: <FaMagic className="text-blue-600 text-3xl" />,
  },
];

const CryptoCards = () => {
  return (
    <section className="w-full py-6 px-2 md:px-16 lg:px-8 bg-white">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {cards.map((card) => (
          <div
            key={card.id}
            className="
              bg-[#f5f5f5]
              rounded-4xl
              p-4
              min-h-45
              flex
              flex-col
              justify-between
              hover:-translate-y-2
              hover:shadow-2xl
              transition-all
              duration-300
            "
          >
            {/* Icon */}
            <div className="w-8 h-8 rounded-2xl bg-white flex items-center justify-center shadow-sm">
              {card.icon}
            </div>

            {/* Content */}
            <div className="mt-10">
              <h2 className="text-xl md:text-2xl font-bold text-black leading-tight">
                {card.title}
              </h2>

              <p className="text-gray-600 text-lg leading-8 mt-5">
                {card.description}
              </p>
            </div>

            {/* Button */}
            <div className="mt-4">
              <button
                className="
                  bg-black
                  text-white
                  px-2
                  py-2
                  rounded-full
                  flex
                  items-center
                  gap-2
                  font-semibold
                  text-sm
                  hover:bg-blue-600
                  transition-all
                  duration-300
                "
              >
                Learn More
                <FaArrowRight />
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CryptoCards;