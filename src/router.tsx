import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';

interface RouterContextValue {
  path: string;
  navigate: (to: string) => void;
  openBooking: (preselectedService?: string) => void;
}

const RouterContext = createContext<RouterContextValue>({
  path: '/',
  navigate: () => {},
  openBooking: () => {},
});

function normalizePath(raw: string): string {
  const withoutHash = raw.split('#')[0].split('?')[0];
  if (!withoutHash || withoutHash === '/') return '/';
  return withoutHash.replace(/\/+$/, '');
}

export function RouterProvider({
  children,
  onOpenBooking,
}: {
  children: React.ReactNode;
  onOpenBooking: (service?: string) => void;
}) {
  const [path, setPath] = useState<string>(() => {
    if (typeof window === 'undefined') return '/';
    return normalizePath(window.location.pathname);
  });

  useEffect(() => {
    const onPopState = () => {
      setPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((to: string) => {
    if (typeof window === 'undefined') return;
    const [rawPath, hash] = to.split('#');
    const nextPath = normalizePath(rawPath || '/');
    if (nextPath !== path) {
      window.history.pushState({}, '', hash ? `${nextPath}#${hash}` : nextPath);
      setPath(nextPath);
    }
    if (hash) {
      window.setTimeout(() => {
        const target = document.getElementById(hash);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [path]);

  return (
    <RouterContext.Provider value={{ path, navigate, openBooking: onOpenBooking }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  return useContext(RouterContext);
}

export function RouteLink({
  to,
  className,
  children,
  onClick,
  ariaCurrent,
}: {
  to: string;
  className?: string;
  children: React.ReactNode;
  onClick?: () => void;
  ariaCurrent?: 'page' | undefined;
}) {
  const { navigate } = useRouter();
  return (
    <a
      href={to}
      aria-current={ariaCurrent}
      className={className}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
          return;
        }
        e.preventDefault();
        onClick?.();
        navigate(to);
      }}
    >
      {children}
    </a>
  );
}
