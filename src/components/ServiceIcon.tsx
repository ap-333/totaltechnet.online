import { Cable, Globe2, Home, Radio, Route, Waypoints, type LucideIcon } from "lucide-react";

const map: Record<string, LucideIcon> = {
  fiber: Waypoints,
  cable: Cable,
  wireless: Radio,
  broadband: Globe2,
  new: Home,
  options: Route,
};

export function ServiceIcon({ name, className = "h-6 w-6" }: { name: string; className?: string }) {
  const I = map[name] ?? Globe2;
  return <I className={className} aria-hidden="true" strokeWidth={1.7} />;
}
