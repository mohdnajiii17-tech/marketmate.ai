import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  DEMO_BUSINESS,
  DEMO_METRICS,
  DEMO_PRODUCTS,
  DEMO_USER,
  DEFAULT_BRAND_VOICE,
  buildWeeklySprint,
} from '../data/seedData';

const AppContext = createContext(null);

const STORAGE_KEY = 'marketmate_workspace_v1';

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function defaultWorkspace() {
  return {
    business: { ...DEMO_BUSINESS },
    brandVoice: { ...DEFAULT_BRAND_VOICE },
    products: DEMO_PRODUCTS.map((p) => ({ ...p, usp: [...p.usp], tags: [...p.tags] })),
    metrics: { ...DEMO_METRICS },
    sprint: buildWeeklySprint({ product: DEMO_PRODUCTS[0], goalLabel: 'Festive / Wedding rush' }),
    activeCampaign: {
      productId: DEMO_PRODUCTS[0].id,
      goal: 'festive-wedding-rush',
      trigger: 'wedding',
    },
  };
}

function buildNewUserWorkspace({ name, businessName, category, email }) {
  const base = defaultWorkspace();
  return {
    ...base,
    business: {
      ...base.business,
      id: 'biz_' + Math.random().toString(36).slice(2, 8),
      name: businessName || 'My Business',
      category: category || 'Small Business',
      owner: name || 'Founder',
      email: email || '',
      tagline: 'A brand built with care.',
      instagram: '@yourbrand',
      whatsapp: '',
    },
    // Keep demo products as a helpful starting point, but label clearly
    products: base.products.map((p) => ({ ...p })),
  };
}

export function AppProvider({ children }) {
  const [state, setState] = useState(() => {
    const saved = loadState();
    if (saved && saved.user) return saved;
    return { user: null, workspace: defaultWorkspace(), registeredUsers: [] };
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore quota errors
    }
  }, [state]);

  const login = ({ email, password }) => {
    // demo account
    if (email.toLowerCase() === DEMO_USER.email.toLowerCase() && password === DEMO_USER.password) {
      const demoWorkspace = defaultWorkspace();
      setState((s) => ({
        ...s,
        user: {
          email: DEMO_USER.email,
          name: DEMO_USER.name,
          businessName: DEMO_USER.businessName,
          category: DEMO_USER.category,
          isDemo: true,
        },
        workspace: demoWorkspace,
      }));
      return { ok: true };
    }
    // registered user
    const found = (state.registeredUsers || []).find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );
    if (found) {
      setState((s) => ({
        ...s,
        user: { email: found.email, name: found.name, businessName: found.businessName, category: found.category, isDemo: false },
        workspace: found.workspace || s.workspace,
      }));
      return { ok: true };
    }
    return { ok: false, error: 'No account matches that email and password. Try the demo account or create one.' };
  };

  const loginDemo = () => login({ email: DEMO_USER.email, password: DEMO_USER.password });

  const register = ({ name, businessName, category, email, password }) => {
    if (!name || !businessName || !email || !password) {
      return { ok: false, error: 'Please fill in all required fields.' };
    }
    const exists = (state.registeredUsers || []).some((u) => u.email.toLowerCase() === email.toLowerCase());
    if (exists) return { ok: false, error: 'An account with this email already exists. Try signing in.' };
    if (password.length < 6) return { ok: false, error: 'Password should be at least 6 characters.' };
    const workspace = buildNewUserWorkspace({ name, businessName, category, email });
    const newUser = { name, businessName, category, email, password, workspace };
    setState((s) => ({
      ...s,
      registeredUsers: [...(s.registeredUsers || []), newUser],
      user: { email, name, businessName, category, isDemo: false },
      workspace,
    }));
    return { ok: true };
  };

  const logout = () => {
    setState((s) => {
      // persist registered users but clear session
      // also save current workspace back to registered user if applicable
      let registeredUsers = s.registeredUsers || [];
      if (s.user && !s.user.isDemo) {
        registeredUsers = registeredUsers.map((u) =>
          u.email.toLowerCase() === s.user.email.toLowerCase() ? { ...u, workspace: s.workspace } : u
        );
      }
      return { ...s, user: null, registeredUsers };
    });
  };

  const updateBusiness = (patch) => {
    setState((s) => ({ ...s, workspace: { ...s.workspace, business: { ...s.workspace.business, ...patch } } }));
  };

  const updateBrandVoice = (patch) => {
    setState((s) => ({ ...s, workspace: { ...s.workspace, brandVoice: { ...s.workspace.brandVoice, ...patch } } }));
  };

  const updateProduct = (productId, patch) => {
    setState((s) => ({
      ...s,
      workspace: {
        ...s.workspace,
        products: s.workspace.products.map((p) => (p.id === productId ? { ...p, ...patch } : p)),
      },
    }));
  };

  const addProduct = (product) => {
    setState((s) => ({
      ...s,
      workspace: { ...s.workspace, products: [...s.workspace.products, product] },
    }));
  };

  const setActiveCampaign = (patch) => {
    setState((s) => ({
      ...s,
      workspace: { ...s.workspace, activeCampaign: { ...s.workspace.activeCampaign, ...patch } },
    }));
  };

  const setSprint = (sprint) => {
    setState((s2) => ({ ...s2, workspace: { ...s2.workspace, sprint } }));
  };

  const toggleSprintTask = (taskId) => {
    setState((s) => ({
      ...s,
      workspace: {
        ...s.workspace,
        sprint: s.workspace.sprint.map((day) => ({
          ...day,
          tasks: day.tasks.map((t) => (t.id === taskId ? { ...t, done: !t.done } : t)),
        })),
      },
    }));
  };

  const resetSprint = (product, goalLabel) => {
    setState((s) => ({ ...s, workspace: { ...s.workspace, sprint: buildWeeklySprint({ product, goalLabel }) } }));
  };

  const logMetrics = (metrics) => {
    setState((s) => ({ ...s, workspace: { ...s.workspace, metrics: { ...metrics } } }));
  };

  const resetDemo = () => {
    setState((s) => ({ ...s, workspace: defaultWorkspace() }));
  };

  const value = useMemo(
    () => ({
      user: state.user,
      workspace: state.workspace,
      login,
      loginDemo,
      register,
      logout,
      updateBusiness,
      updateBrandVoice,
      updateProduct,
      addProduct,
      setActiveCampaign,
      setSprint,
      toggleSprintTask,
      resetSprint,
      logMetrics,
      resetDemo,
    }),
    [state]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
