import React, { useState } from 'react';
import { Search, Flame, Sparkles, Clock, Star, Info, ChevronRight, Check, X, FileText } from 'lucide-react';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/menuData';

export default function Menu() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeModalItem, setActiveModalItem] = useState(null);
  const [showFullMenuModal, setShowFullMenuModal] = useState(false);
  const [addedItemNotice, setAddedItemNotice] = useState(null);

  // Filter items based on category & search
  const filteredItems = MENU_ITEMS.filter((item) => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleEnquireDish = (dish) => {
    setAddedItemNotice(dish.name);
    setTimeout(() => {
      setAddedItemNotice(null);
    }, 2500);
  };

  return (
    <section id="menu" className="py-20 lg:py-28 bg-brand-dark relative overflow-hidden">
      
      {/* GLOW DECORATIONS */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-brand-rose/10 rounded-full filter blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-brand-gold/10 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-brand-gold text-xs sm:text-sm font-extrabold uppercase tracking-widest px-3 py-1 rounded-full bg-brand-gold/10 border border-brand-gold/30 inline-block mb-3">
            SAMPLE MENU DISCOVERY
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight">
            What's on the <span className="gradient-text-red">Table?</span>
          </h2>
          <p className="mt-4 text-zinc-400 text-base sm:text-lg">
            Explore our curated culinary highlights. All dishes & prices are customizable demo items designed for live presentation.
          </p>
        </div>

        {/* SEARCH & CATEGORY FILTER BAR */}
        <div className="space-y-6 mb-12">
          
          {/* SEARCH BAR */}
          <div className="max-w-md mx-auto relative">
            <Search className="w-5 h-5 text-zinc-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search dishes (e.g. Biryani, Burger, Kahwa)..."
              value={searchQuery}
              aria-label="Search menu items"
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-zinc-900/90 border border-white/10 text-white placeholder-zinc-500 focus:outline-none focus:border-brand-rose focus:ring-1 focus:ring-brand-rose transition-all shadow-inner text-sm"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* CATEGORY TABS */}
          <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-4 no-scrollbar scroll-smooth px-2">
            {MENU_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-5 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap transition-all duration-200 border ${
                  selectedCategory === cat.id
                    ? 'bg-gradient-to-r from-brand-rose to-red-600 text-white border-brand-rose shadow-glow-red scale-105'
                    : 'bg-zinc-900/80 text-zinc-400 border-white/10 hover:text-white hover:bg-zinc-800'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* ENQUIRY FEEDBACK NOTIFICATION */}
        {addedItemNotice && (
          <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 bg-emerald-600 text-white px-6 py-3 rounded-2xl shadow-2xl flex items-center gap-3 animate-bounce border border-emerald-400">
            <Check className="w-5 h-5 text-white" />
            <span className="font-bold text-sm">Selected "{addedItemNotice}" for Enquiry!</span>
          </div>
        )}

        {/* MENU CARDS GRID */}
        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((dish) => (
              <div
                key={dish.id}
                className="group rounded-3xl bg-brand-card border border-white/10 overflow-hidden flex flex-col justify-between transition-all duration-300 hover:border-brand-rose/50 hover:shadow-2xl hover:shadow-brand-rose/10 hover:-translate-y-1.5"
              >
                {/* IMAGE & BADGES */}
                <div
                  className="relative h-56 overflow-hidden cursor-pointer zoom-image-container"
                  onClick={() => setActiveModalItem(dish)}
                >
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-full object-cover zoom-image"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-80" />

                  {/* TAG BADGE */}
                  {dish.tag && (
                    <span
                      className={`absolute top-4 left-4 ${dish.badgeColor || 'bg-brand-rose'} text-white text-xs font-black uppercase px-3 py-1 rounded-full shadow-lg tracking-wider flex items-center gap-1`}
                    >
                      <Sparkles className="w-3 h-3 text-amber-200" /> {dish.tag}
                    </span>
                  )}

                  {/* PRICE BADGE */}
                  <div className="absolute top-4 right-4 bg-zinc-950/90 backdrop-blur-md px-3 py-1 rounded-full border border-white/15 text-brand-gold font-display font-extrabold text-sm shadow-md">
                    {dish.price} <span className="text-[10px] text-zinc-400 font-normal">(Sample)</span>
                  </div>

                  {/* RATING & PREP TIME */}
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-zinc-300">
                    <div className="flex items-center gap-1 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-lg border border-white/10">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      <span className="font-bold text-white">{dish.rating}</span>
                    </div>
                    <div className="flex items-center gap-1 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-lg border border-white/10">
                      <Clock className="w-3.5 h-3.5 text-zinc-400" />
                      <span>{dish.prepTime}</span>
                    </div>
                  </div>
                </div>

                {/* CONTENT */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3
                      onClick={() => setActiveModalItem(dish)}
                      className="font-display font-bold text-xl text-white group-hover:text-brand-rose transition-colors cursor-pointer flex items-center justify-between"
                    >
                      <span>{dish.name}</span>
                      {dish.spicy && <Flame className="w-4 h-4 text-red-500 shrink-0" title="Spicy Dish" />}
                    </h3>
                    <p className="mt-2 text-zinc-400 text-sm line-clamp-2 leading-relaxed">
                      {dish.description}
                    </p>
                  </div>

                  {/* ACTIONS */}
                  <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-3">
                    <button
                      onClick={() => setActiveModalItem(dish)}
                      className="text-xs font-semibold text-zinc-300 hover:text-white flex items-center gap-1 transition-colors"
                    >
                      <Info className="w-3.5 h-3.5 text-brand-gold" /> Details
                    </button>
                    <button
                      onClick={() => handleEnquireDish(dish)}
                      className="px-4 py-2 rounded-xl bg-zinc-800 hover:bg-brand-rose text-white text-xs font-bold transition-all duration-200 border border-white/10 hover:border-brand-rose flex items-center gap-1.5"
                    >
                      <span>Add to Enquiry</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-zinc-900/50 rounded-3xl border border-white/10">
            <Search className="w-12 h-12 text-zinc-500 mx-auto mb-4 animate-bounce" />
            <h3 className="text-xl font-bold text-white">No menu items found</h3>
            <p className="text-zinc-400 text-sm mt-1">Try adjusting your search filter or category selection.</p>
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
              }}
              className="mt-4 px-6 py-2 rounded-xl bg-brand-rose text-white text-xs font-bold"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* BOTTOM FULL MENU CTA */}
        <div className="mt-16 text-center">
          <button
            onClick={() => setShowFullMenuModal(true)}
            className="inline-flex items-center gap-3 bg-gradient-to-r from-brand-rose via-red-600 to-amber-600 hover:from-red-600 hover:to-brand-rose text-white px-9 py-4 rounded-2xl font-extrabold text-base shadow-glow-red transition-all duration-300 hover:scale-105 border border-white/20"
          >
            <FileText className="w-5 h-5 text-amber-300" />
            <span>View Full Menu Catalog (PDF Preview)</span>
          </button>
          <p className="mt-2 text-xs text-zinc-400">
            * Sample menu items & placeholders prepared for client presentation.
          </p>
        </div>

      </div>

      {/* DISH DETAIL MODAL */}
      {activeModalItem && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-brand-card border border-white/15 rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl relative animate-fadeIn">
            <button
              onClick={() => setActiveModalItem(null)}
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-brand-rose transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="h-64 relative">
              <img
                src={activeModalItem.image}
                alt={activeModalItem.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-card via-transparent to-transparent" />
            </div>

            <div className="p-6 space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-xs font-bold text-brand-rose uppercase tracking-wider">
                    {activeModalItem.category}
                  </span>
                  <h3 className="font-display font-extrabold text-2xl text-white mt-1">
                    {activeModalItem.name}
                  </h3>
                </div>
                <div className="text-right">
                  <span className="text-xl font-black text-brand-gold">{activeModalItem.price}</span>
                  <span className="block text-[10px] text-zinc-400">Sample Price</span>
                </div>
              </div>

              <p className="text-zinc-300 text-sm leading-relaxed">
                {activeModalItem.description}
              </p>

              <div className="grid grid-cols-2 gap-3 pt-2 text-xs text-zinc-300">
                <div className="p-3 rounded-xl bg-zinc-900 border border-white/10">
                  <span className="block text-zinc-500">Average Rating</span>
                  <strong className="text-white text-sm flex items-center gap-1 mt-0.5">
                    <Star className="w-4 h-4 fill-amber-400 text-amber-400" /> {activeModalItem.rating} / 5.0
                  </strong>
                </div>
                <div className="p-3 rounded-xl bg-zinc-900 border border-white/10">
                  <span className="block text-zinc-500">Prep Time</span>
                  <strong className="text-white text-sm flex items-center gap-1 mt-0.5">
                    <Clock className="w-4 h-4 text-brand-gold" /> {activeModalItem.prepTime}
                  </strong>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center gap-3">
                <button
                  onClick={() => {
                    handleEnquireDish(activeModalItem);
                    setActiveModalItem(null);
                  }}
                  className="flex-1 py-3 rounded-xl bg-brand-rose hover:bg-red-600 text-white font-bold text-sm shadow-glow-red transition-all"
                >
                  Enquire About Dish
                </button>
                <a
                  href="#contact"
                  onClick={() => setActiveModalItem(null)}
                  className="px-5 py-3 rounded-xl bg-zinc-800 text-zinc-200 hover:text-white text-sm font-semibold"
                >
                  Reserve Table
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* FULL MENU MODAL PREVIEW */}
      {showFullMenuModal && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-brand-card border border-white/15 rounded-3xl max-w-2xl w-full p-6 sm:p-8 relative shadow-2xl space-y-6">
            <button
              onClick={() => setShowFullMenuModal(false)}
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-zinc-800 text-white flex items-center justify-center hover:bg-brand-rose"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center space-y-2">
              <span className="bg-brand-gold/10 text-brand-gold text-xs font-bold px-3 py-1 rounded-full border border-brand-gold/30">
                CLIENT SALES PRESENTATION DEMO
              </span>
              <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
                Zero to Hero Official Menu Catalog
              </h3>
              <p className="text-zinc-400 text-sm">
                This full menu viewer demonstrates how your official printed & digital QR menus will look on the live site.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-zinc-900 border border-white/10 space-y-4 max-h-80 overflow-y-auto">
              <div className="border-b border-white/10 pb-3 flex justify-between font-bold text-sm text-brand-rose">
                <span>CATEGORY & DISH SPECIFICATION</span>
                <span>DEMO STATUS</span>
              </div>
              {MENU_ITEMS.map((item) => (
                <div key={item.id} className="flex justify-between items-center text-xs py-1 border-b border-white/5 text-zinc-300">
                  <span>• {item.name} ({item.category})</span>
                  <span className="font-bold text-brand-gold">{item.price}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
              <p className="text-xs text-zinc-400">
                🔒 Ready for immediate insertion of your official menu PDF.
              </p>
              <button
                onClick={() => setShowFullMenuModal(false)}
                className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-brand-rose text-white font-bold text-xs"
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}

    </section>
  );
}
