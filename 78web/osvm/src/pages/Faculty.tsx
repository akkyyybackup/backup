import React, { useState } from "react";
import { Users, Award, BookOpen } from "lucide-react";

const faculty = {
  english: [
    {
      name: "Mrs. Neha Gupta",
      role: "Vice Principal",
      subject: "Mathematics",
      experience: "18+ years",
      img: "/hero1.png",
    },
    {
      name: "Mr. Rajesh Kumar",
      role: "Faculty",
      subject: "Physics",
      experience: "12+ years",
      img: "/faculty/teacher1.jpg",
    },
    {
      name: "Ms. Priya Singh",
      role: "Faculty",
      subject: "Commerce",
      experience: "10+ years",
      img: "/faculty/teacher2.jpg",
    },
  ],
  hindi: [
    {
      name: "Mr. Suresh Yadav",
      role: "Faculty",
      subject: "Hindi",
      experience: "15+ years",
      img: "/faculty/hindi1.jpg",
    },
    {
      name: "Mrs. Rekha Sharma",
      role: "Faculty",
      subject: "Sanskrit",
      experience: "12+ years",
      img: "/faculty/hindi2.jpg",
    },
    {
      name: "Mr. Dinesh Verma",
      role: "Faculty",
      subject: "Social Science",
      experience: "14+ years",
      img: "/faculty/hindi3.jpg",
    },
  ],
};

const Faculty = () => {
  const [medium, setMedium] = useState<"english" | "hindi">("english");

  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Meet Our Faculty
          </h2>
          <p className="text-lg text-gray-600 mb-6">
            Experienced teachers across {medium === "english" ? "English" : "Hindi"} Medium
          </p>

          {/* Toggle */}
          <div className="inline-flex bg-gray-200 rounded-lg p-1">
            <button
              className={`px-6 py-2 rounded-lg font-semibold transition ${
                medium === "english"
                  ? "bg-amber-500 text-white shadow"
                  : "text-gray-700 hover:bg-gray-300"
              }`}
              onClick={() => setMedium("english")}
            >
              English Medium
            </button>
            <button
              className={`px-6 py-2 rounded-lg font-semibold transition ${
                medium === "hindi"
                  ? "bg-amber-500 text-white shadow"
                  : "text-gray-700 hover:bg-gray-300"
              }`}
              onClick={() => setMedium("hindi")}
            >
              Hindi Medium
            </button>
          </div>
        </div>

        {/* Faculty Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {faculty[medium].map((member, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-2xl transition duration-500"
            >
              <img
                src={member.img}
                alt={member.name}
                className="w-full h-64 object-cover group-hover:scale-110 transition duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent opacity-80 flex flex-col justify-end p-3">
                <h3 className="text-xl font-bold text-white">
                  {member.name}
                </h3>
                <p className="text-amber-400 font-semibold">{member.role}</p>
                <p className="text-gray-200">{member.subject}</p>
                <p className="text-gray-300 text-sm">
                  Experience: {member.experience}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Why Our Teachers */}
        <div className="mt-20 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-10">
            Why Choose Our Faculty?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Users className="h-10 w-10 text-amber-600" />,
                title: "Student-Centered",
                desc: "Personalized attention for every student’s growth.",
              },
              {
                icon: <BookOpen className="h-10 w-10 text-amber-600" />,
                title: "Experienced",
                desc: "Highly qualified teachers with proven expertise.",
              },
              {
                icon: <Award className="h-10 w-10 text-amber-600" />,
                title: "Excellence Driven",
                desc: "Focus on Gallery and holistic development.",
              },
            ].map((feature, i) => (
              <div
                key={i}
                className="bg-white p-8 rounded-2xl shadow hover:shadow-lg transition transform hover:-translate-y-1"
              >
                <div className="mb-4 flex justify-center">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Faculty;
