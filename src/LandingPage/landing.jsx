import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Briefcase, Construction, Headphones, BarChart3, HeartPulse, Users, Globe } from 'lucide-react';
import { motion } from 'framer-motion';

// Swiper Imports
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectCoverflow } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-coverflow";

const topCompanies = [
  { name: "Google", src: "https://www.google.com/s2/favicons?domain=google.com&sz=128" },
  { name: "Microsoft", src: "https://www.google.com/s2/favicons?domain=microsoft.com&sz=128" },
  { name: "Meta", src: "https://www.google.com/s2/favicons?domain=meta.com&sz=128" },
  { name: "Wipro", src: "https://www.google.com/s2/favicons?domain=wipro.com&sz=128" },
  { name: "Infosys", src: "https://www.google.com/s2/favicons?domain=infosys.com&sz=128" },
  { name: "Cognizant", src: "https://www.google.com/s2/favicons?domain=cognizant.com&sz=128" },
  { name: "Sutherland", src: "https://www.google.com/s2/favicons?domain=sutherlandglobal.com&sz=128" },
];

const JobTrackerLanding = () => {
  const navigate = useNavigate();

  const categories = [
    { name: 'Business Development', icons: <BarChart3 className="w-6 h-6" />, count: '2 open positions' },
    { name: 'Construction', icons: <Construction className="w-6 h-6" />, count: '6 open positions' },
    { name: 'Customer Service', icons: <Headphones className="w-6 h-6" />, count: '2 open positions' },
    { name: 'Finance', icons: <BarChart3 className="w-6 h-6" />, count: '1 open positions' },
    { name: 'Healthcare', icons: <HeartPulse className="w-6 h-6" />, count: '5 open positions' },
    { name: 'Human Resources', icons: <Users className="w-6 h-6" />, count: '1 open positions' },
  ];

  const jobs = [
    { title: 'Financial Analyst', location: 'San Diego, CA', type: 'Full time', company: 'Glowwaee' },
    { title: 'Fullstack Web Developer', location: 'San Francisco, CA', type: 'Internship', company: 'Gypsophili' },
    { title: 'HR Coordinator', location: 'Los Angeles, CA', type: 'Full time', company: 'Cataliss' },
    { title: 'Technical Writer', location: 'Remote', type: 'Contract', company: 'Craftgenius' },
  ];

  return (
    <div className="min-h-screen bg-[#0a0e27] text-white overflow-x-hidden relative">
      {/* Premium Background Effects */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {/* Gradient Mesh */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-br from-cyan-500/10 via-transparent to-transparent rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-orange-500/8 via-transparent to-transparent rounded-full blur-3xl"></div>
        
        {/* Subtle Grain Texture */}
        <div className="absolute inset-0 opacity-[0.015]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
          backgroundSize: '200px 200px'
        }}></div>
        
        {/* Animated Grid Lines */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: 'linear-gradient(to right, rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '60px 60px'
        }}></div>
      </div>

      {/* Google Fonts */}
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700;800;900&family=DM+Sans:wght@400;500;600;700&display=swap');
          
          .font-display {
            font-family: 'Playfair Display', serif;
          }
          
          .font-body {
            font-family: 'DM Sans', sans-serif;
          }

          .company-carousel { padding-bottom: 40px !important; }
          .swiper-slide { transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1); }
          .swiper-slide-active { 
            transform: scale(1.08) !important; 
            z-index: 10;
          }

          /* Premium Glass Effect */
          .glass-effect {
            background: rgba(255, 255, 255, 0.03);
            backdrop-filter: blur(20px);
            border: 1px solid rgba(255, 255, 255, 0.08);
          }

          /* Shimmer Animation */
          @keyframes shimmer {
            0% { background-position: -1000px 0; }
            100% { background-position: 1000px 0; }
          }

          .shimmer {
            animation: shimmer 8s infinite linear;
            background: linear-gradient(90deg, transparent, rgba(255,255,255,0.03), transparent);
            background-size: 1000px 100%;
          }

          /* Floating Animation */
          @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-10px); }
          }

          .float-anim {
            animation: float 6s ease-in-out infinite;
          }
        `}
      </style>

      {/* --- Navbar --- */}
      <nav className="flex justify-between items-center px-8 py-8 max-w-7xl mx-auto relative z-20">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="text-2xl font-display font-bold text-white flex items-center gap-3"
        >
          <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-xl flex items-center justify-center text-white text-sm shadow-lg shadow-cyan-500/25 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-tr from-white/20 to-transparent"></div>
            <span className="relative font-display font-bold">AI</span>
          </div>
          <span className="tracking-tight">JOB<span className="text-cyan-400 ml-1">Tracker</span></span>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="hidden md:flex gap-10 text-sm font-body font-medium text-gray-400"
        >
          <a href="#" className="hover:text-cyan-400 transition-colors relative group">
            Find Jobs
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-cyan-400 transition-all group-hover:w-full"></span>
          </a>
          <a href="#" className="hover:text-cyan-400 transition-colors relative group">
            Categories
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-cyan-400 transition-all group-hover:w-full"></span>
          </a>
          <a href="#" className="hover:text-cyan-400 transition-colors relative group">
            About Us
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-cyan-400 transition-all group-hover:w-full"></span>
          </a>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex gap-4"
        >
          <button 
            onClick={() => navigate('/login')} 
            className="px-6 py-2.5 text-sm font-body font-semibold text-gray-300 hover:text-cyan-400 transition-colors relative group"
          >
            Login
            <span className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></span>
          </button>
          <button className="px-6 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white rounded-xl text-sm font-body font-semibold transition-all transform hover:scale-[1.02] shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 relative overflow-hidden group">
            <span className="relative z-10">Sign Up</span>
            <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
          </button>
        </motion.div>
      </nav>

      {/* --- Hero Section --- */}
      <section className="max-w-7xl mx-auto px-8 py-20 grid lg:grid-cols-2 gap-16 items-center relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="z-10"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-effect mb-6 border border-cyan-500/20"
          >
            <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse shadow-lg shadow-cyan-400/50"></div>
            <span className="text-xs font-body font-medium text-cyan-300 tracking-wide">500+ Companies Hiring</span>
          </motion.div>

          <h1 className="text-6xl lg:text-7xl font-display font-bold leading-[1.1] tracking-tight text-white mb-6">
            Find the perfect{' '}
            <span className="relative inline-block">
              <span className="relative z-10 italic text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-cyan-300">
                job for you
              </span>
              <motion.div 
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="absolute bottom-2 left-0 right-0 h-3 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 -z-0 origin-left"
              ></motion.div>
            </span>
          </h1>

          <p className="text-gray-400 text-lg font-body leading-relaxed max-w-lg">
            Track and apply to top IT companies seamlessly with AI-powered insights and personalized recommendations.
          </p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-10 relative max-w-lg group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all"></div>
            <div className="relative p-1.5 bg-gradient-to-r from-cyan-500/30 to-blue-500/30 rounded-2xl">
              <div className="flex items-center glass-effect rounded-xl overflow-hidden">
                <div className="flex-1 flex items-center px-6 gap-3">
                  <Search className="text-cyan-400 w-5 h-5" />
                  <input 
                    type="text" 
                    placeholder="Job title, keywords, or company" 
                    className="w-full py-4 outline-none text-sm font-body bg-transparent text-white placeholder-gray-500"
                  />
                </div>
                <button className="bg-gradient-to-r from-cyan-500 to-blue-600 p-4 m-1 rounded-lg text-white hover:from-cyan-400 hover:to-blue-500 transition-all shadow-lg shadow-cyan-500/25 group/btn">
                  <Search className="w-5 h-5 group-hover/btn:scale-110 transition-transform" />
                </button>
              </div>
            </div>
          </motion.div>

          {/* Stats Row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex gap-8 mt-12"
          >
            <div>
              <div className="text-3xl font-display font-bold text-white">12K+</div>
              <div className="text-xs font-body text-gray-500 uppercase tracking-widest mt-1">Active Jobs</div>
            </div>
            <div className="w-px bg-gradient-to-b from-transparent via-gray-700 to-transparent"></div>
            <div>
              <div className="text-3xl font-display font-bold text-white">8K+</div>
              <div className="text-xs font-body text-gray-500 uppercase tracking-widest mt-1">Companies</div>
            </div>
            <div className="w-px bg-gradient-to-b from-transparent via-gray-700 to-transparent"></div>
            <div>
              <div className="text-3xl font-display font-bold text-white">98%</div>
              <div className="text-xs font-body text-gray-500 uppercase tracking-widest mt-1">Success Rate</div>
            </div>
          </motion.div>
        </motion.div>

        {/* --- Right Side: Swiper Carousel --- */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative hidden lg:block w-full"
        >
          <Swiper
            effect="coverflow"
            grabCursor={true}
            centeredSlides={true}
            loop={true}
            slidesPerView={1.8}
            spaceBetween={0}
            autoplay={{ delay: 2500, disableOnInteraction: false }}
            coverflowEffect={{
              rotate: 0,
              stretch: 0,
              depth: 200,
              modifier: 2,
              slideShadows: false,
            }}
            modules={[EffectCoverflow, Autoplay]}
            className="company-carousel w-full"
          >
            {topCompanies.map((company, index) => (
              <SwiperSlide 
                key={index} 
                className="!h-[380px] bg-white/95 backdrop-blur-sm rounded-[28px] shadow-2xl shadow-black/10 border border-gray-100 flex flex-col items-center justify-center p-10 relative overflow-hidden group"
              >
                {/* Decorative Elements */}
                <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-cyan-50 to-transparent rounded-bl-full opacity-60 group-hover:scale-110 transition-transform duration-500"></div>
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-orange-50 to-transparent rounded-tr-full opacity-60 group-hover:scale-110 transition-transform duration-500"></div>
                
                {/* Logo Container */}
                <div className="w-32 h-32 bg-gradient-to-br from-gray-50 to-white rounded-3xl shadow-lg border border-gray-100 flex items-center justify-center p-6 mb-8 relative z-10 group-hover:scale-105 group-hover:shadow-xl transition-all duration-300">
                  <img className="w-full h-full object-contain filter group-hover:brightness-110 transition-all" src={company.src} alt={company.name} />
                </div>
                
                {/* Company Name */}
                <h3 className="text-2xl font-display font-bold text-gray-900 relative z-10 mb-4">{company.name}</h3>
                
                {/* Status Badge */}
                <span className="px-5 py-2 bg-gradient-to-r from-emerald-50 to-green-50 text-emerald-700 text-xs font-body font-bold rounded-full relative z-10 flex items-center gap-2 border border-emerald-200/50 shadow-sm">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-lg shadow-emerald-500/50"></span>
                  Actively Hiring
                </span>

                {/* Shimmer Effect */}
                <div className="absolute inset-0 shimmer opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Floating Stats Card */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="absolute -bottom-8 -left-12 glass-effect p-8 rounded-3xl shadow-2xl border border-white/10 z-30 float-anim"
          >
            <div className="text-4xl font-display font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">500+</div>
            <p className="text-[10px] text-gray-400 uppercase font-body font-bold tracking-widest mt-2">Top IT Companies</p>
            <div className="absolute top-2 right-2 w-16 h-16 bg-gradient-to-br from-cyan-500/10 to-transparent rounded-full blur-xl"></div>
          </motion.div>
        </motion.div>
      </section>

      {/* --- Categories Section --- */}
      <section className="max-w-7xl mx-auto px-8 py-28 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-display font-bold text-white mb-4">
            Search by <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">Category</span>
          </h2>
          <p className="text-gray-400 font-body text-lg">Explore opportunities across diverse industries</p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {categories.map((cat, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -12, scale: 1.02 }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="relative group cursor-pointer"
            >
              {/* Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/0 to-blue-500/0 group-hover:from-cyan-500/10 group-hover:to-blue-500/10 rounded-[28px] blur-xl transition-all duration-500"></div>
              
              {/* Card */}
              <div className="relative bg-white/95 backdrop-blur-sm p-8 rounded-[28px] border border-gray-100 shadow-lg shadow-black/5 group-hover:shadow-2xl group-hover:shadow-cyan-500/10 transition-all duration-500 overflow-hidden">
                {/* Icon Container */}
                <div className="w-16 h-16 bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-gradient-to-br group-hover:from-cyan-500 group-hover:to-blue-600 transition-all duration-500 shadow-sm group-hover:shadow-lg group-hover:shadow-cyan-500/25">
                  <div className="text-cyan-600 group-hover:text-white transition-colors duration-500 group-hover:scale-110 transform">
                    {cat.icons}
                  </div>
                </div>

                {/* Text */}
                <h3 className="font-body font-bold text-gray-900 text-sm mb-2 text-center leading-tight">{cat.name}</h3>
                <p className="text-[10px] text-gray-500 uppercase font-body font-semibold tracking-widest text-center">{cat.count}</p>

                {/* Decorative Corner */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-cyan-50/50 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* --- Jobs Section --- */}
      <section className="relative z-10 py-28 px-8 border-t border-white/5">
        {/* Background Accent */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/[0.02] to-transparent pointer-events-none"></div>

        <div className="max-w-7xl mx-auto relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex justify-between items-end mb-16"
          >
            <div>
              <h2 className="text-4xl lg:text-5xl font-display font-bold text-white mb-3">
                Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">Opportunities</span>
              </h2>
              <p className="text-gray-400 font-body">Hand-picked positions from top companies</p>
            </div>
            <button className="text-cyan-400 font-body font-bold text-sm flex items-center gap-2 hover:gap-3 transition-all group">
              <span>All Positions</span>
              <Globe className="w-4 h-4 group-hover:rotate-12 transition-transform" />
            </button>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {jobs.map((job, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                whileHover={{ y: -8 }}
                className="relative group cursor-pointer"
              >
                {/* Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/0 to-blue-500/0 group-hover:from-cyan-500/10 group-hover:to-blue-500/10 rounded-[28px] blur-xl transition-all duration-500"></div>

                {/* Card */}
                <div className="relative bg-white/95 backdrop-blur-sm p-7 rounded-[28px] border border-gray-100 shadow-lg shadow-black/5 group-hover:shadow-2xl group-hover:shadow-cyan-500/10 transition-all duration-500 h-full flex flex-col overflow-hidden">
                  {/* Header */}
                  <div className="flex justify-between items-start mb-6">
                    <div className="p-3.5 bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl text-cyan-600 group-hover:bg-gradient-to-br group-hover:from-cyan-500 group-hover:to-blue-600 group-hover:text-white transition-all duration-500 shadow-sm group-hover:shadow-lg group-hover:shadow-cyan-500/25">
                      <Briefcase className="w-5 h-5 group-hover:scale-110 transition-transform" />
                    </div>
                    <span className="text-[10px] font-body font-bold bg-gray-100 px-3 py-1.5 rounded-lg text-gray-600 uppercase tracking-wider">
                      {job.type}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <h4 className="font-body font-bold text-gray-900 text-base mb-2 leading-tight">{job.title}</h4>
                    <p className="text-xs text-gray-500 font-body mb-6 flex items-center gap-1.5">
                      <span className="w-1 h-1 rounded-full bg-gray-400"></span>
                      {job.location}
                    </p>
                  </div>

                  {/* Footer */}
                  <div className="pt-5 border-t border-gray-100 flex justify-between items-center">
                    <p className="text-sm font-body font-semibold text-gray-900">{job.company}</p>
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center text-xs font-display font-bold text-gray-700 group-hover:bg-gradient-to-br group-hover:from-cyan-500 group-hover:to-blue-600 group-hover:text-white transition-all duration-500 shadow-sm">
                      {job.company[0]}
                    </div>
                  </div>

                  {/* Decorative Corner */}
                  <div className="absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-tl from-blue-50/50 to-transparent rounded-tl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Call to Action */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="text-center mt-16"
          >
            <button className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white rounded-2xl font-body font-bold text-base transition-all transform hover:scale-[1.02] shadow-xl shadow-cyan-500/25 hover:shadow-2xl hover:shadow-cyan-500/40 relative overflow-hidden group">
              <span className="relative z-10">Explore All Opportunities</span>
              <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
            </button>
          </motion.div>
        </div>
      </section>

      {/* Footer Accent */}
      <div className="h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent max-w-7xl mx-auto"></div>
    </div>
  );
};

export default JobTrackerLanding;