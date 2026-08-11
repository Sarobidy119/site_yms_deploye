import type { NavIconName } from "@/interfaces/navigation.types";

interface NavIconProps {
  icon: NavIconName;
}

/** Icônes de navigation SVG, toutes basées sur la couleur du lien. */
export function NavIcon({ icon }: NavIconProps) {
  const props = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };

  switch (icon) {
    case "home":
      return <svg {...props}><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V10Z" /><path d="M9 21v-6h6v6" /></svg>;
    case "about":
      return <svg {...props}><circle cx="12" cy="8" r="3.2" /><path d="M5 21c.8-4 3.1-6 7-6s6.2 2 7 6" /></svg>;
    case "services":
      return <svg {...props}><path d="m14.8 5.2 4 4-9.6 9.6H5.2v-4L14.8 5.2Z" /><path d="m13.2 6.8 4 4" /><path d="m4 20 2.4-2.4" /></svg>;
    case "opportunity":
      return <svg {...props}><path d="M9 18h6" /><path d="M10 22h4" /><path d="M8.5 14.5A6.5 6.5 0 1 1 15.5 14c-1 .7-1.5 1.5-1.5 2.5h-4c0-1-.5-1.4-1.5-2Z" /></svg>;
    case "formation":
      return <svg {...props}><path d="m3 6 9-3 9 3-9 3-9-3Z" /><path d="M6 8.2V14c2.9 2 9.1 2 12 0V8.2" /><path d="M21 7v6" /></svg>;
    case "event":
      return <svg {...props}><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M7 3v4M17 3v4M3 10h18" /><path d="M8 14h3M8 17h6" /></svg>;
    case "partners":
      return <svg {...props}><path d="m8.5 12.5 2 2a3 3 0 0 0 4.2 0l2.8-2.8a3 3 0 0 0-4.2-4.2l-1.2 1.2" /><path d="m15.5 11.5-2-2a3 3 0 0 0-4.2 0l-2.8 2.8a3 3 0 0 0 4.2 4.2l1.2-1.2" /></svg>;
    case "contact":
      return <svg {...props}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></svg>;
  }
}
