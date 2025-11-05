export default function Contact() {
  return (
    <section
      id="contact"
      className="relative min-h-screen w-full bg-black text-white flex items-center justify-center px-6 py-24"
    >
      <div className="max-w-4xl w-full text-center">

        {/* BADGE */}
        <div className="inline-block bg-purple-600/20 border border-purple-500/30 px-5 py-2 rounded-full text-sm font-semibold mb-6">
          Contact & Location
        </div>

        <h2 className="text-5xl sm:text-6xl font-extrabold leading-tight">
          Let’s Connect with <span className="text-purple-500">Droid</span>
        </h2>

        <p className="text-xl text-white/70 font-normal mt-6 leading-relaxed">
          Have questions? Want to collaborate? Or want details about hiring?
          <br/> Reach out to us anytime or visit our space inside campus.
        </p>

        {/* details box with updated, structured leadership content */}
        <div className="mt-12 mx-auto max-w-xl bg-white/5 border border-white/15 backdrop-blur-2xl rounded-2xl px-10 py-10 text-left shadow-[0_0_25px_#8b2be240]">
          <div className="text-lg leading-relaxed">
            
            <div className="font-bold text-xl mb-4 text-purple-400">Leadership Contact</div>
            
            {/* President Contact Block */}
            <div className="mb-4 p-3 bg-white/10 rounded-lg border border-purple-600/30">
              <div className="font-semibold text-white mb-1">
                Aditya Naulakha (<span className="text-purple-300">President</span>)
              </div>
              <div className="text-sm text-white/80">
                Phone: <a href="tel:+917454916178" className="hover:text-purple-400 transition">+91 7454916178</a>
              </div>
            </div>

            {/* Vice President Contact Block */}
            <div className="mb-6 p-3 bg-white/10 rounded-lg border border-purple-600/30">
              <div className="font-semibold text-white mb-1">
                Harshvardhan Gupta (<span className="text-purple-300">Vice President</span>)
              </div>
              <div className="text-sm text-white/80">
                Phone: <a href="tel:+917037500363" className="hover:text-purple-400 transition">+91 7037500363</a>
              </div>
            </div>
            
            <div className="font-bold text-xl mb-4 text-purple-400 border-t border-white/10 pt-4">Location</div>
            
            <div className="mb-2"><span className="font-semibold">Campus:</span> GLA University, Mathura Campus</div>
            <div className=""><span className="font-semibold">Area:</span>  Academic Block III (AB3) </div>

          </div>
        </div>

      </div>
    </section>
  );
}