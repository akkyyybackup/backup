import React from "react";
import { useForm } from "react-hook-form";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import {
  Card,
  CardBody,
  Input,
  Textarea,
  Button,
  Typography,
} from "@material-tailwind/react";

interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const Contact = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>();

  const onSubmit = (data: ContactFormData) => {
    console.log("Contact form submitted:", data);
    alert("Thank you for your message! We will get back to you soon.");
    reset();
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: "Address",
      details: [
        "123 Education Street",
        "Knowledge City, State - 123456",
        "India",
      ],
    },
    {
      icon: Phone,
      title: "Phone Numbers",
      details: [
        "+91-XXXXX-XXXXX (Main Office)",
        "+91-XXXXX-XXXXX (Admissions)",
        "+91-XXXXX-XXXXX (Principal)",
      ],
    },
    {
      icon: Mail,
      title: "Email Addresses",
      details: [
        "info@omsaividyamandir.edu",
        "admissions@omsaividyamandir.edu",
        "principal@omsaividyamandir.edu",
      ],
    },
    {
      icon: Clock,
      title: "Office Hours",
      details: [
        "Monday - Friday: 8:00 AM - 5:00 PM",
        "Saturday: 8:00 AM - 2:00 PM",
        "Sunday: Closed",
      ],
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-r from-blue-900 to-blue-700 text-center text-white">
        <h1 className="text-5xl font-bold mb-6">Contact Us</h1>
        <p className="text-xl max-w-3xl mx-auto">
          We're here to help and answer any questions you might have.
        </p>
      </section>

      {/* Contact Information */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 px-4">
          {contactInfo.map((info, i) => (
            <Card key={i} className="hover:shadow-xl transition">
              <CardBody>
                <div className="flex items-center space-x-3 mb-4">
                  <div className="bg-blue-100 p-3 rounded-full">
                    <info.icon className="h-6 w-6 text-blue-700" />
                  </div>
                  <Typography variant="h5" className="font-bold">
                    {info.title}
                  </Typography>
                </div>
                {info.details.map((detail, j) => (
                  <Typography key={j} variant="small" className="text-gray-600">
                    {detail}
                  </Typography>
                ))}
              </CardBody>
            </Card>
          ))}
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 px-4">
          {/* Form */}
          <div>
            <Typography variant="h3" className="mb-6 font-bold">
              Send us a Message
            </Typography>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <Input
                label="Full Name *"
                {...register("name", { required: "Name is required" })}
                error={!!errors.name}
              />
              {errors.name && (
                <p className="text-red-500 text-sm">{errors.name.message}</p>
              )}

              <Input
                type="email"
                label="Email Address *"
                {...register("email", {
                  required: "Email is required",
                  pattern: { value: /^\S+@\S+$/i, message: "Invalid email" },
                })}
                error={!!errors.email}
              />
              {errors.email && (
                <p className="text-red-500 text-sm">{errors.email.message}</p>
              )}

              <select
                {...register("subject", { required: "Subject is required" })}
                className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select a subject</option>
                <option value="general">General Inquiry</option>
                <option value="admissions">Admissions</option>
                <option value="Gallery">Gallery</option>
                <option value="facilities">Facilities</option>
                <option value="transport">Transportation</option>
                <option value="other">Other</option>
              </select>

              <Textarea
                label="Message *"
                {...register("message", { required: "Message is required" })}
                rows={6}
              />
              {errors.message && (
                <p className="text-red-500 text-sm">{errors.message.message}</p>
              )}

              <Button className="custom-btn">
                <span>BUTTON</span>
              </Button>
            </form>
          </div>

          {/* Map */}
          <div>
            <Typography variant="h3" className="mb-6 font-bold">
              Find Us
            </Typography>
            <div className="rounded-lg overflow-hidden shadow-lg h-64">
              <iframe
                title="School Location"
                src="https://www.google.com/maps/embed?...your-map-link..."
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-blue-900 text-white text-center">
        <Typography variant="h2" className="mb-6 font-bold">
          Visit Our Campus
        </Typography>
        <p className="text-xl mb-8 max-w-3xl mx-auto">
          Experience our facilities firsthand and meet our faculty.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button color="amber" className="rounded-full px-8 py-3">
            Schedule a Visit
          </Button>
          <Button
            variant="outlined"
            color="white"
            className="rounded-full px-8 py-3 "
          >
            Virtual Tour
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Contact;
