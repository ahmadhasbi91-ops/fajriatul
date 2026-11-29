import React, { useState } from 'react';
import {
  Award,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Printer,
  RotateCcw,
  Sparkles,
  Volume2,
} from 'lucide-react';
import {
  BADGES,
  DILEMMA_SCENARIOS,
  DRAG_DROP_ITEMS,
  HOTSPOTS_3D,
  LEARNING_OBJECTIVES,
  MPI_IDENTITY,
  QUIZ_QUESTIONS,
  REFLECTION_PROMPTS,
  SCENE_STORYBOARD,
  VALUE_PILLARS,
} from '../data/curriculumData';
import {
  BehaviorCategory,
  CharacterMood,
  CharacterPose,
  Interactive3DHotspot,
  StudentProgress,
} from '../types/mpi';

interface SceneContentPanelProps {
  progress: StudentProgress;
  activeHotspot: Interactive3DHotspot | null;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
  onSetName: (name: string) => void;
  onGoScene: (sceneNum: number) => void;
  onCompleteScene: (sceneNum: number, bonusPoints?: number) => void;
  onSelectHotspot: (hotspotId: string) => void;
  onCloseHotspot: () => void;
  onDilemmaChoose: (scenarioId: string, optionId: string, points: number, mood: CharacterMood, pose: CharacterPose) => void;
  onDragDropPlace: (itemId: string, category: BehaviorCategory) => void;
  onDragDropComplete: (bonusPoints: number) => void;
  onDragDropReset: () => void;
  onQuizAnswer: (questionId: string, optionIdx: number) => void;
  onQuizSubmit: (correctCount: number) => void;
  onQuizRetry: () => void;
  onReflectionChange: (promptId: string, text: string) => void;
  onSignCommitment: () => void;
  onSpeakNarration: (text: string) => void;
  onResetAll: () => void;
}

const CATEGORY_LABELS: Record<BehaviorCategory, { title: string; subtitle: string; border: string; bg: string }> = {
  amanah: {
    title: 'Perilaku Amanah',
    subtitle: 'Menjaga titipan, janji & tugas',
    border: 'border-teal-500/60',
    bg: 'bg-teal-950/60',
  },
  jujur: {
    title: 'Perilaku Jujur',
    subtitle: 'Sesuai fakta, niat & ucapan',
    border: 'border-sky-500/60',
    bg: 'bg-sky-950/60',
  },
  tidak_amanah: {
    title: 'Tidak Amanah (Khianat)',
    subtitle: 'Menyalahgunakan kepercayaan',
    border: 'border-amber-500/60',
    bg: 'bg-amber-950/50',
  },
  tidak_jujur: {
    title: 'Tidak Jujur (Dusta)',
    subtitle: 'Rekayasa, bohong & manipulasi',
    border: 'border-rose-500/60',
    bg: 'bg-rose-950/50',
  },
};

export const SceneContentPanel: React.FC<SceneContentPanelProps> = ({
  progress,
  activeHotspot,
  isCollapsed,
  onToggleCollapse,
  onSetName,
  onGoScene,
  onCompleteScene,
  onSelectHotspot,
  onCloseHotspot,
  onDilemmaChoose,
  onDragDropPlace,
  onDragDropComplete,
  onDragDropReset,
  onQuizAnswer,
  onQuizSubmit,
  onQuizRetry,
  onReflectionChange,
  onSignCommitment,
  onSpeakNarration,
  onResetAll,
}) => {
  const sceneMeta = SCENE_STORYBOARD[progress.currentScene - 1] ?? SCENE_STORYBOARD[0];
  const sceneNum = progress.currentScene;

  // Local interactive micro-states for checks
  const [checkedObjectives, setCheckedObjectives] = useState<number[]>([]);
  const [apersepsiChoice, setApersepsiChoice] = useState<'ambil' | 'kembalikan' | null>(null);
  const [amanahCheck, setAmanahCheck] = useState<number | null>(null);
  const [jujurCheck, setJujurCheck] = useState<number | null>(null);
  const [activePillarId, setActivePillarId] = useState<string>('jujur');
  const [pillarMatchChoice, setPillarMatchChoice] = useState<Record<string, string>>({});
  const [dilemmaIndex, setDilemmaIndex] = useState(0);
  const [selectedCardId, setSelectedCardId] = useState<string | null>(null);
  const [dragDropChecked, setDragDropChecked] = useState(false);
  const [quizIndex, setQuizIndex] = useState(0);

  const sceneHotspots = HOTSPOTS_3D.filter((h) => h.sceneNumbers.includes(sceneNum));
  const inspectedInScene = sceneHotspots.filter((h) => progress.inspectedHotspots.includes(h.id)).length;

  const canProceedScene = (() => {
    if (sceneNum === 3) return apersepsiChoice !== null;
    if (sceneNum === 4) return inspectedInScene >= 3;
    if (sceneNum === 5) return inspectedInScene >= 2 && amanahCheck === 1;
    if (sceneNum === 6) return inspectedInScene >= 2 && jujurCheck === 0;
    if (sceneNum === 7) return Object.keys(pillarMatchChoice).length >= 2;
    if (sceneNum === 8) return Object.keys(progress.dilemmaChoices).length >= DILEMMA_SCENARIOS.length;
    if (sceneNum === 9) return progress.dragDropCompleted;
    if (sceneNum === 10) return progress.quizSubmitted;
    if (sceneNum === 11) {
      return REFLECTION_PROMPTS.every((p) => (progress.reflections[p.id] ?? '').trim().length >= 8);
    }
    return true;
  })();

  const handleNext = () => {
    onCompleteScene(sceneNum);
    if (sceneNum < 12) {
      onGoScene(sceneNum + 1);
    }
  };

  // Evaluate quiz tally
  const quizCorrectCount = QUIZ_QUESTIONS.reduce((acc, q) => {
    return progress.quizAnswers[q.id] === q.correctIndex ? acc + 1 : acc;
  }, 0);

  return (
    <>
      {/* Floating Hotspot Detail Card (appears when user clicks a 3D object in canvas or quick button) */}
      {activeHotspot && (
        <div className="fixed left-1/2 top-16 z-40 w-[min(640px,94vw)] -translate-x-1/2 rounded-2xl border border-amber-400/60 bg-slate-950/96 p-5 text-slate-100 shadow-2xl">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-amber-300">{activeHotspot.subtitle}</p>
              <h3 className="font-display text-lg font-bold text-white">{activeHotspot.title}</h3>
            </div>
            <button
              type="button"
              onClick={onCloseHotspot}
              className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1 text-xs font-semibold text-slate-200 hover:border-amber-400 hover:text-white"
            >
              Tutup
            </button>
          </div>

          <p className="mt-2.5 text-sm leading-relaxed text-slate-200">{activeHotspot.summary}</p>

          <ul className="mt-3 space-y-1.5 text-xs text-slate-300">
            {activeHotspot.detailPoints.map((pt, i) => (
              <li key={i} className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-400" />
                <span>{pt}</span>
              </li>
            ))}
          </ul>

          {activeHotspot.dalil && (
            <div className="mt-4 rounded-xl border border-teal-700/60 bg-teal-950/50 p-3.5">
              <p className="text-xs font-semibold text-teal-300">{activeHotspot.dalil.source}</p>
              <p className="font-arabic mt-1.5 text-right text-lg text-amber-100">{activeHotspot.dalil.arabic}</p>
              <p className="mt-1.5 text-xs italic leading-relaxed text-slate-200">{activeHotspot.dalil.translation}</p>
            </div>
          )}
        </div>
      )}

      {/* Collapsible Bottom Control & Learning Dock */}
      <div
        className={`fixed bottom-3 left-1/2 z-30 w-[min(960px,95vw)] -translate-x-1/2 transition-transform duration-300 ${
          isCollapsed ? 'translate-y-[calc(100%-40px)]' : 'translate-y-0'
        }`}
      >
        {/* Collapse Toggle Handle */}
        <div className="flex justify-center">
          <button
            type="button"
            onClick={onToggleCollapse}
            className="inline-flex items-center gap-1.5 rounded-t-xl border border-b-0 border-slate-700 bg-slate-950/95 px-4 py-1.5 text-xs font-semibold text-slate-200 hover:text-amber-300"
          >
            {isCollapsed ? (
              <>
                <ChevronUp className="h-3.5 w-3.5" />
                Tampilkan Panel Pembelajaran (H)
              </>
            ) : (
              <>
                <ChevronDown className="h-3.5 w-3.5" />
                Sembunyikan Panel · Lihat Dunia 3D (H)
              </>
            )}
          </button>
        </div>

        {/* Main Panel Surface */}
        <div className="rounded-2xl border border-slate-700/90 bg-slate-950/95 text-slate-100 shadow-2xl">
          {/* Scene Title & Audio Narration Strip */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 px-4 py-2.5 sm:px-5">
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <span className="font-mono font-semibold text-amber-300">Scene {sceneNum}/12</span>
                <span aria-hidden="true">·</span>
                <span className="truncate">{sceneMeta.learningObjective}</span>
              </div>
              <h1 className="font-display truncate text-base font-bold text-white sm:text-lg">{sceneMeta.title}</h1>
            </div>

            <button
              type="button"
              onClick={() => onSpeakNarration(sceneMeta.narration)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-xs font-medium text-slate-200 hover:border-teal-500 hover:text-white whitespace-nowrap shrink-0"
              title="Bacakan Narasi (Audio Suara)"
            >
              <Volume2 className="h-3.5 w-3.5 text-teal-400" />
              <span>Dengar Narasi</span>
            </button>
          </div>

          {/* Scrollable Body for Scene Activity */}
          <div className="custom-scroll max-h-[42vh] overflow-y-auto px-4 py-3.5 sm:px-5">
            {/* SCENE 1: OPENING */}
            {sceneNum === 1 && (
              <div className="grid gap-4 sm:grid-cols-[1.3fr_1fr] sm:items-center">
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-teal-300">{MPI_IDENTITY.grade}</p>
                  <p className="text-sm leading-relaxed text-slate-200">{sceneMeta.narration}</p>
                  <p className="text-xs italic text-amber-200">“{MPI_IDENTITY.tagline}”</p>
                </div>
                <div className="space-y-2.5 rounded-xl border border-slate-800 bg-slate-900/90 p-3.5">
                  <label htmlFor="student-name" className="block text-xs font-medium text-slate-300">
                    Nama Panggilanmu (Opsional)
                  </label>
                  <input
                    id="student-name"
                    type="text"
                    value={progress.studentName}
                    onChange={(e) => onSetName(e.target.value)}
                    placeholder="Contoh: Raka / Nisa"
                    className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-teal-500 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleNext}
                    className="w-full rounded-lg bg-teal-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-teal-500"
                  >
                    Mulai Petualangan
                  </button>
                </div>
              </div>
            )}

            {/* SCENE 2: IDENTITAS & TUJUAN */}
            {sceneNum === 2 && (
              <div className="space-y-3">
                <p className="text-sm text-slate-200">
                  Halo <strong className="text-amber-300">{progress.studentName || 'Sahabat'}</strong>! Sebelum berangkat,
                  klik tujuan pembelajaran di bawah ini untuk menandai target belajarmu hari ini:
                </p>
                <div className="grid gap-2 sm:grid-cols-2">
                  {LEARNING_OBJECTIVES.map((obj, idx) => {
                    const checked = checkedObjectives.includes(idx);
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() =>
                          setCheckedObjectives((prev) =>
                            prev.includes(idx) ? prev.filter((x) => x !== idx) : [...prev, idx],
                          )
                        }
                        className={`flex items-start gap-2.5 rounded-xl border p-2.5 text-left text-xs transition-colors ${
                          checked
                            ? 'border-teal-500/70 bg-teal-950/50 text-white'
                            : 'border-slate-800 bg-slate-900/70 text-slate-300 hover:border-slate-600'
                        }`}
                      >
                        <CheckCircle2
                          className={`mt-0.5 h-4 w-4 shrink-0 ${checked ? 'text-teal-400' : 'text-slate-500'}`}
                        />
                        <span>
                          {idx + 1}. {obj}
                        </span>
                      </button>
                    );
                  })}
                </div>
                <p className="text-xs text-slate-400">{MPI_IDENTITY.noteSource}</p>
              </div>
            )}

            {/* SCENE 3: APERSEPSI DOMPET 3D */}
            {sceneNum === 3 && (
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm text-slate-200">{sceneMeta.narration}</p>
                  <button
                    type="button"
                    onClick={() => onSelectHotspot('dompet_taman')}
                    className="rounded-lg border border-amber-400/70 bg-amber-500/15 px-3 py-1.5 text-xs font-semibold text-amber-200 hover:bg-amber-500/25 whitespace-nowrap"
                  >
                    Periksa Dompet di Bangku 3D
                  </button>
                </div>

                <p className="text-xs font-semibold text-teal-300">
                  Pertanyaan Pemantik: Jika kamu berada di posisi Raka saat halaman sekolah sepi, apa tindakan pertamamu?
                </p>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => {
                      setApersepsiChoice('kembalikan');
                      onCompleteScene(3, 15);
                    }}
                    className={`rounded-xl border p-3 text-left text-xs transition-colors ${
                      apersepsiChoice === 'kembalikan'
                        ? 'border-emerald-500 bg-emerald-950/60 text-white'
                        : 'border-slate-700 bg-slate-900 hover:border-teal-500'
                    }`}
                  >
                    <strong>A.</strong> Membuka kartu pelajarnya untuk mengetahui pemiliknya, lalu menyerahkannya ke
                    ruang guru/BK.
                  </button>
                  <button
                    type="button"
                    onClick={() => setApersepsiChoice('ambil')}
                    className={`rounded-xl border p-3 text-left text-xs transition-colors ${
                      apersepsiChoice === 'ambil'
                        ? 'border-amber-500 bg-amber-950/50 text-white'
                        : 'border-slate-700 bg-slate-900 hover:border-amber-500'
                    }`}
                  >
                    <strong>B.</strong> Mengambil uangnya saja karena kebetulan tidak ada siapa pun yang melihat.
                  </button>
                </div>

                {apersepsiChoice === 'kembalikan' && (
                  <div className="rounded-xl border border-emerald-600/60 bg-emerald-950/50 p-3 text-xs text-emerald-100">
                    Hebat! Kamu memilih menjaga amanah meski tidak ada pengawas manusia. Itulah inti integritas yang akan
                    kita dalami di Ruang Kelas 3D!
                  </div>
                )}
                {apersepsiChoice === 'ambil' && (
                  <div className="rounded-xl border border-amber-600/60 bg-amber-950/50 p-3 text-xs text-amber-100">
                    Coba pikirkan kembali: bagaimana perasaan pemilik dompet jika uang pentingnya hilang, dan apakah
                    Allah Swt. tidak melihat tindakan kita? Mari pelajari maknanya di ruang kelas!
                  </div>
                )}
              </div>
            )}

            {/* SCENE 4: KONSEP INTEGRITAS (EKSPLORASI 3D) */}
            {sceneNum === 4 && (
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm text-slate-200">{sceneMeta.narration}</p>
                  <span className="font-mono text-xs font-semibold text-amber-300 tabular-nums">
                    Artefak Terbuka: {inspectedInScene}/3
                  </span>
                </div>
                <div className="grid gap-2.5 sm:grid-cols-3">
                  {sceneHotspots.map((hs) => {
                    const done = progress.inspectedHotspots.includes(hs.id);
                    return (
                      <button
                        key={hs.id}
                        type="button"
                        onClick={() => onSelectHotspot(hs.id)}
                        className={`flex items-center justify-between rounded-xl border p-3 text-left text-xs transition-colors ${
                          done
                            ? 'border-emerald-500/70 bg-emerald-950/40 text-white'
                            : 'border-amber-400/50 bg-slate-900 text-amber-100 hover:border-amber-300'
                        }`}
                      >
                        <div>
                          <div className="font-semibold">{hs.title}</div>
                          <div className="text-[11px] text-slate-400">{hs.subtitle}</div>
                        </div>
                        <CheckCircle2 className={`h-4 w-4 shrink-0 ${done ? 'text-emerald-400' : 'text-slate-600'}`} />
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* SCENE 5: SIFAT AMANAH & DALIL */}
            {sceneNum === 5 && (
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm text-slate-200">
                    Klik objek di Pojok Amanah (Kotak Titipan, Jadwal Piket, dan Mushaf Dalil), lalu jawab cek
                    pemahaman:
                  </p>
                  <span className="font-mono text-xs font-semibold text-amber-300 tabular-nums">
                    Objek: {inspectedInScene}/3
                  </span>
                </div>
                <div className="grid gap-2 sm:grid-cols-3">
                  {sceneHotspots.map((hs) => {
                    const done = progress.inspectedHotspots.includes(hs.id);
                    return (
                      <button
                        key={hs.id}
                        type="button"
                        onClick={() => onSelectHotspot(hs.id)}
                        className={`flex items-center justify-between rounded-xl border p-2.5 text-left text-xs ${
                          done ? 'border-teal-500 bg-teal-950/50 text-white' : 'border-slate-700 bg-slate-900 text-slate-200'
                        }`}
                      >
                        <span className="font-semibold">{hs.title}</span>
                        <CheckCircle2 className={`h-4 w-4 shrink-0 ${done ? 'text-teal-400' : 'text-slate-600'}`} />
                      </button>
                    );
                  })}
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-3">
                  <p className="text-xs font-semibold text-teal-300">
                    Cek Pemahaman: Menurut QS. An-Nisa’ [4]: 58, perintah utama terkait amanah adalah...
                  </p>
                  <div className="mt-2 grid gap-2 sm:grid-cols-2">
                    {[
                      'Menyimpan barang titipan selamanya agar tidak hilang',
                      'Menyampaikan amanat kepada yang berhak menerimanya dan berlaku adil',
                    ].map((opt, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setAmanahCheck(idx)}
                        className={`rounded-lg border p-2.5 text-left text-xs ${
                          amanahCheck === idx
                            ? idx === 1
                              ? 'border-emerald-500 bg-emerald-950/60 text-white'
                              : 'border-rose-500 bg-rose-950/50 text-white'
                            : 'border-slate-700 bg-slate-950 text-slate-300 hover:border-slate-500'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                  {amanahCheck === 0 && (
                    <p className="mt-2 text-xs text-rose-300">
                      Kurang tepat. Amanah wajib ditunaikan kepada pemilik atau pihak yang berhak. Coba pilih ulang!
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* SCENE 6: SIFAT JUJUR & DALIL */}
            {sceneNum === 6 && (
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm text-slate-200">{sceneMeta.narration}</p>
                  <span className="font-mono text-xs font-semibold text-amber-300 tabular-nums">
                    Objek: {inspectedInScene}/2
                  </span>
                </div>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {sceneHotspots.map((hs) => {
                    const done = progress.inspectedHotspots.includes(hs.id);
                    return (
                      <button
                        key={hs.id}
                        type="button"
                        onClick={() => onSelectHotspot(hs.id)}
                        className={`flex items-center justify-between rounded-xl border p-3 text-left text-xs ${
                          done ? 'border-teal-500 bg-teal-950/50 text-white' : 'border-slate-700 bg-slate-900 text-slate-200'
                        }`}
                      >
                        <div>
                          <div className="font-semibold">{hs.title}</div>
                          <div className="text-[11px] text-slate-400">{hs.subtitle}</div>
                        </div>
                        <CheckCircle2 className={`h-4 w-4 shrink-0 ${done ? 'text-teal-400' : 'text-slate-600'}`} />
                      </button>
                    );
                  })}
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-3">
                  <p className="text-xs font-semibold text-teal-300">
                    Cek Pemahaman: Berdasarkan HR. Bukhari No. 6094 & Muslim No. 2607, kejujuran akan mengantarkan seorang
                    muslim menuju...
                  </p>
                  <div className="mt-2 grid gap-2 sm:grid-cols-2">
                    {[
                      'Kebaikan (al-birr), dan kebaikan mengantarkan ke surga',
                      'Keuntungan materi semata meski merugikan orang lain',
                    ].map((opt, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setJujurCheck(idx)}
                        className={`rounded-lg border p-2.5 text-left text-xs ${
                          jujurCheck === idx
                            ? idx === 0
                              ? 'border-emerald-500 bg-emerald-950/60 text-white'
                              : 'border-rose-500 bg-rose-950/50 text-white'
                            : 'border-slate-700 bg-slate-950 text-slate-300 hover:border-slate-500'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                  {jujurCheck === 1 && (
                    <p className="mt-2 text-xs text-rose-300">
                      Coba cek kembali Prasasti Dalil QS. At-Taubah 119 & Hadis di Kantin Kejujuran!
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* SCENE 7: HUBUNGAN AMANAH, JUJUR, TANGGUNG JAWAB & INTEGRITAS */}
            {sceneNum === 7 && (
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {VALUE_PILLARS.map((pl) => (
                    <button
                      key={pl.id}
                      type="button"
                      onClick={() => setActivePillarId(pl.id)}
                      className={`rounded-xl border p-2.5 text-left text-xs transition-colors ${
                        activePillarId === pl.id
                          ? 'border-amber-400 bg-slate-800 text-white'
                          : 'border-slate-800 bg-slate-900 text-slate-300 hover:border-slate-600'
                      }`}
                    >
                      <div className="font-semibold text-amber-300">{pl.title}</div>
                      <div className="text-[11px] text-slate-400">{pl.role}</div>
                    </button>
                  ))}
                </div>

                {VALUE_PILLARS.filter((p) => p.id === activePillarId).map((pl) => (
                  <div key={pl.id} className="rounded-xl border border-slate-800 bg-slate-900/90 p-3 text-xs">
                    <p className="font-semibold text-white">{pl.desc}</p>
                    <p className="mt-1 text-teal-300">Contoh nyata: {pl.example}</p>
                  </div>
                ))}

                <div className="grid gap-2.5 sm:grid-cols-2">
                  <div className="rounded-xl border border-slate-800 bg-slate-900 p-3 text-xs">
                    <p className="font-medium text-slate-200">
                      1. Tanpa sifat <strong>Jujur</strong>, apakah amanah dapat dipercaya?
                    </p>
                    <div className="mt-2 flex gap-2">
                      {['Tidak, kebohongan merusak amanah', 'Bisa, asal tidak ketahuan'].map((lbl) => (
                        <button
                          key={lbl}
                          type="button"
                          onClick={() => setPillarMatchChoice((prev) => ({ ...prev, q1: lbl }))}
                          className={`flex-1 rounded-lg border px-2.5 py-1.5 text-[11px] ${
                            pillarMatchChoice.q1 === lbl
                              ? lbl.startsWith('Tidak')
                                ? 'border-emerald-500 bg-emerald-950/60 text-white'
                                : 'border-rose-500 bg-rose-950/50 text-white'
                              : 'border-slate-700 bg-slate-950 text-slate-300'
                          }`}
                        >
                          {lbl}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="rounded-xl border border-slate-800 bg-slate-900 p-3 text-xs">
                    <p className="font-medium text-slate-200">
                      2. Apa buah dari gabungan Jujur + Amanah + Tanggung Jawab?
                    </p>
                    <div className="mt-2 flex gap-2">
                      {['Pribadi Berintegritas', 'Sekadar nilai rapor'].map((lbl) => (
                        <button
                          key={lbl}
                          type="button"
                          onClick={() => setPillarMatchChoice((prev) => ({ ...prev, q2: lbl }))}
                          className={`flex-1 rounded-lg border px-2.5 py-1.5 text-[11px] ${
                            pillarMatchChoice.q2 === lbl
                              ? lbl.startsWith('Pribadi')
                                ? 'border-emerald-500 bg-emerald-950/60 text-white'
                                : 'border-rose-500 bg-rose-950/50 text-white'
                              : 'border-slate-700 bg-slate-950 text-slate-300'
                          }`}
                        >
                          {lbl}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* SCENE 8: SIMULASI PENGAMBILAN KEPUTUSAN */}
            {sceneNum === 8 && (
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    {DILEMMA_SCENARIOS.map((sc, i) => {
                      const answered = Boolean(progress.dilemmaChoices[sc.id]);
                      return (
                        <button
                          key={sc.id}
                          type="button"
                          onClick={() => setDilemmaIndex(i)}
                          className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
                            dilemmaIndex === i
                              ? 'bg-teal-600 text-white'
                              : answered
                                ? 'bg-emerald-950 text-emerald-300 border border-emerald-700/60'
                                : 'bg-slate-900 text-slate-300 border border-slate-700'
                          }`}
                        >
                          Kasus {i + 1}
                        </button>
                      );
                    })}
                  </div>
                  <span className="text-xs text-slate-400">
                    Selesai {Object.keys(progress.dilemmaChoices).length}/{DILEMMA_SCENARIOS.length}
                  </span>
                </div>

                {(() => {
                  const sc = DILEMMA_SCENARIOS[dilemmaIndex];
                  const chosenId = progress.dilemmaChoices[sc.id];
                  const chosenOpt = sc.options.find((o) => o.id === chosenId);
                  return (
                    <div className="space-y-2.5">
                      <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-3">
                        <p className="text-xs font-semibold text-amber-300">{sc.contextLabel}</p>
                        <p className="mt-1 text-sm text-slate-100">{sc.situation}</p>
                        <p className="mt-1.5 text-xs italic text-teal-200">{sc.characterSpeech}</p>
                      </div>

                      <div className="grid gap-2">
                        {sc.options.map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() =>
                              onDilemmaChoose(
                                sc.id,
                                opt.id,
                                opt.points,
                                opt.moodReaction,
                                opt.isRecommended ? 'celebrate' : 'think',
                              )
                            }
                            className={`rounded-xl border p-2.5 text-left text-xs transition-colors ${
                              chosenId === opt.id
                                ? opt.isRecommended
                                  ? 'border-emerald-500 bg-emerald-950/60 text-white'
                                  : 'border-amber-500 bg-amber-950/50 text-white'
                                : 'border-slate-700 bg-slate-900 text-slate-200 hover:border-teal-500'
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>

                      {chosenOpt && (
                        <div
                          className={`rounded-xl border p-3 text-xs ${
                            chosenOpt.isRecommended
                              ? 'border-emerald-600/70 bg-emerald-950/50 text-emerald-100'
                              : 'border-amber-600/70 bg-amber-950/50 text-amber-100'
                          }`}
                        >
                          <div className="font-semibold">{chosenOpt.feedbackTitle}</div>
                          <p className="mt-1">{chosenOpt.feedbackBody}</p>
                          <p className="mt-1 text-slate-300">
                            <strong>Alasan Moral:</strong> {chosenOpt.moralReason}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })()}
              </div>
            )}

            {/* SCENE 9: DRAG & DROP KLASIFIKASI PERILAKU */}
            {sceneNum === 9 && (
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs text-slate-300">
                    Seret kartu ke kotak kategori (atau ketuk kartu lalu ketuk kotak tujuan di layar sentuh).
                  </p>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setDragDropChecked(false);
                        setSelectedCardId(null);
                        onDragDropReset();
                      }}
                      className="rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1 text-xs text-slate-300 hover:text-white"
                    >
                      Ulang Susunan
                    </button>
                    <button
                      type="button"
                      disabled={Object.keys(progress.dragDropPlacements).length < DRAG_DROP_ITEMS.length}
                      onClick={() => {
                        setDragDropChecked(true);
                        const correctTotal = DRAG_DROP_ITEMS.filter(
                          (item) => progress.dragDropPlacements[item.id] === item.category,
                        ).length;
                        if (correctTotal === DRAG_DROP_ITEMS.length) {
                          onDragDropComplete(30);
                        }
                      }}
                      className="rounded-lg bg-teal-600 px-3 py-1 text-xs font-semibold text-white disabled:cursor-not-allowed disabled:opacity-45 hover:bg-teal-500"
                    >
                      Periksa Klasifikasi ({Object.keys(progress.dragDropPlacements).length}/{DRAG_DROP_ITEMS.length})
                    </button>
                  </div>
                </div>

                {/* Unplaced Cards Tray */}
                <div className="flex flex-wrap gap-2">
                  {DRAG_DROP_ITEMS.filter((it) => !progress.dragDropPlacements[it.id]).map((item) => (
                    <div
                      key={item.id}
                      draggable
                      onDragStart={(e) => e.dataTransfer.setData('text/plain', item.id)}
                      onClick={() => setSelectedCardId((prev) => (prev === item.id ? null : item.id))}
                      className={`cursor-grab rounded-lg border px-2.5 py-1.5 text-xs transition-colors ${
                        selectedCardId === item.id
                          ? 'border-amber-400 bg-amber-950/60 text-white'
                          : 'border-slate-700 bg-slate-900 text-slate-200 hover:border-teal-500'
                      }`}
                    >
                      <span className="font-semibold text-teal-300">{item.context}:</span> {item.text}
                    </div>
                  ))}
                </div>

                {/* 4 Drop Zones */}
                <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
                  {(Object.keys(CATEGORY_LABELS) as BehaviorCategory[]).map((cat) => {
                    const meta = CATEGORY_LABELS[cat];
                    const itemsInZone = DRAG_DROP_ITEMS.filter((it) => progress.dragDropPlacements[it.id] === cat);
                    return (
                      <div
                        key={cat}
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={(e) => {
                          e.preventDefault();
                          const draggedId = e.dataTransfer.getData('text/plain');
                          if (draggedId) {
                            setDragDropChecked(false);
                            onDragDropPlace(draggedId, cat);
                          }
                        }}
                        onClick={() => {
                          if (selectedCardId) {
                            setDragDropChecked(false);
                            onDragDropPlace(selectedCardId, cat);
                            setSelectedCardId(null);
                          }
                        }}
                        className={`min-h-[110px] rounded-xl border p-2.5 ${meta.border} ${meta.bg}`}
                      >
                        <div className="text-xs font-bold text-white">{meta.title}</div>
                        <div className="text-[11px] text-slate-300">{meta.subtitle}</div>
                        <div className="mt-2 space-y-1.5">
                          {itemsInZone.map((item) => {
                            const isCorrect = item.category === cat;
                            return (
                              <div
                                key={item.id}
                                className={`rounded-lg border p-2 text-[11px] ${
                                  dragDropChecked
                                    ? isCorrect
                                      ? 'border-emerald-500 bg-emerald-950/70 text-emerald-100'
                                      : 'border-rose-500 bg-rose-950/70 text-rose-100'
                                    : 'border-slate-700 bg-slate-950/80 text-slate-200'
                                }`}
                              >
                                <div>{item.text}</div>
                                {dragDropChecked && !isCorrect && (
                                  <div className="mt-1 text-[10px] text-amber-200">
                                    Catatan: {item.explanation}
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {dragDropChecked && progress.dragDropCompleted && (
                  <div className="rounded-xl border border-emerald-500/70 bg-emerald-950/60 p-3 text-xs text-emerald-100">
                    Sempurna! Semua 8 perilaku berhasil dikelompokkan dengan tepat. Lanjutkan ke Arena Tantangan!
                  </div>
                )}
                {dragDropChecked && !progress.dragDropCompleted && (
                  <div className="rounded-xl border border-amber-500/70 bg-amber-950/50 p-3 text-xs text-amber-100">
                    Masih ada kartu berwarna merah yang perlu diperbaiki. Tekan “Ulang Susunan” atau seret ulang ke
                    kategori yang tepat.
                  </div>
                )}
              </div>
            )}

            {/* SCENE 10: EVALUASI HOTS */}
            {sceneNum === 10 && (
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {QUIZ_QUESTIONS.map((q, idx) => {
                      const answered = progress.quizAnswers[q.id] !== undefined;
                      const isRight = progress.quizAnswers[q.id] === q.correctIndex;
                      return (
                        <button
                          key={q.id}
                          type="button"
                          onClick={() => setQuizIndex(idx)}
                          className={`h-7 w-8 rounded-lg font-mono text-xs font-semibold ${
                            quizIndex === idx
                              ? 'bg-amber-400 text-slate-950'
                              : progress.quizSubmitted
                                ? isRight
                                  ? 'bg-emerald-900 text-emerald-200'
                                  : 'bg-rose-900 text-rose-200'
                                : answered
                                  ? 'bg-teal-700 text-white'
                                  : 'bg-slate-800 text-slate-300'
                          }`}
                        >
                          {idx + 1}
                        </button>
                      );
                    })}
                  </div>
                  <div className="flex items-center gap-2">
                    {!progress.quizSubmitted ? (
                      <button
                        type="button"
                        disabled={Object.keys(progress.quizAnswers).length < QUIZ_QUESTIONS.length}
                        onClick={() => onQuizSubmit(quizCorrectCount)}
                        className="rounded-lg bg-teal-600 px-3 py-1.5 text-xs font-semibold text-white disabled:opacity-45 hover:bg-teal-500"
                      >
                        Kirim Jawaban ({Object.keys(progress.quizAnswers).length}/{QUIZ_QUESTIONS.length})
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          setQuizIndex(0);
                          onQuizRetry();
                        }}
                        className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:border-amber-400"
                      >
                        Ulangi Evaluasi
                      </button>
                    )}
                  </div>
                </div>

                {(() => {
                  const q = QUIZ_QUESTIONS[quizIndex];
                  const chosen = progress.quizAnswers[q.id];
                  return (
                    <div className="space-y-2">
                      <div className="text-xs font-semibold text-teal-300">Aspek: {q.aspect}</div>
                      <p className="text-sm font-medium text-white">
                        {quizIndex + 1}. {q.question}
                      </p>
                      <div className="grid gap-2 sm:grid-cols-2">
                        {q.options.map((opt, idx) => {
                          const isSelected = chosen === idx;
                          const showRight = progress.quizSubmitted && idx === q.correctIndex;
                          const showWrong = progress.quizSubmitted && isSelected && idx !== q.correctIndex;
                          return (
                            <button
                              key={idx}
                              type="button"
                              disabled={progress.quizSubmitted}
                              onClick={() => onQuizAnswer(q.id, idx)}
                              className={`rounded-xl border p-2.5 text-left text-xs transition-colors ${
                                showRight
                                  ? 'border-emerald-500 bg-emerald-950/60 text-white'
                                  : showWrong
                                    ? 'border-rose-500 bg-rose-950/60 text-white'
                                    : isSelected
                                      ? 'border-amber-400 bg-slate-800 text-white'
                                      : 'border-slate-700 bg-slate-900 text-slate-200 hover:border-teal-500'
                              }`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                      {progress.quizSubmitted && (
                        <div className="rounded-xl border border-teal-700/60 bg-teal-950/50 p-3 text-xs text-slate-100">
                          <strong>Penjelasan:</strong> {q.explanation}
                        </div>
                      )}
                    </div>
                  );
                })()}
              </div>
            )}

            {/* SCENE 11: REFLEKSI DIRI */}
            {sceneNum === 11 && (
              <div className="space-y-3">
                <p className="text-xs text-slate-300">
                  Jawablah ketiga pertanyaan perenungan berikut dengan tulus (minimal 8 karakter setiap jawaban):
                </p>
                <div className="grid gap-3 md:grid-cols-3">
                  {REFLECTION_PROMPTS.map((rp, i) => {
                    const val = progress.reflections[rp.id] ?? '';
                    return (
                      <div key={rp.id} className="rounded-xl border border-slate-800 bg-slate-900/90 p-3">
                        <label htmlFor={rp.id} className="block text-xs font-semibold text-amber-200">
                          {i + 1}. {rp.question}
                        </label>
                        <textarea
                          id={rp.id}
                          rows={3}
                          value={val}
                          onChange={(e) => onReflectionChange(rp.id, e.target.value)}
                          placeholder={rp.placeholder}
                          className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 p-2 text-xs text-white placeholder:text-slate-500 focus:border-teal-500 focus:outline-none"
                        />
                        <div className="mt-1.5 flex flex-wrap gap-1.5">
                          {rp.suggestions.map((sg, sIdx) => (
                            <button
                              key={sIdx}
                              type="button"
                              onClick={() => onReflectionChange(rp.id, sg)}
                              className="rounded-md border border-slate-700 bg-slate-950 px-2 py-1 text-[10px] text-slate-300 hover:border-teal-500 hover:text-white"
                            >
                              Gunakan Inspirasi {sIdx + 1}
                            </button>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* SCENE 12: REKAP & KOMITMEN PRIBADI */}
            {sceneNum === 12 && (
              <div className="space-y-3.5">
                <div className="grid gap-3 sm:grid-cols-3">
                  <div className="rounded-xl border border-amber-500/50 bg-slate-900 p-3.5">
                    <div className="text-xs text-slate-400">Poin Integritas Akhir</div>
                    <div className="font-mono text-2xl font-bold text-amber-300 tabular-nums">{progress.score}</div>
                    <div className="mt-1 text-xs text-slate-300">
                      Evaluasi Kuis: {quizCorrectCount}/{QUIZ_QUESTIONS.length} Benar
                    </div>
                  </div>
                  <div className="rounded-xl border border-slate-800 bg-slate-900 p-3.5 sm:col-span-2">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-teal-300">
                      <Award className="h-4 w-4" />
                      <span>Lencana Pencapaian Diraih ({progress.earnedBadges.length}/{BADGES.length})</span>
                    </div>
                    <div className="mt-2 grid gap-2 sm:grid-cols-2">
                      {BADGES.map((b) => {
                        const unlocked = progress.earnedBadges.includes(b.id) || progress.commitmentSigned;
                        return (
                          <div
                            key={b.id}
                            className={`rounded-lg border p-2 text-xs ${
                              unlocked
                                ? 'border-amber-400/60 bg-amber-950/30 text-amber-100'
                                : 'border-slate-800 bg-slate-950 text-slate-500'
                            }`}
                          >
                            <div className="font-semibold">{b.title}</div>
                            <div className="text-[11px]">{b.description}</div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-teal-700/60 bg-teal-950/40 p-3.5 text-xs">
                  <p className="font-semibold text-white">
                    Ikrar Pribadi ({progress.studentName || 'Siswa Kelas IX'}):
                  </p>
                  <p className="mt-1 text-slate-200">
                    “Saya berkomitmen membiasakan sikap jujur dalam ucapan dan tindakan, menjaga setiap amanah yang
                    dipercayakan kepada saya, serta berani mengakui dan memperbaiki kesalahan demi menjadi muslim yang
                    berintegritas.”
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-2.5">
                    {!progress.commitmentSigned ? (
                      <button
                        type="button"
                        onClick={onSignCommitment}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-amber-400 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-amber-300"
                      >
                        <Sparkles className="h-3.5 w-3.5" />
                        Teken Ikrar Komitmen Sekarang
                      </button>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-300">
                        <CheckCircle2 className="h-4 w-4" />
                        Ikrar Komitmen Tersimpan! Semoga Allah Swt. meneguhkan langkahmu.
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-semibold text-slate-200 hover:border-teal-500"
                    >
                      <Printer className="h-3.5 w-3.5" />
                      Cetak Ringkasan
                    </button>
                    <button
                      type="button"
                      onClick={onResetAll}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-semibold text-slate-200 hover:border-rose-400"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Ulangi Petualangan
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Bottom Navigation Bar */}
          <div className="flex items-center justify-between gap-3 border-t border-slate-800 px-4 py-2.5 sm:px-5">
            <button
              type="button"
              disabled={sceneNum <= 1}
              onClick={() => onGoScene(sceneNum - 1)}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-semibold text-slate-200 transition-colors hover:border-slate-500 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" />
              <span>Sebelumnya</span>
            </button>

            <span className="hidden text-xs text-slate-400 sm:inline">
              {canProceedScene
                ? 'Bagian ini siap dilanjutkan ke tahap berikutnya.'
                : 'Selesaikan interaksi pada tahap ini untuk membuka langkah selanjutnya.'}
            </span>

            {sceneNum < 12 ? (
              <button
                type="button"
                disabled={!canProceedScene}
                onClick={handleNext}
                className="inline-flex items-center gap-1 rounded-lg bg-teal-600 px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-teal-500 disabled:cursor-not-allowed disabled:opacity-45"
              >
                <span>Lanjutkan</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onGoScene(1)}
                className="inline-flex items-center gap-1 rounded-lg bg-slate-800 px-3.5 py-1.5 text-xs font-semibold text-amber-300 hover:bg-slate-700"
              >
                Kembali ke Scene 1
              </button>
            )}
          </div>
        </div>
      </div>
    </>
  );
};
