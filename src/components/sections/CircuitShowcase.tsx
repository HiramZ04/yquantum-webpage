import { useState } from "react";
import { Image as ImageIcon, Maximize2, X } from "lucide-react";

type CircuitSlide = {
  id: string;
  label: string;
  src: string;
  note: string;
  compact?: boolean;
};

const slides: CircuitSlide[] = [
  {
    id: "4-qubit-p1",
    label: "4 Qubit Circuit with depth p=1",
    src: "/notebook-figures/qaoa_4f1q_4q_07.png",
    note: "Smallest useful QAOA depth: one cost block and one mixer block per layer. Four qubits, one per asset, so the circuit stays compact and readable on screen.",
    compact: true,
  },
  {
    id: "4-qubit-p2",
    label: "4 Qubit Circuit with depth p=2",
    src: "/notebook-figures/qaoa_4f1q_4q_08.png",
    note: "Four-qubit circuit at depth p=2. This view shows the richer structure that appears when the ansatz is extended beyond the shallowest readable case.",
  },
  {
    id: "8-qubit-cobyla-p3",
    label: "8 Qubit Circuit using COBYLA optimizer and depth p=3",
    src: "/notebook-figures/qaoa_8f1q_8q.png",
    note: "Eight-qubit circuit using the COBYLA run at depth p=3. This version shows the denser structure of the deeper configuration.",
  },
];

export function CircuitShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [zoom, setZoom] = useState(1);

  const active = slides[activeIndex];

  const openModal = () => {
    setZoom(1);
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
    setZoom(1);
  };

  const zoomIn = () => setZoom((z) => Math.min(z + 0.25, 4));
  const zoomOut = () => setZoom((z) => Math.max(z - 0.25, 1));
  const resetZoom = () => setZoom(1);

  return (
    <>
      <section className="mt-10">
        <div className="overflow-hidden rounded-[32px] border border-white/10 bg-[linear-gradient(135deg,rgba(98,52,180,0.28),rgba(9,15,28,0.96)_48%,rgba(0,79,130,0.22))]">
          <div className="px-6 py-7 md:px-8 md:py-8">
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-violet-300/20 bg-violet-500/10">
                <ImageIcon className="h-6 w-6 text-violet-200" />
              </div>

              <div className="min-w-0">
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-violet-200/80">
                  Implementation
                </p>

                <h3 className="mt-2 text-2xl font-bold text-white md:text-3xl">
                  QAOA circuits from the notebooks
                </h3>

                <p className="mt-3 max-w-4xl text-sm leading-7 text-white/65 md:text-base">
                  Qiskit Matplotlib exports from the same circuit objects used in
                  simulation. The four-qubit views stay more compact for readability,
                  while the larger configuration can be expanded for inspection.
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              {slides.map((slide, index) => {
                const isActive = index === activeIndex;

                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    className={`rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                      isActive
                        ? "bg-violet-600/80 text-white ring-1 ring-violet-300/40"
                        : "bg-white/5 text-white/55 hover:bg-white/10 hover:text-white/90"
                    }`}
                  >
                    {slide.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="border-t border-white/8 bg-[linear-gradient(180deg,rgba(12,18,31,0.92),rgba(8,12,22,0.98))] px-6 py-8 md:px-8 md:py-10">
            <div className={`mx-auto ${active.compact ? "max-w-5xl" : "max-w-7xl"}`}>
              <button
                type="button"
                onClick={openModal}
                className="group relative block w-full overflow-hidden rounded-[26px] border border-white/10 bg-white shadow-[0_10px_40px_rgba(0,0,0,0.35)]"
              >
                <img
                  src={active.src}
                  alt={active.label}
                  className="max-h-[620px] w-full object-contain"
                />

                <div className="absolute right-4 top-4 flex items-center gap-2 rounded-full bg-black/55 px-3 py-2 text-sm text-white opacity-0 backdrop-blur transition group-hover:opacity-100">
                  <Maximize2 className="h-4 w-4" />
                  <span>Expand</span>
                </div>
              </button>

              <p className="mx-auto mt-6 max-w-5xl text-center text-base leading-8 text-white/58">
                {active.note}
              </p>
            </div>
          </div>
        </div>
      </section>

      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={closeModal}
        >
          <div
            className="relative w-full max-w-[98vw] rounded-[28px] border border-white/10 bg-[#0b0f19] p-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white/80">
                {active.label}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={zoomOut}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-white/80 hover:bg-white/10"
                >
                  -
                </button>

                <div className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-white/80">
                  {Math.round(zoom * 100)}%
                </div>

                <button
                  type="button"
                  onClick={zoomIn}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-white/80 hover:bg-white/10"
                >
                  +
                </button>

                <button
                  type="button"
                  onClick={resetZoom}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-white/80 hover:bg-white/10"
                >
                  Reset
                </button>

                <button
                  type="button"
                  onClick={closeModal}
                  className="rounded-full border border-white/10 bg-white/5 p-2 text-white/80 hover:bg-white/10"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="max-h-[85vh] overflow-auto rounded-2xl bg-white p-4">
              <div
                style={{
                  width: `${zoom * 100}%`,
                  minWidth: `${zoom * 100}%`,
                }}
              >
                <img
                  src={active.src}
                  alt={active.label}
                  className="h-auto w-full"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}