import { useState } from 'react';
import { Search, Globe, Twitter, Instagram, Facebook, Linkedin, Youtube, Check, X, Loader2 } from 'lucide-react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { motion, AnimatePresence } from 'framer-motion';
import { checkAllAvailability } from '../utils/availabilityChecker';

export const AvailabilityChecker = () => {
  const [businessName, setBusinessName] = useState('');
  const [isChecking, setIsChecking] = useState(false);
  const [results, setResults] = useState(null);

  const checkAvailability = async () => {
    if (!businessName.trim()) return;

    setIsChecking(true);
    
    // Simulate API calls with realistic delays
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Use the centralized availability checker for consistency
    const availability = checkAllAvailability(businessName);
    
    const mockResults = {
      domain: availability.domain.domains,
      social: availability.social,
    };

    setResults(mockResults);
    setIsChecking(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    checkAvailability();
  };

  const AvailabilityBadge = ({ available, loading }) => {
    if (loading) {
      return (
        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-600">
          <Loader2 className="w-4 h-4 animate-spin" />
          Checking...
        </span>
      );
    }

    return available ? (
      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-700">
        <Check className="w-4 h-4" />
        Available
      </span>
    ) : (
      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium bg-red-100 text-red-700">
        <X className="w-4 h-4" />
        Taken
      </span>
    );
  };

  return (
    <div className="space-y-6">
      {/* Search Form */}
      <Card>
        <div className="mb-4">
          <h2 className="text-2xl font-bold text-gray-900 mb-2 flex items-center gap-2">
            <Search className="w-6 h-6 text-purple-600" />
            Check Availability
          </h2>
          <p className="text-gray-600">
            Enter your business name to check domain and social media handle availability
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            placeholder="Enter business name..."
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
            className="text-lg"
          />
          
          <Button
            type="submit"
            size="lg"
            disabled={!businessName.trim() || isChecking}
            className="w-full flex items-center justify-center gap-2"
          >
            {isChecking ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Checking Availability...
              </>
            ) : (
              <>
                <Search className="w-5 h-5" />
                Check Availability
              </>
            )}
          </Button>
        </form>
      </Card>

      {/* Results */}
      <AnimatePresence>
        {results && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            {/* Domain Availability */}
            <Card>
              <div className="mb-4">
                <h3 className="text-xl font-bold text-gray-900 mb-1 flex items-center gap-2">
                  <Globe className="w-5 h-5 text-purple-600" />
                  Domain Availability
                </h3>
                <p className="text-sm text-gray-600">
                  Check which domain extensions are available for your business
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {Object.entries(results.domain).map(([extension, available]) => (
                  <div
                    key={extension}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border-2 border-gray-200"
                  >
                    <div className="flex items-center gap-2">
                      <Globe className="w-5 h-5 text-gray-600" />
                      <span className="font-mono font-semibold text-gray-900">
                        {businessName.toLowerCase().replace(/\s+/g, '')}{extension}
                      </span>
                    </div>
                    <AvailabilityBadge available={available} loading={isChecking} />
                  </div>
                ))}
              </div>

              {Object.values(results.domain).some(v => v) && (
                <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
                  <p className="text-sm text-green-800">
                    <strong>Great news!</strong> Some domains are available. Register them quickly before someone else does!
                  </p>
                </div>
              )}
            </Card>

            {/* Social Media Availability */}
            <Card>
              <div className="mb-4">
                <h3 className="text-xl font-bold text-gray-900 mb-1 flex items-center gap-2">
                  <Twitter className="w-5 h-5 text-purple-600" />
                  Social Media Handles
                </h3>
                <p className="text-sm text-gray-600">
                  Check if your handle is available across major platforms
                </p>
              </div>

              <div className="space-y-3">
                {/* Twitter */}
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border-2 border-gray-200">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
                      <Twitter className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">Twitter / X</div>
                      <div className="text-sm text-gray-600 font-mono">
                        @{businessName.toLowerCase().replace(/\s+/g, '')}
                      </div>
                    </div>
                  </div>
                  <AvailabilityBadge available={results.social.twitter} loading={isChecking} />
                </div>

                {/* Instagram */}
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border-2 border-gray-200">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500 rounded-lg flex items-center justify-center">
                      <Instagram className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">Instagram</div>
                      <div className="text-sm text-gray-600 font-mono">
                        @{businessName.toLowerCase().replace(/\s+/g, '')}
                      </div>
                    </div>
                  </div>
                  <AvailabilityBadge available={results.social.instagram} loading={isChecking} />
                </div>

                {/* Facebook */}
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border-2 border-gray-200">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                      <Facebook className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">Facebook</div>
                      <div className="text-sm text-gray-600 font-mono">
                        facebook.com/{businessName.toLowerCase().replace(/\s+/g, '')}
                      </div>
                    </div>
                  </div>
                  <AvailabilityBadge available={results.social.facebook} loading={isChecking} />
                </div>

                {/* LinkedIn */}
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border-2 border-gray-200">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-700 rounded-lg flex items-center justify-center">
                      <Linkedin className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">LinkedIn</div>
                      <div className="text-sm text-gray-600 font-mono">
                        linkedin.com/company/{businessName.toLowerCase().replace(/\s+/g, '')}
                      </div>
                    </div>
                  </div>
                  <AvailabilityBadge available={results.social.linkedin} loading={isChecking} />
                </div>

                {/* YouTube */}
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border-2 border-gray-200">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center">
                      <Youtube className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">YouTube</div>
                      <div className="text-sm text-gray-600 font-mono">
                        youtube.com/@{businessName.toLowerCase().replace(/\s+/g, '')}
                      </div>
                    </div>
                  </div>
                  <AvailabilityBadge available={results.social.youtube} loading={isChecking} />
                </div>
              </div>

              {/* Summary */}
              <div className="mt-4 p-4 bg-purple-50 border border-purple-200 rounded-lg">
                <div className="flex items-start gap-3">
                  <div className="text-2xl">💡</div>
                  <div>
                    <p className="font-semibold text-purple-900 mb-1">Pro Tip</p>
                    <p className="text-sm text-purple-800">
                      Consistency across platforms builds brand recognition. Try to secure the same handle everywhere!
                    </p>
                  </div>
                </div>
              </div>
            </Card>

            {/* Action Buttons */}
            <Card>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  variant="secondary"
                  className="flex-1"
                  onClick={() => {
                    setBusinessName('');
                    setResults(null);
                  }}
                >
                  Check Another Name
                </Button>
                <Button
                  className="flex-1"
                  onClick={() => {
                    const availableDomains = Object.entries(results.domain)
                      .filter(([_, available]) => available)
                      .map(([ext]) => `${businessName.toLowerCase().replace(/\s+/g, '')}${ext}`)
                      .join('\n');
                    
                    const availableSocial = Object.entries(results.social)
                      .filter(([_, available]) => available)
                      .map(([platform]) => platform)
                      .join(', ');

                    const report = `Availability Report for "${businessName}"\n\nAvailable Domains:\n${availableDomains || 'None'}\n\nAvailable Social Media: ${availableSocial || 'None'}`;
                    
                    navigator.clipboard.writeText(report);
                    alert('Availability report copied to clipboard!');
                  }}
                >
                  Copy Report
                </Button>
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Info Card */}
      {!results && !isChecking && (
        <Card className="bg-gradient-to-br from-purple-50 to-blue-50 border-2 border-purple-200">
          <div className="text-center py-8">
            <div className="text-4xl mb-4">🔍</div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              All-in-One Availability Check
            </h3>
            <p className="text-gray-600 max-w-md mx-auto">
              Enter your business name above to instantly check domain and social media handle availability across all major platforms
            </p>
          </div>
        </Card>
      )}
    </div>
  );
};
