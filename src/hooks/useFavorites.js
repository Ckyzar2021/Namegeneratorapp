import { useLocalStorage } from './useLocalStorage';
import toast from 'react-hot-toast';

export const useFavorites = () => {
  const [favorites, setFavorites] = useLocalStorage('businessNameFavorites', []);

  const addFavorite = (name) => {
    const exists = favorites.some(fav => fav.id === name.id);
    
    if (exists) {
      toast.error('Already in favorites!');
      return false;
    }

    const newFavorite = {
      ...name,
      savedAt: Date.now(),
      notes: '',
    };

    setFavorites([...favorites, newFavorite]);
    toast.success('Added to favorites!');
    return true;
  };

  const removeFavorite = (id) => {
    setFavorites(favorites.filter(fav => fav.id !== id));
    toast.success('Removed from favorites');
  };

  const updateNotes = (id, notes) => {
    setFavorites(favorites.map(fav => 
      fav.id === id ? { ...fav, notes } : fav
    ));
  };

  const isFavorite = (id) => {
    return favorites.some(fav => fav.id === id);
  };

  const clearAllFavorites = () => {
    setFavorites([]);
    toast.success('All favorites cleared');
  };

  return {
    favorites,
    addFavorite,
    removeFavorite,
    updateNotes,
    isFavorite,
    clearAllFavorites,
  };
};
