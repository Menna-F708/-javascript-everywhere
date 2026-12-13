import type { ReactNode } from "react";
import { Link } from "react-router-dom";

type BackLinkProps = {
  to: string;
  children: ReactNode;
};

export default function BackLink({ to, children }: BackLinkProps) {
  return (
    <Link to={to} className="back-btn">
      <span className="arrow">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M15 6l-6 6 6 6" />
        </svg>
      </span>
      {children}
    </Link>
  );
}
