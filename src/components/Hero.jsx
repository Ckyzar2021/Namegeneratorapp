import { Sparkles, Search, Globe, Twitter, Instagram, CheckCircle, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export const Hero = ({ onCheckAvailability }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="text-center mb-12"
    >
      <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-500 to-blue-500 rounded-2xl mb-6 shadow-lg">
        <Sparkles className="w-8 h-8 text-white" />
      </div>
      
      <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
        Business Name Generator
      </h1>
      
      <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
        Find the perfect name for your startup. Generate creative, memorable business names 
        tailored to your industry and style.
      </p>

      {/* Unique Feature Highlight */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="max-w-4xl mx-auto mb-8"
      >
        <div className="bg-gradient-to-br from-purple-600 to-blue-600 rounded-2xl p-8 shadow-2xl text-white relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -mr-32 -mt-32"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white opacity-5 rounded-full -ml-24 -mb-24"></div>
          
          <div className="relative z-10">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Search className="w-6 h-6" />
              <span className="text-sm font-semibold uppercase tracking-wider bg-white/20 px-3 py-1 rounded-full">
                ✨ Unique Feature
              </span>
            </div>
            
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Check Domain & Social Media Availability
            </h2>
            
            <p className="text-lg text-purple-100 mb-6 max-w-2xl mx-auto">
              Don't just generate names—verify them instantly! Check domain availability 
              (.com, .io, .co, .net) and social media handles across all major platforms in one place.
            </p>

            {/* Feature Icons */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
              <div className="flex flex-col items-center gap-2 bg-white/10 rounded-lg p-3 backdrop-blur-sm">
                <Globe className="w-6 h-6" />
                <span className="text-sm font-medium">Domains</span>
              </div>
              <div className="flex flex-col items-center gap-2 bg-white/10 rounded-lg p-3 backdrop-blur-sm">
                <Twitter className="w-6 h-6" />
                <span className="text-sm font-medium">Twitter/X</span>
              </div>
              <div className="flex flex-col items-center gap-2 bg-white/10 rounded-lg p-3 backdrop-blur-sm">
                <Instagram className="w-6 h-6" />
                <span className="text-sm font-medium">Instagram</span>
              </div>
              <div className="flex flex-col items-center gap-2 bg-white/10 rounded-lg p-3 backdrop-blur-sm">
                <CheckCircle className="w-6 h-6" />
                <span className="text-sm font-medium">Facebook</span>
              </div>
              <div className="flex flex-col items-center gap-2 bg-white/10 rounded-lg p-3 backdrop-blur-sm col-span-2 md:col-span-1">
                <CheckCircle className="w-6 h-6" />
                <span className="text-sm font-medium">LinkedIn</span>
              </div>
            </div>

            {/* CTA Button */}
            <button
              onClick={onCheckAvailability}
              className="inline-flex items-center gap-2 bg-white text-purple-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-purple-50 transition-all duration-200 shadow-xl hover:shadow-2xl hover:scale-105"
            >
              <Search className="w-5 h-5" />
              Try Availability Checker
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </motion.div>
      
      <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-gray-500">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span>AI-Powered Generation</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
          <span>Instant Results</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"></div>
          <span>100% Free Forever</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></div>
          <span>All-in-One Checker</span>
        </div>
      </div>
    </motion.div>
  );
};
