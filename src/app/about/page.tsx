import Image from "next/image";
import { 
  History, 
  Target, 
  Eye, 
  Heart, 
  Users, 
  CheckCircle, 
  MapPin, 
  Phone 
} from "lucide-react";

export default function About() {
  const values = [
    { title: "Transparency", icon: History },
    { title: "Customer First", icon: Heart },
    { title: "Quality Service", icon: CheckCircle },
    { title: "Reliability", icon: Users },
  ];

  const services = [
    "International Tour Packages",
    "Domestic Tour Packages",
    "Honeymoon Packages",
    "Group & Corporate Tours",
    "Hotel & Resort Bookings",
    "Visa Assistance",
    "Travel Insurance",
  ];

  return (
    <div className="pt-20">
      {/* Hero Banner */}
      <section className="relative py-32 bg-dark flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <Image
            src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=1920&auto=format&fit=crop"
            alt="About Hero"
            fill
            className="object-cover"
          />
        </div>
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-4xl md:text-6xl font-display mb-4 text-white">About Tourshut</h1>
          <p className="text-white italic text-lg md:text-xl max-w-2xl mx-auto font-display">
            Passionate travelers, professional planners — based in Kalyani, West Bengal.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="section-padding py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative h-[500px] rounded-3xl overflow-hidden shadow-2xl">
            <Image
              src="https://images.unsplash.com/photo-1544644181-1484b3fdfc62?q=80&w=800&auto=format&fit=crop"
              alt="Our Story"
              fill
              className="object-cover"
            />
          </div>
          <div className="space-y-8">
            <h2 className="text-4xl">Our Story</h2>
            <div className="space-y-6 text-tour_text/70 leading-relaxed text-lg">
              <p>
                Tourshut was born out of a simple belief — that travel should be seamless, memorable, and accessible to everyone. 
                Founded in Kalyani, West Bengal, we started as a small team of travel enthusiasts who wanted to make world-class travel experiences available to every family, couple, and adventurer in our community.
              </p>
              <p>
                Over the years, we have grown into a full-service travel agency offering curated domestic and international packages tailored to every budget and preference. From the backwaters of Kerala to the beaches of Bali, we&apos;ve helped hundreds of families create memories that last a lifetime.
              </p>
              <p className="font-bold text-dark italic">
                At Tourshut, we don&apos;t just book tickets — we design journeys.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="bg-light/30 p-12 rounded-3xl space-y-4 border border-light">
            <Target className="h-10 w-10 text-primary mb-2" />
            <h3 className="text-3xl">Our Mission</h3>
            <p className="text-tour_text/70 leading-relaxed">
              To deliver personalised, hassle-free travel experiences that exceed expectations by offering unique itineraries and superior service.
            </p>
          </div>
          <div className="bg-light/30 p-12 rounded-3xl space-y-4 border border-light">
            <Eye className="h-10 w-10 text-secondary mb-2" />
            <h3 className="text-3xl">Our Vision</h3>
            <p className="text-tour_text/70 leading-relaxed">
              To be the most trusted travel partner for every traveler from West Bengal, known for our reliability, transparency, and passion for travel.
            </p>
          </div>
        </div>
      </section>

      {/* What We Offer */}
      <section className="section-padding py-24">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl">What We Offer</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {services.map((service, index) => (
            <div key={index} className="p-6 bg-white border border-light rounded-xl hover:bg-primary hover:text-white transition-all duration-300 shadow-sm group">
              <p className="font-bold flex items-center justify-between italic">
                {service} <CheckCircle className="h-4 w-4 text-primary group-hover:text-white" />
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="bg-dark text-white py-24 relative overflow-hidden font-display">
        <div className="absolute inset-0 opacity-20">
          <Image
            src="https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=1920&auto=format&fit=crop"
            alt="Values Background"
            fill
            className="object-cover"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 md:px-8 text-center mb-16 relative z-10">
          <h2 className="text-4xl md:text-5xl text-white">Our Core Values</h2>
        </div>
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 px-4 relative z-10">
          {values.map((val, index) => (
            <div key={index} className="text-center space-y-4 p-8 bg-white/5 rounded-2xl border border-white/10 hover:bg-white/10 transition-all duration-300">
              <val.icon className="h-8 w-8 text-secondary mx-auto mb-2" />
              <h4 className="text-lg font-bold font-display text-white">{val.title}</h4>
            </div>
          ))}
        </div>
      </section>

      {/* Location */}
      <section className="section-padding py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <h2 className="text-4xl">Visit Our Office</h2>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <MapPin className="h-6 w-6 text-primary flex-shrink-0" />
                <p className="text-tour_text text-lg">Kalyani, Nadia district, West Bengal, India</p>
              </div>
              <div className="flex items-center gap-4">
                <Phone className="h-6 w-6 text-primary flex-shrink-0" />
                <p className="text-tour_text text-lg">+91 7044336277</p>
              </div>
              <div className="bg-secondary/10 p-8 rounded-2xl border-l-4 border-secondary">
                <p className="text-tour_text italic">&quot;Our doors are always open for travelers. Come visit us for a cup of coffee and a conversation about your dream destination.&quot;</p>
              </div>
            </div>
          </div>
          <div className="h-[400px] bg-light rounded-3xl overflow-hidden shadow-lg border border-light relative">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3673.471059213147!2d88.45798707509014!3d22.969699279210875!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f895bc513c76d9%3A0xd12d1e0364b6d602!2sToursHut%20Holidays!5e0!3m2!1sen!2sin!4v1775317994437!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
