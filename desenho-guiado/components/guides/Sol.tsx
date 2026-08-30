import { forwardRef } from "react";
import type { GuideProps } from "./types";

const Sol = forwardRef<SVGSVGElement, GuideProps>((props, ref) => (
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
    <circle cx="150" cy="150" r="55" />
    <line x1="150" y1="40" x2="150" y2="10" />
    <line x1="150" y1="260" x2="150" y2="290" />
    <line x1="40" y1="150" x2="10" y2="150" />
    <line x1="260" y1="150" x2="290" y2="150" />
    <line x1="72" y1="72" x2="51" y2="51" />
    <line x1="228" y1="72" x2="249" y2="51" />
    <line x1="72" y1="228" x2="51" y2="249" />
    <line x1="228" y1="228" x2="249" y2="249" />
  </svg>
));

Sol.displayName = "SolGuide";
export default Sol;
