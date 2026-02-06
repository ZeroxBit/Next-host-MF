import { ReactNode } from "react";

interface SafeNavigationProps {
  href: string;
  children: ReactNode;
  className?: string;
}

/**
 * Componente de navegación seguro que evita problemas de contexto en entornos de Module Federation
 * Usa navegación nativa del navegador en lugar de Next.js router para evitar conflictos de contexto
 */
export function SafeNavigation({ href, children, className }: SafeNavigationProps) {
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    // Usar navegación nativa del navegador para evitar problemas de contexto
    window.location.href = href;
  };

  return (
    <button onClick={handleClick} className={className} type="button">
      {children}
    </button>
  );
}

export default SafeNavigation;
