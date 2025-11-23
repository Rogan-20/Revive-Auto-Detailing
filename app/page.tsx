import Image from "next/image";
import Link from "next/link";
import Services from "./Components/Services";
import Contact from "./Components/Contact";
import Gallery from "./Components/Gallery";
import Footer from "./Components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-neutral-950 text-white">
      {/* HERO SECTION */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          {/* PLACEHOLDER IMAGE - Replace 'src' with a real car photo later */}
          <Image 
            src="https://images.unsplash.com/photo-1601362840469-51e4d8d58785?q=80&w=2600&auto=format&fit=crop"
            alt="Polished Car Detail"
            fill
            className="object-cover opacity-40"
            priority
          />
          {/* Gradient Overlay to make text readable */}
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/60 to-transparent" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 container mx-auto px-4 text-center max-w-4xl mt-20">
          
          {/* "Trust" Badge - UPDATED TO CYAN TO MATCH LOGO */}
          <div className="inline-block mb-4 px-4 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 backdrop-blur-md">
            <span className="text-cyan-400 text-xs md:text-sm font-medium tracking-wider uppercase">
              Benoni's Premier Auto Care Specialist
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
            Revive Your Vehicle’s <br />
            {/* GRADIENT - Matches Logo (Cyan to Pink) */}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-400">
             Showroom Shine
            </span>
          </h1>

          <p className="text-gray-300 text-lg md:text-xl mb-8 max-w-2xl mx-auto leading-relaxed">
            Specialized ceramic coating, paint correction, and deep interior detailing in Rynfield & Greater Benoni. 
            We don't just wash cars; we restore them.
          </p>

          {/* Call to Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link 
              href="#contact" 
              /* UPDATED BUTTON: Electric Cyan with Black Text */
              className="w-full sm:w-auto px-8 py-4 bg-cyan-500 hover:bg-cyan-400 text-black font-bold rounded-lg transition-all transform hover:scale-105 shadow-lg shadow-cyan-500/25"
            >
              Get a Free Quote
            </Link>
            <Link 
              href="#services" 
              className="w-full sm:w-auto px-8 py-4 bg-transparent border border-gray-600 hover:border-gray-400 text-gray-300 hover:text-white font-medium rounded-lg transition-all"
            >
              View Packages
            </Link>
          </div>

          {/* Local Social Proof */}
          <div className="mt-12 flex items-center justify-center gap-2 text-gray-400 text-sm">
            <div className="flex text-yellow-400">
              {'★★★★★'}
            </div>
            <p>Trusted by 50+ local car owners</p>
          </div>

        </div>
      </section>

{/* NEW SERVICES SECTION */}
      <Services />

      {/* NEW GALLERY SECTION */}
      <Gallery />

      {/* NEW CONTACT SECTION */}
      <Contact />

      {/* FOOTER SECTION */}
      <Footer />
    </main>
  );
}