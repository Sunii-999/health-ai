'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

export default function HomePage() {
  return (
    <div className="relative flex flex-col items-center justify-start min-h-screen bg-black overflow-hidden px-6 pt-20 pb-12 font-sans">
      
      {/* Background - The "Just Do It." Vibe */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-0 left-0 w-full h-full bg-black/50 z-10"></div>
        <img
          src="https://images.pexels.com/photos/936094/pexels-photo-936094.jpeg"
          alt="Athlete in motion"
          className="w-full h-full object-cover object-center scale-110"
        />
      </div>

      {/* Hero Content - Centered and Punchy */}
      <div className="relative z-20 flex flex-col items-center justify-center text-center mt-24 md:mt-40">
        
        {/* Main Header with Staggered Animation */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-6xl md:text-8xl font-black text-white uppercase tracking-tighter leading-none"
        >
          FITAI
        </motion.h1>

        {/* Tagline - Bold and Direct */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-2xl text-gray-200 mt-4 max-w-2xl font-semibold italic"
        >
          Your AI-powered workout companion.
        </motion.p>
        
        {/* CTA Buttons - The Call to Action */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-10 flex flex-col sm:flex-row gap-4 w-full max-w-xs md:max-w-md px-4"
        >
          <Link
            href="/auth"
            className="flex-1 px-8 py-4 bg-white text-black font-bold uppercase rounded-lg shadow-xl transform transition-transform duration-300 hover:scale-105"
          >
            Get Started
          </Link>
          <Link
            href="/about"
            className="flex-1 px-8 py-4 border border-white text-white font-bold uppercase rounded-lg shadow-md transform transition-transform duration-300 hover:bg-white hover:text-black hover:scale-105"
          >
            Learn More
          </Link>
        </motion.div>
      </div>

      {/* The Athlete's Quote/Mantra */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.5 }}
        className="relative z-20 text-center mt-20 max-w-4xl"
      >
        <p className="text-4xl md:text-6xl text-white font-black italic tracking-tight leading-tight">
          "The only one who can stop you is you."
        </p>
        <p className="text-sm md:text-md text-gray-400 font-medium mt-4 uppercase tracking-wider">
          <span className="text-red-500">//</span> FITAI
        </p>
      </motion.div>
    </div>
  )
}