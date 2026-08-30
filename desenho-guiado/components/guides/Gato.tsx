import { forwardRef } from "react";
import type { GuideProps } from "./types";

const Gato = forwardRef<SVGSVGElement, GuideProps>((props, ref) => (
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
    <path d="M95 95 L68 32 L128 74 Z" />
    <path d="M205 95 L232 32 L172 74 Z" />
    <circle cx="150" cy="128" r="68" />
    <path d="M92 185 Q150 250 208 185 L208 225 Q150 275 92 225 Z" />
    <path d="M206 215 Q265 225 252 165" />
  </svg>
));

Gato.displayName = "GatoGuide";
export default Gato;
