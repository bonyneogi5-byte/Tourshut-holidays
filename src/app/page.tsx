"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { 
  Plane, 
  MapPin, 
  Users, 
  Calendar, 
  Award, 
  ShieldCheck, 
  Clock, 
  ArrowRight,
  Star
} from "lucide-react";

export default function Home() {
  const stats = [
    { label: "Happy Travelers", value: "500+", icon: Users },
    { label: "Destinations", value: "50+", icon: MapPin },
    { label: "Years Experience", value: "10+", icon: Award },
    { label: "Customer Satisfaction", value: "100%", icon: ShieldCheck },
  ];

  const features = [
    {
      title: "International Packages",
      description: "Explore the world's most iconic destinations with our curated international tours.",
      icon: Plane,
    },
    {
      title: "Domestic Tours",
      description: "Discover the hidden gems of India, from the Himalayas to the backwaters of Kerala.",
      icon: MapPin,
    },
    {
      title: "Custom Itineraries",
      description: "Tailor-made travel plans that fit your budget, preference, and schedule.",
      icon: Calendar,
    },
    {
      title: "24/7 Support",
      description: "Our dedicated team is always available to assist you throughout your journey.",
      icon: Clock,
    },
  ];

  const featuredDestinations = [
    { name: "Goa", image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=800&auto=format&fit=crop", type: "Domestic" },
    { name: "Kerala", image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=800&auto=format&fit=crop", type: "Domestic" },
    { name: "Thailand", image: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?q=80&w=800&auto=format&fit=crop", type: "International" },
    { name: "Bali", image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=800&auto=format&fit=crop", type: "International" },
  ];

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=1920&auto=format&fit=crop"
            alt="Travel Hero"
            fill
            className="object-cover brightness-50"
            priority
          />
        </div>
        
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-display font-bold mb-6 text-white"
          >
            Your Journey <span className="text-secondary italic">Begins</span> Here
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl mb-10 text-light/90 leading-relaxed"
          >
            Explore the world with Tourshut — domestic & international travel packages from Kalyani, West Bengal.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col md:flex-row justify-center gap-4"
          >
            <Link href="/gallery" className="btn-secondary text-lg px-10 py-4 flex items-center justify-center gap-2">
              Explore Packages <ArrowRight className="h-5 w-5" />
            </Link>
            <Link href="/contact" className="bg-white/10 backdrop-blur-md text-white border border-white/20 hover:bg-white hover:text-dark px-10 py-4 rounded-md font-medium transition-all duration-300 flex items-center justify-center">
              Contact Us
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white py-12 relative z-20 -mt-16 max-w-6xl mx-auto w-full rounded-xl shadow-2xl px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map((stat, index) => (
          <div key={index} className="text-center space-y-2 border-r last:border-0 border-light">
            <div className="flex justify-center flex-col items-center">
              <stat.icon className="h-8 w-8 text-primary mb-2" />
              <h3 className="text-3xl font-bold text-dark">{stat.value}</h3>
              <p className="text-sm text-tour_text/60">{stat.label}</p>
            </div>
          </div>
        ))}
      </section>

      {/* Features Section */}
      <section className="section-padding py-24">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl">Why Choose Tourshut</h2>
          <p className="text-tour_text/60 max-w-2xl mx-auto">
            We provide end-to-end travel solutions that ensure your journey is comfortable, memorable, and within your budget.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div 
              key={index}
              whileHover={{ y: -10 }}
              className="bg-white p-8 rounded-2xl border border-light shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className="size-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                <feature.icon className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl mb-3 font-bold">{feature.title}</h3>
              <p className="text-tour_text/70 text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="bg-dark/5 py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl">Featured Destinations</h2>
              <p className="text-tour_text/60 max-w-xl">
                Our most loved packages that offer a perfect blend of adventure and relaxation.
              </p>
            </div>
            <Link href="/gallery" className="text-primary font-bold flex items-center gap-2 hover:gap-3 transition-all duration-300">
              View all gallery <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredDestinations.map((dest, index) => (
              <Link key={index} href="/gallery" className="group relative h-[400px] rounded-2xl overflow-hidden shadow-lg">
                <Image
                  src={dest.image}
                  alt={dest.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-0 left-0 p-6 w-full">
                  <p className="text-secondary text-xs font-bold uppercase tracking-wider mb-2">{dest.type}</p>
                  <h3 className="text-white text-2xl font-display">{dest.name}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding py-24">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl italic font-display underline decoration-secondary underline-offset-8">Word from Our Travelers</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-light relative">
              <div className="flex text-secondary mb-4">
                {[1, 2, 3, 4, 5].map((s) => <Star key={s} className="h-4 w-4 fill-current" />)}
              </div>
              <p className="text-tour_text/80 text-sm italic mb-6 leading-relaxed">
                &quot;Tourshut made our anniversary trip to Bali absolutely seamless. Every detail was taken care of, from airport pickups to custom dinners.&quot;
              </p>
              <div className="flex items-center gap-4">
                <div className="size-12 bg-light rounded-full" />
                <div>
                  <h4 className="font-bold text-sm">Ankit Sharma</h4>
                  <p className="text-tour_text/50 text-xs">Traveler from Kolkata</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="section-padding py-24 px-4">
        <div className="bg-primary rounded-3xl p-12 md:p-20 text-center text-white relative overflow-hidden font-display shadow-2xl">
          <div className="absolute inset-0 opacity-30">
            <Image
              src="https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?q=80&w=1920&auto=format&fit=crop"
              alt="CTA Background"
              fill
              className="object-cover"
            />
          </div>
          <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-secondary/20 rounded-full blur-3xl" />
          
          <div className="relative z-10 space-y-8 max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-6xl text-white">Ready to start your next adventure?</h2>
            <p className="text-white/80 text-lg">
              Get a personalized quote today and discover the best deals for your dream destination.
            </p>
            <div className="flex flex-col md:flex-row justify-center gap-6">
              <Link href="/contact" className="btn-secondary text-lg px-12 py-4">
                Get a Free Quote
              </Link>
              <Link href="tel:+917044336277" className="border border-white/30 text-white hover:bg-white hover:text-primary px-12 py-4 rounded-md font-medium transition-all duration-300">
                Call Us Now
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
