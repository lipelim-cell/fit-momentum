import type { ComponentType } from "react";
import {
  SolGuide,
  GatoGuide,
  CasaGuide,
  PeixeGuide,
  FlorGuide,
  CarroGuide,
  type GuideProps,
} from "@/components/guides";

export interface Template {
  id: string;
  label: string;
  emoji: string;
  Guide: ComponentType<GuideProps>;
}

/**
 * Novos desenhos: crie o componente em /components/guides e adicione uma
 * entrada aqui. É o único lugar além da pasta de guias que precisa mudar.
 */
export const templates: Template[] = [
  { id: "sol", label: "Sol", emoji: "☀️", Guide: SolGuide },
  { id: "gato", label: "Gato", emoji: "🐱", Guide: GatoGuide },
  { id: "casa", label: "Casa", emoji: "🏠", Guide: CasaGuide },
  { id: "peixe", label: "Peixe", emoji: "🐟", Guide: PeixeGuide },
  { id: "flor", label: "Flor", emoji: "🌸", Guide: FlorGuide },
  { id: "carro", label: "Carro", emoji: "🚗", Guide: CarroGuide },
];

export function getTemplate(id: string | string[] | undefined): Template | undefined {
  if (typeof id !== "string") return undefined;
  return templates.find((template) => template.id === id);
}
