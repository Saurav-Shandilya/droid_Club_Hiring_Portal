import React from 'react';
import { Zap, Users, Code, Lightbulb, TrendingUp, CheckCircle } from 'lucide-react'; 

const About = () => {
  // Content data structure
  const mission = {
    title: "Pioneering Digital Innovation:",
    text: [
      "At **Droid**, we transform complex technological challenges into elegant solutions. Founded on the principles of **creativity and technical excellence**, we build digital experiences that push boundaries while remaining intuitive.",
      "Our interdisciplinary team combines expertise in **AI, design, and development** to create products that don't just meet current needs—they anticipate future ones."
    ]
  };

  const approach = [
    { number: "01", title: "THINK", description: "Research-driven strategy that identifies opportunities", icon: <Lightbulb className="w-6 h-6 text-purple-400" /> },
    { number: "02", title: "INNOVATE", description: "Creative problem-solving that breaks conventional limits", icon: <TrendingUp className="w-6 h-6 text-purple-400" /> },
    { number: "03", title: "APPLY", description: "Meticulous execution that delivers tangible results", icon: <CheckCircle className="w-6 h-6 text-purple-400" /> }
  ];

  const differentiators = [
    { title: "Future-Proof", description: "Solutions built with **scalability and adaptability** in mind", icon: <Zap className="w-6 h-6 text-white" /> },
    { title: "Human-Centered", description: "Technology that enhances human capabilities and experiences", icon: <Users className="w-6 h-6 text-white" /> },
    { title: "Technical Excellence", description: "Craftsmanship that stands up to the **highest standards**", icon: <Code className="w-6 h-6 text-white" /> }
  ];

  return (
    <section 
      id="about" 
      // Changed bg-black to bg-[#000003]
      className="relative min-h-screen w-full bg-[#000003] text-white flex items-center justify-center px-6 py-24 font-sans"
    >
      <div className="max-w-6xl w-full mx-auto text-center">

        {/* --- Unified Heading & Title Style --- */}
        <div className="inline-block bg-purple-600/20 border border-purple-500/30 px-5 py-2 rounded-full text-sm font-semibold mb-6">
          Who We Are
        </div>

        <h2 className="text-5xl sm:text-6xl font-extrabold leading-tight mb-12">
          Pioneering <span className="text-purple-500">Digital Innovation</span>
        </h2>
        {/* --- End Unified Heading --- */}


        {/* --- Mission & Approach Section --- */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 border-t border-gray-700 pt-12 text-left">

          {/* Pioneering Digital Innovation (Detail Text) */}
          <div>
            <h3 className="text-3xl font-bold text-white mb-6">
              Our Mission
            </h3>
            <div className="space-y-4 text-white/70 leading-relaxed">
              {mission.text.map((p, index) => (
                <p key={index} dangerouslySetInnerHTML={{ __html: p.replace(/\*\*(.*?)\*\*/g, '<strong class="text-white">$1</strong>') }} />
              ))}
            </div>
          </div>

          {/* Our Approach Steps */}
          <div>
            <h3 className="text-3xl font-bold text-white mb-6">
              Our Approach:
            </h3>
            <div className="space-y-6">
              {approach.map((step, index) => (
                // Approach Step Card with Glowing Border & Deep BG (bg-gray-950 retained for contrast)
                <div
                  key={index}
                  className="flex items-start space-x-4 p-4 rounded-lg bg-gray-950 border border-gray-800
                             transition duration-500 ease-in-out
                             hover:shadow-lg hover:shadow-purple-500/50 hover:border-purple-600
                             relative overflow-hidden"
                >
                  <div className="flex-shrink-0">
                    {/* ring-offset-black changed to ring-offset-[#000003] if this were a ring */}
                    <div className="w-10 h-10 flex items-center justify-center text-lg font-bold rounded-full bg-purple-700 text-white
                                    border border-purple-500 shadow-md shadow-purple-500/30">
                      {step.number}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold text-white mb-1">{step.title}</h4>
                    <p className="text-white/70 text-sm">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* --- Why Choose DROID? Section --- */}
        <div className="pt-16 mt-8 border-t border-gray-700">
          <h2 className="text-4xl font-extrabold text-center text-purple-400 mb-10">
            Why Choose **DROID**?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {differentiators.map((item, index) => (
              // Differentiator Card with Glowing Border & Deep BG
              <div
                key={index}
                className="text-center p-6 rounded-xl bg-gray-950 border border-gray-800
                           transition duration-500 ease-in-out
                           hover:shadow-2xl hover:shadow-purple-500/60 hover:border-purple-600
                           relative overflow-hidden"
              >
                <div className="mx-auto w-12 h-12 flex items-center justify-center bg-purple-700 rounded-full mb-4
                                border border-purple-500 shadow-md shadow-purple-500/30">
                  {item.icon}
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">
                  {item.title}
                </h3>
                <p className="text-white/70 italic text-sm">
                  {item.description.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;