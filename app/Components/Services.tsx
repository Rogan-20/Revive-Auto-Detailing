import Link from "next/link";

export default function Services() {
  const services = [
    {
      title: "Deep Interior Valet",
      price: "From R850",
      description: "Full steam cleaning, leather conditioning, and carpet extraction. We remove the 'Benoni dust' and restore that new car smell.",
      features: ["Steam Cleaning", "Leather Care", "Odor Removal"],
      popular: false,
    },
    {
      title: "Stage 1 Paint Correction",
      price: "From R1,800",
      description: "The perfect gloss enhancement. We remove light swirls and scratches to bring back the depth and reflection of your paint.",
      features: ["Machine Polish", "Swirl Removal", "High-Gloss Finish"],
      popular: true, // This highlights the card
    },
    {
      title: "Ceramic Coating",
      price: "From R4,500",
      description: "The ultimate protection. A glass-like layer that bonds to your paint, repelling water, dirt, and UV rays for years.",
      features: ["3-Year Protection", "Hydrophobic", "Mirror Shine"],
      popular: false,
    },
  ];

  return (
    <section id="services" className="py-24 bg-neutral-900 text-white">
      <div className="container mx-auto px-4">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Our Premium Packages
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            We don't use automatic machines or cheap sponges. Every vehicle receives dedicated attention and premium products.
          </p>
        </div>

        {/* Grid of Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className={`relative p-8 rounded-2xl border transition-all hover:-translate-y-2 ${
                service.popular 
                  ? "bg-neutral-800 border-blue-500 shadow-2xl shadow-blue-900/20" 
                  : "bg-neutral-950 border-neutral-800 hover:border-neutral-700"
              }`}
            >
              {/* Popular Badge */}
              {service.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-blue-600 text-white text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wider">
                  Most Popular
                </div>
              )}

              <h3 className="text-2xl font-bold mb-2">{service.title}</h3>
              <div className="text-blue-400 text-xl font-bold mb-4">{service.price}</div>
              <p className="text-gray-400 mb-6 text-sm leading-relaxed">
                {service.description}
              </p>

              {/* List of Features */}
              <ul className="space-y-3 mb-8">
                {service.features.map((feature, i) => (
                  <li key={i} className="flex items-center text-gray-300 text-sm">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-3" />
                    {feature}
                  </li>
                ))}
              </ul>

              <Link 
                href="#contact" 
                className={`block w-full text-center py-3 rounded-lg font-medium transition-colors ${
                  service.popular
                    ? "bg-blue-600 hover:bg-blue-500 text-white"
                    : "bg-neutral-800 hover:bg-neutral-700 text-gray-300"
                }`}
              >
                Book Now
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}