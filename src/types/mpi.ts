export type EnvironmentId =
  | 'school_gate'
  | 'classroom'
  | 'canteen_park'
  | 'home_family'
  | 'challenge_arena'
  | 'reflection_garden';

export type CharacterMood = 'neutral' | 'happy' | 'thinking' | 'surprised' | 'proud';

export type CharacterPose = 'idle' | 'talk' | 'celebrate' | 'think' | 'walk';

export interface SceneStoryboard {
  sceneNumber: number;
  id: string;
  title: string;
  shortLabel: string;
  environment: EnvironmentId;
  learningObjective: string;
  environmentDesc: string;
  characters: string[];
  interactiveObjects: string[];
  narration: string;
  studentInteraction: string;
  systemResponse: string;
  transitionNote: string;
  cameraPreset: {
    position: [number, number, number];
    target: [number, number, number];
  };
}

export interface Interactive3DHotspot {
  id: string;
  sceneNumbers: number[];
  environment: EnvironmentId;
  title: string;
  subtitle: string;
  summary: string;
  detailPoints: string[];
  dalil?: {
    source: string;
    arabic: string;
    translation: string;
  };
}

export interface DilemmaOption {
  id: string;
  label: string;
  isRecommended: boolean;
  points: number;
  feedbackTitle: string;
  feedbackBody: string;
  moralReason: string;
  moodReaction: CharacterMood;
}

export interface DilemmaScenario {
  id: string;
  contextLabel: string;
  environment: EnvironmentId;
  situation: string;
  characterSpeech: string;
  options: DilemmaOption[];
}

export type BehaviorCategory = 'amanah' | 'jujur' | 'tidak_amanah' | 'tidak_jujur';

export interface DragDropItem {
  id: string;
  text: string;
  context: string;
  category: BehaviorCategory;
  explanation: string;
}

export interface QuizQuestion {
  id: string;
  aspect: 'Pemahaman Konsep' | 'Identifikasi Perilaku' | 'Dalil Naqli' | 'Analisis Situasi' | 'Penerapan Nyata';
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ReflectionPrompt {
  id: string;
  question: string;
  placeholder: string;
  suggestions: string[];
}

export interface BadgeDef {
  id: string;
  title: string;
  description: string;
  criteria: string;
}

export type StemDimension = 'S' | 'T' | 'E' | 'M';

export interface StemPillarInfo {
  code: StemDimension;
  name: string;
  paiLink: string;
  summary: string;
  realCase: string;
}

export interface EngineeringSimState {
  honestyQuality: number; // 0-100 (Kejujuran spesifikasi bahan)
  amanahBuild: number; // 0-100 (Amanah pengerjaan sesuai standar)
  auditAccuracy: number; // 0-100 (Tanggung jawab inspeksi)
  loadTestActive: boolean;
}

export interface StudentProgress {
  studentName: string;
  currentScene: number;
  completedScenes: number[];
  score: number;
  inspectedHotspots: string[];
  stemLabsDone: StemDimension[];
  dilemmaChoices: Record<string, string>;
  dragDropPlacements: Record<string, BehaviorCategory>;
  dragDropCompleted: boolean;
  quizAnswers: Record<string, number>;
  quizSubmitted: boolean;
  reflections: Record<string, string>;
  commitmentSigned: boolean;
  earnedBadges: string[];
  audioEnabled: boolean;
  voiceNarrationEnabled: boolean;
}
