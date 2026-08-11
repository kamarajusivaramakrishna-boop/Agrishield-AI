import React, { createContext, useContext, useEffect, useState } from 'react';

interface FavoritesContextType {
  favoriteTeamIds: string[];
  favoriteMatchIds: string[];
  toggleFavoriteTeam: (teamId: string) => void;
  toggleFavoriteMatch: (matchId: string) => void;
  isFavoriteTeam: (teamId: string) => boolean;
  isFavoriteMatch: (matchId: string) => boolean;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

export const FavoritesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [favoriteTeamIds, setFavoriteTeamIds] = useState<string[]>(() => {
    const saved = localStorage.getItem('cricpulse-fav-teams');
    return saved ? JSON.parse(saved) : ['ind', 'aus'];
  });

  const [favoriteMatchIds, setFavoriteMatchIds] = useState<string[]>(() => {
    const saved = localStorage.getItem('cricpulse-fav-matches');
    return saved ? JSON.parse(saved) : ['match-live-1'];
  });

  useEffect(() => {
    localStorage.setItem('cricpulse-fav-teams', JSON.stringify(favoriteTeamIds));
  }, [favoriteTeamIds]);

  useEffect(() => {
    localStorage.setItem('cricpulse-fav-matches', JSON.stringify(favoriteMatchIds));
  }, [favoriteMatchIds]);

  const toggleFavoriteTeam = (teamId: string) => {
    setFavoriteTeamIds((prev) => (prev.includes(teamId) ? prev.filter((id) => id !== teamId) : [...prev, teamId]));
  };

  const toggleFavoriteMatch = (matchId: string) => {
    setFavoriteMatchIds((prev) => (prev.includes(matchId) ? prev.filter((id) => id !== matchId) : [...prev, matchId]));
  };

  const isFavoriteTeam = (teamId: string) => favoriteTeamIds.includes(teamId);
  const isFavoriteMatch = (matchId: string) => favoriteMatchIds.includes(matchId);

  return (
    <FavoritesContext.Provider
      value={{
        favoriteTeamIds,
        favoriteMatchIds,
        toggleFavoriteTeam,
        toggleFavoriteMatch,
        isFavoriteTeam,
        isFavoriteMatch,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = () => {
  const context = useContext(FavoritesContext);
  if (!context) throw new Error('useFavorites must be used within FavoritesProvider');
  return context;
};
