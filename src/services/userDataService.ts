import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  type Timestamp,
  type Unsubscribe,
} from 'firebase/firestore';
import type { User } from 'firebase/auth';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import type {
  AgeGroup,
  ChallengeDifficulty,
  ConcreteDifficulty,
  GameModeId,
  GameSessionRecord,
  KnowledgeLevel,
  StudyNoteRecord,
  UserProfile,
} from '../types/history';

export function computeLevelFromXp(xp: number): number {
  return Math.min(100, Math.max(1, Math.floor(xp / 300) + 1));
}

export function computeRecommendedDifficulty(
  correct: number,
  total: number,
  current: ConcreteDifficulty
): ConcreteDifficulty {
  if (total < 3) return current;
  const accuracy = correct / total;
  if (accuracy >= 0.8) return 'hard';
  if (accuracy >= 0.5) return 'medium';
  return 'easy';
}

function sanitizeId(raw: string): string {
  const cleaned = raw.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 120);
  return cleaned.length > 0 ? cleaned : `id_${Date.now()}`;
}

function clampString(val: string, maxLen: number, fallback = ''): string {
  const trimmed = val.trim();
  if (!trimmed) return fallback;
  return trimmed.slice(0, maxLen);
}

function computeBadges(params: {
  currentBadges: string[];
  totalGamesPlayed: number;
  completedLessonsCount: number;
  bestStreak: number;
  xp: number;
  mode?: GameModeId;
  accuracy?: number;
}): string[] {
  const set = new Set<string>(params.currentBadges.slice(0, 50));
  if (params.totalGamesPlayed >= 1) set.add('first-expedition');
  if (params.completedLessonsCount >= 3) set.add('archival-reader');
  if (params.bestStreak >= 5) set.add('sharp-historian');
  if (params.mode === 'artifact') set.add('artifact-curator');
  if (params.mode === 'timeline' && (params.accuracy ?? 0) >= 0.75) {
    set.add('chronicle-master');
  }
  if (params.xp >= 1500) set.add('grand-archivist');
  return Array.from(set).slice(0, 50);
}

export async function fetchUserProfile(uid: string): Promise<UserProfile | null> {
  const path = `users/${uid}`;
  try {
    const snap = await getDoc(doc(db, 'users', uid));
    if (!snap.exists()) return null;
    return snap.data() as UserProfile;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function createInitialUserProfile(
  firebaseUser: User,
  displayNameOverride?: string
): Promise<UserProfile> {
  const uid = firebaseUser.uid;
  const path = `users/${uid}`;
  const displayName = clampString(
    displayNameOverride || firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'Nhà Thám Hiểm',
    80,
    'Nhà Thám Hiểm'
  );
  const email = clampString(firebaseUser.email || `${uid}@historyquest.local`, 200);

  const payload = {
    uid,
    email,
    displayName,
    avatarPreset: 'dongson',
    ageGroup: '15-22' as AgeGroup,
    knowledgeLevel: 'intermediate' as KnowledgeLevel,
    interests: ['vietnam', 'egypt', 'inventions'],
    challengeDifficulty: 'adaptive' as ChallengeDifficulty,
    recommendedDifficulty: 'medium' as ConcreteDifficulty,
    onboardingCompleted: false,
    xp: 0,
    level: 1,
    totalGamesPlayed: 0,
    totalCorrectAnswers: 0,
    totalQuestionsAnswered: 0,
    bestStreak: 0,
    completedLessonIds: [] as string[],
    unlockedBadges: [] as string[],
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'users', uid), payload);
    return {
      ...payload,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateProfilePreferences(
  uid: string,
  patch: {
    displayName?: string;
    avatarPreset?: string;
    ageGroup?: AgeGroup;
    knowledgeLevel?: KnowledgeLevel;
    interests?: string[];
    challengeDifficulty?: ChallengeDifficulty;
    onboardingCompleted?: boolean;
  }
): Promise<void> {
  const path = `users/${uid}`;
  const updatePayload: Record<string, unknown> = {
    updatedAt: serverTimestamp(),
  };
  if (patch.displayName !== undefined) {
    updatePayload.displayName = clampString(patch.displayName, 80, 'Nhà Thám Hiểm');
  }
  if (patch.avatarPreset !== undefined) {
    updatePayload.avatarPreset = clampString(patch.avatarPreset, 40, 'dongson');
  }
  if (patch.ageGroup !== undefined) updatePayload.ageGroup = patch.ageGroup;
  if (patch.knowledgeLevel !== undefined) updatePayload.knowledgeLevel = patch.knowledgeLevel;
  if (patch.interests !== undefined) {
    updatePayload.interests = patch.interests
      .map((s) => clampString(s, 64))
      .filter(Boolean)
      .slice(0, 12);
  }
  if (patch.challengeDifficulty !== undefined) {
    updatePayload.challengeDifficulty = patch.challengeDifficulty;
  }
  if (patch.onboardingCompleted !== undefined) {
    updatePayload.onboardingCompleted = patch.onboardingCompleted;
  }

  try {
    await updateDoc(doc(db, 'users', uid), updatePayload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function markLessonCompletedInFirestore(
  uid: string,
  currentProfile: UserProfile,
  lessonId: string
): Promise<{ alreadyCompleted: boolean; xpAwarded: number }> {
  if (currentProfile.completedLessonIds.includes(lessonId)) {
    return { alreadyCompleted: true, xpAwarded: 0 };
  }

  const nextCompleted = [...currentProfile.completedLessonIds, clampString(lessonId, 64)].slice(0, 100);
  const xpAwarded = 120;
  const nextXp = Math.min(10000000, currentProfile.xp + xpAwarded);
  const nextLevel = computeLevelFromXp(nextXp);
  const nextBadges = computeBadges({
    currentBadges: currentProfile.unlockedBadges,
    totalGamesPlayed: currentProfile.totalGamesPlayed,
    completedLessonsCount: nextCompleted.length,
    bestStreak: currentProfile.bestStreak,
    xp: nextXp,
  });

  const path = `users/${uid}`;
  try {
    await updateDoc(doc(db, 'users', uid), {
      completedLessonIds: nextCompleted,
      xp: nextXp,
      level: nextLevel,
      unlockedBadges: nextBadges,
      updatedAt: serverTimestamp(),
    });
    return { alreadyCompleted: false, xpAwarded };
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export interface SaveGameSessionInput {
  mode: GameModeId;
  topicId: string;
  difficulty: ConcreteDifficulty;
  score: number;
  correctCount: number;
  totalQuestions: number;
  xpEarned: number;
  durationSeconds: number;
  lifelinesUsed: number;
  maxStreak: number;
}

export async function saveGameSessionInFirestore(
  uid: string,
  currentProfile: UserProfile,
  input: SaveGameSessionInput
): Promise<{ newBadges: string[]; recommendedDifficulty: ConcreteDifficulty }> {
  const safeTotal = Math.max(1, Math.min(500, Math.round(input.totalQuestions)));
  const safeCorrect = Math.max(0, Math.min(safeTotal, Math.round(input.correctCount)));
  const safeScore = Math.max(0, Math.min(100000, Math.round(input.score)));
  const safeXpEarned = Math.max(0, Math.min(2500, Math.round(input.xpEarned)));
  const safeDuration = Math.max(0, Math.min(7200, Math.round(input.durationSeconds)));
  const safeLifelines = Math.max(0, Math.min(20, Math.round(input.lifelinesUsed)));
  const safeTopic = clampString(input.topicId, 64, 'all');

  const sessionId = sanitizeId(`sess_${input.mode}_${Date.now()}`);
  const sessionPath = `users/${uid}/gameSessions/${sessionId}`;

  try {
    await setDoc(doc(db, 'users', uid, 'gameSessions', sessionId), {
      uid,
      mode: input.mode,
      topicId: safeTopic,
      difficulty: input.difficulty,
      score: safeScore,
      correctCount: safeCorrect,
      totalQuestions: safeTotal,
      xpEarned: safeXpEarned,
      durationSeconds: safeDuration,
      lifelinesUsed: safeLifelines,
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, sessionPath);
  }

  const nextXp = Math.min(10000000, currentProfile.xp + safeXpEarned);
  const nextLevel = computeLevelFromXp(nextXp);
  const nextGames = Math.min(100000, currentProfile.totalGamesPlayed + 1);
  const nextCorrect = Math.min(1000000, currentProfile.totalCorrectAnswers + safeCorrect);
  const nextAnswered = Math.min(1000000, currentProfile.totalQuestionsAnswered + safeTotal);
  const nextBestStreak = Math.min(10000, Math.max(currentProfile.bestStreak, Math.round(input.maxStreak)));
  const nextRecommended = computeRecommendedDifficulty(
    nextCorrect,
    nextAnswered,
    currentProfile.recommendedDifficulty
  );
  const nextBadges = computeBadges({
    currentBadges: currentProfile.unlockedBadges,
    totalGamesPlayed: nextGames,
    completedLessonsCount: currentProfile.completedLessonIds.length,
    bestStreak: nextBestStreak,
    xp: nextXp,
    mode: input.mode,
    accuracy: safeCorrect / safeTotal,
  });

  const newlyUnlocked = nextBadges.filter((b) => !currentProfile.unlockedBadges.includes(b));
  const userPath = `users/${uid}`;

  try {
    await updateDoc(doc(db, 'users', uid), {
      xp: nextXp,
      level: nextLevel,
      totalGamesPlayed: nextGames,
      totalCorrectAnswers: nextCorrect,
      totalQuestionsAnswered: nextAnswered,
      bestStreak: nextBestStreak,
      recommendedDifficulty: nextRecommended,
      unlockedBadges: nextBadges,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, userPath);
  }

  return { newBadges: newlyUnlocked, recommendedDifficulty: nextRecommended };
}

export async function saveStudyNoteInFirestore(
  uid: string,
  targetType: 'lesson' | 'question' | 'artifact',
  targetId: string,
  title: string,
  note: string
): Promise<void> {
  const noteId = sanitizeId(`${targetType}_${targetId}`);
  const path = `users/${uid}/studyNotes/${noteId}`;
  const ref = doc(db, 'users', uid, 'studyNotes', noteId);
  const safeTitle = clampString(title, 160, 'Ghi chú lịch sử');
  const safeNote = clampString(note, 1000, '');
  const safeTargetId = clampString(targetId, 80, 'unknown');

  try {
    const existingSnap = await getDoc(ref);
    if (existingSnap.exists()) {
      await updateDoc(ref, {
        title: safeTitle,
        note: safeNote,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(ref, {
        uid,
        targetType,
        targetId: safeTargetId,
        title: safeTitle,
        note: safeNote,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteStudyNoteInFirestore(uid: string, noteId: string): Promise<void> {
  const path = `users/${uid}/studyNotes/${noteId}`;
  try {
    await deleteDoc(doc(db, 'users', uid, 'studyNotes', noteId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export function subscribeUserProfile(
  uid: string,
  onData: (profile: UserProfile | null) => void,
  onError?: (err: Error) => void
): Unsubscribe {
  const path = `users/${uid}`;
  return onSnapshot(
    doc(db, 'users', uid),
    (snap) => {
      onData(snap.exists() ? (snap.data() as UserProfile) : null);
    },
    (error) => {
      if (onError) onError(error);
      else handleFirestoreError(error, OperationType.GET, path);
    }
  );
}

export function subscribeUserGameSessions(
  uid: string,
  onData: (sessions: GameSessionRecord[]) => void,
  onError?: (err: Error) => void
): Unsubscribe {
  const path = `users/${uid}/gameSessions`;
  const q = query(
    collection(db, 'users', uid, 'gameSessions'),
    where('uid', '==', uid),
    orderBy('createdAt', 'desc'),
    limit(30)
  );
  return onSnapshot(
    q,
    (snap) => {
      const items: GameSessionRecord[] = snap.docs.map((d) => {
        const raw = d.data();
        const ts = raw.createdAt as Timestamp | undefined;
        return {
          id: d.id,
          uid: String(raw.uid ?? uid),
          mode: raw.mode as GameModeId,
          topicId: String(raw.topicId ?? 'all'),
          difficulty: (raw.difficulty as ConcreteDifficulty) ?? 'medium',
          score: Number(raw.score ?? 0),
          correctCount: Number(raw.correctCount ?? 0),
          totalQuestions: Number(raw.totalQuestions ?? 1),
          xpEarned: Number(raw.xpEarned ?? 0),
          durationSeconds: Number(raw.durationSeconds ?? 0),
          lifelinesUsed: Number(raw.lifelinesUsed ?? 0),
          createdAtMs: ts && typeof ts.toMillis === 'function' ? ts.toMillis() : Date.now(),
        };
      });
      onData(items);
    },
    (error) => {
      if (onError) onError(error);
      else handleFirestoreError(error, OperationType.LIST, path);
    }
  );
}

export function subscribeUserStudyNotes(
  uid: string,
  onData: (notes: StudyNoteRecord[]) => void,
  onError?: (err: Error) => void
): Unsubscribe {
  const path = `users/${uid}/studyNotes`;
  const q = query(
    collection(db, 'users', uid, 'studyNotes'),
    where('uid', '==', uid),
    orderBy('updatedAt', 'desc'),
    limit(50)
  );
  return onSnapshot(
    q,
    (snap) => {
      const items: StudyNoteRecord[] = snap.docs.map((d) => {
        const raw = d.data();
        const ts = raw.updatedAt as Timestamp | undefined;
        return {
          id: d.id,
          uid: String(raw.uid ?? uid),
          targetType: raw.targetType as 'lesson' | 'question' | 'artifact',
          targetId: String(raw.targetId ?? ''),
          title: String(raw.title ?? ''),
          note: String(raw.note ?? ''),
          updatedAtMs: ts && typeof ts.toMillis === 'function' ? ts.toMillis() : Date.now(),
        };
      });
      onData(items);
    },
    (error) => {
      if (onError) onError(error);
      else handleFirestoreError(error, OperationType.LIST, path);
    }
  );
}
