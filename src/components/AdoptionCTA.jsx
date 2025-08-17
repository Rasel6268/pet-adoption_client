import React from "react";
import { isDark } from "../hooks/isDark";


const AdoptionCTA = () => {
  const { isDarkMode } = isDark();

  return (
    <section
      className={`py-16 transition-colors duration-300 ${
        isDarkMode ? "bg-gray-900" : "bg-white"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center">
          {/* Text Content */}
          <div className="md:w-1/2 mb-10 md:mb-0 md:pr-10">
            <h2
              className={`text-3xl md:text-4xl font-bold mb-6 ${
                isDarkMode ? "text-gray-100" : "text-gray-800"
              }`}
            >
              Give a Pet Their{" "}
              <span className={isDarkMode ? "text-blue-400" : "text-primary"}>
                Forever Home
              </span>
            </h2>
            <p
              className={`text-lg mb-6 ${
                isDarkMode ? "text-gray-400" : "text-gray-600"
              }`}
            >
              Every year, millions of pets end up in shelters. By adopting,
              you're not just getting a pet – you're saving a life and making
              space for another animal in need.
            </p>

            {/* Bullet points */}
            <div className="space-y-4 mb-8">
              {[
                "Save a life and reduce pet homelessness",
                "Get a pet that's already vaccinated and spayed/neutered",
                "Experience unconditional love and companionship",
              ].map((text, idx) => (
                <div key={idx} className="flex items-start">
                  <div
                    className={`p-2 rounded-full mr-4 ${
                      isDarkMode ? "bg-blue-500/20" : "bg-primary/10"
                    }`}
                  >
                    <svg
                      className={`w-6 h-6 ${
                        isDarkMode ? "text-blue-400" : "text-primary"
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M5 13l4 4L19 7"
                      ></path>
                    </svg>
                  </div>
                  <p
                    className={isDarkMode ? "text-gray-300" : "text-gray-700"}
                  >
                    {text}
                  </p>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <button
              className={`font-bold py-3 px-8 rounded-full text-lg transition ${
                isDarkMode
                  ? "bg-blue-600 hover:bg-blue-700 text-white"
                  : "bg-primary hover:bg-primary-dark text-white"
              }`}
            >
              Adopt Today
            </button>
          </div>

          {/* Image Grid */}
          <div className="md:w-1/2 grid grid-cols-2 gap-4">
            {[
              {
                src: "https://images.unsplash.com/photo-1552053831-71594a27632d",
                alt: "Happy dog with owner",
              },
              {
                src: "https://images.unsplash.com/photo-1561037404-61cd46aa615b",
                alt: "Cat being adopted",
              },
              {
                src: "https://images.unsplash.com/photo-1583512603805-3cc6b41f3edb",
                alt: "Family with adopted pet",
              },
              {
                src: "https://images.unsplash.com/photo-1530281700549-e82e7bf110d6",
                alt: "Senior dog adoption",
              },
            ].map((img, idx) => (
              <div key={idx} className="rounded-lg overflow-hidden h-64">
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AdoptionCTA;
