import React from "react";
import { Eye, Target, Heart, Users } from "lucide-react";
import {
  Card,
  CardBody,
  Typography,
  Avatar,
} from "@material-tailwind/react";

const About = () => {
  const values = [
    {
      icon: Eye,
      title: "Vision",
      description:
        "To be a premier educational institution that nurtures global citizens with strong moral values, critical thinking skills, and a passion for lifelong learning.",
    },
    {
      icon: Target,
      title: "Mission",
      description:
        "To provide quality education that develops intellectual, physical, emotional, and spiritual growth of students in a safe and supportive environment.",
    },
    {
      icon: Heart,
      title: "Values",
      description:
        "Integrity, Excellence, Compassion, Respect, Innovation, and Service to society form the cornerstone of our educational philosophy.",
    },
    {
      icon: Users,
      title: "Community",
      description:
        "Building a strong community of learners, educators, parents, and stakeholders working together for student success.",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-28 bg-[#1976D2]">
        <div className="max-w-6xl mx-auto px-6 text-center text-white">
          <Typography variant="h1" className="mb-6 font-bold tracking-tight">
            About Om Sai Vidya Mandir
          </Typography>
          <Typography variant="lead" className="max-w-3xl mx-auto opacity-90">
            Established with a vision to provide quality education and build
            character, we have been shaping young minds for over 15 years.
          </Typography>
        </div>
      </section>

      {/* History Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center px-6">
          <div>
            <Typography variant="h2" className="mb-6 text-gray-900 font-bold">
              Our Journey
            </Typography>
            <Typography className="mb-4 text-gray-700 leading-relaxed">
              Founded in 2009, Om Sai Vidya Mandir began as a dream to create an
              educational institution that would not only impart knowledge but
              also instill values and character in young minds.
            </Typography>
            <Typography className="mb-4 text-gray-700 leading-relaxed">
              Over the years, we have grown from a small school with 50 students
              to a thriving educational community of over 500 students, while
              maintaining our commitment to personalized attention and quality
              education.
            </Typography>
            <Typography className="text-gray-700 leading-relaxed">
              Today, we stand proud as a CBSE affiliated institution offering
              comprehensive 10+2 education with multiple streams, preparing
              students for higher education and successful careers.
            </Typography>
          </div>

          <Card
            className="rounded-2xl shadow-2xl overflow-hidden"
            shadow={true}
          >
            <div
              className="h-[400px] bg-cover bg-center"
              style={{
                backgroundImage:
                  'url("https://images.pexels.com/photos/5212317/pexels-photo-5212317.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop")',
              }}
            />
          </Card>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <Typography variant="h2" className="font-bold text-gray-900 mb-4">
              Our Core Values
            </Typography>
            <Typography variant="lead" className="text-gray-600">
              The principles that guide everything we do
            </Typography>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {values.map((value, index) => (
              <Card
                key={index}
                className="p-6 rounded-2xl shadow-lg hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 bg-white/80 backdrop-blur-sm"
              >
                <CardBody className="flex space-x-5">
                  <div className="bg-indigo-100 p-4 rounded-full">
                    <value.icon className="h-8 w-8 text-indigo-600" />
                  </div>
                  <div>
                    <Typography
                      variant="h4"
                      className="text-gray-900 mb-2 font-semibold"
                    >
                      {value.title}
                    </Typography>
                    <Typography className="text-gray-600 leading-relaxed">
                      {value.description}
                    </Typography>
                  </div>
                </CardBody>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <Typography variant="h2" className="font-bold text-gray-900 mb-4">
              Leadership Team
            </Typography>
            <Typography variant="lead" className="text-gray-600">
              Meet the dedicated professionals guiding our institution
            </Typography>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              {
                name: "Dr. Rajesh Kumar",
                role: "Principal",
                img: "https://images.pexels.com/photos/5212345/pexels-photo-5212345.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
                desc: "M.Ed, Ph.D. in Education, 20+ years experience",
              },
              {
                name: "Mrs. Priya Sharma",
                role: "Vice Principal",
                img: "https://images.pexels.com/photos/3777943/pexels-photo-3777943.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
                desc: "M.Sc, B.Ed, 15+ years experience",
              },
              {
                name: "Mr. Amit Gupta",
                role: "Academic Director",
                img: "https://images.pexels.com/photos/5212671/pexels-photo-5212671.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
                desc: "M.A, B.Ed, 18+ years experience",
              },
            ].map((leader, idx) => (
              <Card
                key={idx}
                className="p-6 text-center rounded-2xl shadow-lg hover:shadow-2xl transition duration-300"
              >
                <Avatar
                  src={leader.img}
                  alt={leader.name}
                  variant="circular"
                  className="w-32 h-32 mx-auto mb-4 ring-4 ring-indigo-200"
                />
                <Typography variant="h5" className="text-gray-900 font-semibold">
                  {leader.name}
                </Typography>
                <Typography className="text-indigo-600 mb-2 font-medium">
                  {leader.role}
                </Typography>
                <Typography className="text-sm text-gray-500">
                  {leader.desc}
                </Typography>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
