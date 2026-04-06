"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

const categories = [
  "All",
  "Domestic",
  "International",
  "Beaches",
  "Mountains",
  "Heritage",
];

const galleryImages = [
  { id: 1, title: "Goa Beaches", category: "Beaches", type: "Domestic", url: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=800&auto=format&fit=crop" },
  { id: 2, title: "Kerala Backwaters", category: "Domestic", type: "Domestic", url: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=800&auto=format&fit=crop" },
  { id: 3, title: "Manali Snow", category: "Mountains", type: "Domestic", url: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=800&auto=format&fit=crop" },
  { id: 4, title: "Rajasthan Palace", category: "Heritage", type: "Domestic", url: "https://images.unsplash.com/photo-1477587458883-47145ed94245?q=80&w=800&auto=format&fit=crop" },
  { id: 5, title: "Bali Temple", category: "International", type: "International", url: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=800&auto=format&fit=crop" },
  { id: 6, title: "Dubai Skyline", category: "International", type: "International", url: "https://images.unsplash.com/photo-1518684079-3c830dcef090?q=80&w=800&auto=format&fit=crop" },
  { id: 7, title: "Paris Eiffel", category: "International", type: "International", url: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=800&auto=format&fit=crop" },
  { id: 8, title: "Ladakh Mountains", category: "Mountains", type: "Domestic", url: "https://images.unsplash.com/photo-1590050752117-2ab110cdbc7a?q=80&w=800&auto=format&fit=crop" },
  { id: 9, title: "Darjeeling Tea Garden", category: "Mountains", type: "Domestic", url: "https://images.unsplash.com/photo-1746175832129-fddb132c075c?q=80&w=800&auto=format&fit=crop" },
  { id: 10, title: "Thai Islands", category: "Beaches", type: "International", url: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?q=80&w=800&auto=format&fit=crop" },
  { id: 11, title: "Hampi Heritage", category: "Heritage", type: "Domestic", url: "https://images.unsplash.com/photo-1609948543911-7f01ff385be5?q=80&w=685&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
  { id: 12, title: "Swiss Alps", category: "Mountains", type: "International", url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=800&auto=format&fit=crop" },
  { id: 13, title: "Santorini Sunset", category: "Beaches", type: "International", url: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=800&auto=format&fit=crop" },
  { id: 14, title: "Shimla Hills", category: "Mountains", type: "Domestic", url: "https://images.unsplash.com/photo-1629814361541-036132d7cf7d?q=80&w=800&auto=format&fit=crop" },
  { id: 15, title: "Maldives Resort", category: "Beaches", type: "International", url: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=800&auto=format&fit=crop" },
  { id: 16, title: "Grand Canyon", category: "Mountains", type: "International", url: "https://images.unsplash.com/photo-1615551043360-33de8b5f410c?q=80&w=800&auto=format&fit=crop" },
  { id: 17, title: "Rome Colosseum", category: "Heritage", type: "International", url: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?q=80&w=800&auto=format&fit=crop" },
  { id: 18, title: "Kyoto Temple", category: "Heritage", type: "International", url: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=800&auto=format&fit=crop" },
  { id: 19, title: "Sydney Opera House", category: "International", type: "International", url: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?q=80&w=800&auto=format&fit=crop" },
  { id: 20, title: "Seychelles Beaches", category: "Beaches", type: "International", url: "https://images.unsplash.com/photo-1544085311-11a028465b03?q=80&w=800&auto=format&fit=crop" },
];

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [index, setIndex] = useState(-1);

  const filteredImages = galleryImages.filter((img) => {
    if (activeFilter === "All") return true;
    return img.category === activeFilter || img.type === activeFilter;
  });

  const slides = filteredImages.map((img) => ({ src: img.url, title: img.title }));

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-dark text-white py-24 relative overflow-hidden font-display">
        <div className="absolute inset-0 opacity-40">
          <Image
            src="https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=1920&auto=format&fit=crop"
            alt="Gallery Hero Background"
            fill
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-primary/20 pattern-grid opacity-30" />
        <div className="max-w-7xl mx-auto px-4 md:px-8 text-center relative z-10 space-y-4">
          <h1 className="text-4xl md:text-6xl font-display text-white italic">Our Gallery</h1>
          <p className="text-white text-xl md:text-2xl font-display italic underline decoration-secondary underline-offset-8">
            Glimpse of the world through our eyes.
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="sticky top-16 md:top-20 z-40 bg-white/80 backdrop-blur-md border-b border-light py-4">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-wrap justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${activeFilter === cat
                  ? "bg-primary text-white"
                  : "bg-light text-tour_text hover:bg-dark/10"
                }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Grid */}
      <section className="section-padding py-12 md:py-20 min-h-[600px]">
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredImages.map((img, i) => (
              <motion.div
                key={img.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group relative aspect-[4/5] rounded-3xl overflow-hidden cursor-pointer shadow-md hover:shadow-2xl"
                onClick={() => setIndex(i)}
              >
                <Image
                  src={img.url}
                  alt={img.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 p-8 w-full translate-y-4 group-hover:translate-y-0 transition-transform duration-300 opacity-0 group-hover:opacity-100">
                  <p className="text-secondary text-xs font-bold uppercase tracking-widest mb-1">{img.category}</p>
                  <h4 className="text-white text-2xl font-display">{img.title}</h4>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredImages.length === 0 && (
          <div className="text-center py-24 text-tour_text/40">
            No images found in this category.
          </div>
        )}
      </section>

      {/* CTA */}
      <section className="bg-primary py-16 text-center text-white font-display italic text-2xl italic px-4">
        <div className="max-w-3xl mx-auto space-y-6">
          <p>Inspired? Let us plan your dream trip with Tourshut.</p>
          <Link href="/contact" className="btn-secondary not-italic text-lg px-10 py-3 mx-auto inline-block">
            Plan My Trip
          </Link>
        </div>
      </section>

      <Lightbox
        open={index >= 0}
        index={index}
        close={() => setIndex(-1)}
        slides={slides}
      />
    </div>
  );
}
