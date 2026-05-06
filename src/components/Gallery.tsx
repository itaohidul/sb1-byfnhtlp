const images = [
  {
    src: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Spread of dishes',
    span: 'col-span-2 row-span-2',
  },
  {
    src: 'https://images.pexels.com/photos/1624487/pexels-photo-1624487.jpeg?auto=compress&cs=tinysrgb&w=600',
    alt: 'Kacchi biryani',
    span: '',
  },
  {
    src: 'https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg?auto=compress&cs=tinysrgb&w=600',
    alt: 'Restaurant ambiance',
    span: '',
  },
  {
    src: 'https://images.pexels.com/photos/2474661/pexels-photo-2474661.jpeg?auto=compress&cs=tinysrgb&w=600',
    alt: 'Spices',
    span: '',
  },
  {
    src: 'https://images.pexels.com/photos/5560763/pexels-photo-5560763.jpeg?auto=compress&cs=tinysrgb&w=600',
    alt: 'Kabab platter',
    span: '',
  },
  {
    src: 'https://images.pexels.com/photos/1516415/pexels-photo-1516415.jpeg?auto=compress&cs=tinysrgb&w=600',
    alt: 'Dining setting',
    span: '',
  },
  {
    src: 'https://images.pexels.com/photos/3338681/pexels-photo-3338681.jpeg?auto=compress&cs=tinysrgb&w=600',
    alt: 'Dessert',
    span: '',
  },
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 bg-stone-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-amber-500 text-sm font-semibold uppercase tracking-widest mb-4">Visual Journey</p>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            Taste Through <span className="text-amber-400">the Lens</span>
          </h2>
          <p className="text-stone-400 max-w-xl mx-auto">
            A glimpse into our world of aromas, colors, and culinary artistry.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[200px] gap-4">
          {images.map((img, i) => (
            <div
              key={i}
              className={`${img.span} rounded-2xl overflow-hidden group cursor-pointer`}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
