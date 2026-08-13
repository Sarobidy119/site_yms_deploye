import type { PoleIconName } from "@/interfaces/service.types";

interface PoleIconProps {
  icon: PoleIconName;
}

const PATHS: Record<PoleIconName, JSX.Element> = {
  mode: (
    <>
      <circle cx="12" cy="7.2" r="3.2" />
      <path d="M5 21c0-4.2 3.1-6.8 7-6.8s7 2.6 7 6.8" />
    </>
  ),
  event: (
    <>
      <rect x="3.5" y="5.5" width="17" height="15" rx="2" />
      <path d="M3.5 10h17M8 3v4.5M16 3v4.5" />
      <path d="M8 14.2l2 2 4-4" />
    </>
  ),
  production: (
    <>
      <rect x="3" y="6" width="13.5" height="12" rx="2" />
      <path d="M16.5 10.3l4.5-2.6v8.6l-4.5-2.6" />
    </>
  ),
  formation: (
    <>
      <path d="M12 4L2.5 9l9.5 5 9.5-5-9.5-5z" />
      <path d="M6 11.6V16c0 1.8 2.7 3.2 6 3.2s6-1.4 6-3.2v-4.4" />
      <path d="M20.5 9v5.5" />
    </>
  ),
};

export function PoleIcon({ icon }: PoleIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {PATHS[icon]}
    </svg>
  );
}
