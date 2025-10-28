import { Input } from './ui/Input';
import { Button } from './ui/Button';
import { industries, styles } from '../data/industries';
import { Sparkles, RefreshCw } from 'lucide-react';
import { motion } from 'framer-motion';

export const FilterControls = ({ 
  description,
  setDescription,
  extractedKeywords = [],
  keyword, 
  setKeyword, 
  industry, 
  setIndustry, 
  style, 
  setStyle,
  onGenerate,
  onRegenerate,
  isGenerating,
  hasGenerated
}) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    onGenerate();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="bg-white rounded-2xl shadow-xl p-8 mb-8"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Business Description */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Describe your business
          </label>
          <textarea
            className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all duration-200 outline-none min-h-[120px]"
            placeholder="Example: We deliver healthy, ready-to-eat meals for busy professionals with weekly subscriptions and eco-friendly packaging."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          {extractedKeywords.length > 0 && (
            <div className="mt-3">
              <p className="text-sm text-gray-500 mb-2">Detected keywords</p>
              <div className="flex flex-wrap gap-2">
                {extractedKeywords.map((k) => (
                  <span key={k} className="px-2.5 py-1 text-xs rounded-full bg-purple-50 text-purple-700 border border-purple-200">
                    {k}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Keyword Input (optional boost) */}
        <div>
          <Input
            label="Add a specific keyword (optional)"
            placeholder="e.g., cloud, fresh, swift..."
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            className="text-lg"
          />
          <p className="mt-2 text-sm text-gray-500">
            Optional: add a word to bias the generator (we also use your description)
          </p>
        </div>

        {/* Industry Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Select Industry
          </label>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
            {industries.map((ind) => (
              <button
                key={ind.id}
                type="button"
                onClick={() => setIndustry(ind.id)}
                className={`p-3 rounded-lg border-2 transition-all duration-200 text-left ${
                  industry === ind.id
                    ? 'border-purple-500 bg-purple-50 shadow-md'
                    : 'border-gray-200 hover:border-purple-300 hover:bg-gray-50'
                }`}
              >
                <div className="text-2xl mb-1">{ind.icon}</div>
                <div className="text-sm font-medium text-gray-900">{ind.label}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Style Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Choose Style
          </label>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {styles.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setStyle(s.id)}
                className={`p-4 rounded-lg border-2 transition-all duration-200 text-center ${
                  style === s.id
                    ? 'border-purple-500 bg-purple-50 shadow-md'
                    : 'border-gray-200 hover:border-purple-300 hover:bg-gray-50'
                }`}
              >
                <div className="font-semibold text-gray-900 mb-1">{s.label}</div>
                <div className="text-xs text-gray-500">{s.description}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 pt-4">
          <Button
            type="submit"
            size="lg"
            disabled={isGenerating}
            className="flex-1 flex items-center justify-center gap-2"
          >
            {isGenerating ? (
              <>
                <RefreshCw className="w-5 h-5 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                Generate Names
              </>
            )}
          </Button>
          
          {hasGenerated && (
            <Button
              type="button"
              variant="secondary"
              size="lg"
              onClick={onRegenerate}
              disabled={isGenerating}
              className="flex items-center gap-2"
            >
              <RefreshCw className="w-5 h-5" />
              Regenerate
            </Button>
          )}
        </div>
      </form>
    </motion.div>
  );
};
