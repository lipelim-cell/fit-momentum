import { forwardRef } from "react";
import type { GuideProps } from "./types";

const Carro = forwardRef<SVGSVGElement, GuideProps>((props, ref) => (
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
    <path d="M40 195 L62 130 Q72 108 98 108 L202 108 Q228 108 238 130 L260 195 Z" />
    <line x1="40" y1="195" x2="260" y2="195" />
    <circle cx="92" cy="205" r="28" />
    <circle cx="208" cy="205" r="28" />
  </svg>
));

Carro.displayName = "CarroGuide";
export default Carro;
