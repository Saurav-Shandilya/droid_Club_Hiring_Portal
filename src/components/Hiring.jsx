import { Calendar, Users, Send } from 'lucide-react';

export default function Hiring({ openRegistration }) {
  return (
    <section
      id="hiring"
      className="relative w-full min-h-screen py-28 px-6 bg-[#000003] text-white overflow-hidden flex items-center justify-center"
    >
      {/* --- BACKGROUND BLURS (z-0) --- */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-0 w-72 h-72 bg-purple-600/30 blur-[140px] rounded-full"></div>
        <div className="absolute bottom-0 right-0 w-60 h-60 bg-purple-500/20 blur-[130px] rounded-full"></div>
      </div>

      {/* Main Content Wrapper (z-10) */}
      <div className="relative z-10 mx-auto max-w-5xl w-full">
        {/* HEADING */}
        <div className="text-center mb-4">
          <div className="inline-block bg-purple-600/20 border border-purple-500/30 px-5 py-2 rounded-full text-sm font-semibold">
            Join Our Team
          </div>
        </div>

        <h2 className="text-5xl text-center sm:text-6xl font-extrabold leading-tight mb-12">
          Droid <span className="text-purple-500">Hiring 2025</span>
        </h2>

        {/* MAIN CONTENT BOX */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-10 shadow-[0_0_45px_rgba(139,43,226,0.35)] relative z-20">
          {/* POSITIONS and TIMELINE Grid */}
          <div className="grid lg:grid-cols-2 gap-10">
            {/* 1. POSITIONS */}
            <div className="pb-6 lg:pb-0 border-b lg:border-b-0 lg:border-r border-purple-500/30 lg:pr-10">
              <h3 className="text-3xl font-bold mb-6 text-purple-400 flex items-center">
                <Users className="w-7 h-7 mr-3" /> Available Positions
              </h3>
              <ul className="space-y-4 text-white/90 text-lg">
                {[
                  'IOT Team',
                  'AI / ML Team',
                  'Design Team',
                  'Content Team',
                  'Technical Team',
                  'PR & Event Team',
                ].map((position, index) => (
                  <li
                    key={index}
                    className="flex items-center space-x-3 group hover:text-purple-400 transition"
                  >
                    <span className="text-purple-500 text-2xl leading-none">•</span>
                    <span className="font-medium">{position}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 2. TIMELINE */}
            <div className="lg:pl-10">
              <h3 className="text-3xl font-bold mb-6 text-purple-400 flex items-center">
                <Calendar className="w-7 h-7 mr-3" /> Hiring Timeline
              </h3>

              <ol className="relative border-l border-purple-500/50 space-y-8 pl-4">
                <li className="mb-4 ml-6">
                  <span className="absolute flex items-center justify-center w-3 h-3 bg-purple-600 rounded-full -left-[6px] ring-4 ring-black/50 ring-offset-[#000003]"></span>
                  <h4 className="font-semibold text-white fleeting-text text-xl">Registration</h4>
                  <p className="text-sm text-white/70">08 Nov – 15 Nov</p>
                </li>

                <li className="mb-4 ml-6">
                  <span className="absolute flex items-center justify-center w-3 h-3 bg-purple-600 rounded-full -left-[6px] ring-4 ring-black/50 ring-offset-[#000003]"></span>
                  <h4 className="font-semibold text-white fleeting-text text-xl">Interviews</h4>
                  <p className="text-sm text-white/70">16 Nov – 19 Nov</p>
                </li>

                <li className="ml-6">
                  <span className="absolute flex items-center justify-center w-3 h-3 bg-purple-600 rounded-full -left-[6px] ring-4 ring-black/50 ring-offset-[#000003]"></span>
                  <h4 className="font-semibold text-white fleeting-text text-xl">Orientation</h4>
                  <p className="text-sm text-white/70">21 Nov</p>
                </li>
              </ol>
            </div>
          </div>

          {/* MOTTO & CTA */}
          <div className="text-center pt-10 mt-10 border-t border-purple-500/30">
            <p className="text-white/80 mb-8 text-lg font-medium leading-relaxed">
              Work with <strong>real projects</strong>, top mentors & create <strong>real impact</strong> inside campus.
            </p>

            {/* Registration Button */}
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                openRegistration();
              }}
              className="bg-purple-600 shadow-[0_0_25px_rgba(139,43,226,0.6)] hover:bg-purple-700 transition px-12 py-4 rounded-full font-extrabold text-xl tracking-wide flex items-center justify-center mx-auto max-w-xs"
            >
              <Send className="w-5 h-5 mr-3" /> Register Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
