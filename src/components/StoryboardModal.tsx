import React, { useState } from 'react';
import { CheckCircle2, Compass, Layers, MousePointerClick, X } from 'lucide-react';
import { LEARNING_OBJECTIVES, MPI_IDENTITY, SCENE_STORYBOARD, STEM_PILLARS } from '../data/curriculumData';

interface StoryboardModalProps {
  initialTab: 'storyboard' | 'guide' | 'map';
  currentScene: number;
  completedScenes: number[];
  onSelectScene: (sceneNum: number) => void;
  onClose: () => void;
}

export const StoryboardModal: React.FC<StoryboardModalProps> = ({
  initialTab,
  currentScene,
  completedScenes,
  onSelectScene,
  onClose,
}) => {
  const [tab, setTab] = useState<'map' | 'storyboard' | 'guide'>(initialTab);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-3 sm:p-6">
      <div className="flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-slate-700 bg-slate-900 text-slate-100 shadow-2xl">
        {/* Modal Header */}
        <div className="flex items-center justify-between gap-4 border-b border-slate-800 px-5 py-4">
          <div>
            <h2 className="font-display text-lg font-bold text-white sm:text-xl">
              Rancangan & Peta Pembelajaran MPI 3D
            </h2>
            <p className="text-xs text-slate-400">
              {MPI_IDENTITY.subject} · {MPI_IDENTITY.grade}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup Jendela"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-slate-800 text-slate-300 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-2 border-b border-slate-800 bg-slate-950/60 px-5 py-2.5">
          <button
            type="button"
            onClick={() => setTab('map')}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
              tab === 'map' ? 'bg-teal-600 text-white' : 'text-slate-300 hover:bg-slate-800'
            }`}
          >
            Peta 12 Scene Petualangan
          </button>
          <button
            type="button"
            onClick={() => setTab('storyboard')}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
              tab === 'storyboard' ? 'bg-teal-600 text-white' : 'text-slate-300 hover:bg-slate-800'
            }`}
          >
            Desain & Storyboard Lengkap
          </button>
          <button
            type="button"
            onClick={() => setTab('guide')}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
              tab === 'guide' ? 'bg-teal-600 text-white' : 'text-slate-300 hover:bg-slate-800'
            }`}
          >
            Petunjuk Penggunaan
          </button>
        </div>

        {/* Content */}
        <div className="custom-scroll flex-1 overflow-y-auto p-5">
          {tab === 'map' && (
            <div className="space-y-4">
              <p className="text-sm text-slate-300">
                Pilih scene mana saja untuk berpindah langsung atau meninjau ulang materi, simulasi, maupun evaluasi:
              </p>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {SCENE_STORYBOARD.map((sc) => {
                  const isCurrent = sc.sceneNumber === currentScene;
                  const isDone = completedScenes.includes(sc.sceneNumber);
                  return (
                    <button
                      key={sc.id}
                      type="button"
                      onClick={() => {
                        onSelectScene(sc.sceneNumber);
                        onClose();
                      }}
                      className={`flex flex-col items-start rounded-xl border p-3.5 text-left transition-colors ${
                        isCurrent
                          ? 'border-amber-400 bg-slate-800'
                          : isDone
                            ? 'border-teal-700/60 bg-slate-800/70 hover:border-teal-500'
                            : 'border-slate-700 bg-slate-800/40 hover:border-slate-500'
                      }`}
                    >
                      <div className="flex w-full items-center justify-between text-xs text-slate-400">
                        <span className="font-mono font-semibold text-amber-300">Scene {sc.sceneNumber}</span>
                        {isDone && (
                          <span className="inline-flex items-center gap-1 text-emerald-400">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            Selesai
                          </span>
                        )}
                      </div>
                      <h3 className="mt-1 font-display text-sm font-semibold text-white">{sc.title}</h3>
                      <p className="mt-1 line-clamp-2 text-xs text-slate-300">{sc.learningObjective}</p>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {tab === 'storyboard' && (
            <div className="space-y-6">
              <div className="rounded-xl border border-slate-700 bg-slate-800/60 p-4">
                <h3 className="font-display text-base font-bold text-amber-300">A. Identitas & Konsep Desain MPI</h3>
                <div className="mt-2 grid gap-2 text-sm text-slate-200 sm:grid-cols-2">
                  <div>
                    <span className="text-slate-400">Judul:</span> {MPI_IDENTITY.title}
                  </div>
                  <div>
                    <span className="text-slate-400">Tema Petualangan:</span> {MPI_IDENTITY.subtitle}
                  </div>
                  <div>
                    <span className="text-slate-400">Sasaran:</span> {MPI_IDENTITY.grade} ({MPI_IDENTITY.targetAge})
                  </div>
                  <div>
                    <span className="text-slate-400">Estimasi Durasi:</span> {MPI_IDENTITY.duration}
                  </div>
                </div>
                <p className="mt-3 text-xs text-slate-300">{MPI_IDENTITY.noteSource}</p>
              </div>

              <div className="rounded-xl border border-slate-700 bg-slate-800/60 p-4">
                <h3 className="font-display text-base font-bold text-teal-300">B. Tujuan Pembelajaran (7 Capaian)</h3>
                <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-sm text-slate-200">
                  {LEARNING_OBJECTIVES.map((obj, i) => (
                    <li key={i}>{obj}</li>
                  ))}
                </ol>
              </div>

              <div className="rounded-xl border border-slate-700 bg-slate-800/60 p-4">
                <h3 className="font-display text-base font-bold text-sky-300">
                  C. Integrasi Pendekatan STEM–PAI (Scene 7 Laboratorium STEM)
                </h3>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {STEM_PILLARS.map((sp) => (
                    <div key={sp.code} className="rounded-lg border border-slate-700 bg-slate-900/80 p-3 text-xs">
                      <div className="font-display text-sm font-bold text-amber-300">
                        {sp.code}. {sp.name}
                      </div>
                      <div className="mt-0.5 text-[11px] font-semibold text-teal-300">{sp.paiLink}</div>
                      <p className="mt-1.5 text-slate-300">{sp.summary}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="font-display text-base font-bold text-white">D. Storyboard Scene demi Scene (1–12)</h3>
                {SCENE_STORYBOARD.map((sc) => (
                  <div key={sc.id} className="rounded-xl border border-slate-700 bg-slate-800/40 p-4 text-xs">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-display text-sm font-bold text-amber-300">
                        Scene {sc.sceneNumber}: {sc.title}
                      </span>
                      <span className="text-slate-400">
                        Lingkungan: {sc.environment} · Karakter: {sc.characters.join(', ')}
                      </span>
                    </div>
                    <div className="mt-2 grid gap-2 text-slate-200 sm:grid-cols-2">
                      <p>
                        <strong className="text-teal-300">Tujuan:</strong> {sc.learningObjective}
                      </p>
                      <p>
                        <strong className="text-teal-300">Visual 3D:</strong> {sc.environmentDesc}
                      </p>
                      <p>
                        <strong className="text-teal-300">Objek Interaktif:</strong> {sc.interactiveObjects.join(', ')}
                      </p>
                      <p>
                        <strong className="text-teal-300">Interaksi & Respons:</strong> {sc.studentInteraction} →{' '}
                        {sc.systemResponse}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'guide' && (
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-xl border border-slate-700 bg-slate-800/60 p-4">
                <Compass className="h-6 w-6 text-amber-300" />
                <h3 className="mt-2 font-display text-sm font-bold text-white">1. Navigasi Dunia 3D</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                  Seret layar dengan mouse atau jari untuk memutar sudut pandang 3D, gulir untuk memperbesar, dan klik
                  ikon Kamera di kanan atas untuk kembali ke sudut awal.
                </p>
              </div>
              <div className="rounded-xl border border-slate-700 bg-slate-800/60 p-4">
                <MousePointerClick className="h-6 w-6 text-teal-300" />
                <h3 className="mt-2 font-display text-sm font-bold text-white">2. Klik Objek Bercahaya</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                  Perhatikan objek yang memiliki cincin cahaya emas di dunia 3D (seperti dompet, timbangan, cermin, atau
                  kotak kejujuran). Klik langsung untuk membuka materi dan meraih poin.
                </p>
              </div>
              <div className="rounded-xl border border-slate-700 bg-slate-800/60 p-4">
                <Layers className="h-6 w-6 text-sky-300" />
                <h3 className="mt-2 font-display text-sm font-bold text-white">3. Sembunyikan Panel (Zen 3D)</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                  Tekan tombol “Sembunyikan Panel” di atas dock bawah (atau tombol huruf H di keyboard) kapan saja untuk
                  menikmati lingkungan 3D secara penuh.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
