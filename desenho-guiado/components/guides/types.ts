import type { SVGProps } from "react";

/**
 * Props aceitas por todo componente de contorno guia.
 * Mantido mínimo de propósito: qualquer novo guia em /components/guides
 * só precisa aceitar estas props para funcionar no restante do app.
 */
export type GuideProps = SVGProps<SVGSVGElement>;
