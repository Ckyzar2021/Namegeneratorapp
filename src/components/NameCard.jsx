import { Heart, Copy, Check, Globe, Hash, Twitter, Instagram, Facebook, Linkedin, Youtube, CheckCircle, XCircle } from 'lucide-react';
import { Card } from './ui/Card';
import { motion } from 'framer-motion';
import { useState } from 'react';
import toast from 'react-hot-toast';

export const NameCard = ({ name, onFavorite, isFavorite }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(name.name);
    setCopied(true);
    toast.success('Copied to clipboard!');
    setTimeout(() => setCopied(false), 2000);
  };

  const getDomainColor = (availability) => {
    switch (availability) {
      case 'high': return 'text-green-600 bg-green-50 border-green-200';
      case 'medium': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'low': return 'text-red-600 bg-red-50 border-red-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getDomainText = (availability) => {
    switch (availability) {
      case 'high': return 'Likely Available';
      case 'medium': return 'Maybe Available';
      case 'low': return 'Likely Taken';
      default: return 'Unknown';
    }
  };

  // Use the accurate social media availability data from name generation
  const socialAvailability = name.socialAvailability || {
    twitter: name.characterCount > 8,
    instagram: name.characterCount > 10,
    facebook: name.domainAvailability === 'high',
    linkedin: name.domainAvailability !== 'low',
    youtube: name.characterCount > 7,
  };

  const SocialIcon = ({ platform, available, icon: Icon, color }) => (
    <div className={`flex items-center gap-1.5 px-2 py-1 rounded-md ${available ? 'bg-green-50' : 'bg-red-50'}`}>
      <Icon className={`w-3.5 h-3.5 ${color}`} />
      {available ? (
        <CheckCircle className="w-3 h-3 text-green-600" />
      ) : (
        <XCircle className="w-3 h-3 text-red-600" />
      )}
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -4 }}
    >
      <Card hover className="relative group">
        {/* Favorite Button */}
        <button
          onClick={() => onFavorite(name)}
          className="absolute top-4 right-4 p-2 rounded-full transition-all duration-200 hover:bg-gray-100"
          aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          <Heart 
            className={`w-5 h-5 transition-all duration-200 ${
              isFavorite 
                ? 'fill-red-500 text-red-500' 
                : 'text-gray-400 group-hover:text-red-400'
            }`}
          />
        </button>

        {/* Business Name */}
        <div className="mb-4 pr-10">
          <h3 className="text-2xl font-bold text-gray-900 mb-2 break-words">
            {name.name}
          </h3>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Hash className="w-4 h-4" />
            <span>{name.characterCount} characters</span>
          </div>
        </div>

        {/* Domain Availability */}
        <div className="mb-4">
          <p className="text-xs font-semibold text-gray-700 mb-2 flex items-center gap-1">
            <Globe className="w-3.5 h-3.5" />
            Domain Status
          </p>
          <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium border-2 ${getDomainColor(name.domainAvailability)}`}>
            <span>{getDomainText(name.domainAvailability)}</span>
          </div>
        </div>

        {/* Domain Preview */}
        <div className="mb-4 p-3 bg-gray-50 rounded-lg border-2 border-gray-200">
          <p className="text-xs text-gray-500 mb-1">Domain</p>
          <p className="text-sm text-gray-900 font-mono font-semibold">
            {name.name.toLowerCase()}.com
          </p>
        </div>

        {/* Social Media Handles */}
        <div className="mb-4">
          <p className="text-xs font-semibold text-gray-700 mb-2">Social Media Availability</p>
          <div className="space-y-2">
            {/* Handle Preview */}
            <div className="p-2.5 bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg border-2 border-purple-200">
              <p className="text-xs text-gray-600 mb-1">Handle</p>
              <p className="text-sm font-mono font-semibold text-gray-900">
                @{name.name.toLowerCase()}
              </p>
            </div>
            
            {/* Platform Icons */}
            <div className="flex flex-wrap gap-2">
              <SocialIcon 
                platform="Twitter/X" 
                available={socialAvailability.twitter} 
                icon={Twitter} 
                color="text-blue-500"
              />
              <SocialIcon 
                platform="Instagram" 
                available={socialAvailability.instagram} 
                icon={Instagram} 
                color="text-pink-500"
              />
              <SocialIcon 
                platform="Facebook" 
                available={socialAvailability.facebook} 
                icon={Facebook} 
                color="text-blue-600"
              />
              <SocialIcon 
                platform="LinkedIn" 
                available={socialAvailability.linkedin} 
                icon={Linkedin} 
                color="text-blue-700"
              />
              <SocialIcon 
                platform="YouTube" 
                available={socialAvailability.youtube} 
                icon={Youtube} 
                color="text-red-600"
              />
            </div>
          </div>
        </div>

        {/* Copy Button */}
        <button
          onClick={handleCopy}
          className="w-full py-2.5 px-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-medium transition-all duration-200 hover:from-purple-700 hover:to-blue-700 flex items-center justify-center gap-2"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4" />
              Copied!
            </>
          ) : (
            <>
              <Copy className="w-4 h-4" />
              Copy Name
            </>
          )}
        </button>
      </Card>
    </motion.div>
  );
};
