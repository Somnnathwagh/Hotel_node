import React from "react";
import { cities, assets } from "../assets/assets"; // ✅ import both

const Hero = () => {
  return (
    <div className="flex flex-col items-start justify-center px-6 md:px-16 lg:px-24 xl:px-32 text-white bg-[url('/src/assets/heroImage.png')] bg-no-repeat bg-cover bg-center h-screen">
      {/* Hero Text */}
      <p className="text-lg md:text-xl font-light tracking-wide mb-3 drop-shadow-lg">
        Welcome to My Hotel
      </p>
      <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-5 drop-shadow-xl">
        Made by Somnath Wagh
      </h1>
      <p className="text-base md:text-lg max-w-2xl font-normal leading-relaxed drop-shadow-lg mb-8">
        Enjoy fine dining at our signature restaurant, relax at the rooftop
        pool, and indulge in world-class spa treatments.
      </p>

      {/* Search Form */}
      <form className="bg-white text-gray-700 rounded-lg px-6 py-4 flex flex-col md:flex-row items-start md:items-end gap-4 shadow-lg">
        {/* Destination */}
        <div>
          <div className="flex items-center gap-2 mb-1">
            <img src={assets.calenderIcon} alt="destination" className="h-4" />
            <label htmlFor="destinationInput" className="text-sm font-medium">
              Destination
            </label>
          </div>
          <input
            list="destinations"
            id="destinationInput"
            type="text"
            className="rounded border border-gray-300 px-3 py-2 text-sm outline-none w-48"
            placeholder="Type here"
            required
          />
          <datalist id="destinations">
            {cities.map((city, index) => (
              <option value={city} key={index} />
            ))}
          </datalist>
        </div>

        {/* Check-in */}
        <div>
          <div className="flex items-center gap-2 mb-1">
            <img src={assets.calenderIcon} alt="check in" className="h-4" />
            <label htmlFor="checkIn" className="text-sm font-medium">
              Check in
            </label>
          </div>
          <input
            id="checkIn"
            type="date"
            className="rounded border border-gray-300 px-3 py-2 text-sm outline-none w-40"
          />
        </div>

        {/* Check-out */}
        <div>
          <div className="flex items-center gap-2 mb-1">
            <img src={assets.calenderIcon} alt="check out" className="h-4" />
            <label htmlFor="checkOut" className="text-sm font-medium">
              Check out
            </label>
          </div>
          <input
            id="checkOut"
            type="date"
            className="rounded border border-gray-300 px-3 py-2 text-sm outline-none w-40"
          />
        </div>

        {/* Guests */}
        <div>
          <label htmlFor="guests" className="block mb-1 text-sm font-medium">
            Guests
          </label>
          <input
            min={1}
            max={4}
            id="guests"
            type="number"
            className="rounded border border-gray-300 px-3 py-2 text-sm outline-none w-20"
            placeholder="0"
          />
        </div>

        {/* Search Button */}
        <button
          type="submit"
          className="flex items-center justify-center gap-2 rounded-md bg-black px-6 py-3 text-white font-medium hover:bg-gray-900 transition-all md:self-end w-full md:w-auto"
        >
          <img src={assets.searchIcon} alt="search" className="h-5" />
          <span>Search</span>
        </button>
      </form>
    </div>
  );
};

export default Hero;
