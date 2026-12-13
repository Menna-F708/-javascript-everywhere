import type { ReactNode } from "react";

type BadgeTone = "neutral" | "warning" | "danger";

type BadgeProps = {
  children: ReactNode;
  tone?: BadgeTone;
};

export default function Badge({ children, tone = "neutral" }: BadgeProps) {
  return <div className={`badge badge-${tone}`}>{children}</div>;
}
