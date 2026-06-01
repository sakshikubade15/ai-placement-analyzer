import {
  FaRobot,
  FaChartLine,
  FaBriefcase,
  FaFileAlt,
} from "react-icons/fa";

function Features() {
  const features = [
    {
      title: "ATS Score",
      icon: <FaFileAlt />,
      desc: "Analyze resume ATS compatibility.",
    },
    {
      title: "Placement Score",
      icon: <FaChartLine />,
      desc: "Know your placement readiness.",
    },
    {
      title: "AI Suggestions",
      icon: <FaRobot />,
      desc: "Get intelligent resume insights.",
    },
    {
      title: "Career Guidance",
      icon: <FaBriefcase />,
      desc: "Receive role recommendations.",
    },
  ];

  return (
    <section
      id="features"
      className="max-w-7xl mx-auto px-6 py-20"
    >
      <h2 className="text-center text-4xl font-bold text-gray-800 mb-12">
        Features
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

        {features.map((feature, index) => (
          <div
            key={index}
            className="bg-white/60 backdrop-blur-lg rounded-3xl p-6 border border-green-100 shadow-lg hover:-translate-y-2 transition"
          >
            <div className="text-4xl text-emerald-500 mb-4">
              {feature.icon}
            </div>

            <h3 className="text-xl font-semibold mb-2">
              {feature.title}
            </h3>

            <p className="text-gray-600">
              {feature.desc}
            </p>
          </div>
        ))}

      </div>
    </section>
  );
}

export default Features;