import React from 'react';
import { BookOpen, Camera, HelpCircle, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { SCENE_STORYBOARD } from '../data/curriculumData';

interface TopBarProps {
  currentScene: number;
  completedScenes: number[];
  score: number;
  audioEnabled: boolean;
  onToggleAudio: () => void;
  onOpenStoryboard: (tab: 'storyboard' | 'guide' | 'map') => void;
  onResetCamera: () => void;
  onRequestReset: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  currentScene,
  completedScenes,
  score,
  audioEnabled,
  onToggleAudio,
  onOpenStoryboard,
  onResetCamera,
  onRequestReset,
}) => {
  const activeMeta = SCENE_STORYBOARD[currentScene - 1] ?? SCENE_STORYBOARD[0];
  const progressPct = Math.round((completedScenes.length / SCENE_STORYBOARD.length) * 100);

  return (
    <header className="fixed inset-x-0 top-0 z-30 border-b border-slate-800 bg-slate-950/92 text-slate-100">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6">
        {/* Zone 1: Single-line Brand wordmark */}
        <div className="flex items-center gap-3 shrink-0">
          <span className="font-display text-base font-bold tracking-tight text-white whitespace-nowrap sm:text-lg">
            Misi : Amanah dan Jujur
          </span>
        </div>

        {/* Zone 2: Concise single-line navigation links */}
        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-300 md:flex">
          <button
            type="button"
            onClick={() => onOpenStoryboard('map')}
            className="whitespace-nowrap shrink-0 transition-colors hover:text-amber-300 focus-visible:outline-2 focus-visible:outline-amber-400"
          >
            Peta Scene ({currentScene}/12)
          </button>
          <button
            type="button"
            onClick={() => onOpenStoryboard('storyboard')}
            className="whitespace-nowrap shrink-0 transition-colors hover:text-amber-300 focus-visible:outline-2 focus-visible:outline-amber-400"
          >
            Desain & Storyboard
          </button>
          <button
            type="button"
            onClick={() => onOpenStoryboard('guide')}
            className="whitespace-nowrap shrink-0 transition-colors hover:text-amber-300 focus-visible:outline-2 focus-visible:outline-amber-400"
          >
            Panduan
          </button>
          <span className="text-xs text-slate-400 whitespace-nowrap shrink-0">
            {activeMeta.shortLabel} · Progres {progressPct}%
          </span>
        </nav>

        {/* Zone 3: Score & functional controls */}
        <div className="flex items-center gap-2 shrink-0 sm:gap-3">
          <div className="text-right text-xs text-slate-300 whitespace-nowrap shrink-0">
            <span className="text-slate-400">Poin </span>
            <span className="font-mono font-semibold text-amber-300 tabular-nums">{score}</span>
          </div>

          <button
            type="button"
            onClick={() => onOpenStoryboard('map')}
            title="Peta Scene & Storyboard"
            aria-label="Buka Peta Scene"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-slate-900 text-slate-200 transition-colors hover:border-teal-500 hover:text-white md:hidden"
          >
            <BookOpen className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => onOpenStoryboard('guide')}
            title="Panduan Penggunaan"
            aria-label="Panduan Penggunaan"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-slate-900 text-slate-200 transition-colors hover:border-teal-500 hover:text-white md:hidden"
          >
            <HelpCircle className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={onResetCamera}
            title="Kembalikan Sudut Kamera 3D"
            aria-label="Kembalikan Sudut Kamera 3D"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-slate-900 text-slate-200 transition-colors hover:border-teal-500 hover:text-white"
          >
            <Camera className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={onToggleAudio}
            title={audioEnabled ? 'Matikan Efek Suara' : 'Aktifkan Efek Suara'}
            aria-label={audioEnabled ? 'Matikan Efek Suara' : 'Aktifkan Efek Suara'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-slate-900 text-slate-200 transition-colors hover:border-teal-500 hover:text-white"
          >
            {audioEnabled ? <Volume2 className="h-4 w-4 text-teal-400" /> : <VolumeX className="h-4 w-4 text-slate-400" />}
          </button>

          <button
            type="button"
            onClick={onRequestReset}
            title="Ulangi Pembelajaran dari Awal"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-teal-600 px-3 text-xs font-semibold text-white transition-colors hover:bg-teal-500 whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Ulangi</span>
          </button>
        </div>
      </div>

      {/* Thin top progress line */}
      <div className="h-1 w-full bg-slate-800">
        <div
          className="h-full bg-amber-400 transition-transform duration-300 origin-left"
          style={{ transform: `scaleX(${Math.max(0.04, currentScene / SCENE_STORYBOARD.length)})` }}
        />
      </div>
    </header>
  );
};
