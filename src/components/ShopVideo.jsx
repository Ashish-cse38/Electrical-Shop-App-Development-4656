import React from 'react';

function ShopVideo() {
  return (
    <section
      aria-labelledby="shop-video-title"
      className="bg-slate-900 py-14 text-white sm:py-16"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">
            Vishwakarma Electric
          </p>
          <h2
            id="shop-video-title"
            className="mt-2 text-2xl font-bold sm:text-3xl"
          >
            हमारे काम के बारे में जानें
          </h2>
          <p className="mx-auto mt-3 max-w-2xl leading-relaxed text-slate-300">
            दुकान और यहाँ मिलने वाली मरम्मत सेवाओं के बारे में यह वीडियो देखें।
          </p>
        </div>

        <div className="overflow-hidden rounded-3xl border border-white/10 bg-slate-950 shadow-xl">
          <div className="relative aspect-video">
            <iframe
              className="absolute inset-0 h-full w-full"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture; web-share"
              allowFullScreen
              frameBorder="0"
              referrerPolicy="strict-origin-when-cross-origin"
              src="https://livid.com/embed/tiOTktn6z_cZ?autoplay=1"
              title="Vishwakarma Electric के काम और सेवाओं का वीडियो"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default ShopVideo;
