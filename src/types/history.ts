export type AgeGroup = 'under-15' | '15-22' | '23-40' | '40+';
export type KnowledgeLevel = 'beginner' | 'intermediate' | 'advanced' | 'scholar';
export type ChallengeDifficulty = 'easy' | 'medium' | 'hard' | 'adaptive';
export type ConcreteDifficulty = 'easy' | 'medium' | 'hard';
export type GameModeId = 'arena' | 'timeline' | 'detective' | 'blitz60' | 'artifact';

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  avatarPreset: string;
  ageGroup: AgeGroup;
  knowledgeLevel: KnowledgeLevel;
  interests: string[];
  challengeDifficulty: ChallengeDifficulty;
  recommendedDifficulty: ConcreteDifficulty;
  onboardingCompleted: boolean;
  xp: number;
  level: number;
  totalGamesPlayed: number;
  totalCorrectAnswers: number;
  totalQuestionsAnswered: number;
  bestStreak: number;
  completedLessonIds: string[];
  unlockedBadges: string[];
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface GameSessionRecord {
  id: string;
  uid: string;
  mode: GameModeId;
  topicId: string;
  difficulty: ConcreteDifficulty;
  score: number;
  correctCount: number;
  totalQuestions: number;
  xpEarned: number;
  durationSeconds: number;
  lifelinesUsed: number;
  createdAtMs: number;
}

export interface StudyNoteRecord {
  id: string;
  uid: string;
  targetType: 'lesson' | 'question' | 'artifact';
  targetId: string;
  title: string;
  note: string;
  updatedAtMs: number;
}

export type MapId =
  | 'map-vn-dbp'
  | 'map-eg-nile'
  | 'map-rm-mediterranean'
  | 'map-cn-silkroad'
  | 'map-eu-discovery';

export interface HistoricalImageAsset {
  image_id: string;
  title: string;
  topicId: string;
  era: string;
  relatedEvent: string;
  caption: string;
  source: string;
  attribution: string;
  license: string;
  alt: string;
  kind: 'museum_plate' | 'historical_art' | 'interactive_map' | 'scenic_backdrop' | 'login_backdrop';
  url?: string;
  mapId?: MapId;
  cropBottom?: boolean;
  isReconstruction?: boolean;
}

export interface HistoricalCategory {
  id: string;
  name: string;
  subtitle: string;
  eraRange: string;
  region: string;
  centuryTag: string;
  civilization: string;
  coverImageId: string;
  backdropImageId: string;
  shortDescription: string;
}

export interface LessonSection {
  heading: string;
  body: string;
  imageId: string;
  keyTakeaway: string;
}

export interface HistoricalLesson {
  id: string;
  categoryId: string;
  title: string;
  countryOrRegion: string;
  civilization: string;
  period: string;
  century: string;
  difficulty: ConcreteDifficulty;
  estimatedMinutes: number;
  heroImageId: string;
  backdropImageId: string;
  introduction: string;
  context: string;
  sections: LessonSection[];
  keyFigures: { name: string; role: string; years: string }[];
  milestones: { year: string; event: string }[];
  outcomes: string;
  significance: string;
  historiographicalNote?: string;
  references: { title: string; authorOrOrg: string; year?: string }[];
}

export interface DeepDiveAnalysis {
  whyCorrect: string;
  wrongOptionsContrast: string;
  causalChain: {
    cause: string;
    decisionOrTurningPoint: string;
    longTermImpact: string;
  };
  historiographicalDebate?: string;
  sources: string[];
  followUpSuggestions: string[];
}

export interface QuizQuestion {
  id: string;
  categoryId: string;
  lessonId?: string;
  difficulty: ConcreteDifficulty;
  eventTitle: string;
  era: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  imageId: string;
  backdropImageId: string;
  relatedImageId?: string;
  lifelines: {
    documentClue: string;
    chronologyGeoHint: string;
  };
  shortExplanation: string;
  deepDive: DeepDiveAnalysis;
}

export interface TimelineEventItem {
  id: string;
  title: string;
  year: number;
  yearDisplay: string;
  era: string;
  region: string;
  categoryId: string;
  summary: string;
  significance: string;
  imageId: string;
  source: string;
}

export interface DetectiveCase {
  id: string;
  categoryId: string;
  difficulty: ConcreteDifficulty;
  codename: string;
  imageId: string;
  backdropImageId: string;
  clues: [string, string, string];
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  solutionTitle: string;
  deepDive: DeepDiveAnalysis;
}

export interface ArtifactCase {
  id: string;
  categoryId: string;
  difficulty: ConcreteDifficulty;
  accessionNumber: string;
  artifactName: string;
  imageId: string;
  backdropImageId: string;
  visualClues: string;
  materialAndDimensions: string;
  originOptions: [string, string, string, string];
  correctOriginIndex: number;
  eraOptions: [string, string, string, string];
  correctEraIndex: number;
  purposeOptions: [string, string, string, string];
  correctPurposeIndex: number;
  curatorBrief: string;
  deepDive: DeepDiveAnalysis;
}

export interface BadgeDefinition {
  id: string;
  name: string;
  description: string;
  requirementText: string;
  tier: 'bronze' | 'silver' | 'gold' | 'imperial';
}
