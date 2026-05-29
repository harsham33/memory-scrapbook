import React, { useState, useEffect } from "react";
import { Plus, X, Heart, MapPin, Calendar, Camera, Sparkles, BookOpen } from "lucide-react";

import GRP from "./assets/GRP.jpeg";
import HB from "./assets/HB.jpeg";
import HD from "./assets/HD.jpeg";
<<<<<<< HEAD
import HK from "./assets/HK1.jpeg";
=======
import HK from "./assets/HK.jpeg";
>>>>>>> 85bf355b3a836761071a6368bcbd7850baaed9ac
import HH from "./assets/HH.jpeg";
import MHK from "./assets/MHK.jpeg";
import VHR from "./assets/VHR.jpeg";
import KH from "./assets/KH.jpeg";
import HNH from "./assets/HNH.jpeg";


export default function MemoryScrapbook() {
  const [memories, setMemories] = useState([
    {
      id: 1,
      image: GRP,
      caption: "Morning fog over the lake",
      date: "June 14, 2024",
      location: "Hyderabad, India",
      note: "We met last time before coming to my master's. felt like the world paused for a moment.",
      rotation: -3,
      tape: "yellow",
      noteColor: "pink",
    },
    {
      id: 2,
      image: KH,
      caption: "Graduation day vibes",
      date: "May 08, 2025",
      location: "UNC Charlotte campus",
      note: "Couldn't have done it without you. From late-night chat sessions to early morning coffee runs, every moment was better with you by my side.",
      rotation: 2.5,
      tape: "blue",
      noteColor: "yellow",
    },
    {
      id: 3,
      image: HNH,
      caption: "3 Munchkins in the wild",
      date: "September 21, 2025",
      location: "Sai Dutta Guru Mandir, Charlotte",
      note: "Met in Bojangles line in 2024, bonded over our love for food and memes. From that day on, it's been a non-stop adventure of laughter, support, and unforgettable memories.",
      rotation: -1.5,
      tape: "red",
      noteColor: "mint",
    },
    {
      id: 4,
      image: VHR,
      caption: "Forever grateful for this one",
      date: "October 8, 2024",
      location: "Cary Temple, NC",
      note: "Best Things which happened coz of these guys - from surviving the first semester to exploring new cities together, every moment has been a treasure. Here's to more memories and less distance between us.",
      rotation: 3,
      tape: "yellow",
      noteColor: "blue",
    },
    {
      id: 5,
      image: HK,
      caption: "Golfing at Top Golf",
      date: "Dec 18, 2025",
      location: "Top Golf, Charlotte",
      note: "Buddy from my Bachelor's to my Master's and beyond, couldn't have asked for a better friend to share this journey with.",
      rotation: -2,
      tape: "blue",
      noteColor: "pink",
    },
    {
      id: 6,
      image: HB,
      caption: "Cousins reunited",
      date: "May 10, 2024",
      location: "RGIA, Hyderabad",
      note: "Cousins by blood, friends by choice. From our childhood antics to navigating new cities together, every moment with you has been a treasure. Here's to more memories and less distance between us.",
      rotation: 1.5,
      tape: "red",
      noteColor: "mint",
    },
    {
      id: 7,
      image: MHK,
      caption: "Stargazing nights",
      date: "May 09, 2025",
      location: "UNC Charlotte",
      note: "From Classmates from India to roommates in Charlotte, our friendship has been a journey of growth, laughter, and unforgettable memories. Here's to many more late-night talks and stargazing sessions together.",
      rotation: -3,
      tape: "yellow",
      noteColor: "yellow",
    },
    {
      id: 8,
      image: HD,
      caption: "Spring days and cherry blossoms",
      date: "May 09, 2025",
      location: "UNC Charlotte",
      note: "Bonded in the room, grew in the dorms, and blossomed in the campus gardens. From late-night talks to sunny picnics, every moment with you has been a cherished chapter in my story.",
      rotation: 2,
      tape: "blue",
      noteColor: "blue",
    },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [newMemory, setNewMemory] = useState({
    image: "",
    caption: "",
    date: "",
    location: "",
    note: "",
  });

  // Smooth scrolling
  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
    return () => {
      document.documentElement.style.scrollBehavior = "auto";
    };
  }, []);

  const handleAdd = () => {
    if (!newMemory.image || !newMemory.note) return;
    const tapes = ["yellow", "blue", "red"];
    const noteColors = ["pink", "yellow", "mint", "blue"];
    const rotations = [-3, -2, -1.5, 1.5, 2, 2.5, 3];
    setMemories([
      {
        id: Date.now(),
        ...newMemory,
        date: newMemory.date || "today",
        location: newMemory.location || "right here",
        caption: newMemory.caption || "a new memory",
        rotation: rotations[Math.floor(Math.random() * rotations.length)],
        tape: tapes[Math.floor(Math.random() * tapes.length)],
        noteColor: noteColors[Math.floor(Math.random() * noteColors.length)],
      },
      ...memories,
    ]);
    setNewMemory({ image: "", caption: "", date: "", location: "", note: "" });
    setShowModal(false);
  };

  const noteColorMap = {
    pink: "bg-[#fdd9e0] text-[#8a3a4d]",
    yellow: "bg-[#fef3a8] text-[#7d6314]",
    mint: "bg-[#c8e8d4] text-[#2d6244]",
    blue: "bg-[#cfe2f3] text-[#2d4f7a]",
  };

  const tapeColorMap = {
    yellow: "bg-[#f4e4a1]/80",
    blue: "bg-[#a8c8e8]/80",
    red: "bg-[#e8a8a8]/80",
  };

  return (
    <div className="min-h-screen relative overflow-x-hidden" style={{ fontFamily: "'Lora', Georgia, serif" }}>
      {/* Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Caveat:wght@400;600;700&family=Gloria+Hallelujah&family=Lora:ital,wght@0,400;0,500;0,600;1,400&family=Inter:wght@400;500;600&display=swap');

        body { background: #f5ecd9; }

        /* Paper texture using layered gradients */
        .paper-texture {
          background-color: #f5ecd9;
          background-image:
            radial-gradient(circle at 20% 30%, rgba(180, 140, 90, 0.08) 0%, transparent 40%),
            radial-gradient(circle at 80% 70%, rgba(140, 100, 60, 0.06) 0%, transparent 40%),
            radial-gradient(circle at 50% 50%, rgba(120, 90, 50, 0.04) 0%, transparent 60%),
            repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(120, 90, 50, 0.015) 2px, rgba(120, 90, 50, 0.015) 4px),
            repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(120, 90, 50, 0.015) 2px, rgba(120, 90, 50, 0.015) 4px);
        }

        .paper-texture::before {
          content: "";
          position: fixed;
          inset: 0;
          background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3'/><feColorMatrix values='0 0 0 0 0.4 0 0 0 0 0.3 0 0 0 0 0.15 0 0 0 0.12 0'/></filter><rect width='200' height='200' filter='url(%23n)'/></svg>");
          opacity: 0.6;
          pointer-events: none;
          z-index: 1;
          mix-blend-mode: multiply;
        }

        .corkboard-texture {
          background-color: #c89b6a;
          background-image:
            radial-gradient(circle at 15% 25%, rgba(90, 50, 20, 0.4) 0%, transparent 8%),
            radial-gradient(circle at 75% 35%, rgba(110, 70, 30, 0.35) 0%, transparent 6%),
            radial-gradient(circle at 45% 75%, rgba(80, 45, 15, 0.45) 0%, transparent 7%),
            radial-gradient(circle at 85% 85%, rgba(100, 60, 25, 0.4) 0%, transparent 5%),
            radial-gradient(circle at 25% 65%, rgba(95, 55, 20, 0.35) 0%, transparent 6%),
            radial-gradient(circle at 60% 15%, rgba(85, 50, 18, 0.4) 0%, transparent 7%),
            radial-gradient(circle at 5% 90%, rgba(105, 65, 28, 0.3) 0%, transparent 5%),
            radial-gradient(circle at 95% 50%, rgba(75, 40, 12, 0.45) 0%, transparent 6%),
            radial-gradient(circle at 35% 40%, rgba(115, 75, 35, 0.25) 0%, transparent 4%),
            radial-gradient(circle at 65% 60%, rgba(90, 55, 22, 0.35) 0%, transparent 5%),
            linear-gradient(135deg, #b88858 0%, #c89b6a 50%, #b48c5c 100%);
        }

        .font-handwritten { font-family: 'Caveat', cursive; }
        .font-scrawl { font-family: 'Gloria Hallelujah', cursive; }
        .font-display { font-family: 'Lora', Georgia, serif; }
        .font-sans-clean { font-family: 'Inter', -apple-system, sans-serif; }

        .polaroid-shadow {
          box-shadow:
            0 1px 1px rgba(0,0,0,0.10),
            0 4px 8px rgba(0,0,0,0.12),
            0 14px 24px rgba(80, 50, 20, 0.18),
            0 28px 48px rgba(80, 50, 20, 0.10);
        }

        .sticky-shadow {
          box-shadow:
            0 1px 1px rgba(0,0,0,0.08),
            0 3px 6px rgba(0,0,0,0.12),
            0 8px 14px rgba(80, 50, 20, 0.10);
        }

        .pin-shadow {
          box-shadow:
            inset -1px -1px 2px rgba(0,0,0,0.4),
            inset 1px 1px 2px rgba(255,255,255,0.4),
            0 2px 4px rgba(0,0,0,0.5);
        }

        .memory-card {
          transition: transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.4s ease;
          will-change: transform;
        }

        .memory-card:hover {
          transform: rotate(0deg) scale(1.04) translateY(-6px) !important;
          z-index: 30;
          box-shadow:
            0 4px 8px rgba(0,0,0,0.10),
            0 14px 28px rgba(0,0,0,0.18),
            0 28px 56px rgba(80, 50, 20, 0.22),
            0 50px 80px rgba(80, 50, 20, 0.14);
        }

        .memory-card:hover .sticky-note {
          transform: rotate(-4deg) scale(1.05);
        }

        .sticky-note {
          transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        .torn-edge {
          --mask:
            radial-gradient(2.5px at 50% calc(100% - 1px), #000 98%, transparent 100%) 50% calc(100% - 3px)/6px 100% repeat-x,
            linear-gradient(#000 0 0) top/100% calc(100% - 4px) no-repeat;
          -webkit-mask: var(--mask);
                  mask: var(--mask);
        }

        .scribble-underline {
          background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 12'><path d='M2 6 Q50 2 100 6 T198 6' stroke='%23a05a3a' stroke-width='2' fill='none' stroke-linecap='round'/></svg>");
          background-repeat: no-repeat;
          background-size: 100% 8px;
          background-position: 0 100%;
          padding-bottom: 6px;
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes wiggle {
          0%, 100% { transform: rotate(-2deg); }
          50% { transform: rotate(2deg); }
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(var(--r, 0deg)); }
          50% { transform: translateY(-8px) rotate(var(--r, 0deg)); }
        }

        .animate-fade-up { animation: fadeUp 0.8s ease-out backwards; }
        .animate-float { animation: float 4s ease-in-out infinite; }

        /* Navigation underline effect */
        .nav-link {
          position: relative;
        }
        .nav-link::after {
          content: '';
          position: absolute;
          left: 0; right: 0; bottom: -4px;
          height: 2px;
          background: #6b3410;
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.3s ease;
        }
        .nav-link:hover::after { transform: scaleX(1); }

        /* Modal backdrop */
        .modal-backdrop {
          backdrop-filter: blur(8px);
          background: rgba(60, 35, 15, 0.55);
        }

        /* Masonry */
        .masonry {
          column-count: 1;
          column-gap: 2.5rem;
        }
        @media (min-width: 640px) { .masonry { column-count: 2; } }
        @media (min-width: 1024px) { .masonry { column-count: 3; } }
        @media (min-width: 1400px) { .masonry { column-count: 4; } }
        .masonry > * {
          break-inside: avoid;
          margin-bottom: 3.5rem;
        }

        /* Custom scrollbar */
        ::-webkit-scrollbar { width: 12px; }
        ::-webkit-scrollbar-track { background: #e8dcc0; }
        ::-webkit-scrollbar-thumb { background: #a87a4a; border-radius: 10px; border: 2px solid #e8dcc0; }
        ::-webkit-scrollbar-thumb:hover { background: #8a5d33; }
      `}</style>

      <div className="paper-texture min-h-screen relative">
        {/* Decorative paper edge elements */}
        <div className="fixed top-0 left-0 right-0 h-3 bg-gradient-to-b from-[#3a2614]/15 to-transparent z-10 pointer-events-none" />

        {/* NAVIGATION */}
        <nav className="relative z-20 px-6 sm:px-12 py-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#6b3410] rounded-full flex items-center justify-center transform -rotate-6">
              <BookOpen className="w-5 h-5 text-[#f5ecd9]" />
            </div>
            <span className="font-handwritten text-3xl text-[#3a2614] font-bold">scrapbook</span>
          </div>
          <div className="hidden md:flex items-center gap-8 font-sans-clean text-sm tracking-wider uppercase text-[#3a2614]/80">
            <a href="#hero" className="nav-link">Home</a>
            <a href="#memories" className="nav-link">Memories</a>
            <a href="#about" className="nav-link">About</a>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="font-sans-clean text-xs sm:text-sm tracking-widest uppercase bg-[#6b3410] text-[#f5ecd9] px-4 sm:px-6 py-2.5 rounded-full hover:bg-[#3a2614] transition-colors flex items-center gap-2 transform hover:-rotate-2"
          >
            <Plus className="w-4 h-4" />
            <span>Pin a Memory</span>
          </button>
        </nav>

        {/* HERO SECTION */}
        <section id="hero" className="relative px-6 sm:px-12 pt-8 pb-24">
          <div className="max-w-7xl mx-auto">
            {/* Cork board hero */}
            <div className="relative corkboard-texture rounded-2xl p-8 sm:p-16 lg:p-20 overflow-hidden" style={{ boxShadow: "inset 0 4px 20px rgba(0,0,0,0.25), 0 20px 60px rgba(80, 50, 20, 0.3)" }}>
              {/* Wood frame edge */}
              <div className="absolute inset-0 rounded-2xl pointer-events-none" style={{
                boxShadow: "inset 0 0 0 8px #5c3a1a, inset 0 0 0 10px #3a2410, inset 0 0 0 14px #6b4220",
              }} />

              {/* Decorative pinned papers in hero */}
              <div className="absolute top-8 right-8 sm:top-12 sm:right-16 transform rotate-12 hidden md:block">
                <div className="bg-[#fef3a8] sticky-shadow p-4 w-44 relative">
                  <div className="w-3 h-3 bg-red-600 rounded-full absolute -top-1 left-1/2 -translate-x-1/2 pin-shadow" />
                  <p className="font-scrawl text-xs text-[#7d6314] leading-relaxed">don't forget to add the photos from your gallery</p>
                </div>
              </div>

              <div className="absolute bottom-12 left-8 sm:bottom-16 sm:left-12 transform -rotate-6 hidden lg:block">
                <div className="bg-white p-2 polaroid-shadow w-28">
                  <div className="aspect-square bg-gradient-to-br from-orange-200 to-pink-200 mb-2" style={{
                    backgroundImage: "url(https://images.unsplash.com/photo-1418065460487-3e41a6c84dc5?w=300&q=80)",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }} />
                  <p className="font-handwritten text-xs text-[#3a2614] text-center">summer '24</p>
                </div>
              </div>

              <div className="absolute top-1/2 right-12 sm:right-24 transform rotate-3 hidden xl:block">
                <div className="bg-[#cfe2f3] sticky-shadow p-3 w-32 transform">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full absolute -top-1 left-1/2 -translate-x-1/2 pin-shadow" />
                  <p className="font-scrawl text-[10px] text-[#2d4f7a]">collected since 2019 ♡</p>
                </div>
              </div>

              {/* Main hero content */}
              <div className="relative z-10 text-center py-12 sm:py-20">
                <div className="inline-block transform -rotate-1">
                  <div className="font-sans-clean text-xs tracking-[0.4em] uppercase text-[#f5ecd9]/90 mb-6 flex items-center justify-center gap-3">
                    <span className="w-8 h-px bg-[#f5ecd9]/60" />
                    <span>Est. 2024 — Vol. VII</span>
                    <span className="w-8 h-px bg-[#f5ecd9]/60" />
                  </div>
                </div>

                <h1 className="font-display italic text-[#fef9e8] mb-8" style={{ textShadow: "2px 4px 12px rgba(0,0,0,0.4)" }}>
                  <span className="block text-5xl sm:text-7xl lg:text-8xl font-medium leading-tight">Master's </span>
                  <span className="block font-handwritten not-italic text-7xl sm:text-9xl lg:text-[10rem] text-[#fef3a8] -mt-2 sm:-mt-4 font-bold">
                    Journey
                  </span>
                </h1>

                <p className="font-display italic text-[#fef9e8]/90 max-w-2xl mx-auto text-lg sm:text-xl leading-relaxed px-4">
                  A little corner of the internet for the moments worth keeping —
                  <span className="font-handwritten not-italic text-2xl text-[#fef3a8] mx-2">the small ones,</span>
                  the big ones, and the in-between.
                </p>

                <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center items-center">
                  <a href="#memories" className="font-sans-clean text-sm tracking-widest uppercase bg-[#fef9e8] text-[#3a2614] px-8 py-4 rounded-full hover:bg-[#fef3a8] transition-all transform hover:scale-105 flex items-center gap-2 shadow-xl">
                    <Camera className="w-4 h-4" />
                    Browse the Pages
                  </a>
                  <button
                    onClick={() => setShowModal(true)}
                    className="font-handwritten text-2xl text-[#fef9e8] underline decoration-wavy decoration-[#fef3a8] underline-offset-4 hover:text-[#fef3a8] transition-colors"
                  >
                    + add yours
                  </button>
                </div>
              </div>
            </div>

            {/* Index card details below corkboard */}
            <div className="mt-12 grid sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
              {[
                { num: "24", label: "memories pinned", icon: Heart, rot: -2 },
                { num: "2", label: "trips taken", icon: MapPin, rot: 1.5 },
                { num: "∞", label: "stories told", icon: Sparkles, rot: -1 },
              ].map((stat, i) => {
                const Icon = stat.icon;
                return (
                  <div key={i} className="bg-[#fef9e8] sticky-shadow p-6 text-center transform" style={{ rotate: `${stat.rot}deg` }}>
                    <div className="border-b-2 border-dashed border-[#a05a3a]/30 pb-3 mb-3 flex justify-center">
                      <Icon className="w-5 h-5 text-[#a05a3a]" strokeWidth={1.5} />
                    </div>
                    <div className="font-handwritten text-5xl text-[#3a2614] font-bold">{stat.num}</div>
                    <div className="font-sans-clean text-xs tracking-widest uppercase text-[#6b3410]/70 mt-2">{stat.label}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION DIVIDER */}
        <div id="memories" className="relative z-10 max-w-5xl mx-auto px-6 mb-16">
          <div className="flex items-center gap-6">
            <div className="flex-1 h-px bg-[#6b3410]/30" />
            <div className="text-center">
              <p className="font-sans-clean text-xs tracking-[0.4em] uppercase text-[#6b3410]/70 mb-2">Chapter II</p>
              <h2 className="font-handwritten text-5xl sm:text-6xl text-[#3a2614] font-bold scribble-underline inline-block">
                The Memory Wall
              </h2>
              <p className="font-display italic text-[#6b3410]/80 mt-4 text-lg">tap, tilt, remember.</p>
            </div>
            <div className="flex-1 h-px bg-[#6b3410]/30" />
          </div>
        </div>

        {/* MEMORY GRID */}
        <section className="relative z-10 px-6 sm:px-12 pb-24">
          <div className="max-w-7xl mx-auto">
            <div className="masonry">
              {memories.map((memory, idx) => (
                <MemoryCard
                  key={memory.id}
                  memory={memory}
                  index={idx}
                  noteColorMap={noteColorMap}
                  tapeColorMap={tapeColorMap}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT / FOOTER */}
        <section id="about" className="relative z-10 px-6 sm:px-12 pb-24">
          <div className="max-w-3xl mx-auto">
            <div className="bg-[#fef9e8] polaroid-shadow p-10 sm:p-14 transform -rotate-1 relative">
              {/* Decorative tape */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-7 bg-[#f4e4a1]/80 transform rotate-2" />

              <div className="text-center">
                <p className="font-sans-clean text-xs tracking-[0.4em] uppercase text-[#6b3410]/70 mb-4">a  letter to memory</p>
                <h3 className="font-handwritten text-4xl sm:text-5xl text-[#3a2614] mb-6 font-bold">why we make these</h3>
                <p className="font-display text-[#3a2614] leading-loose text-lg italic">
                  Photos fade. Captions blur. The phone gets full and we delete what we'll wish we hadn't.
                  This is a place for the kind of remembering that
                  <span className="font-handwritten not-italic text-2xl text-[#a05a3a] mx-2">isn't tidy</span>
                  — torn edges, smudged ink, the wrong dates, the right feelings. Pin what you want to keep.
                </p>
                <div className="mt-8 font-handwritten text-xl text-[#6b3410]/80">— xoxo</div>
              </div>
            </div>

            <footer className="text-center mt-16 font-sans-clean text-xs tracking-widest uppercase text-[#6b3410]/60">
              <p>Made with <Heart className="w-3 h-3 inline fill-[#a05a3a] text-[#a05a3a]" /> & paste · {new Date().getFullYear()}</p>
            </footer>
          </div>
        </section>

        {/* ADD MEMORY MODAL */}
        {showModal && (
          <div className="fixed inset-0 z-50 modal-backdrop flex items-center justify-center p-4 animate-fade-up" onClick={() => setShowModal(false)}>
            <div
              className="bg-[#fef9e8] paper-texture max-w-lg w-full polaroid-shadow relative transform -rotate-1"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Tape on top */}
              <div className="absolute -top-4 left-12 w-24 h-8 bg-[#f4e4a1]/85 transform -rotate-3 shadow-sm" />
              <div className="absolute -top-4 right-12 w-24 h-8 bg-[#a8c8e8]/85 transform rotate-2 shadow-sm" />

              <button
                onClick={() => setShowModal(false)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#3a2614] text-[#f5ecd9] flex items-center justify-center hover:rotate-90 transition-transform z-10"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="p-8 sm:p-10 relative">
                <p className="font-sans-clean text-xs tracking-[0.4em] uppercase text-[#6b3410]/70 mb-2">Pin a new one</p>
                <h2 className="font-handwritten text-5xl text-[#3a2614] mb-6 font-bold">a moment to keep</h2>

                <div className="space-y-5">
                  <Field label="photo url" required>
                    <input
                      type="url"
                      value={newMemory.image}
                      onChange={(e) => setNewMemory({ ...newMemory, image: e.target.value })}
                      placeholder="https://..."
                      className="w-full bg-transparent border-b-2 border-dashed border-[#6b3410]/40 focus:border-[#6b3410] outline-none py-2 font-display text-[#3a2614] placeholder-[#6b3410]/40 text-base"
                    />
                  </Field>

                  <Field label="caption">
                    <input
                      type="text"
                      value={newMemory.caption}
                      onChange={(e) => setNewMemory({ ...newMemory, caption: e.target.value })}
                      placeholder="what was happening?"
                      className="w-full bg-transparent border-b-2 border-dashed border-[#6b3410]/40 focus:border-[#6b3410] outline-none py-2 font-display text-[#3a2614] placeholder-[#6b3410]/40 text-base"
                    />
                  </Field>

                  <div className="grid grid-cols-2 gap-4">
                    <Field label="date">
                      <input
                        type="text"
                        value={newMemory.date}
                        onChange={(e) => setNewMemory({ ...newMemory, date: e.target.value })}
                        placeholder="when?"
                        className="w-full bg-transparent border-b-2 border-dashed border-[#6b3410]/40 focus:border-[#6b3410] outline-none py-2 font-display text-[#3a2614] placeholder-[#6b3410]/40 text-base"
                      />
                    </Field>
                    <Field label="place">
                      <input
                        type="text"
                        value={newMemory.location}
                        onChange={(e) => setNewMemory({ ...newMemory, location: e.target.value })}
                        placeholder="where?"
                        className="w-full bg-transparent border-b-2 border-dashed border-[#6b3410]/40 focus:border-[#6b3410] outline-none py-2 font-display text-[#3a2614] placeholder-[#6b3410]/40 text-base"
                      />
                    </Field>
                  </div>

                  <Field label="your note" required>
                    <textarea
                      value={newMemory.note}
                      onChange={(e) => setNewMemory({ ...newMemory, note: e.target.value })}
                      placeholder="say what you want to remember..."
                      rows={3}
                      className="w-full bg-[#fef3a8]/50 border-2 border-dashed border-[#6b3410]/30 focus:border-[#6b3410]/60 outline-none p-3 font-scrawl text-[#7d6314] text-lg placeholder-[#7d6314]/40 resize-none"
                    />
                  </Field>

                  <button
                    onClick={handleAdd}
                    disabled={!newMemory.image || !newMemory.note}
                    className="w-full font-sans-clean text-sm tracking-[0.3em] uppercase bg-[#6b3410] text-[#f5ecd9] py-4 rounded-full hover:bg-[#3a2614] transition-all transform hover:scale-[1.02] disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    Pin this Memory
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Field({ label, required, children }) {
  return (
    <div>
      <label className="font-sans-clean text-[10px] tracking-[0.3em] uppercase text-[#6b3410]/80 flex items-center gap-1 mb-1">
        {label}
        {required && <span className="text-[#a05a3a]">*</span>}
      </label>
      {children}
    </div>
  );
}

function MemoryCard({ memory, index, noteColorMap, tapeColorMap }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      className="memory-card relative animate-fade-up"
      style={{
        transform: `rotate(${memory.rotation}deg)`,
        animationDelay: `${index * 0.08}s`,
      }}
    >
      {/* Tape strip */}
      <div className={`absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-7 ${tapeColorMap[memory.tape]} z-10`} style={{ transform: "translateX(-50%) rotate(-2deg)", boxShadow: "0 2px 4px rgba(0,0,0,0.08)" }} />

      {/* Polaroid */}
      <div className="bg-[#fef9e8] p-3 pb-5 polaroid-shadow relative">
        {/* Image */}
        <div className="aspect-[4/5] overflow-hidden bg-gradient-to-br from-[#e8dcc0] to-[#c89b6a] mb-3 relative">
          {!imgError ? (
            <img
              src={memory.image}
              alt={memory.caption}
              onError={() => setImgError(true)}
              className="w-full h-full object-cover"
              style={{ filter: "sepia(0.08) saturate(0.95) contrast(1.02)" }}
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <Camera className="w-12 h-12 text-[#6b3410]/40" />
            </div>
          )}
          {/* Vintage overlay */}
          <div className="absolute inset-0 pointer-events-none" style={{
            background: "radial-gradient(ellipse at center, transparent 50%, rgba(80, 50, 20, 0.15) 100%)",
          }} />
        </div>

        {/* Caption area */}
        <div className="px-1">
          <h3 className="font-handwritten text-2xl text-[#3a2614] font-bold leading-tight mb-1">{memory.caption}</h3>
          <div className="flex items-center justify-between gap-2 text-[10px] tracking-[0.15em] uppercase text-[#6b3410]/70 font-sans-clean">
            <span className="flex items-center gap-1">
              <Calendar className="w-2.5 h-2.5" strokeWidth={2} />
              {memory.date}
            </span>
            <span className="flex items-center gap-1 truncate">
              <MapPin className="w-2.5 h-2.5" strokeWidth={2} />
              {memory.location}
            </span>
          </div>
        </div>
      </div>

      {/* Sticky note attached */}
      <div className={`sticky-note absolute -bottom-6 -right-4 sm:-right-6 w-36 sm:w-40 p-3 sticky-shadow ${noteColorMap[memory.noteColor]} transform -rotate-6`}>
        {/* Pin */}
        <div className="absolute -top-1 right-3 w-3 h-3 bg-[#a05a3a] rounded-full pin-shadow" />
        <p className="font-scrawl text-sm leading-snug">{memory.note}</p>
      </div>
    </div>
  );
}
