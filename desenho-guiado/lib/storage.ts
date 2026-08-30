export interface Drawing {
  id: string;
  templateId: string;
  imageDataUrl: string;
  createdAt: number;
}

const STORAGE_KEY = "desenho-guiado:drawings";

let cachedRaw: string | null = null;
let cachedDrawings: Drawing[] = [];

/**
 * Snapshot com referência estável (mesmo array se o localStorage não mudou),
 * exigido pelo useSyncExternalStore usado na tela de galeria.
 */
export function getDrawingsSnapshot(): Drawing[] {
  if (typeof window === "undefined") return cachedDrawings;

  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (raw === cachedRaw) return cachedDrawings;

  cachedRaw = raw;
  try {
    const parsed = raw ? JSON.parse(raw) : [];
    cachedDrawings = Array.isArray(parsed) ? parsed : [];
  } catch {
    cachedDrawings = [];
  }
  return cachedDrawings;
}

export function saveDrawing(input: { templateId: string; imageDataUrl: string }): Drawing {
  const drawing: Drawing = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
    templateId: input.templateId,
    imageDataUrl: input.imageDataUrl,
    createdAt: Date.now(),
  };

  const drawings = [drawing, ...getDrawingsSnapshot()];

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(drawings));
  } catch {
    // Armazenamento cheio/indisponível: falha silenciosa para não travar a criança no fluxo.
  }

  return drawing;
}
