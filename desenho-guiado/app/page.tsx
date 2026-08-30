import Link from "next/link";
import { templates } from "@/lib/templates";

export default function HomePage() {
  return (
    <main className="flex min-h-dvh flex-col items-center gap-6 bg-sky-50 px-4 py-8">
      <h1 className="text-3xl font-bold text-sky-900">🎨 Desenho Guiado</h1>

      <div className="grid w-full max-w-2xl grid-cols-2 gap-4 sm:grid-cols-3">
        {templates.map((template) => (
          <Link
            key={template.id}
            href={`/desenhar/${template.id}`}
            className="flex aspect-square flex-col items-center justify-center gap-2 rounded-3xl bg-white p-6 shadow-lg transition active:scale-95"
          >
            <span className="text-6xl">{template.emoji}</span>
            <span className="text-xl font-bold text-slate-700">{template.label}</span>
          </Link>
        ))}
      </div>

      <Link
        href="/galeria"
        className="mt-4 flex min-h-14 w-full max-w-2xl items-center justify-center gap-2 rounded-2xl bg-sky-500 px-6 text-xl font-bold text-white shadow active:scale-95"
      >
        🖼️ Galeria
      </Link>
    </main>
  );
}
