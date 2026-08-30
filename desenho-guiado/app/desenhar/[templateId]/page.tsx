"use client";

import { useRef, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import DrawingCanvas, { type DrawingCanvasHandle } from "@/components/DrawingCanvas";
import { getTemplate } from "@/lib/templates";
import { buildFinalImage } from "@/lib/composite";
import { saveDrawing } from "@/lib/storage";
import { randomMessage } from "@/lib/messages";

const COLORS = ["#ef4444", "#f97316", "#eab308", "#22c55e", "#3b82f6", "#a855f7"];
const STROKE_WIDTH = 12;

type Phase = "desenhando" | "concluido";

export default function DesenharPage() {
  const params = useParams<{ templateId: string }>();
  const router = useRouter();
  const template = getTemplate(params.templateId);

  const canvasRef = useRef<DrawingCanvasHandle>(null);
  const guideRef = useRef<SVGSVGElement>(null);

  const [color, setColor] = useState(COLORS[0]);
  const [phase, setPhase] = useState<Phase>("desenhando");
  const [finalImage, setFinalImage] = useState<string | null>(null);
  const [message, setMessage] = useState("");

  if (!template) {
    return (
      <main className="flex min-h-dvh flex-col items-center justify-center gap-4 bg-sky-50 p-6 text-center">
        <p className="text-2xl">😕 Desenho não encontrado</p>
        <Link
          href="/"
          className="flex min-h-14 items-center justify-center rounded-2xl bg-sky-500 px-6 text-xl font-bold text-white shadow active:scale-95"
        >
          🏠 Início
        </Link>
      </main>
    );
  }

  const Guide = template.Guide;

  const handleClear = () => canvasRef.current?.clear();

  const handleFinish = async () => {
    const canvas = canvasRef.current?.getCanvas();
    const guideSvg = guideRef.current;
    if (!canvas || !guideSvg) return;

    const image = await buildFinalImage(canvas, guideSvg);
    setFinalImage(image);
    setMessage(randomMessage());
    setPhase("concluido");
  };

  const handleSaveAndHome = () => {
    if (finalImage) {
      saveDrawing({ templateId: template.id, imageDataUrl: finalImage });
    }
    router.push("/");
  };

  const handleRestart = () => {
    setPhase("desenhando");
    setFinalImage(null);
    handleClear();
  };

  if (phase === "concluido" && finalImage) {
    return (
      <main className="flex min-h-dvh flex-col items-center justify-center gap-6 bg-sky-50 p-6 text-center">
        <p className="text-3xl font-bold text-sky-900">{message}</p>
        <img
          src={finalImage}
          alt={`Desenho de ${template.label}`}
          className="w-full max-w-sm rounded-3xl border-4 border-white shadow-xl"
        />
        <div className="flex w-full max-w-sm flex-col gap-3">
          <button
            onClick={handleSaveAndHome}
            className="min-h-14 rounded-2xl bg-emerald-500 text-xl font-bold text-white shadow active:scale-95"
          >
            💾 Guardar
          </button>
          <button
            onClick={handleRestart}
            className="min-h-14 rounded-2xl bg-amber-400 text-xl font-bold text-white shadow active:scale-95"
          >
            🔁 De novo
          </button>
          <Link
            href="/"
            className="flex min-h-14 items-center justify-center rounded-2xl bg-slate-200 text-xl font-bold text-slate-700 shadow active:scale-95"
          >
            🏠 Início
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="flex min-h-dvh flex-col bg-sky-50">
      <header className="flex items-center justify-between px-4 py-3">
        <Link
          href="/"
          aria-label="Início"
          className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-2xl shadow active:scale-95"
        >
          🏠
        </Link>
        <p className="text-2xl">{template.emoji}</p>
        <div className="h-14 w-14" aria-hidden="true" />
      </header>

      <div className="mx-auto flex w-full max-w-xl flex-1 items-center justify-center px-4">
        <div className="relative aspect-square max-h-full w-full overflow-hidden rounded-3xl bg-white shadow-inner">
          <Guide ref={guideRef} className="absolute inset-0 h-full w-full" />
          <DrawingCanvas ref={canvasRef} color={color} strokeWidth={STROKE_WIDTH} />
        </div>
      </div>

      <div className="flex flex-col gap-3 px-4 py-4">
        <div className="flex justify-center gap-3">
          {COLORS.map((c) => (
            <button
              key={c}
              type="button"
              aria-label={`Cor ${c}`}
              onClick={() => setColor(c)}
              className={`h-12 w-12 rounded-full border-4 shadow transition active:scale-90 ${
                color === c ? "border-slate-800" : "border-white"
              }`}
              style={{ backgroundColor: c }}
            />
          ))}
        </div>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={handleClear}
            className="min-h-14 flex-1 rounded-2xl bg-slate-200 text-xl font-bold text-slate-700 shadow active:scale-95"
          >
            🧹 Limpar
          </button>
          <button
            type="button"
            onClick={handleFinish}
            className="min-h-14 flex-1 rounded-2xl bg-emerald-500 text-xl font-bold text-white shadow active:scale-95"
          >
            ✅ Terminei
          </button>
        </div>
      </div>
    </main>
  );
}
