import { motion } from "framer-motion";
import PageWrapper from "../components/PageWrapper";

export default function Home() {
  return (
    <PageWrapper>
      <section className="relative min-h-screen flex items-center justify-center bg-black text-white overflow-hidden">
        
        {/* Background Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/20 via-purple-600/10 to-cyan-500/20 blur-3xl opacity-40"></div>

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-block mb-6 px-4 py-2 text-sm bg-white/10 border border-white/20 rounded-full backdrop-blur-md"
          >
            🚀 Software Development Company
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-bold leading-tight"
          >
            We Build{" "}
            <span className="bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
              Modern Software
            </span>{" "}
            That Scales
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="mt-6 text-lg text-gray-400 max-w-2xl mx-auto"
          >
            We design and develop high-performance web and mobile applications
            tailored to your business goals. Reliable, scalable, and built for growth.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button className="px-8 py-3 bg-indigo-600 hover:bg-indigo-500 rounded-xl font-medium transition duration-300 shadow-lg shadow-indigo-600/30">
              Get Started
            </button>

            <button className="px-8 py-3 border border-white/20 hover:bg-white/10 rounded-xl font-medium transition duration-300 backdrop-blur-md">
              View Our Work
            </button>
          </motion.div>
        </div>
      </section>
    </PageWrapper>
  );
}