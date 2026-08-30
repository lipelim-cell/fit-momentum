"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { getDrawingsSnapshot, type Drawing } from "@/lib/storage";
import { getTemplate } from "@/lib/templates";

const EMPTY_DRAWINGS: Drawing[] = [];

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

export default function GaleriaPage() {
  const drawings = useSyncExternalStore(subscribe, getDrawingsSnapshot, () => EMPTY_DRAWINGS);

  return (
    <main className="flex min-h-dvh flex-col gap-6 bg-sky-50 px-4 py-6">
      <header className="flex items-center justify-between">
        <Link
          href="/"
          aria-label="Início"
          className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-2xl shadow active:scale-95"
        >
          🏠
        </Link>
        <h1 className="text-2xl font-bold text-sky-900">🖼️ Galeria</h1>
        <div className="h-14 w-14" aria-hidden="true" />
      </header>

      {drawings.length === 0 ? (
        <p className="mt-12 text-center text-2xl text-slate-500">Nenhum desenho ainda 🎨</p>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {drawings.map((drawing) => {
            const template = getTemplate(drawing.templateId);
            return (
              <div key={drawing.id} className="overflow-hidden rounded-3xl bg-white shadow-lg">
                <img
                  src={drawing.imageDataUrl}
                  alt={template?.label ?? "Desenho"}
                  className="aspect-square w-full object-cover"
                />
                <p className="p-2 text-center text-2xl">{template?.emoji ?? "🎨"}</p>
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
}
