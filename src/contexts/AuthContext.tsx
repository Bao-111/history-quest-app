import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  type User,
} from 'firebase/auth';
import { auth, googleProvider } from '../lib/firebase';
import {
  createInitialUserProfile,
  deleteStudyNoteInFirestore,
  fetchUserProfile,
  markLessonCompletedInFirestore,
  saveGameSessionInFirestore,
  saveStudyNoteInFirestore,
  subscribeUserGameSessions,
  subscribeUserProfile,
  subscribeUserStudyNotes,
  updateProfilePreferences,
  type SaveGameSessionInput,
} from '../services/userDataService';
import type {
  AgeGroup,
  ChallengeDifficulty,
  ConcreteDifficulty,
  GameSessionRecord,
  KnowledgeLevel,
  StudyNoteRecord,
  UserProfile,
} from '../types/history';

interface AuthContextValue {
  firebaseUser: User | null;
  profile: UserProfile | null;
  sessions: GameSessionRecord[];
  notes: StudyNoteRecord[];
  loading: boolean;
  emailVerified: boolean;
  syncError: string | null;
  effectiveDifficulty: ConcreteDifficulty;
  loginWithEmail: (email: string, password: string) => Promise<void>;
  registerWithEmail: (email: string, password: string, displayName: string) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  logout: () => Promise<void>;
  resendVerificationEmail: () => Promise<void>;
  refreshVerificationStatus: () => Promise<boolean>;
  updatePreferences: (patch: {
    displayName?: string;
    avatarPreset?: string;
    ageGroup?: AgeGroup;
    knowledgeLevel?: KnowledgeLevel;
    interests?: string[];
    challengeDifficulty?: ChallengeDifficulty;
    onboardingCompleted?: boolean;
  }) => Promise<void>;
  completeLesson: (lessonId: string) => Promise<{ alreadyCompleted: boolean; xpAwarded: number }>;
  recordGameResult: (
    input: SaveGameSessionInput
  ) => Promise<{ newBadges: string[]; recommendedDifficulty: ConcreteDifficulty }>;
  saveStudyNote: (
    targetType: 'lesson' | 'question' | 'artifact',
    targetId: string,
    title: string,
    note: string
  ) => Promise<void>;
  deleteStudyNote: (noteId: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function mapFirebaseAuthError(error: unknown): string {
  const code = (error as { code?: string })?.code ?? '';
  switch (code) {
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'Email hoặc mật khẩu chưa chính xác. Vui lòng kiểm tra lại.';
    case 'auth/email-already-in-use':
      return 'Địa chỉ email này đã được đăng ký. Vui lòng đăng nhập hoặc dùng chức năng Quên mật khẩu.';
    case 'auth/weak-password':
      return 'Mật khẩu quá yếu. Vui lòng dùng ít nhất 6 ký tự kết hợp chữ và số.';
    case 'auth/invalid-email':
      return 'Định dạng địa chỉ email không hợp lệ.';
    case 'auth/too-many-requests':
      return 'Bạn đã thử quá nhiều lần liên tiếp. Vui lòng chờ một lát rồi thử lại.';
    case 'auth/popup-closed-by-user':
      return 'Cửa sổ đăng nhập Google đã được đóng trước khi hoàn tất.';
    case 'auth/popup-blocked':
      return 'Trình duyệt đang chặn cửa sổ bật lên (popup). Vui lòng cho phép popup cho trang này rồi thử lại.';
    case 'auth/operation-not-allowed':
      return 'Phương thức Email/Mật khẩu chưa được bật trong Firebase Console (Authentication → Sign-in method → Email/Password). Bạn có thể bật tại Firebase Console hoặc nhấn "Đăng nhập bằng Google" ngay bên dưới để vào ngay.';
    default:
      return error instanceof Error ? error.message : 'Đã xảy ra lỗi xác thực. Vui lòng thử lại.';
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [sessions, setSessions] = useState<GameSessionRecord[]>([]);
  const [notes, setNotes] = useState<StudyNoteRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [emailVerified, setEmailVerified] = useState(false);
  const [syncError, setSyncError] = useState<string | null>(null);

  const initProfileForUser = useCallback(async (user: User, displayNameOverride?: string) => {
    setSyncError(null);
    if (!user.emailVerified) {
      // Unverified email/password user: cannot write to Firestore under hardened email_verified rule yet.
      setProfile({
        uid: user.uid,
        email: user.email || '',
        displayName: displayNameOverride || user.displayName || user.email?.split('@')[0] || 'Nhà Thám Hiểm',
        avatarPreset: 'dongson',
        ageGroup: '15-22',
        knowledgeLevel: 'intermediate',
        interests: ['vietnam', 'egypt', 'inventions'],
        challengeDifficulty: 'adaptive',
        recommendedDifficulty: 'medium',
        onboardingCompleted: false,
        xp: 0,
        level: 1,
        totalGamesPlayed: 0,
        totalCorrectAnswers: 0,
        totalQuestionsAnswered: 0,
        bestStreak: 0,
        completedLessonIds: [],
        unlockedBadges: [],
      });
      return;
    }

    try {
      const existing = await fetchUserProfile(user.uid);
      if (!existing) {
        const created = await createInitialUserProfile(user, displayNameOverride);
        setProfile(created);
      } else {
        setProfile(existing);
      }
    } catch (err) {
      setSyncError(
        err instanceof Error ? err.message : 'Không thể đồng bộ hồ sơ từ Cloud Firestore.'
      );
    }
  }, []);

  useEffect(() => {
    let unsubProfile: (() => void) | null = null;
    let unsubSessions: (() => void) | null = null;
    let unsubNotes: (() => void) | null = null;

    const cleanupListeners = () => {
      if (unsubProfile) unsubProfile();
      if (unsubSessions) unsubSessions();
      if (unsubNotes) unsubNotes();
      unsubProfile = null;
      unsubSessions = null;
      unsubNotes = null;
    };

    const unsubAuth = onAuthStateChanged(auth, async (user) => {
      cleanupListeners();
      setFirebaseUser(user);
      setSyncError(null);

      if (!user) {
        setProfile(null);
        setSessions([]);
        setNotes([]);
        setEmailVerified(false);
        setLoading(false);
        return;
      }

      setEmailVerified(Boolean(user.emailVerified));
      await initProfileForUser(user);

      if (user.emailVerified) {
        unsubProfile = subscribeUserProfile(
          user.uid,
          (nextProfile) => {
            if (nextProfile) setProfile(nextProfile);
          },
          (err) => setSyncError(err.message)
        );
        unsubSessions = subscribeUserGameSessions(
          user.uid,
          (items) => setSessions(items),
          (err) => setSyncError(err.message)
        );
        unsubNotes = subscribeUserStudyNotes(
          user.uid,
          (items) => setNotes(items),
          (err) => setSyncError(err.message)
        );
      }
      setLoading(false);
    });

    return () => {
      cleanupListeners();
      unsubAuth();
    };
  }, [initProfileForUser]);

  const loginWithEmail = useCallback(async (email: string, password: string) => {
    await signInWithEmailAndPassword(auth, email.trim(), password);
  }, []);

  const registerWithEmail = useCallback(
    async (email: string, password: string, displayName: string) => {
      const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
      const cleanName = displayName.trim().slice(0, 80);
      if (cleanName) {
        await updateProfile(cred.user, { displayName: cleanName });
      }
      try {
        await sendEmailVerification(cred.user);
      } catch {
        // Non-blocking if verification email hits rate limit
      }
    },
    []
  );

  const loginWithGoogle = useCallback(async () => {
    await signInWithPopup(auth, googleProvider);
  }, []);

  const resetPassword = useCallback(async (email: string) => {
    await sendPasswordResetEmail(auth, email.trim());
  }, []);

  const logout = useCallback(async () => {
    await signOut(auth);
  }, []);

  const resendVerificationEmail = useCallback(async () => {
    if (!auth.currentUser) return;
    await sendEmailVerification(auth.currentUser);
  }, []);

  const refreshVerificationStatus = useCallback(async () => {
    if (!auth.currentUser) return false;
    await auth.currentUser.reload();
    const verified = Boolean(auth.currentUser.emailVerified);
    setEmailVerified(verified);
    if (verified) {
      await initProfileForUser(auth.currentUser);
    }
    return verified;
  }, [initProfileForUser]);

  const updatePreferences = useCallback(
    async (patch: {
      displayName?: string;
      avatarPreset?: string;
      ageGroup?: AgeGroup;
      knowledgeLevel?: KnowledgeLevel;
      interests?: string[];
      challengeDifficulty?: ChallengeDifficulty;
      onboardingCompleted?: boolean;
    }) => {
      if (!firebaseUser) return;
      if (!firebaseUser.emailVerified) {
        setProfile((prev) => (prev ? { ...prev, ...patch } : prev));
        return;
      }
      await updateProfilePreferences(firebaseUser.uid, patch);
      setProfile((prev) => (prev ? { ...prev, ...patch } : prev));
    },
    [firebaseUser]
  );

  const completeLesson = useCallback(
    async (lessonId: string) => {
      if (!firebaseUser || !profile) return { alreadyCompleted: false, xpAwarded: 0 };
      if (!firebaseUser.emailVerified) {
        if (profile.completedLessonIds.includes(lessonId)) {
          return { alreadyCompleted: true, xpAwarded: 0 };
        }
        setProfile((prev) =>
          prev
            ? {
                ...prev,
                completedLessonIds: [...prev.completedLessonIds, lessonId],
                xp: prev.xp + 120,
              }
            : prev
        );
        return { alreadyCompleted: false, xpAwarded: 120 };
      }
      return markLessonCompletedInFirestore(firebaseUser.uid, profile, lessonId);
    },
    [firebaseUser, profile]
  );

  const recordGameResult = useCallback(
    async (input: SaveGameSessionInput) => {
      if (!firebaseUser || !profile) {
        return { newBadges: [], recommendedDifficulty: 'medium' as ConcreteDifficulty };
      }
      if (!firebaseUser.emailVerified) {
        setProfile((prev) =>
          prev
            ? {
                ...prev,
                xp: prev.xp + input.xpEarned,
                totalGamesPlayed: prev.totalGamesPlayed + 1,
                totalCorrectAnswers: prev.totalCorrectAnswers + input.correctCount,
                totalQuestionsAnswered: prev.totalQuestionsAnswered + input.totalQuestions,
                bestStreak: Math.max(prev.bestStreak, input.maxStreak),
              }
            : prev
        );
        return { newBadges: [], recommendedDifficulty: profile.recommendedDifficulty };
      }
      return saveGameSessionInFirestore(firebaseUser.uid, profile, input);
    },
    [firebaseUser, profile]
  );

  const saveStudyNote = useCallback(
    async (
      targetType: 'lesson' | 'question' | 'artifact',
      targetId: string,
      title: string,
      note: string
    ) => {
      if (!firebaseUser) return;
      if (!firebaseUser.emailVerified) {
        throw new Error('Vui lòng xác minh email (hoặc đăng nhập bằng Google) để lưu ghi chú lên Cloud Firestore.');
      }
      await saveStudyNoteInFirestore(firebaseUser.uid, targetType, targetId, title, note);
    },
    [firebaseUser]
  );

  const deleteStudyNote = useCallback(
    async (noteId: string) => {
      if (!firebaseUser || !firebaseUser.emailVerified) return;
      await deleteStudyNoteInFirestore(firebaseUser.uid, noteId);
    },
    [firebaseUser]
  );

  const effectiveDifficulty: ConcreteDifficulty = useMemo(() => {
    if (!profile) return 'medium';
    if (profile.challengeDifficulty === 'adaptive') {
      return profile.recommendedDifficulty;
    }
    return profile.challengeDifficulty;
  }, [profile]);

  const value = useMemo<AuthContextValue>(
    () => ({
      firebaseUser,
      profile,
      sessions,
      notes,
      loading,
      emailVerified,
      syncError,
      effectiveDifficulty,
      loginWithEmail,
      registerWithEmail,
      loginWithGoogle,
      resetPassword,
      logout,
      resendVerificationEmail,
      refreshVerificationStatus,
      updatePreferences,
      completeLesson,
      recordGameResult,
      saveStudyNote,
      deleteStudyNote,
    }),
    [
      firebaseUser,
      profile,
      sessions,
      notes,
      loading,
      emailVerified,
      syncError,
      effectiveDifficulty,
      loginWithEmail,
      registerWithEmail,
      loginWithGoogle,
      resetPassword,
      logout,
      resendVerificationEmail,
      refreshVerificationStatus,
      updatePreferences,
      completeLesson,
      recordGameResult,
      saveStudyNote,
      deleteStudyNote,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
