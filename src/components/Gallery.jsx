import React, { useState } from 'react';
import { Instagram, Heart, MessageCircle, Eye, X, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { GALLERY_CATEGORIES, GALLERY_ITEMS } from '../data/galleryData';
import { RESTAURANT_INFO } from '../data/config';

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filteredItems = GALLERY_ITEMS.filter((item) => {
    return selectedCategory === 'all' || item.category === selectedCategory;
  });

  const openLightbox = (index) => {
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const nextLightboxImage = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((prev) => (prev + 1) % filteredItems.length);
    }
  };

  const prevLightboxImage = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
    }
  };

  return (
    <section id="gallery" className="py-20 lg:py-28 bg-gradient-to-b from-brand-dark via-zinc-950 to-brand-dark relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-brand-rose text-xs sm:text-sm font-extrabold uppercase tracking-widest px-3 py-1 rounded-full bg-brand-rose/10 border border-brand-rose/30 inline-block mb-3">
            INSTAGRAM & VIBES
          </span>
          <h2 className="font-display font-black text-3xl sm:text-5xl text-white tracking-tight">
            Moments at <span className="gradient-text-red">Zero to Hero</span>
          </h2>
          <p className="mt-4 text-zinc-400 text-base sm:text-lg">
            A glance into our food, culture, and vibrant Pulwama dining aesthetic.
          </p>
        </div>

        {/* CATEGORY FILTER TABS */}
        <div className="flex items-center justify-center gap-2 overflow-x-auto pb-4 mb-10 no-scrollbar">
          {GALLERY_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 border whitespace-nowrap ${
                selectedCategory === cat.id
                  ? 'bg-brand-rose text-white border-brand-rose shadow-glow-red'
                  : 'bg-zinc-900 text-zinc-400 border-white/10 hover:text-white hover:bg-zinc-800'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* INSTAGRAM MASONRY GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredItems.map((item, idx) => (
            <div
              key={item.id}
              onClick={() => openLightbox(idx)}
              className="group relative rounded-3xl overflow-hidden bg-zinc-900 border border-white/10 aspect-square cursor-pointer zoom-image-container shadow-xl"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover zoom-image"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-6">
                
                {/* TOP TAG */}
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full bg-brand-rose text-white shadow-md">
                    {item.category}
                  </span>
                  <Instagram className="w-5 h-5 text-white" />
                </div>

                {/* BOTTOM INFO & METRICS */}
                <div className="space-y-2 text-white">
                  <h4 className="font-display font-bold text-base line-clamp-1">{item.title}</h4>
                  <div className="flex items-center justify-between text-xs text-zinc-300">
                    <div className="flex items-center gap-3">
                      <span className="flex items-center gap-1 font-semibold text-rose-400">
                        <Heart className="w-3.5 h-3.5 fill-rose-400" /> {item.likes}
                      </span>
                      <span className="flex items-center gap-1 font-semibold text-zinc-300">
                        <MessageCircle className="w-3.5 h-3.5" /> {item.comments}
                      </span>
                    </div>
                    <span className="text-[10px] text-amber-300 font-bold flex items-center gap-1">
                      <Eye className="w-3 h-3" /> Zoom
                    </span>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* INSTAGRAM CALL TO ACTION */}
        <div className="mt-16 p-8 rounded-3xl glass-panel border border-brand-rose/30 text-center max-w-2xl mx-auto space-y-4 shadow-2xl relative">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 flex items-center justify-center mx-auto text-white shadow-lg">
            <Instagram className="w-7 h-7" />
          </div>
          <div>
            <h3 className="font-display font-extrabold text-2xl text-white">
              Follow Us on Instagram
            </h3>
            <p className="text-zinc-400 text-sm mt-1">
              Tag us in your food photos! Uses verified placeholder: <strong className="text-brand-gold">{RESTAURANT_INFO.instagramHandle}</strong>
            </p>
          </div>
          <a
            href={RESTAURANT_INFO.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 via-rose-600 to-amber-600 text-white px-8 py-3.5 rounded-2xl font-bold text-sm shadow-xl hover:scale-105 transition-all"
          >
            <span>Visit Instagram Profile</span>
            <Instagram className="w-4 h-4" />
          </a>
        </div>

      </div>

      {/* LIGHTBOX MODAL */}
      {lightboxIndex !== null && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4">
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 z-20 w-12 h-12 rounded-full bg-zinc-900/80 text-white flex items-center justify-center hover:bg-brand-rose transition-colors"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            onClick={prevLightboxImage}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-zinc-900/80 text-white hover:bg-brand-rose transition-colors"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={nextLightboxImage}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-zinc-900/80 text-white hover:bg-brand-rose transition-colors"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div className="max-w-4xl w-full max-h-[85vh] flex flex-col items-center justify-center space-y-4">
            <img
              src={filteredItems[lightboxIndex].image}
              alt={filteredItems[lightboxIndex].title}
              className="max-h-[70vh] max-w-full object-contain rounded-2xl border border-white/10 shadow-2xl"
            />
            <div className="text-center text-white space-y-1">
              <h4 className="font-display font-extrabold text-xl">{filteredItems[lightboxIndex].title}</h4>
              <p className="text-zinc-400 text-xs uppercase tracking-wider font-semibold">
                Category: {filteredItems[lightboxIndex].category} • Likes: {filteredItems[lightboxIndex].likes}
              </p>
            </div>
          </div>
        </div>
      )}

    </section>
  );
}
