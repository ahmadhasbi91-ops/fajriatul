import { useCallback, useEffect, useMemo, useState } from 'react';
import { ThreeViewport } from './components/ThreeViewport';
import { TopBar } from './components/TopBar';
import { StoryboardModal } from './components/StoryboardModal';
import { SceneContentPanel } from './components/SceneContentPanel';
import { HOTSPOTS_3D, QUIZ_QUESTIONS, SCENE_STORYBOARD } from './data/curriculumData';
import {
  BehaviorCategory,
  CharacterMood,
  CharacterPose,
  EngineeringSimState,
  Interactive3DHotspot,
  StemDimension,
  StudentProgress,
} from './types/mpi';
import { soundEngine } from './utils/audio';

const STORAGE_KEY = 'mpi_integritas_pai8_v1';

const createInitialProgress = (): StudentProgress => ({
  studentName: '',
  currentScene: 1,
  completedScenes: [],
  score: 0,
  inspectedHotspots: [],
  stemLabsDone: [],
  dilemmaChoices: {},
  dragDropPlacements: {},
  dragDropCompleted: false,
  quizAnswers: {},
  quizSubmitted: false,
  reflections: {},
  commitmentSigned: false,
  earnedBadges: [],
  audioEnabled: true,
  voiceNarrationEnabled: true,
});

export default function App() {
  const [progress, setProgress] = useState<StudentProgress>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        return { ...createInitialProgress(), ...JSON.parse(raw) };
      }
    } catch {
      // Ignore invalid localStorage
    }
    return createInitialProgress();
  });

  const [isLoading, setIsLoading] = useState(true);
  const [isPanelCollapsed, setIsPanelCollapsed] = useState(false);
  const [storyboardTab, setStoryboardTab] = useState<'storyboard' | 'guide' | 'map' | null>(null);
  const [activeHotspot, setActiveHotspot] = useState<Interactive3DHotspot | null>(null);
  const [resetCameraTrigger, setResetCameraTrigger] = useState(0);
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);

  const [heroMood, setHeroMood] = useState<CharacterMood>('happy');
  const [heroPose, setHeroPose] = useState<CharacterPose>('idle');
  const [engineeringSim, setEngineeringSim] = useState<EngineeringSimState>({
    honestyQuality: 85,
    amanahBuild: 85,
    auditAccuracy: 85,
    loadTestActive: false,
  });

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 420);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    soundEngine.enabled = progress.audioEnabled;
    soundEngine.narrationEnabled = progress.voiceNarrationEnabled && progress.audioEnabled;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota issues
    }
  }, [progress]);

  // Keyboard shortcut H to toggle Zen 3D view
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;
      if (e.key === 'h' || e.key === 'H') {
        setIsPanelCollapsed((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const currentSceneMeta = SCENE_STORYBOARD[progress.currentScene - 1] ?? SCENE_STORYBOARD[0];

  const quizCorrectCount = useMemo(
    () =>
      QUIZ_QUESTIONS.reduce((acc, q) => {
        return progress.quizAnswers[q.id] === q.correctIndex ? acc + 1 : acc;
      }, 0),
    [progress.quizAnswers],
  );

  const triggerReaction = useCallback((mood: CharacterMood, pose: CharacterPose, durationMs = 2200) => {
    setHeroMood(mood);
    setHeroPose(pose);
    window.setTimeout(() => {
      setHeroPose('idle');
      setHeroMood('happy');
    }, durationMs);
  }, []);

  const handleGoScene = useCallback((sceneNum: number) => {
    soundEngine.stopSpeech();
    soundEngine.playClick();
    setActiveHotspot(null);
    setIsPanelCollapsed(false);
    setProgress((prev) => ({
      ...prev,
      currentScene: Math.max(1, Math.min(12, sceneNum)),
    }));
    if (sceneNum === 12) {
      setHeroMood('proud');
      setHeroPose('celebrate');
    } else if (sceneNum === 3 || sceneNum === 8) {
      setHeroMood('thinking');
      setHeroPose('think');
    } else {
      setHeroMood('happy');
      setHeroPose('talk');
      window.setTimeout(() => setHeroPose('idle'), 1400);
    }
  }, []);

  const handleCompleteScene = useCallback((sceneNum: number, bonusPoints = 0) => {
    setProgress((prev) => {
      const alreadyDone = prev.completedScenes.includes(sceneNum);
      return {
        ...prev,
        completedScenes: alreadyDone ? prev.completedScenes : [...prev.completedScenes, sceneNum],
        score: alreadyDone ? prev.score : prev.score + 10 + bonusPoints,
      };
    });
  }, []);

  const handleSelectHotspot = useCallback(
    (hotspotId: string) => {
      const found = HOTSPOTS_3D.find((h) => h.id === hotspotId);
      if (!found) return;
      soundEngine.playDiscover();
      setActiveHotspot(found);
      triggerReaction('happy', 'talk', 1800);

      setProgress((prev) => {
        const isNew = !prev.inspectedHotspots.includes(hotspotId);
        const nextInspected = isNew ? [...prev.inspectedHotspots, hotspotId] : prev.inspectedHotspots;
        const conceptIds = [
          'timbangan_integritas',
          'cermin_konsistensi',
          'kompas_moral',
          'kotak_titipan',
          'mushaf_amanah',
          'kotak_kejujuran',
          'prasasti_jujur',
        ];
        const unlockedConceptBadge =
          conceptIds.every((id) => nextInspected.includes(id)) && !prev.earnedBadges.includes('penjelajah_konsep');

        return {
          ...prev,
          inspectedHotspots: nextInspected,
          score: isNew ? prev.score + 15 : prev.score,
          earnedBadges: unlockedConceptBadge
            ? [...prev.earnedBadges, 'penjelajah_konsep']
            : prev.earnedBadges,
        };
      });
    },
    [triggerReaction],
  );

  const handleDilemmaChoose = useCallback(
    (scenarioId: string, optionId: string, points: number, mood: CharacterMood, pose: CharacterPose) => {
      if (pose === 'celebrate') soundEngine.playSuccess();
      else soundEngine.playReflective();

      triggerReaction(mood, pose, 2400);

      setProgress((prev) => {
        const alreadyAnswered = Boolean(prev.dilemmaChoices[scenarioId]);
        const nextChoices = { ...prev.dilemmaChoices, [scenarioId]: optionId };
        const allDone = Object.keys(nextChoices).length >= 4;
        const nextBadges =
          allDone && !prev.earnedBadges.includes('pengambil_keputusan')
            ? [...prev.earnedBadges, 'pengambil_keputusan']
            : prev.earnedBadges;

        return {
          ...prev,
          dilemmaChoices: nextChoices,
          score: alreadyAnswered ? prev.score : prev.score + points,
          earnedBadges: nextBadges,
        };
      });
    },
    [triggerReaction],
  );

  const handleDragDropPlace = useCallback((itemId: string, category: BehaviorCategory) => {
    soundEngine.playClick();
    setProgress((prev) => ({
      ...prev,
      dragDropPlacements: { ...prev.dragDropPlacements, [itemId]: category },
    }));
  }, []);

  const handleDragDropComplete = useCallback(
    (bonusPoints: number) => {
      soundEngine.playSuccess();
      triggerReaction('proud', 'celebrate', 2400);
      setProgress((prev) => {
        const nextBadges = !prev.earnedBadges.includes('penjaga_amanah')
          ? [...prev.earnedBadges, 'penjaga_amanah']
          : prev.earnedBadges;
        return {
          ...prev,
          dragDropCompleted: true,
          score: prev.dragDropCompleted ? prev.score : prev.score + bonusPoints,
          earnedBadges: nextBadges,
        };
      });
    },
    [triggerReaction],
  );

  const handleDragDropReset = useCallback(() => {
    soundEngine.playClick();
    setProgress((prev) => ({
      ...prev,
      dragDropPlacements: {},
      dragDropCompleted: false,
    }));
  }, []);

  const handleQuizAnswer = useCallback((questionId: string, optionIdx: number) => {
    soundEngine.playClick();
    setProgress((prev) => ({
      ...prev,
      quizAnswers: { ...prev.quizAnswers, [questionId]: optionIdx },
    }));
  }, []);

  const handleQuizSubmit = useCallback(
    (correctCount: number) => {
      if (correctCount >= 6) {
        soundEngine.playFanfare();
        triggerReaction('proud', 'celebrate', 2800);
      } else {
        soundEngine.playDiscover();
        triggerReaction('thinking', 'talk', 2200);
      }
      setProgress((prev) => ({
        ...prev,
        quizSubmitted: true,
        score: prev.quizSubmitted ? prev.score : prev.score + correctCount * 15,
      }));
    },
    [triggerReaction],
  );

  const handleQuizRetry = useCallback(() => {
    soundEngine.playClick();
    setProgress((prev) => ({
      ...prev,
      quizAnswers: {},
      quizSubmitted: false,
    }));
  }, []);

  const handleReflectionChange = useCallback((promptId: string, text: string) => {
    setProgress((prev) => ({
      ...prev,
      reflections: { ...prev.reflections, [promptId]: text },
    }));
  }, []);

  const handleSignCommitment = useCallback(() => {
    soundEngine.playFanfare();
    setHeroMood('proud');
    setHeroPose('celebrate');
    setProgress((prev) => {
      const nextBadges = !prev.earnedBadges.includes('pribadi_berintegritas')
        ? [...prev.earnedBadges, 'pribadi_berintegritas']
        : prev.earnedBadges;
      return {
        ...prev,
        commitmentSigned: true,
        completedScenes: prev.completedScenes.includes(12) ? prev.completedScenes : [...prev.completedScenes, 12],
        score: prev.commitmentSigned ? prev.score : prev.score + 30,
        earnedBadges: nextBadges,
      };
    });
  }, []);

  const handleResetAll = useCallback(() => {
    soundEngine.stopSpeech();
    soundEngine.playClick();
    const fresh = createInitialProgress();
    setProgress(fresh);
    setActiveHotspot(null);
    setConfirmResetOpen(false);
    setHeroMood('happy');
    setHeroPose('idle');
    setResetCameraTrigger((n) => n + 1);
  }, []);

  const handleSpeakNarration = useCallback((text: string) => {
    soundEngine.speak(text);
  }, []);

  const handleUpdateEngineeringSim = useCallback(
    (patch: Partial<EngineeringSimState>) => {
      setEngineeringSim((prev) => {
        const next = { ...prev, ...patch };
        if (patch.loadTestActive !== undefined) {
          const avg = (next.honestyQuality + next.amanahBuild + next.auditAccuracy) / 3;
          if (patch.loadTestActive) {
            if (avg >= 80) {
              soundEngine.playSuccess();
              triggerReaction('proud', 'celebrate', 2200);
            } else {
              soundEngine.playReflective();
              triggerReaction('thinking', 'think', 2200);
            }
          }
        }
        return next;
      });
    },
    [triggerReaction],
  );

  const handleCompleteStemLab = useCallback(
    (dim: StemDimension, points: number) => {
      soundEngine.playSuccess();
      triggerReaction('proud', 'celebrate', 1800);
      setProgress((prev) => {
        const already = prev.stemLabsDone.includes(dim);
        return {
          ...prev,
          stemLabsDone: already ? prev.stemLabsDone : [...prev.stemLabsDone, dim],
          score: already ? prev.score : prev.score + points,
        };
      });
    },
    [triggerReaction],
  );

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-slate-950">
      {/* 3D Virtual World Canvas */}
      <ThreeViewport
        environment={currentSceneMeta.environment}
        cameraPreset={currentSceneMeta.cameraPreset}
        heroMood={heroMood}
        heroPose={heroPose}
        showMentor={currentSceneMeta.characters.some((c) => c.includes('Pak Arif'))}
        showClassmate={currentSceneMeta.characters.some((c) => c.includes('Dito'))}
        inspectedHotspots={progress.inspectedHotspots}
        quizCorrectCount={quizCorrectCount}
        engineeringSim={engineeringSim}
        isCelebration={progress.currentScene === 12 || progress.commitmentSigned}
        onSelectHotspot={handleSelectHotspot}
        resetCameraTrigger={resetCameraTrigger}
      />

      {/* Top Navigation & Score Bar */}
      <TopBar
        currentScene={progress.currentScene}
        completedScenes={progress.completedScenes}
        score={progress.score}
        audioEnabled={progress.audioEnabled}
        onToggleAudio={() => {
          soundEngine.stopSpeech();
          setProgress((prev) => ({ ...prev, audioEnabled: !prev.audioEnabled }));
        }}
        onOpenStoryboard={(tab) => setStoryboardTab(tab)}
        onResetCamera={() => setResetCameraTrigger((n) => n + 1)}
        onRequestReset={() => setConfirmResetOpen(true)}
      />

      {/* Collapsible Educational Activity Dock */}
      <SceneContentPanel
        progress={progress}
        activeHotspot={activeHotspot}
        engineeringSim={engineeringSim}
        isCollapsed={isPanelCollapsed}
        onToggleCollapse={() => setIsPanelCollapsed((prev) => !prev)}
        onSetName={(studentName) => setProgress((prev) => ({ ...prev, studentName }))}
        onGoScene={handleGoScene}
        onCompleteScene={handleCompleteScene}
        onSelectHotspot={handleSelectHotspot}
        onCloseHotspot={() => setActiveHotspot(null)}
        onUpdateEngineeringSim={handleUpdateEngineeringSim}
        onCompleteStemLab={handleCompleteStemLab}
        onDilemmaChoose={handleDilemmaChoose}
        onDragDropPlace={handleDragDropPlace}
        onDragDropComplete={handleDragDropComplete}
        onDragDropReset={handleDragDropReset}
        onQuizAnswer={handleQuizAnswer}
        onQuizSubmit={handleQuizSubmit}
        onQuizRetry={handleQuizRetry}
        onReflectionChange={handleReflectionChange}
        onSignCommitment={handleSignCommitment}
        onSpeakNarration={handleSpeakNarration}
        onResetAll={() => setConfirmResetOpen(true)}
      />

      {/* Storyboard / Scene Map / Guide Modal */}
      {storyboardTab && (
        <StoryboardModal
          initialTab={storyboardTab}
          currentScene={progress.currentScene}
          completedScenes={progress.completedScenes}
          onSelectScene={handleGoScene}
          onClose={() => setStoryboardTab(null)}
        />
      )}

      {/* Custom Reset Confirmation Modal (avoids window.confirm) */}
      {confirmResetOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4">
          <div className="w-full max-w-md rounded-2xl border border-slate-700 bg-slate-900 p-5 text-slate-100 shadow-2xl">
            <h2 className="font-display text-lg font-bold text-white">Ulangi Pembelajaran dari Awal?</h2>
            <p className="mt-2 text-sm text-slate-300">
              Seluruh progres scene, poin integritas, jawaban kuis, dan catatan refleksi pada sesi ini akan diatur
              ulang.
            </p>
            <div className="mt-5 flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setConfirmResetOpen(false)}
                className="rounded-lg border border-slate-700 bg-slate-800 px-4 py-2 text-xs font-semibold text-slate-200 hover:text-white"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleResetAll}
                className="rounded-lg bg-rose-600 px-4 py-2 text-xs font-semibold text-white hover:bg-rose-500"
              >
                Ya, Ulangi Misi
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Smooth Initial Loading Screen */}
      {isLoading && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-950 text-white">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-700 border-t-amber-400" />
          <h2 className="mt-4 font-display text-xl font-bold text-white">Menyiapkan Dunia 3D Misi Integritas</h2>
          <p className="mt-1 text-xs text-slate-400">
            PAI & Budi Pekerti Kelas VIII SMP · Amanah dalam Tindakan, Jujur dalam Perkataan
          </p>
        </div>
      )}
    </div>
  );
}
