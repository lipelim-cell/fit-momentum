import { forwardRef } from "react";
import type { GuideProps } from "./types";

const Flor = forwardRef<SVGSVGElement, GuideProps>((props, ref) => (
  <svg
    ref={ref}
    viewBox="0 0 300 300"
    fill="none"
    stroke="#cbd5e1"
    strokeWidth={14}
    strokeLinecap="round"
    strokeLinejoin="round"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <ellipse cx="150" cy="66" rx="26" ry="42" />
    <ellipse cx="150" cy="66" rx="26" ry="42" transform="rotate(72 150 126)" />
    <ellipse cx="150" cy="66" rx="26" ry="42" transform="rotate(144 150 126)" />
    <ellipse cx="150" cy="66" rx="26" ry="42" transform="rotate(216 150 126)" />
    <ellipse cx="150" cy="66" rx="26" ry="42" transform="rotate(288 150 126)" />
    <circle cx="150" cy="126" r="24" />
    <line x1="150" y1="150" x2="150" y2="260" />
    <path d="M150 208 Q110 213 100 243" />
    <path d="M150 228 Q190 233 200 258" />
  </svg>
));

Flor.displayName = "FlorGuide";
export default Flor;
