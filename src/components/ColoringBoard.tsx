import { useEffect, useRef, useState } from 'react';
import { Download, Eraser, Paintbrush, Trash2, Undo2 } from 'lucide-react';
import {
  BRUSH_SIZES,
  GUIDE_TEMPLATES,
  GuideTemplateId,
  PAINT_COLORS,
} from '../data/content';

const CANVAS_WIDTH = 1000;
const CANVAS_HEIGHT = 600;
const MAX_UNDO_STEPS = 18;

function drawGuideOnContext(ctx: CanvasRenderingContext2D, template: GuideTemplateId) {
  if (template === 'blank') return;

  ctx.save();
  ctx.strokeStyle = '#64748B';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  if (template === 'sun-hills') {
    // Smiling Sun
    ctx.beginPath();
    ctx.arc(210, 150, 58, 0, Math.PI * 2);
    ctx.stroke();

    // Sun rays
    for (let i = 0; i < 8; i++) {
      const angle = (i * Math.PI) / 4;
      ctx.beginPath();
      ctx.moveTo(210 + Math.cos(angle) * 76, 150 + Math.sin(angle) * 76);
      ctx.lineTo(210 + Math.cos(angle) * 102, 150 + Math.sin(angle) * 102);
      ctx.stroke();
    }

    // Cloud
    ctx.beginPath();
    ctx.arc(690, 155, 36, Math.PI * 0.5, Math.PI * 1.5);
    ctx.arc(738, 128, 42, Math.PI * 1.0, Math.PI * 1.9);
    ctx.arc(790, 152, 34, Math.PI * 1.2, Math.PI * 0.5);
    ctx.closePath();
    ctx.stroke();

    // Rolling hills
    ctx.beginPath();
    ctx.moveTo(0, 440);
    ctx.quadraticCurveTo(280, 290, 560, 430);
    ctx.quadraticCurveTo(800, 320, 1000, 415);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, 505);
    ctx.quadraticCurveTo(360, 410, 700, 515);
    ctx.quadraticCurveTo(860, 460, 1000, 500);
    ctx.stroke();

    // Simple friendly tree
    ctx.beginPath();
    ctx.rect(745, 340, 32, 85);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(761, 295, 62, 0, Math.PI * 2);
    ctx.stroke();
  }

  if (template === 'flower') {
    const cx = 500;
    const cy = 240;

    // Stem & leaves
    ctx.beginPath();
    ctx.moveTo(cx, cy + 56);
    ctx.quadraticCurveTo(cx - 12, 410, cx, 550);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(cx - 4, 420);
    ctx.quadraticCurveTo(cx - 120, 380, cx - 140, 440);
    ctx.quadraticCurveTo(cx - 75, 480, cx - 4, 440);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(cx, 385);
    ctx.quadraticCurveTo(cx + 120, 340, cx + 145, 405);
    ctx.quadraticCurveTo(cx + 80, 445, cx, 408);
    ctx.stroke();

    // Petals
    for (let i = 0; i < 6; i++) {
      const angle = (i * Math.PI) / 3;
      const px = cx + Math.cos(angle) * 92;
      const py = cy + Math.sin(angle) * 92;
      ctx.beginPath();
      ctx.arc(px, py, 56, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Center face
    ctx.beginPath();
    ctx.arc(cx, cy, 56, 0, Math.PI * 2);
    ctx.stroke();

    // Eyes & smile
    ctx.fillStyle = '#64748B';
    ctx.beginPath();
    ctx.arc(cx - 18, cy - 8, 5, 0, Math.PI * 2);
    ctx.arc(cx + 18, cy - 8, 5, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.arc(cx, cy + 4, 22, 0.2 * Math.PI, 0.8 * Math.PI);
    ctx.stroke();
  }

  if (template === 'rocket') {
    // Body
    ctx.beginPath();
    ctx.moveTo(500, 95);
    ctx.quadraticCurveTo(595, 225, 580, 425);
    ctx.lineTo(420, 425);
    ctx.quadraticCurveTo(405, 225, 500, 95);
    ctx.closePath();
    ctx.stroke();

    // Nose band
    ctx.beginPath();
    ctx.moveTo(448, 210);
    ctx.quadraticCurveTo(500, 230, 552, 210);
    ctx.stroke();

    // Window
    ctx.beginPath();
    ctx.arc(500, 290, 40, 0, Math.PI * 2);
    ctx.stroke();

    // Fins
    ctx.beginPath();
    ctx.moveTo(422, 345);
    ctx.lineTo(340, 455);
    ctx.lineTo(420, 425);
    ctx.closePath();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(578, 345);
    ctx.lineTo(660, 455);
    ctx.lineTo(580, 425);
    ctx.closePath();
    ctx.stroke();

    // Flame
    ctx.beginPath();
    ctx.moveTo(458, 425);
    ctx.quadraticCurveTo(475, 520, 500, 540);
    ctx.quadraticCurveTo(525, 520, 542, 425);
    ctx.stroke();

    // Planet & little stars
    ctx.beginPath();
    ctx.arc(215, 195, 48, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(215, 195, 86, 20, -0.25, 0, Math.PI * 2);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(780, 175, 16, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(830, 285, 10, 0, Math.PI * 2);
    ctx.stroke();
  }

  ctx.restore();
}

export default function ColoringBoard() {
  const paintCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const guideCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const undoStackRef = useRef<string[]>([]);

  const [selectedColor, setSelectedColor] = useState(PAINT_COLORS[0]);
  const [brushSize, setBrushSize] = useState<number>(BRUSH_SIZES[1].size);
  const [isErasing, setIsErasing] = useState(false);
  const [template, setTemplate] = useState<GuideTemplateId>('sun-hills');
  const [canUndo, setCanUndo] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);
  const [downloadNotice, setDownloadNotice] = useState(false);

  // Initialize crisp white drawing surface once
  useEffect(() => {
    const canvas = paintCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
  }, []);

  // Redraw coloring guide overlay whenever template changes
  useEffect(() => {
    const guide = guideCanvasRef.current;
    if (!guide) return;
    const ctx = guide.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    drawGuideOnContext(ctx, template);
  }, [template]);

  function pushUndoSnapshot() {
    const canvas = paintCanvasRef.current;
    if (!canvas) return;
    const snapshot = canvas.toDataURL('image/png');
    const next = [...undoStackRef.current, snapshot];
    if (next.length > MAX_UNDO_STEPS) {
      next.shift();
    }
    undoStackRef.current = next;
    setCanUndo(true);
  }

  function getCanvasCoords(e: React.PointerEvent<HTMLCanvasElement>) {
    const canvas = paintCanvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const scaleX = CANVAS_WIDTH / rect.width;
    const scaleY = CANVAS_HEIGHT / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  }

  function handlePointerDown(e: React.PointerEvent<HTMLCanvasElement>) {
    e.preventDefault();
    const canvas = paintCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.setPointerCapture(e.pointerId);
    pushUndoSnapshot();
    setConfirmClear(false);

    const point = getCanvasCoords(e);
    isDrawingRef.current = true;
    lastPointRef.current = point;

    ctx.beginPath();
    ctx.fillStyle = isErasing ? '#FFFFFF' : selectedColor.hex;
    ctx.arc(point.x, point.y, brushSize / 2, 0, Math.PI * 2);
    ctx.fill();
  }

  function handlePointerMove(e: React.PointerEvent<HTMLCanvasElement>) {
    if (!isDrawingRef.current) return;
    e.preventDefault();
    const canvas = paintCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx || !lastPointRef.current) return;

    const point = getCanvasCoords(e);
    ctx.beginPath();
    ctx.strokeStyle = isErasing ? '#FFFFFF' : selectedColor.hex;
    ctx.lineWidth = brushSize;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
    ctx.lineTo(point.x, point.y);
    ctx.stroke();

    lastPointRef.current = point;
  }

  function handlePointerUp(e: React.PointerEvent<HTMLCanvasElement>) {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    lastPointRef.current = null;
    try {
      paintCanvasRef.current?.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore release errors when pointer was already canceled
    }
  }

  function handleUndo() {
    const canvas = paintCanvasRef.current;
    if (!canvas || undoStackRef.current.length === 0) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const previous = undoStackRef.current.pop();
    setCanUndo(undoStackRef.current.length > 0);
    if (!previous) return;

    const img = new Image();
    img.onload = () => {
      ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
      ctx.drawImage(img, 0, 0);
    };
    img.src = previous;
  }

  function handleClearConfirm() {
    const canvas = paintCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    pushUndoSnapshot();
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    setConfirmClear(false);
  }

  function handleDownload() {
    const paint = paintCanvasRef.current;
    if (!paint) return;

    const exportCanvas = document.createElement('canvas');
    exportCanvas.width = CANVAS_WIDTH;
    exportCanvas.height = CANVAS_HEIGHT;
    const ctx = exportCanvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    ctx.drawImage(paint, 0, 0);
    drawGuideOnContext(ctx, template);

    const link = document.createElement('a');
    link.download = 'bal-duniya-artwork.png';
    link.href = exportCanvas.toDataURL('image/png');
    link.click();

    setDownloadNotice(true);
    window.setTimeout(() => setDownloadNotice(false), 3000);
  }

  return (
    <section id="coloring" className="py-14 sm:py-20 bg-[#ECF9F2] border-t border-[#CBEAD9]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div className="max-w-2xl">
            <p className="text-sm font-bold text-[#15803D] mb-2">
              Art Studio <span aria-hidden="true" className="mx-1.5 text-[#66B287]">·</span> Draw &amp; Save
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#182935] mb-2">
              Coloring Board
            </h2>
            <p className="text-lg text-[#355245]">
              Pick a sunny color, choose a brush size, paint with your finger or mouse, and save your picture.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Choose a coloring page">
            {GUIDE_TEMPLATES.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={template === item.id}
                onClick={() => setTemplate(item.id)}
                className={`min-h-[42px] px-4 py-1.5 rounded-xl font-display text-sm font-semibold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15803D] focus-visible:ring-offset-2 ${
                  template === item.id
                    ? 'bg-[#15803D] text-white'
                    : 'bg-white text-[#182935] border border-[#BBDDC8] hover:bg-[#FAFCF9]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-3xl border border-[#CBEAD9] p-4 sm:p-6">
          <div className="relative w-full aspect-[5/3] rounded-2xl overflow-hidden border-2 border-[#DCE7EE] bg-white mb-5 select-none">
            <canvas
              ref={paintCanvasRef}
              width={CANVAS_WIDTH}
              height={CANVAS_HEIGHT}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              aria-label="Drawing canvas. Drag your finger or mouse to paint."
              className="absolute inset-0 w-full h-full touch-none cursor-crosshair"
            />
            <canvas
              ref={guideCanvasRef}
              width={CANVAS_WIDTH}
              height={CANVAS_HEIGHT}
              aria-hidden="true"
              className="absolute inset-0 w-full h-full pointer-events-none"
            />
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div>
              <p className="text-xs font-bold text-[#475E6E] mb-2">
                {isErasing ? 'Tool: Eraser' : `Color: ${selectedColor.name}`}
              </p>
              <div className="flex flex-wrap items-center gap-2.5">
                {PAINT_COLORS.map((color) => {
                  const isActive = !isErasing && selectedColor.hex === color.hex;
                  return (
                    <button
                      key={color.hex}
                      type="button"
                      aria-label={`Select color ${color.name}`}
                      aria-pressed={isActive}
                      onClick={() => {
                        setSelectedColor(color);
                        setIsErasing(false);
                      }}
                      className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full transition-transform active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1] focus-visible:ring-offset-2 ${
                        isActive
                          ? 'ring-3 ring-[#182935] ring-offset-2 scale-105'
                          : 'border border-black/15 hover:scale-105'
                      }`}
                      style={{ backgroundColor: color.hex }}
                    />
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-end gap-4">
              <div>
                <p className="text-xs font-bold text-[#475E6E] mb-2">Brush Size</p>
                <div className="flex items-center gap-2">
                  {BRUSH_SIZES.map((brush) => {
                    const active = brushSize === brush.size;
                    return (
                      <button
                        key={brush.id}
                        type="button"
                        aria-pressed={active}
                        aria-label={`${brush.label} brush`}
                        onClick={() => setBrushSize(brush.size)}
                        className={`inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 rounded-xl font-display text-sm font-semibold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1] ${
                          active
                            ? 'bg-[#182935] text-white'
                            : 'bg-[#F1F5F8] text-[#182935] hover:bg-[#E2EBEF]'
                        }`}
                      >
                        <span
                          className={`rounded-full inline-block ${brush.dotClass} ${
                            active ? 'bg-white' : 'bg-[#182935]'
                          }`}
                          aria-hidden="true"
                        />
                        {brush.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-5 pt-5 border-t border-[#E6EEF3] flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setIsErasing(false)}
                aria-pressed={!isErasing}
                className={`inline-flex items-center gap-2 min-h-[46px] px-4 rounded-2xl font-display text-base font-semibold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1] ${
                  !isErasing
                    ? 'bg-[#0369A1] text-white'
                    : 'bg-[#F1F5F8] text-[#182935] hover:bg-[#E2EBEF]'
                }`}
              >
                <Paintbrush className="w-4 h-4 shrink-0" aria-hidden="true" />
                Brush
              </button>

              <button
                type="button"
                onClick={() => setIsErasing((prev) => !prev)}
                aria-pressed={isErasing}
                className={`inline-flex items-center gap-2 min-h-[46px] px-4 rounded-2xl font-display text-base font-semibold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1] ${
                  isErasing
                    ? 'bg-[#182935] text-white'
                    : 'bg-[#F1F5F8] text-[#182935] hover:bg-[#E2EBEF]'
                }`}
              >
                <Eraser className="w-4 h-4 shrink-0" aria-hidden="true" />
                Erase
              </button>

              <button
                type="button"
                disabled={!canUndo}
                onClick={handleUndo}
                className="inline-flex items-center gap-2 min-h-[46px] px-4 rounded-2xl bg-[#F1F5F8] text-[#182935] hover:bg-[#E2EBEF] disabled:opacity-45 disabled:cursor-not-allowed font-display text-base font-semibold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1]"
              >
                <Undo2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                Undo
              </button>

              {!confirmClear ? (
                <button
                  type="button"
                  onClick={() => setConfirmClear(true)}
                  className="inline-flex items-center gap-2 min-h-[46px] px-4 rounded-2xl bg-[#FFF1F2] text-[#9F1239] hover:bg-[#FFE4E6] font-display text-base font-semibold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239]"
                >
                  <Trash2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  Clear
                </button>
              ) : (
                <div className="inline-flex items-center gap-2 bg-[#FFF1F2] border border-[#FECDD3] rounded-2xl px-3 py-1">
                  <span className="text-sm font-bold text-[#881337] whitespace-nowrap">Clear page?</span>
                  <button
                    type="button"
                    onClick={handleClearConfirm}
                    className="min-h-[38px] px-3 rounded-xl bg-[#BE123C] text-white font-display text-sm font-semibold whitespace-nowrap hover:bg-[#9F1239]"
                  >
                    Yes
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmClear(false)}
                    className="min-h-[38px] px-3 rounded-xl bg-white text-[#182935] font-display text-sm font-semibold whitespace-nowrap hover:bg-[#F1F5F8]"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>

            <div className="flex items-center gap-3">
              {downloadNotice && (
                <span role="status" className="text-sm font-bold text-[#15803D]">
                  Picture saved!
                </span>
              )}
              <button
                type="button"
                onClick={handleDownload}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-2xl bg-[#15803D] hover:bg-[#166534] text-white font-display text-base font-semibold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15803D] focus-visible:ring-offset-2"
              >
                <Download className="w-5 h-5 shrink-0" aria-hidden="true" />
                Download Artwork
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
