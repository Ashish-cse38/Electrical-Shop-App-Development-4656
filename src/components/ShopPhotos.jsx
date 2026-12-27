import React from 'react';

const photos = [
  {
    src: 'https://media-manager-c.questera.ai/greta-media/7e6893fe332909b32451b37bb67c3ad36c548bbabd522316fb0a2c464d400524aed5668a90d8ababb5d341d93161467f/images/aW1hZ2UvanBlZw==/92b249ebd4482ac4d0552f7a0739c038.jpeg',
    alt: 'Vishwakarma Electric के आसपास की दुकानों और बाज़ार का बाहरी दृश्य'
  },
  {
    src: 'https://media-manager-c.questera.ai/greta-media/7e6893fe332909b32451b37bb67c3ad36c548bbabd522316fb0a2c464d400524aed5668a90d8ababb5d341d93161467f/images/aW1hZ2UvanBlZw==/3ea448a44b3f1dabef1a576cc9fc5c14.jpeg',
    alt: 'Vishwakarma Electric की दुकान का प्रवेश और सेवा-बैनर'
  }
];

function ShopPhotos() {
  return (
    <section id="shop-photos" className="bg-slate-900 py-16 text-white sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">
            दुकान की झलक
          </p>
          <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
            Vishwakarma Electric
          </h2>
        </div>

        <div className="mx-auto grid max-w-5xl gap-5 sm:grid-cols-2">
          {photos.map((photo) => (
            <figure
              key={photo.src}
              className="overflow-hidden rounded-3xl border border-white/10 bg-slate-950 shadow-lg"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ShopPhotos;
