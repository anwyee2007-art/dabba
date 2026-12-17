import React, { createContext, useContext, useEffect, useState } from 'react';
import { INITIAL_DISHES, INITIAL_SUBSCRIPTION_PLANS } from '../data/dabbaData';
import type {
  CartItem,
  DishItem,
  PageRoute,
  SubscriptionPlanConfig,
  UserProfile,
} from '../types/dabba';

interface DabbaContextValue {
  route: PageRoute;
  navigate: (next: PageRoute, opts?: { selectedPlanId?: 'daily' | 'weekly' | 'monthly' }) => void;
  dishes: DishItem[];
  updateDish: (id: string, patch: Partial<DishItem>) => void;
  resetCatalog: () => void;
  plans: SubscriptionPlanConfig[];
  updatePlan: (id: 'daily' | 'weekly' | 'monthly', patch: Partial<SubscriptionPlanConfig>) => void;
  preselectedPlanId: 'daily' | 'weekly' | 'monthly';
  setPreselectedPlanId: (id: 'daily' | 'weekly' | 'monthly') => void;
  cart: CartItem[];
  addDishToCart: (dish: DishItem, quantity?: number) => void;
  addSubscriptionToCart: (item: CartItem) => void;
  updateCartQuantity: (id: string, delta: number) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  cartCount: number;
  cartSubtotal: number;
  activeDishModal: DishItem | null;
  setActiveDishModal: (dish: DishItem | null) => void;
  user: UserProfile | null;
  loginModalOpen: boolean;
  setLoginModalOpen: (open: boolean) => void;
  loginUser: (profile: UserProfile) => void;
  logoutUser: () => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const DabbaContext = createContext<DabbaContextValue | null>(null);

const STORAGE_KEYS = {
  dishes: 'dabba_dishes_v1',
  plans: 'dabba_plans_v1',
  cart: 'dabba_cart_v1',
  user: 'dabba_user_v1',
};

const ROUTE_PATHS: Record<PageRoute, string> = {
  home: '/',
  menu: '/menu',
  plans: '/plans',
  story: '/story',
  contact: '/contact',
  cart: '/cart',
};

const ROUTE_SEO: Record<PageRoute, { title: string; description: string }> = {
  home: {
    title: 'DABBA — Homemade Indian Tiffin Service',
    description:
      'Freshly cooked Indian homemade meals packed in stainless-steel tiffins and delivered daily to your doorstep.',
  },
  menu: {
    title: 'Our Menu — DABBA Homemade Indian Tiffins',
    description:
      'Explore freshly cooked North Indian, South Indian, Gujarati, Maharashtrian, and healthy homemade tiffin meals.',
  },
  plans: {
    title: 'Subscription Plans — DABBA Homemade Indian Tiffins',
    description:
      'Customise daily, weekly, or monthly Indian tiffin plans with flexible lunch, dinner, and Jain options.',
  },
  story: {
    title: 'Our Story — DABBA Homemade Indian Tiffins',
    description:
      'Discover how DABBA brings comforting ghar ka khana in reusable stainless-steel tiffins to students and professionals.',
  },
  contact: {
    title: 'Contact & FAQ — DABBA Homemade Indian Tiffins',
    description:
      'Check delivery neighbourhoods, read frequently asked questions, or reach DABBA kitchen support.',
  },
  cart: {
    title: 'Cart & Checkout — DABBA Homemade Indian Tiffins',
    description:
      'Review your tiffin meals and subscription order, choose your delivery slot, and complete checkout.',
  },
};

function resolveRouteFromLocation(): PageRoute {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  const byPath = (Object.entries(ROUTE_PATHS).find(([, p]) => p === path)?.[0] ||
    null) as PageRoute | null;
  if (byPath) return byPath;

  const hash = window.location.hash.replace('#', '') as PageRoute;
  const valid: PageRoute[] = ['home', 'menu', 'plans', 'story', 'contact', 'cart'];
  return valid.includes(hash) ? hash : 'home';
}

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function DabbaProvider({ children }: { children: React.ReactNode }) {
  const [route, setRoute] = useState<PageRoute>(resolveRouteFromLocation);

  const [dishes, setDishes] = useState<DishItem[]>(() =>
    readStorage<DishItem[]>(STORAGE_KEYS.dishes, INITIAL_DISHES),
  );
  const [plans, setPlans] = useState<SubscriptionPlanConfig[]>(() =>
    readStorage<SubscriptionPlanConfig[]>(STORAGE_KEYS.plans, INITIAL_SUBSCRIPTION_PLANS),
  );
  const [cart, setCart] = useState<CartItem[]>(() =>
    readStorage<CartItem[]>(STORAGE_KEYS.cart, []),
  );
  const [user, setUser] = useState<UserProfile | null>(() =>
    readStorage<UserProfile | null>(STORAGE_KEYS.user, null),
  );

  const [preselectedPlanId, setPreselectedPlanId] = useState<'daily' | 'weekly' | 'monthly'>('weekly');
  const [activeDishModal, setActiveDishModal] = useState<DishItem | null>(null);
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    const seo = ROUTE_SEO[route];
    document.title = seo.title;
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) descMeta.setAttribute('content', seo.description);
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute('href', `https://dabba.in${ROUTE_PATHS[route]}`);
    }
  }, [route]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.dishes, JSON.stringify(dishes));
    } catch {
      // ignore storage quota errors
    }
  }, [dishes]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.plans, JSON.stringify(plans));
    } catch {
      // ignore
    }
  }, [plans]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart]);

  useEffect(() => {
    try {
      if (user) localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(user));
      else localStorage.removeItem(STORAGE_KEYS.user);
    } catch {
      // ignore
    }
  }, [user]);

  useEffect(() => {
    const onPopState = () => {
      setRoute(resolveRouteFromLocation());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2800);
  };

  const navigate = (
    next: PageRoute,
    opts?: { selectedPlanId?: 'daily' | 'weekly' | 'monthly' },
  ) => {
    if (opts?.selectedPlanId) {
      setPreselectedPlanId(opts.selectedPlanId);
    }
    setRoute(next);
    const targetPath = ROUTE_PATHS[next];
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const updateDish = (id: string, patch: Partial<DishItem>) => {
    setDishes((prev) => prev.map((d) => (d.id === id ? { ...d, ...patch } : d)));
  };

  const updatePlan = (
    id: 'daily' | 'weekly' | 'monthly',
    patch: Partial<SubscriptionPlanConfig>,
  ) => {
    setPlans((prev) => prev.map((p) => (p.id === id ? { ...p, ...patch } : p)));
  };

  const resetCatalog = () => {
    setDishes(INITIAL_DISHES);
    setPlans(INITIAL_SUBSCRIPTION_PLANS);
    showToast('Menu & subscription pricing restored to defaults');
  };

  const addDishToCart = (dish: DishItem, quantity = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === dish.id && item.type === 'dish');
      if (existing) {
        return prev.map((item) =>
          item.id === dish.id && item.type === 'dish'
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        );
      }
      return [
        ...prev,
        {
          id: dish.id,
          type: 'dish',
          name: dish.name,
          subtitle: dish.portionInfo,
          unitPrice: dish.price,
          quantity,
          image: dish.image,
          illustrationVariant: dish.illustrationVariant,
        },
      ];
    });
    showToast(`Added ${dish.name} to your tiffin basket`);
  };

  const addSubscriptionToCart = (item: CartItem) => {
    setCart((prev) => {
      const filtered = prev.filter((x) => x.id !== item.id);
      return [...filtered, item];
    });
    showToast(`${item.name} added to checkout`);
  };

  const updateCartQuantity = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0),
    );
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const clearCart = () => setCart([]);

  const loginUser = (profile: UserProfile) => {
    setUser(profile);
    setLoginModalOpen(false);
    showToast(`Welcome back, ${profile.name.split(' ')[0]}`);
  };

  const logoutUser = () => {
    setUser(null);
    showToast('Signed out of DABBA');
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);

  return (
    <DabbaContext.Provider
      value={{
        route,
        navigate,
        dishes,
        updateDish,
        resetCatalog,
        plans,
        updatePlan,
        preselectedPlanId,
        setPreselectedPlanId,
        cart,
        addDishToCart,
        addSubscriptionToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        cartCount,
        cartSubtotal,
        activeDishModal,
        setActiveDishModal,
        user,
        loginModalOpen,
        setLoginModalOpen,
        loginUser,
        logoutUser,
        toastMessage,
        showToast,
      }}
    >
      {children}
    </DabbaContext.Provider>
  );
}

export function useDabba() {
  const ctx = useContext(DabbaContext);
  if (!ctx) throw new Error('useDabba must be used inside DabbaProvider');
  return ctx;
}
