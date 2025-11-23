import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-neutral-950 border-t border-neutral-900 text-gray-400 py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          
          {/* COLUMN 1: Brand & Intro */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">
              REVIVE <span className="text-cyan-400">AUTO DETAILING</span>
            </h3>
            <p className="text-sm leading-relaxed mb-6">
              Benoni's premier studio for ceramic coating, paint correction, and high-end vehicle care. We treat every car like it's our own.
            </p>
            <div className="flex space-x-4">
              {/* Social Icons (Placeholders) */}
              <Link href="#" className="text-white hover:text-cyan-400 transition-colors">
                Instagram
              </Link>
              <Link href="#" className="text-white hover:text-cyan-400 transition-colors">
                Facebook
              </Link>
            </div>
          </div>

          {/* COLUMN 2: Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="#" className="hover:text-cyan-400 transition-colors">Home</Link>
              </li>
              <li>
                <Link href="#services" className="hover:text-cyan-400 transition-colors">Packages & Pricing</Link>
              </li>
              <li>
                <Link href="#contact" className="hover:text-cyan-400 transition-colors">Get a Quote</Link>
              </li>
              <li>
                <Link href="#" className="hover:text-cyan-400 transition-colors">Privacy Policy</Link>
              </li>
            </ul>
          </div>

          {/* COLUMN 3: Contact Info */}
          <div>
            <h4 className="text-white font-bold mb-4">Visit Us</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start">
                <span className="text-cyan-500 mr-3">📍</span>
                <span>
                  Rynfield, Benoni<br />
                  Gauteng, South Africa
                </span>
              </li>
              <li className="flex items-center">
                <span className="text-cyan-500 mr-3">📞</span>
                <span>082 123 4567</span>
              </li>
              <li className="flex items-center">
                <span className="text-cyan-500 mr-3">✉️</span>
                <span>bookings@revivedetailing.co.za</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Copyright Bar */}
        <div className="border-t border-neutral-900 mt-12 pt-8 text-center text-xs text-gray-600">
          <p>© {new Date().getFullYear()} Revive Auto Detailing. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}