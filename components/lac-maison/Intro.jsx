import React from "react";
import { Waves, Home, Utensils, Zap } from "lucide-react";

const Intro = () => {
  const features = [
    {
      icon: <Waves size={32} />,
      title: "On the Lake",
      desc: "Wake to mist drifting across mirror-still water.",
    },
    {
      icon: <Home size={32} />,
      title: "French Cottages",
      desc: "Hand-built tiny cottages with shutters & terracotta tile.",
    },
    {
      icon: <Utensils size={32} />,
      title: "Multicuisine Kitchen",
      desc: "From lakeside to butter chicken, dumplings to pho.",
    },
    {
      icon: <Zap size={32} />,
      title: "Slow Days",
      desc: "Kayaks, hammocks, sunset swims, candlelit dinners.",
    },
  ];

  return (
    <section id="about" className="py-24 bg-[#F9F6F1]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20 max-w-2xl mx-auto">
          <span className="text-[#E67E22] text-sm font-bold uppercase tracking-[0.3em] mb-4 block">
            Why D Naina's Dreamland
          </span>
          <h2 className="text-[#0F3433] text-4xl md:text-5xl font-serif mb-6 leading-tight">
            A small resort with a <br /> <span className="italic">big heart</span>
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Nestled by serene lake waters, our haven offers an extraordinary blend of 
            nature's raw beauty and French-inspired sophistication.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {features.map((feature, idx) => (
            <div key={idx} className="group flex flex-col items-center text-center p-8 rounded-3xl hover:bg-white hover:shadow-xl hover:shadow-green-900/5 transition-all duration-500">
              <div className="w-20 h-20 rounded-2xl bg-white flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 group-hover:bg-[#0F3433] transition-all duration-500">
                <div className="group-hover:text-white transition-colors">
                  {feature.icon}
                </div>
              </div>
              <h3 className="text-[#0F3433] text-xl font-bold mb-4">{feature.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Intro;
