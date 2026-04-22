import { motion } from "framer-motion";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";
import { Phone, MapPin, Clock, Award, Users, Sparkles } from "lucide-react";

const containerVariants: any = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};

const itemVariants: any = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
    },
  },
};

export default function Home() {
  const [formData, setFormData] = useState({
    patientName: "",
    phone: "",
    email: "",
    reasonForVisit: "",
    preferredDate: "",
    preferredTime: "",
  });

  const createAppointment = trpc.appointments.create.useMutation({
    onSuccess: () => {
      toast.success("Appointment booked successfully! We'll contact you soon.");
      setFormData({
        patientName: "",
        phone: "",
        email: "",
        reasonForVisit: "",
        preferredDate: "",
        preferredTime: "",
      });
    },
    onError: (error) => {
      toast.error(error.message || "Failed to book appointment");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !formData.patientName ||
      !formData.phone ||
      !formData.email ||
      !formData.reasonForVisit ||
      !formData.preferredDate ||
      !formData.preferredTime
    ) {
      toast.error("Please fill in all fields");
      return;
    }
    createAppointment.mutate(formData);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-border">
        <div className="container flex items-center justify-between h-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-2xl font-bold text-accent"
          >
            Dr. MCD van Rooyen
          </motion.div>
          <div className="hidden md:flex gap-8">
            {["About", "Services", "Testimonials", "Contact"].map((item) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase()}`}
                whileHover={{ scale: 1.05 }}
                className="text-foreground hover:text-accent transition-colors"
              >
                {item}
              </motion.a>
            ))}
          </div>
          <motion.a
            href="#booking"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-primary"
          >
            Book Now
          </motion.a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-white via-blue-50 to-teal-50">
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
              rotate: [0, 5, 0],
            }}
            transition={{ duration: 8, repeat: Infinity }}
            className="absolute top-20 right-20 w-96 h-96 bg-accent/10 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              scale: [1, 1.05, 1],
              rotate: [0, -3, 0],
            }}
            transition={{ duration: 10, repeat: Infinity }}
            className="absolute bottom-20 left-20 w-80 h-80 bg-blue-400/10 rounded-full blur-3xl"
          />
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="container relative z-10 text-center"
        >
          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-7xl font-bold text-foreground mb-6"
          >
            Dr. MCD van Rooyen
          </motion.h1>
          <motion.p
            variants={itemVariants}
            className="text-xl md:text-2xl text-accent font-semibold mb-4"
          >
            Dermatology Specialist
          </motion.p>
          <motion.p
            variants={itemVariants}
            className="text-lg text-muted-foreground mb-8 flex items-center justify-center gap-2"
          >
            <MapPin className="w-5 h-5" />
            Witbank, Mpumalanga
          </motion.p>
          <motion.div
            variants={itemVariants}
            className="flex gap-4 justify-center flex-wrap"
          >
            <motion.a
              href="#booking"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary"
            >
              Book Appointment
            </motion.a>
            <motion.a
              href="#about"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-secondary bg-white text-foreground border-foreground/20"
            >
              Learn More
            </motion.a>
          </motion.div>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="section-spacing bg-white">
        <div className="container">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.h2
              variants={itemVariants}
              className="text-4xl font-bold text-center mb-12 text-foreground"
            >
              About Dr. MCD van Rooyen
            </motion.h2>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div
                variants={itemVariants}
                className="relative h-96 bg-gradient-to-br from-accent/20 to-blue-400/20 rounded-lg overflow-hidden"
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <Award className="w-24 h-24 text-accent mx-auto mb-4" />
                    <p className="text-lg font-semibold text-foreground">
                      Professional Photo
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                variants={itemVariants}
                className="space-y-6"
              >
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Dr. MCD van Rooyen is a highly qualified dermatologist with extensive experience in medical, cosmetic, and surgical dermatology. With a passion for providing exceptional patient care and staying at the forefront of dermatological innovation, Dr. van Rooyen has earned a stellar reputation for delivering outstanding results.
                </p>
                <div className="space-y-4">
                  <div className="flex gap-4">
                    <Award className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-semibold text-foreground">Board Certified</h3>
                      <p className="text-muted-foreground">Certified dermatologist with advanced credentials</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <Users className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-semibold text-foreground">Patient-Centered Care</h3>
                      <p className="text-muted-foreground">Dedicated to personalized treatment plans</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <Sparkles className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-semibold text-foreground">Latest Technology</h3>
                      <p className="text-muted-foreground">Utilizing cutting-edge dermatological equipment</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="section-spacing bg-gradient-to-br from-blue-50 to-teal-50">
        <div className="container">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.h2
              variants={itemVariants}
              className="text-4xl font-bold text-center mb-12 text-foreground"
            >
              Our Services
            </motion.h2>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: "Medical Dermatology",
                  description:
                    "Treatment of skin conditions including acne, eczema, psoriasis, and other dermatological disorders with evidence-based therapies.",
                  icon: "🏥",
                },
                {
                  title: "Cosmetic Dermatology",
                  description:
                    "Aesthetic treatments including laser therapy, chemical peels, and injectables to enhance your natural beauty.",
                  icon: "✨",
                },
                {
                  title: "Surgical Dermatology",
                  description:
                    "Advanced surgical procedures including mole removal, skin cancer treatment, and other surgical interventions.",
                  icon: "🔬",
                },
              ].map((service, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ y: -10 }}
                  className="glass p-8 rounded-lg border border-white/20 backdrop-blur-md"
                >
                  <div className="text-5xl mb-4">{service.icon}</div>
                  <h3 className="text-2xl font-bold text-foreground mb-4">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Doctor Profile Section */}
      <section className="section-spacing bg-white">
        <div className="container">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.h2
              variants={itemVariants}
              className="text-4xl font-bold text-center mb-12 text-foreground"
            >
              Professional Profile
            </motion.h2>

            <div className="grid md:grid-cols-2 gap-12">
              <motion.div
                variants={itemVariants}
                className="relative h-96 bg-gradient-to-br from-accent/20 to-blue-400/20 rounded-lg overflow-hidden"
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <Award className="w-24 h-24 text-accent mx-auto mb-4" />
                    <p className="text-lg font-semibold text-foreground">
                      Professional Credentials
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                variants={itemVariants}
                className="space-y-6"
              >
                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-4">
                    Qualifications & Experience
                  </h3>
                  <ul className="space-y-3 text-muted-foreground">
                    <li className="flex gap-3">
                      <span className="text-accent font-bold">•</span>
                      <span>Bachelor of Medicine, Bachelor of Surgery (MBChB)</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-accent font-bold">•</span>
                      <span>Specialist Qualification in Dermatology</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-accent font-bold">•</span>
                      <span>Advanced training in Surgical Dermatology</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-accent font-bold">•</span>
                      <span>Over 15 years of clinical experience</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-accent font-bold">•</span>
                      <span>Member of professional dermatology associations</span>
                    </li>
                  </ul>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="section-spacing bg-gradient-to-br from-blue-50 to-teal-50">
        <div className="container">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.h2
              variants={itemVariants}
              className="text-4xl font-bold text-center mb-12 text-foreground"
            >
              Patient Testimonials
            </motion.h2>

            <div className="grid md:grid-cols-2 gap-8">
              {[
                {
                  quote: "Knew immediately what was wrong",
                  author: "Satisfied Patient",
                  rating: 5,
                },
                {
                  quote: "Professional, caring, and highly skilled. Highly recommended!",
                  author: "Another Patient",
                  rating: 5,
                },
              ].map((testimonial, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="glass p-8 rounded-lg border border-white/20 backdrop-blur-md"
                >
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <span key={i} className="text-yellow-400 text-2xl">
                        ★
                      </span>
                    ))}
                  </div>
                  <p className="text-lg italic text-foreground mb-4">
                    "{testimonial.quote}"
                  </p>
                  <p className="font-semibold text-accent">
                    - {testimonial.author}
                  </p>
                </motion.div>
              ))}
            </div>

            <motion.div
              variants={itemVariants}
              className="text-center mt-12"
            >
              <p className="text-2xl font-bold text-foreground mb-2">
                5.0 Rating
              </p>
              <p className="text-muted-foreground">Based on patient reviews</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Booking Form Section */}
      <section id="booking" className="section-spacing bg-white">
        <div className="container max-w-2xl">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.h2
              variants={itemVariants}
              className="text-4xl font-bold text-center mb-12 text-foreground"
            >
              Book Your Appointment
            </motion.h2>

            <motion.form
              variants={itemVariants}
              onSubmit={handleSubmit}
              className="space-y-6 glass p-8 rounded-lg border border-white/20 backdrop-blur-md"
            >
              <div className="space-y-2">
                <Label htmlFor="name">Patient Name</Label>
                <Input
                  id="name"
                  placeholder="Your full name"
                  value={formData.patientName}
                  onChange={(e) =>
                    setFormData({ ...formData, patientName: e.target.value })
                  }
                  className="bg-white/50"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    placeholder="Your phone number"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    className="bg-white/50"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="bg-white/50"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="reason">Reason for Visit</Label>
                <Select
                  value={formData.reasonForVisit}
                  onValueChange={(value) =>
                    setFormData({ ...formData, reasonForVisit: value })
                  }
                >
                  <SelectTrigger className="bg-white/50">
                    <SelectValue placeholder="Select reason for visit" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="medical">Medical Dermatology</SelectItem>
                    <SelectItem value="cosmetic">Cosmetic Dermatology</SelectItem>
                    <SelectItem value="surgical">Surgical Dermatology</SelectItem>
                    <SelectItem value="consultation">General Consultation</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="date">Preferred Date</Label>
                  <Input
                    id="date"
                    type="date"
                    value={formData.preferredDate}
                    onChange={(e) =>
                      setFormData({ ...formData, preferredDate: e.target.value })
                    }
                    className="bg-white/50"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="time">Preferred Time</Label>
                  <Input
                    id="time"
                    type="time"
                    value={formData.preferredTime}
                    onChange={(e) =>
                      setFormData({ ...formData, preferredTime: e.target.value })
                    }
                    className="bg-white/50"
                  />
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={createAppointment.isPending}
                className="btn-primary w-full"
              >
                {createAppointment.isPending ? "Booking..." : "Book Appointment"}
              </motion.button>
            </motion.form>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section-spacing bg-gradient-to-br from-blue-50 to-teal-50">
        <div className="container">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.h2
              variants={itemVariants}
              className="text-4xl font-bold text-center mb-12 text-foreground"
            >
              Contact Information
            </motion.h2>

            <div className="grid md:grid-cols-3 gap-8 mb-12">
              {[
                {
                  icon: Phone,
                  title: "Phone",
                  content: "013 690 xxxx",
                },
                {
                  icon: MapPin,
                  title: "Location",
                  content: "Witbank, Mpumalanga",
                },
                {
                  icon: Clock,
                  title: "Hours",
                  content: "Monday - Friday: 8am - 5pm",
                },
              ].map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    className="glass p-8 rounded-lg border border-white/20 backdrop-blur-md text-center"
                  >
                    <Icon className="w-12 h-12 text-accent mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-foreground mb-2">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground">{item.content}</p>
                  </motion.div>
                );
              })}
            </div>

            {/* Map Placeholder */}
            <motion.div
              variants={itemVariants}
              className="relative h-96 bg-gradient-to-br from-accent/20 to-blue-400/20 rounded-lg overflow-hidden border border-white/20"
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-24 h-24 text-accent mx-auto mb-4" />
                  <p className="text-lg font-semibold text-foreground">
                    Map Location: Witbank, Mpumalanga
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-white py-12">
        <div className="container">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="grid md:grid-cols-4 gap-8 mb-8">
              <motion.div variants={itemVariants}>
                <h3 className="text-xl font-bold mb-4">Dr. MCD van Rooyen</h3>
                <p className="text-white/70">
                  Professional dermatology services in Witbank, Mpumalanga
                </p>
              </motion.div>

              <motion.div variants={itemVariants}>
                <h4 className="font-bold mb-4">Services</h4>
                <ul className="space-y-2 text-white/70">
                  <li>Medical Dermatology</li>
                  <li>Cosmetic Dermatology</li>
                  <li>Surgical Dermatology</li>
                </ul>
              </motion.div>

              <motion.div variants={itemVariants}>
                <h4 className="font-bold mb-4">Quick Links</h4>
                <ul className="space-y-2 text-white/70">
                  <li><a href="#about" className="hover:text-white transition">About</a></li>
                  <li><a href="#services" className="hover:text-white transition">Services</a></li>
                  <li><a href="#booking" className="hover:text-white transition">Book Now</a></li>
                </ul>
              </motion.div>

              <motion.div variants={itemVariants}>
                <h4 className="font-bold mb-4">Contact</h4>
                <p className="text-white/70 mb-2">Phone: 013 690 xxxx</p>
                <p className="text-white/70">Witbank, Mpumalanga</p>
              </motion.div>
            </div>

            <motion.div
              variants={itemVariants}
              className="border-t border-white/20 pt-8 text-center text-white/70"
            >
              <p>&copy; 2026 Dr. MCD van Rooyen. All rights reserved.</p>
            </motion.div>
          </motion.div>
        </div>
      </footer>
    </div>
  );
}
