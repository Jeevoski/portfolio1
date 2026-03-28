import { ReactNode } from "react";

// Page transition is now handled at the Root level via AnimatePresence
// This component is a simple passthrough wrapper for semantic clarity
interface PageTransitionProps {
  children: ReactNode;
  className?: string;
}

export function PageTransition({ children, className = "" }: PageTransitionProps) {
  return <div className={className}>{children}</div>;
}
