import { motion } from "framer-motion";

function Hero() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-24">

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center"
      >

        <h1 className="text-5xl md:text-7xl font-bold text-gray-800">
          Analyze Your Resume
          <span className="block text-emerald-600">
            With AI
          </span>
        </h1>

        <p className="mt-6 text-lg text-gray-600 max-w-3xl mx-auto">
          Get ATS Score, Placement Readiness,
          Skills Gap Analysis and Career
          Recommendations using AI.
        </p>

        <div className="mt-10 flex justify-center gap-4 flex-wrap">

          <button className="bg-emerald-500 text-white px-8 py-4 rounded-2xl hover:scale-105 transition">
            Get Started
          </button>

          <button className="border border-emerald-500 text-emerald-600 px-8 py-4 rounded-2xl hover:bg-emerald-50 transition">
            Learn More
          </button>

        </div>

      </motion.div>
    </section>
  );
}

export default Hero;