import Image from "next/image";

export default function Gallery() {
  const images = [
    {
      src: "https://images.unsplash.com/photo-1601362840469-51e4d8d58785?q=80&w=1000&auto=format&fit=crop",
      alt: "Paint Correction on BMW",
      category: "Correction"
    },
    {
      src: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=1000&auto=format&fit=crop",
      alt: "Ceramic Coating Shine",
      category: "Ceramic"
    },
    {
      src: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=1000&auto=format&fit=crop",
      alt: "Interior Detail",
      category: "Interior"
    },
    {
      src: "https://images.unsplash.com/photo-1507136566006-cfc505b114fc?q=80&w=1000&auto=format&fit=crop",
      alt: "Engine Bay Cleaning",
      category: "Detailing"
    },
    {
      src: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?q=80&w=1000&auto=format&fit=crop",
      alt: "Foam Cannon Wash",
      category: "Maintenance"
    },
    {
      // NEW LINK: Shiny BMW M Sport Wheel (Very reliable link)
      src: "https://images.unsplash.com/photo-1616455579100-2ceaa4eb2d37?q=80&w=1000&auto=format&fit=crop",
      alt: "Wheel & Rim Protection",
      category: "Protection"
    },
  ];

  return (
    <section className="py-24 bg-neutral-900 text-white">
      <div className="container mx-auto px-4">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Recent Work
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Results speak louder than words. Check out some of the vehicles we've transformed in Benoni.
          </p>
        </div>

        {/* Photo Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((image, index) => (
            <div key={index} className="group relative aspect-[4/3] overflow-hidden rounded-2xl cursor-pointer">
              {/* Image */}
              <Image 
                src={image.src} 
                alt={image.alt} 
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              
              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <div>
                  <span className="text-cyan-400 text-sm font-bold uppercase tracking-wider">
                    {image.category}
                  </span>
                  <h3 className="text-xl font-bold text-white">
                    {image.alt}
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}