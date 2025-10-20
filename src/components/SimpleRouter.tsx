import React, { createContext, useContext, useState, useEffect } from 'react';

interface RouterContextType {
  pathname: string;
  navigate: (path: string) => void;
  replace: (path: string) => void;
}

const RouterContext = createContext<RouterContextType>({
  pathname: '/',
  navigate: () => {},
  replace: () => {},
});

export function SimpleRouter({ children }: { children: React.ReactNode }) {
  const [pathname, setPathname] = useState(window.location.pathname || '/');

  useEffect(() => {
    const handlePopState = () => {
      setPathname(window.location.pathname || '/');
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (path: string) => {
    window.history.pushState({}, '', path);
    setPathname(path);
  };

  const replace = (path: string) => {
    window.history.replaceState({}, '', path);
    setPathname(path);
  };

  return (
    <RouterContext.Provider value={{ pathname, navigate, replace }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useLocation() {
  const context = useContext(RouterContext);
  return { pathname: context.pathname };
}

export function useNavigate() {
  const context = useContext(RouterContext);
  return context.navigate;
}

export function Link({ to, children, className, onClick, ...props }: {
  to: string;
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
} & React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  const { navigate } = useContext(RouterContext);

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    onClick?.();
    navigate(to);
  };

  return (
    <a href={to} onClick={handleClick} className={className} {...props}>
      {children}
    </a>
  );
}



export function Route({ path, element }: { path: string; element: React.ReactNode }) {
  const { pathname } = useContext(RouterContext);
  
  if (path === '*') {
    return <>{element}</>;
  }
  
  if (pathname === path) {
    return <>{element}</>;
  }
  
  return null;
}

export function Routes({ children }: { children: React.ReactNode }) {
  const { pathname } = useContext(RouterContext);
  const childrenArray = React.Children.toArray(children);
  
  // Find the first matching route
  for (const child of childrenArray) {
    if (React.isValidElement(child) && child.props.path) {
      if (child.props.path === '*' || child.props.path === pathname) {
        return child;
      }
    }
  }
  
  // If no route matches, try to find a wildcard route
  for (const child of childrenArray) {
    if (React.isValidElement(child) && child.props.path === '*') {
      return child;
    }
  }
  
  return null;
}

export function Navigate({ to, replace = false }: { to: string; replace?: boolean }) {
  const context = useContext(RouterContext);
  
  useEffect(() => {
    if (replace) {
      context.replace(to);
    } else {
      context.navigate(to);
    }
  }, [to, replace, context]);
  
  return null;
}