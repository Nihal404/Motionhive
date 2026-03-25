import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import JellyfishBackground from "./JellyfishBackground";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

export default function Services() {
  const [activeTab, setActiveTab] = useState('reels');

  const videoCategories = {
    reels: {
      title: "Reels Editing",
      description: "Viral short-form content that captivates and converts",
      videos: [
        "https://drive.google.com/file/d/YOUR_REELS_VIDEO_1/preview",
        "https://drive.google.com/file/d/YOUR_REELS_VIDEO_2/preview",
        "https://drive.google.com/file/d/YOUR_REELS_VIDEO_3/preview",
        "https://drive.google.com/file/d/YOUR_REELS_VIDEO_4/preview",
        "https://drive.google.com/file/d/YOUR_REELS_VIDEO_5/preview",
        "https://drive.google.com/file/d/YOUR_REELS_VIDEO_6/preview"
      ]
    },
    youtube: {
      title: "YouTube Editing",
      description: "Professional long-form content that engages audiences",
      videos: [
        "https://drive.google.com/file/d/YOUR_YOUTUBE_VIDEO_1/preview",
        "https://drive.google.com/file/d/YOUR_YOUTUBE_VIDEO_2/preview",
        "https://drive.google.com/file/d/YOUR_YOUTUBE_VIDEO_3/preview",
        "https://drive.google.com/file/d/YOUR_YOUTUBE_VIDEO_4/preview",
        "https://drive.google.com/file/d/YOUR_YOUTUBE_VIDEO_5/preview",
        "https://drive.google.com/file/d/YOUR_YOUTUBE_VIDEO_6/preview"
      ]
    },
    ads: {
      title: "Ads & Commercials",
      description: "High-converting advertisements that drive results",
      videos: [
        "https://drive.google.com/file/d/YOUR_ADS_VIDEO_1/preview",
        "https://drive.google.com/file/d/YOUR_ADS_VIDEO_2/preview",
        "https://drive.google.com/file/d/YOUR_ADS_VIDEO_3/preview",
        "https://drive.google.com/file/d/YOUR_ADS_VIDEO_4/preview",
        "https://drive.google.com/file/d/YOUR_ADS_VIDEO_5/preview",
        "https://drive.google.com/file/d/YOUR_ADS_VIDEO_6/preview"
      ]
    },
    cinematography: {
      title: "Cinematography",
      description: "Cinematic storytelling that leaves lasting impressions",
      videos: [
        "https://drive.google.com/file/d/YOUR_CINEMA_VIDEO_1/preview",
        "https://drive.google.com/file/d/YOUR_CINEMA_VIDEO_2/preview",
        "https://drive.google.com/file/d/YOUR_CINEMA_VIDEO_3/preview",
        "https://drive.google.com/file/d/YOUR_CINEMA_VIDEO_4/preview",
        "https://drive.google.com/file/d/YOUR_CINEMA_VIDEO_5/preview",
        "https://drive.google.com/file/d/YOUR_CINEMA_VIDEO_6/preview"
      ]
    }
  };

  const tabs = [
    { id: 'reels', label: 'Reels', icon: '📱' },
    { id: 'youtube', label: 'YouTube', icon: '🎥' },
    { id: 'ads', label: 'Ads', icon: '📢' },
    { id: 'cinematography', label: 'Cinematography', icon: '🎬' }
  ];

  return (
    <div className="bg-black text-white min-h-screen font-sans overflow-x-hidden relative">
      <JellyfishBackground />

      <div className="relative z-10">
      {/* HEADER */}
      <header className="flex justify-between items-center px-6 md:px-20 py-6">
        <h1 className="text-lg font-bold text-red-500">MotionHive</h1>
        <Link to="/" className="text-sm hover:text-red-400 transition-colors">← Back to Home</Link>
      </header>

      {/* HERO */}
      <section className="px-6 md:px-20 py-20 text-center">
        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="text-4xl md:text-6xl font-bold mb-6"
        >
          Our <span className="text-red-500">Services</span>
        </motion.h1>
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="text-gray-400 text-lg max-w-2xl mx-auto"
        >
          Explore our comprehensive range of video editing services. Each category showcases our expertise in different styles and formats.
        </motion.p>
      </section>

      {/* TABS */}
      <section className="px-6 md:px-20">
        <div className="flex justify-center mb-8">
          <div className="bg-zinc-900 p-2 rounded-2xl border border-zinc-700">
            <div className="flex gap-2">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-6 py-3 rounded-xl font-medium transition-all flex items-center gap-2 ${
                    activeTab === tab.id
                      ? 'bg-red-500 text-white shadow-lg'
                      : 'text-gray-300 hover:text-white hover:bg-zinc-800'
                  }`}
                >
                  <span>{tab.icon}</span>
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* CATEGORY INFO */}
        <motion.div
          key={activeTab}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold mb-4">{videoCategories[activeTab].title}</h2>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">{videoCategories[activeTab].description}</p>
        </motion.div>

        {/* VIDEOS GRID */}
        <motion.div
          key={activeTab + '-videos'}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="grid md:grid-cols-3 gap-6 mb-20"
        >
          {videoCategories[activeTab].videos.map((videoUrl, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="bg-zinc-800 rounded-2xl overflow-hidden border border-zinc-700 hover:border-red-500"
            >
              <div className="aspect-video">
                <iframe
                  src={videoUrl}
                  title={`${videoCategories[activeTab].title} Video ${i + 1}`}
                  className="w-full h-full"
                  frameBorder="0"
                  allow="autoplay"
                  allowFullScreen
                ></iframe>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* CTA SECTION */}
      <section className="px-6 md:px-20 py-20 bg-zinc-900">
        <div className="text-center max-w-2xl mx-auto">
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            className="text-3xl font-bold mb-6"
          >
            Ready to Start Your <span className="text-red-500">Project?</span>
          </motion.h2>
          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            className="text-gray-400 mb-8"
          >
            Let's discuss your vision and create something amazing together.
          </motion.p>
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            className="flex gap-4 justify-center"
          >
            <Link
              to="/pricing"
              className="bg-red-600 px-8 py-4 rounded-full hover:bg-red-700 transition-colors"
            >
              View Pricing
            </Link>
            <Link
              to="/"
              className="border border-red-500 px-8 py-4 rounded-full hover:bg-red-500 hover:text-white transition-colors"
            >
              Back to Home
            </Link>
          </motion.div>
        </div>
      </section>

      </div>
    </div>
  );
}