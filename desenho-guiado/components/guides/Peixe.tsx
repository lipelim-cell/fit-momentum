import { forwardRef } from "react";
import type { GuideProps } from "./types";

const Peixe = forwardRef<SVGSVGElement, GuideProps>((props, ref) => (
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
    <path d="M70 150 Q120 75 215 100 Q265 120 270 150 Q265 180 215 200 Q120 225 70 150 Z" />
    <path d="M70 150 L25 105 L25 195 Z" />
    <circle cx="212" cy="128" r="8" fill="#cbd5e1" stroke="none" />
  </svg>
));

Peixe.displayName = "PeixeGuide";
export default Peixe;
