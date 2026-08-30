import { forwardRef } from "react";
import type { GuideProps } from "./types";

const Casa = forwardRef<SVGSVGElement, GuideProps>((props, ref) => (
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
    <path d="M55 165 L150 80 L245 165" />
    <rect x="68" y="165" width="164" height="105" />
    <rect x="128" y="205" width="44" height="65" />
    <rect x="88" y="185" width="35" height="35" />
    <rect x="177" y="185" width="35" height="35" />
  </svg>
));

Casa.displayName = "CasaGuide";
export default Casa;
