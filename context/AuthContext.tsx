import React, { createContext, useState, useEffect, ReactNode } from 'react';
import { User, UserRole, PricingTierName, IdeaKit } from '../types';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  savedIdeaIds: string[];
  customBlueprints: IdeaKit[];
  login: (email: string, name?: string) => void;
  logout: () => void;
  toggleSaveIdea: (ideaId: string) => void;
  isIdeaSaved: (ideaId: string) => boolean;
  addCustomBlueprint: (blueprint: IdeaKit) => void;
  purchaseIdea: (ideaId: string, tier: PricingTierName) => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    try {
      const saved = localStorage.getItem('ideaviber_user') || localStorage.getItem('ideabank_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [savedIdeaIds, setSavedIdeaIds] = useState<string[]>(() => user?.savedIdeaIds || ['voice-journal-ai', 'vibe-code-prompt-studio']);
  const [customBlueprints, setCustomBlueprints] = useState<IdeaKit[]>(() => {
    try {
      const saved = localStorage.getItem('ideaviber_custom_blueprints') || localStorage.getItem('ideabank_custom_blueprints');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    if (user) {
      try {
        localStorage.setItem('ideaviber_user', JSON.stringify({ ...user, savedIdeaIds }));
      } catch (e) {
        console.error(e);
      }
    }
  }, [user, savedIdeaIds]);

  useEffect(() => {
    try {
      localStorage.setItem('ideaviber_custom_blueprints', JSON.stringify(customBlueprints));
    } catch (e) {
      console.error(e);
    }
  }, [customBlueprints]);

  const login = (email: string, name?: string) => {
    const newUser: User = {
      id: `user-${Date.now()}`,
      name: name || email.split('@')[0],
      email: email,
      role: UserRole.BUYER,
      savedIdeaIds: savedIdeaIds,
      purchasedIdeas: [],
      customBlueprints: customBlueprints,
    };
    setUser(newUser);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('ideaviber_user');
    localStorage.removeItem('ideabank_user');
  };

  const toggleSaveIdea = (ideaId: string) => {
    setSavedIdeaIds(prev => {
      const exists = prev.includes(ideaId);
      const updated = exists ? prev.filter(id => id !== ideaId) : [...prev, ideaId];
      if (user) {
        setUser({ ...user, savedIdeaIds: updated });
      }
      return updated;
    });
  };

  const isIdeaSaved = (ideaId: string) => savedIdeaIds.includes(ideaId);

  const addCustomBlueprint = (blueprint: IdeaKit) => {
    setCustomBlueprints(prev => [blueprint, ...prev]);
    // Also save it to saved ideas
    toggleSaveIdea(blueprint.id);
  };

  const purchaseIdea = (ideaId: string, tier: PricingTierName) => {
    if (!user) {
      login('builder@indie.io', 'Indie Builder');
    }

    setUser(currentUser => {
      if (!currentUser) return null;
      const existingIdx = currentUser.purchasedIdeas.findIndex(p => p.ideaId === ideaId);
      const updatedPurchases = [...currentUser.purchasedIdeas];
      if (existingIdx > -1) {
        updatedPurchases[existingIdx] = { ideaId, tier };
      } else {
        updatedPurchases.push({ ideaId, tier });
      }
      return { ...currentUser, purchasedIdeas: updatedPurchases };
    });
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        savedIdeaIds,
        customBlueprints,
        login,
        logout,
        toggleSaveIdea,
        isIdeaSaved,
        addCustomBlueprint,
        purchaseIdea,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
