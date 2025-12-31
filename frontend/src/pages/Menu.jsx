import SEOHead from "../components/SEOHead";

const Menu = () => {
  // Array of your images from the public/Menu folder
  const menuImages = [
    "/Menu/full menu111-images-0.jpg",
    "/Menu/full menu111-images-1.jpg",
  ];

  return (
    <div
      className="pt-24 pb-24 min-h-screen"
      style={{ backgroundColor: "#c6cda4" }}
    >
      <SEOHead
        title="Our Menu | Fox and Hounds"
        description="Explore our delicious menu. From burgers to fresh seafood."
      />

      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12 pt-10">
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-display font-extrabold uppercase tracking-tighter mb-4 text-primary-900">
            Our <span className="text-accent">Menu</span>
          </h1>
          <p className="text-primary-600 max-w-2xl mx-auto text-sm sm:text-base">
            Crafted with passion, served with a view. Explore our diverse
            selection of pub favorites.
          </p>
        </div>

        {/* Images Menu Section */}
        <div className="max-w-5xl mx-auto flex flex-col gap-8">
          {menuImages.map((src, index) => (
            <div
              key={index}
              className="w-full shadow-2xl rounded-lg overflow-hidden border border-black/5"
            >
              <img
                src={src}
                alt={`Fox and Hounds Menu Page ${index + 1}`}
                className="w-full h-auto block"
                // Loading lazy improves performance
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Menu;
