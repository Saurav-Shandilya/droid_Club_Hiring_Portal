import { useEffect, useState } from "react";
import { Send, Menu } from 'lucide-react'; 

export default function Hero({ openRegistration }) {

  const [timeLeft, setTimeLeft] = useState("");
  const [navOpen, setNavOpen] = useState(false); 

  useEffect(() => {
    // Current time is 2025-11-06 12:02:59 IST
    const deadline = new Date("2025-11-15T23:59:59").getTime();
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const diff = deadline - now;

      if (diff <= 0) {
        setTimeLeft("Registration Closed");
        clearInterval(timer);
      } else {
        const d = Math.floor(diff / (1000 * 60 * 60 * 24));
        const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((diff % (1000 * 60)) / 1000);
        const pad = (num) => String(num).padStart(2, '0'); 
        setTimeLeft(`${pad(d)}d : ${pad(h)}h : ${pad(m)}m : ${pad(s)}s`);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Handler for registration buttons
  const handleRegisterClick = (e) => {
    e.preventDefault();
    openRegistration();
  }

  return (
    <section className="relative h-screen w-full text-white overflow-hidden">

      {/* background spline iframe */}
      <iframe
        src="https://my.spline.design/motiontrails-gBpHv6gF7AwEoYxaacImwyn9/"
        frameBorder="0"
        className="absolute inset-0 w-full h-full"
      ></iframe>

      {/* DARK BASE OVERLAY: Theme color #000003 */}
      <div className="absolute inset-0 bg-[#000003]/60"></div>

      {/* NAVBAR: Compact glassmorphism nav */}
      <nav className="fixed top-0 w-full pt-6 z-50">
        <div className="max-w-3xl mx-auto flex items-center justify-between 
          bg-white/5 backdrop-blur-3xl border border-white/10 px-6 py-2 rounded-full 
          shadow-[0_0_40px_rgba(139,43,226,0.35)]">
          
          {/* Logo/Brand (Left) */}
          <div className="flex items-center space-x-2">
            <img src="/droid.png" alt="Droid logo" className="w-7 h-7"/> 
            <span className="font-bold text-base hidden sm:block">DROID</span>
          </div>

          {/* Navigation Links (Center) */}
          <div className="hidden md:flex items-center gap-5 text-white/90 text-sm font-medium"> 
            <a href="#about" className="hover:text-purple-400 transition">About</a>
            <a href="#hiring" className="hover:text-purple-400 transition">Hiring</a>
            <a href="#contact" className="hover:text-purple-400 transition">Contact</a>
          </div>

          {/* Registration CTA (Right & Highlighted) - Nav Bar */}
          <a
            href="#"
            onClick={handleRegisterClick}
            className="bg-purple-600 text-white font-bold px-4 py-2 rounded-full 
            hover:bg-purple-700 transition shadow-[0_0_20px_rgba(139,43,226,0.8)] flex items-center text-xs sm:text-sm"
          >
            <Send className="w-3 h-3 mr-2 hidden sm:block" /> Register
          </a>

          {/* Mobile Menu Button */}
          <button onClick={() => setNavOpen(!navOpen)} className="md:hidden text-white">
            <Menu className="w-5 h-5" />
          </button>

        </div>
      </nav>

      {/* CENTER TEXT */}
      <div className="relative z-10 flex h-full items-center justify-center text-center px-4 pt-20"> 
        <div className="max-w-3xl mx-auto">

          {/* Highlighted top badge */}
          <div className="inline-block bg-purple-600/40 backdrop-blur-xl border border-white/20 px-5 py-2 rounded-full text-sm font-semibold mb-6 shadow-md shadow-purple-500/30">
            DROID HIRING 2025 is <span className="text-red-400 font-extrabold">LIVE</span>
          </div>

          {/* BIG TITLE */}
          <h1 className="text-5xl sm:text-7xl font-extrabold leading-tight tracking-tight"> 
            Hiring Tech Minds<br />
            <span className="text-purple-500 text-6xl sm:text-7xl">for Real Impact</span>
          </h1>

          {/* Description */}
          <p className="mt-6 text-lg sm:text-xl text-white/70 font-medium max-w-2xl mx-auto"> 
            Join our innovation club and craft real-world projects alongside top mentors in AI, IOT, and Design.
          </p>

          {/* TIMER */}
          <div className="mt-10 text-4xl sm:text-5xl font-mono font-extrabold"> 
            <span 
              className="px-6 py-3 rounded-2xl border border-purple-400/60 backdrop-blur-xl inline-block bg-white/5 tracking-wider 
                         shadow-[0_0_35px_rgba(139,43,226,0.8),0_0_15px_rgba(255,255,255,0.2)]" 
            >
                {timeLeft}
            </span>
            <div className="mt-3 text-sm sm:text-base text-white/60 font-medium tracking-widest uppercase">
                Registration Countdown
            </div>
          </div>

          {/* buttons */}
          <div className="mt-8 flex justify-center gap-5">
            <a href="#hiring" className="bg-purple-600 px-7 py-3 rounded-full font-bold hover:bg-purple-700 transition text-base shadow-lg shadow-purple-500/50">
              Explore Hiring Positions
            </a>
            <a 
              href="#"
              onClick={handleRegisterClick} 
              className="border border-white/30 px-7 py-3 rounded-full font-bold hover:bg-white/10 transition text-base"
            >
              Register Now
            </a>
          </div>

        </div>
      </div>

    </section>
  );
}