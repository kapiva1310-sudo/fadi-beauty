import React, { createContext, useContext, useEffect, useState } from 'react';
import { DemoOrder, SkinProfile } from '../types';

interface AccountUser {
  name: string;
  email: string;
  preferredCollection: string;
}

interface ProfileContextValue {
  skinProfile: SkinProfile | null;
  saveSkinProfile: (profile: SkinProfile) => void;
  clearSkinProfile: () => void;
  favorites: string[];
  toggleFavorite: (productId: string) => void;
  orders: DemoOrder[];
  addDemoOrder: (order: DemoOrder) => void;
  user: AccountUser;
  updateUser: (user: AccountUser) => void;
}

const PROFILE_KEY = 'fadi_skin_profile_v1';
const FAVORITES_KEY = 'fadi_favorites_v1';
const ORDERS_KEY = 'fadi_demo_orders_v1';
const USER_KEY = 'fadi_demo_user_v1';

const DEFAULT_USER: AccountUser = {
  name: 'Visitante do Jardim',
  email: 'beleza@fadi.example',
  preferredCollection: 'jardim-lunar',
};

const ProfileContext = createContext<ProfileContextValue | undefined>(undefined);

export const ProfileProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [skinProfile, setSkinProfile] = useState<SkinProfile | null>(() => {
    try {
      const raw = localStorage.getItem(PROFILE_KEY);
      return raw ? (JSON.parse(raw) as SkinProfile) : null;
    } catch {
      return null;
    }
  });

  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(FAVORITES_KEY);
      return raw ? (JSON.parse(raw) as string[]) : ['base-veu-lunar', 'blush-camafeu-rosas'];
    } catch {
      return [];
    }
  });

  const [orders, setOrders] = useState<DemoOrder[]>(() => {
    try {
      const raw = localStorage.getItem(ORDERS_KEY);
      return raw ? (JSON.parse(raw) as DemoOrder[]) : [];
    } catch {
      return [];
    }
  });

  const [user, setUser] = useState<AccountUser>(() => {
    try {
      const raw = localStorage.getItem(USER_KEY);
      return raw ? (JSON.parse(raw) as AccountUser) : DEFAULT_USER;
    } catch {
      return DEFAULT_USER;
    }
  });

  useEffect(() => {
    try {
      if (skinProfile) localStorage.setItem(PROFILE_KEY, JSON.stringify(skinProfile));
      else localStorage.removeItem(PROFILE_KEY);
    } catch {
      // ignore
    }
  }, [skinProfile]);

  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    } catch {
      // ignore
    }
  }, [favorites]);

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
    } catch {
      // ignore
    }
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem(USER_KEY, JSON.stringify(user));
    } catch {
      // ignore
    }
  }, [user]);

  const toggleFavorite = (productId: string) => {
    setFavorites((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  const addDemoOrder = (order: DemoOrder) => {
    setOrders((prev) => [order, ...prev]);
  };

  return (
    <ProfileContext.Provider
      value={{
        skinProfile,
        saveSkinProfile: (profile) => setSkinProfile(profile),
        clearSkinProfile: () => setSkinProfile(null),
        favorites,
        toggleFavorite,
        orders,
        addDemoOrder,
        user,
        updateUser: (nextUser) => setUser(nextUser),
      }}
    >
      {children}
    </ProfileContext.Provider>
  );
};

export function useProfile(): ProfileContextValue {
  const ctx = useContext(ProfileContext);
  if (!ctx) throw new Error('useProfile deve ser utilizado dentro de ProfileProvider');
  return ctx;
}
