import { Heart, X, Download, Trash2 } from 'lucide-react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { motion, AnimatePresence } from 'framer-motion';

export const FavoritesList = ({ favorites, onRemove, onClearAll }) => {
  const handleExport = () => {
    const text = favorites.map(fav => 
      `${fav.name}\n  Domain: ${fav.name.toLowerCase()}.com\n  Handle: @${fav.name.toLowerCase()}\n  Notes: ${fav.notes || 'None'}\n`
    ).join('\n');
    
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'business-names.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  if (favorites.length === 0) {
    return (
      <Card className="text-center py-12">
        <Heart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <h3 className="text-xl font-semibold text-gray-900 mb-2">No Favorites Yet</h3>
        <p className="text-gray-600">
          Click the heart icon on any name to save it here
        </p>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
          <Heart className="w-6 h-6 fill-red-500 text-red-500" />
          Favorites ({favorites.length})
        </h2>
        <div className="flex gap-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={handleExport}
            className="flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            Export
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClearAll}
            className="flex items-center gap-2 text-red-600 hover:bg-red-50"
          >
            <Trash2 className="w-4 h-4" />
            Clear All
          </Button>
        </div>
      </div>

      {/* Favorites Grid */}
      <div className="grid gap-4">
        <AnimatePresence>
          {favorites.map((fav) => (
            <motion.div
              key={fav.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.2 }}
            >
              <Card className="relative">
                <button
                  onClick={() => onRemove(fav.id)}
                  className="absolute top-4 right-4 p-2 rounded-full hover:bg-red-50 transition-colors"
                  aria-label="Remove from favorites"
                >
                  <X className="w-5 h-5 text-red-500" />
                </button>

                <div className="pr-12">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {fav.name}
                  </h3>
                  
                  <div className="space-y-2 text-sm text-gray-600 mb-3">
                    <p className="font-mono">{fav.name.toLowerCase()}.com</p>
                    <p>@{fav.name.toLowerCase()}</p>
                  </div>

                  <div className="text-xs text-gray-500">
                    Saved {new Date(fav.savedAt).toLocaleDateString()}
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};
