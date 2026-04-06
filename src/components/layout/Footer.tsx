import Link from "next/link";
import { Plane, Phone, Mail, MapPin, Share2, Globe, Send } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Our Gallery", href: "/gallery" },
    { name: "Contact Us", href: "/contact" },
  ];

  const destinations = [
    { name: "Goa", href: "/gallery?f=domestic" },
    { name: "Kerala", href: "/gallery?f=domestic" },
    { name: "Thailand", href: "/gallery?f=international" },
    { name: "Bali", href: "/gallery?f=international" },
  ];

  return (
    <footer className="bg-dark text-white pt-16 pb-8 border-t border-tour_text/20">
      <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        {/* Company Info */}
        <div className="space-y-6">
          <Link href="/" className="flex items-center gap-2">
            <Plane className="h-8 w-8 text-secondary" />
            <span className="text-2xl font-display font-bold">
              Tour<span className="text-secondary">shut</span>
            </span>
          </Link>
          <p className="text-light/70 text-sm leading-relaxed">
            Tourshut starts where your imagination ends. We curate the most memorable travel experiences for you and your loved ones.
          </p>
          <div className="flex gap-4">
            <Link href="mailto:info@tourshut.in" className="p-2 bg-light/10 rounded-full hover:bg-secondary hover:text-white transition-all duration-300">
              <Mail className="h-5 w-5" />
            </Link>
            <Link href="tel:+917044336277" className="p-2 bg-light/10 rounded-full hover:bg-secondary hover:text-white transition-all duration-300">
              <Phone className="h-5 w-5" />
            </Link>
          </div>
        </div>

        {/* Quick Links */}
        <div className="space-y-6">
          <h4 className="text-xl font-bold text-secondary uppercase tracking-wider">Quick Links</h4>
          <ul className="space-y-3">
            {quickLinks.map((link) => (
              <li key={link.name}>
                <Link href={link.href} className="text-light/70 hover:text-secondary transition-colors">
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Popular Destinations */}
        <div className="space-y-6">
          <h4 className="text-xl font-bold text-secondary uppercase tracking-wider">Popular Destinations</h4>
          <ul className="space-y-3">
            {destinations.map((dest) => (
              <li key={dest.name}>
                <Link href={dest.href} className="text-light/70 hover:text-secondary transition-colors">
                  {dest.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div className="space-y-6">
          <h4 className="text-xl font-bold text-secondary uppercase tracking-wider">Get in Touch</h4>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <MapPin className="h-5 w-5 text-secondary flex-shrink-0" />
              <span className="text-light/70 text-sm">
                Kalyani, Nadia district, West Bengal, India
              </span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="h-5 w-5 text-secondary flex-shrink-0" />
              <span className="text-light/70 text-sm">+91 7044336277</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="h-5 w-5 text-secondary flex-shrink-0" />
              <span className="text-light/70 text-sm">info@tourshut.in</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-8 border-t border-light/10 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-light/40 text-xs text-center md:text-left">
          &copy; {currentYear} Tourshut. All rights reserved.
        </p>
        <p className="text-light/40 text-xs text-center md:text-right">
          Designed with ❤️ by Soham Neogi
        </p>
      </div>
    </footer>
  );
};

export default Footer;
