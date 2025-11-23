export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-neutral-950 text-white border-t border-neutral-900">
      <div className="container mx-auto px-4 max-w-4xl">
        
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Ready to Revive Your Ride?
          </h2>
          <p className="text-gray-400">
            Fill in the form below to get a custom quote. We usually reply within 2 hours.
          </p>
        </div>

        <div className="bg-neutral-900/50 p-8 md:p-12 rounded-2xl border border-neutral-800 backdrop-blur-sm">
          {/* IMPORTANT: You need to put your Web3Forms Access Key below where it says YOUR_ACCESS_KEY_HERE.
             Go to web3forms.com to get one for free.
          */}
          <form action="https://api.web3forms.com/submit" method="POST" className="space-y-6">
            
            {/* Hidden Settings for Web3Forms */}
            <input type="hidden" name="access_key" value="YOUR_ACCESS_KEY_HERE" />
            <input type="hidden" name="subject" value="New Lead from Revive Website" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Name */}
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Your Name</label>
                <input 
                  type="text" 
                  name="name" 
                  required
                  placeholder="John Doe"
                  className="w-full px-4 py-3 bg-neutral-950 border border-neutral-800 rounded-lg focus:outline-none focus:border-blue-500 text-white placeholder-gray-600"
                />
              </div>

              {/* Phone (Crucial for WhatsApp) */}
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Phone Number</label>
                <input 
                  type="tel" 
                  name="phone" 
                  required
                  placeholder="082 123 4567"
                  className="w-full px-4 py-3 bg-neutral-950 border border-neutral-800 rounded-lg focus:outline-none focus:border-blue-500 text-white placeholder-gray-600"
                />
              </div>
            </div>

            {/* Car Model */}
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Vehicle Make & Model</label>
              <input 
                type="text" 
                name="car_model" 
                required
                placeholder="e.g., VW Golf 7 GTI, Ford Ranger..."
                className="w-full px-4 py-3 bg-neutral-950 border border-neutral-800 rounded-lg focus:outline-none focus:border-blue-500 text-white placeholder-gray-600"
              />
            </div>

            {/* Service Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Service Interested In</label>
              <select 
                name="service"
                className="w-full px-4 py-3 bg-neutral-950 border border-neutral-800 rounded-lg focus:outline-none focus:border-blue-500 text-gray-300"
              >
                <option>Deep Interior Valet</option>
                <option>Stage 1 Paint Correction</option>
                <option>Ceramic Coating</option>
                <option>Full Restoration Package</option>
                <option>Other / Not Sure</option>
              </select>
            </div>

            {/* Submit Button */}
            <button 
              type="submit" 
              className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-lg transition-all transform hover:scale-[1.02] shadow-lg shadow-blue-900/20"
            >
              Request Quote
            </button>

          </form>
        </div>

      </div>
    </section>
  );
}