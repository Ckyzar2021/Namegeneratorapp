import { useState } from 'react';
import { Toaster } from 'react-hot-toast';
import { Hero } from './components/Hero';
import { FilterControls } from './components/FilterControls';
import { NameGenerator } from './components/NameGenerator';
import { FavoritesList } from './components/FavoritesList';
import { AvailabilityChecker } from './components/AvailabilityChecker';
import { useNameGenerator } from './hooks/useNameGenerator';
import { useFavorites } from './hooks/useFavorites';
import { Heart, Sparkles, Search } from 'lucide-react';

function App() {
  const [activeView, setActiveView] = useState('generator'); // 'generator', 'favorites', 'checker'
  
  const {
    generatedNames,
    isGenerating,
    keyword,
    setKeyword,
    description,
    setDescription,
    extractedKeywords,
    industry,
    setIndustry,
    style,
    setStyle,
    generateNames,
    regenerateNames,
  } = useNameGenerator();

  const {
    favorites,
    addFavorite,
    removeFavorite,
    isFavorite,
    clearAllFavorites,
  } = useFavorites();

  const handleFavoriteToggle = (name) => {
    if (isFavorite(name.id)) {
      removeFavorite(name.id);
    } else {
      addFavorite(name);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50">
      <Toaster position="top-right" />
      
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => setActiveView('generator')}
              className="flex items-center gap-3 hover:opacity-80 transition-opacity"
            >
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-blue-500 rounded-lg flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-xl font-bold text-gray-900">NameGen</h1>
            </button>
            
            <div className="flex items-center gap-3">
              <button
                onClick={() => setActiveView('checker')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                  activeView === 'checker'
                    ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <Search className="w-5 h-5" />
                <span className="hidden sm:inline">Check Availability</span>
              </button>
              
              <button
                onClick={() => setActiveView('favorites')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                  activeView === 'favorites'
                    ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <Heart className={`w-5 h-5 ${favorites.length > 0 && activeView === 'favorites' ? 'fill-white' : ''}`} />
                <span>Favorites ({favorites.length})</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        {activeView === 'generator' && (
          <>
            <Hero onCheckAvailability={() => setActiveView('checker')} />
            
            <div className="max-w-6xl mx-auto">
              <FilterControls
                description={description}
                setDescription={setDescription}
                extractedKeywords={extractedKeywords}
                keyword={keyword}
                setKeyword={setKeyword}
                industry={industry}
                setIndustry={setIndustry}
                style={style}
                setStyle={setStyle}
                onGenerate={generateNames}
                onRegenerate={regenerateNames}
                isGenerating={isGenerating}
                hasGenerated={generatedNames.length > 0}
              />

              <NameGenerator
                names={generatedNames}
                isGenerating={isGenerating}
                onFavorite={handleFavoriteToggle}
                isFavorite={isFavorite}
              />
            </div>
          </>
        )}

        {activeView === 'checker' && (
          <div className="max-w-4xl mx-auto">
            <AvailabilityChecker />
          </div>
        )}

        {activeView === 'favorites' && (
          <div className="max-w-4xl mx-auto">
            <FavoritesList
              favorites={favorites}
              onRemove={removeFavorite}
              onClearAll={clearAllFavorites}
            />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-20">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center text-gray-600">
            <p className="mb-2">
              Built with React, TailwindCSS, and Framer Motion
            </p>
            <p className="text-sm text-gray-500">
              Generate unlimited business names for free
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
