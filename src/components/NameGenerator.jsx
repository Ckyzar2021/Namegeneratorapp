import { NameCard } from './NameCard';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';

export const NameGenerator = ({ names, isGenerating, onFavorite, isFavorite }) => {
  if (isGenerating) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <Loader2 className="w-12 h-12 text-purple-600 animate-spin mb-4" />
        <p className="text-lg text-gray-600">Generating amazing names...</p>
      </div>
    );
  }

  if (names.length === 0) {
    return (
      <div className="text-center py-20">
        <div className="text-6xl mb-4">🚀</div>
        <h3 className="text-2xl font-semibold text-gray-900 mb-2">
          Ready to Find Your Perfect Name?
        </h3>
        <p className="text-gray-600">
          Enter a keyword, select your industry and style, then click Generate Names
        </p>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">
          Generated Names ({names.length})
        </h2>
        <p className="text-gray-600">
          Click the heart to save your favorites
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {names.map((name, index) => (
          <motion.div
            key={name.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
          >
            <NameCard
              name={name}
              onFavorite={onFavorite}
              isFavorite={isFavorite(name.id)}
            />
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};
