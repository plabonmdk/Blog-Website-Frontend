import React from "react";
import { Link } from "react-router";
import { FaArrowRight, FaBookOpen } from "react-icons/fa";

import RecentPost from "../Components/RecentPost";
import heroImage from "../assets/background.avif";
import Footer from "../Components/Footer";

const Home = () => {
  return (
    <div className="w-full bg-slate-50">

      
      <section className="relative min-h-[500px] md:min-h-[600px] flex items-center justify-center overflow-hidden">

        {/* Background Image */}
        <img
          src={heroImage}
          alt="BlogSphere Hero"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/60"></div>

        {/* Hero Content */}
        <div className="relative z-10 w-full max-w-5xl mx-auto px-5 sm:px-8 text-center">

          {/* Small Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm text-white text-sm">
            <FaBookOpen className="text-indigo-300" />
            <span>Welcome to BlogSphere</span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight">
            WELCOME TO{" "}
            <span className="text-indigo-400">
              MY BLOG
            </span>
          </h1>

          {/* Description */}
          <p className="mt-5 md:mt-7 max-w-3xl mx-auto text-base sm:text-lg md:text-xl text-gray-200 leading-7 md:leading-8">
            Dive into a world of creativity, insights, and inspiration.
            Discover amazing stories, useful ideas, and extraordinary
            moments in the ordinary.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">

            <Link
              to="/"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg transition duration-300 shadow-lg hover:shadow-indigo-500/30"
            >
              Explore Posts
              <FaArrowRight className="text-sm" />
            </Link>

            <Link
              to="/profile"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 border border-white/30 backdrop-blur-sm text-white font-semibold rounded-lg transition duration-300"
            >
              My Profile
            </Link>

          </div>

        </div>

        {/* Bottom Gradient */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-slate-50 to-transparent"></div>

      </section>


       
      <section className="   px-4 sm:px-6">

          

          {/* Recent Posts */}
          <RecentPost />

        

      </section>


     
      <Footer />

    </div>
  );
};

export default Home;

