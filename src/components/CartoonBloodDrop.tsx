// Cartoon blood drop mascot component
import React from 'react';
import { motion } from 'framer-motion';

const CartoonBloodDrop: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.5, duration: 0.8 }}
      className="relative mt-16 flex justify-center"
    >
      <svg
        viewBox="0 0 200 280"
        width="280"
        height="390"
        className="drop-shadow-2xl"
      >
        {/* Blood Drop Body */}
        <defs>
          <linearGradient id="bloodGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FF2D2D" />
            <stop offset="50%" stopColor="#E60000" />
            <stop offset="100%" stopColor="#CC0000" />
          </linearGradient>
          <radialGradient id="gloss" cx="30%" cy="30%">
            <stop offset="0%" stopColor="rgba(255, 255, 255, 0.4)" />
            <stop offset="100%" stopColor="rgba(255, 255, 255, 0)" />
          </radialGradient>
        </defs>

        {/* Main Drop Shape */}
        <ellipse cx="100" cy="140" rx="70" ry="90" fill="url(#bloodGradient)" />
        <path
          d="M 100 20 Q 60 50 60 100 Q 60 160 100 200 Q 140 160 140 100 Q 140 50 100 20 Z"
          fill="url(#bloodGradient)"
        />

        {/* Shine/Gloss Effect */}
        <ellipse cx="85" cy="80" rx="25" ry="35" fill="url(#gloss)" opacity="0.6" />

        {/* Left Eye */}
        <circle cx="70" cy="120" r="18" fill="white" />
        <circle cx="70" cy="120" r="12" fill="#333" />
        <circle cx="73" cy="116" r="6" fill="white" />

        {/* Right Eye */}
        <circle cx="130" cy="120" r="18" fill="white" />
        <circle cx="130" cy="120" r="12" fill="#333" />
        <circle cx="133" cy="116" r="6" fill="white" />

        {/* Smile/Mouth */}
        <path
          d="M 80 150 Q 100 165 120 150"
          stroke="#333"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
        />

        {/* Left Arm */}
        <motion.line
          x1="50"
          y1="140"
          x2="20"
          y2="120"
          stroke="#E60000"
          strokeWidth="6"
          strokeLinecap="round"
          animate={{
            rotate: [0, 20, -20, 0],
          }}
          transition={{ duration: 3, repeat: Infinity }}
        />

        {/* Right Arm */}
        <motion.line
          x1="150"
          y1="140"
          x2="180"
          y2="120"
          stroke="#E60000"
          strokeWidth="6"
          strokeLinecap="round"
          animate={{
            rotate: [0, -20, 20, 0],
          }}
          transition={{ duration: 3, repeat: Infinity }}
        />

        {/* Left Leg */}
        <ellipse cx="65" cy="230" rx="8" ry="20" fill="#E60000" />

        {/* Right Leg */}
        <ellipse cx="135" cy="230" rx="8" ry="20" fill="#E60000" />

        {/* Left Foot */}
        <ellipse cx="65" cy="255" rx="12" ry="8" fill="#333" />

        {/* Right Foot */}
        <ellipse cx="135" cy="255" rx="12" ry="8" fill="#333" />

        {/* Medical Shield Badge */}
        <g transform="translate(130, 40)">
          {/* Shield Shape */}
          <path
            d="M 0 0 L 30 0 L 30 35 Q 15 45 0 35 Z"
            fill="#87CEEB"
            stroke="#4A90E2"
            strokeWidth="1.5"
          />

          {/* Plus Sign */}
          <line
            x1="15"
            y1="10"
            x2="15"
            y2="30"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <line
            x1="6"
            y1="20"
            x2="24"
            y2="20"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </g>
      </svg>

      {/* Floating Animation Container */}
      <motion.div
        animate={{
          y: [0, -30, 0],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute inset-0"
      />
    </motion.div>
  );
};

export default CartoonBloodDrop;
