import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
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
  syncError: string | null;
  effectiveDifficulty: ConcreteDifficulty;
  activeTopic: string;
  activeWallpaper: string | null;
  setActiveExperience: (topicId: string, wallpaperId?: string | null) => void;
  loginWithEmail: (email: string, password: string) => Promise<void>;
  registerWithEmail: (email: string, password: string, displayName: string) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  logout: () => Promise<void>;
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

const TOPIC_STORAGE_KEY = 'hq_active_topic_v1';
const WALLPAPER_STORAGE_KEY = 'hq_active_wallpaper_v1';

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
  const [syncError, setSyncError] = useState<string | null>(null);
  const [activeTopic, setActiveTopic] = useState<string>(() => {
    try {
      return window.localStorage.getItem(TOPIC_STORAGE_KEY) || 'all';
    } catch {
      return 'all';
    }
  });
  const [activeWallpaper, setActiveWallpaper] = useState<string | null>(() => {
    try {
      return window.localStorage.getItem(WALLPAPER_STORAGE_KEY);
    } catch {
      return null;
    }
  });

  const setActiveExperience = useCallback(
    (topicId: string, wallpaperId?: string | null) => {
      const cleanTopic = topicId || 'all';
      setActiveTopic(cleanTopic);
      try {
        window.localStorage.setItem(TOPIC_STORAGE_KEY, cleanTopic);
      } catch {
        // Ignore storage restrictions
      }

      if (wallpaperId !== undefined) {
        setActiveWallpaper(wallpaperId);
        try {
          if (wallpaperId) {
            window.localStorage.setItem(WALLPAPER_STORAGE_KEY, wallpaperId);
          } else {
            window.localStorage.removeItem(WALLPAPER_STORAGE_KEY);
          }
        } catch {
          // Ignore storage restrictions
        }
      }

      if (cleanTopic !== 'all' && firebaseUser && profile) {
        const mergedInterests = [
          cleanTopic,
          ...profile.interests.filter((id) => id !== cleanTopic),
        ].slice(0, 10);
        if (profile.interests[0] !== cleanTopic) {
          void updateProfilePreferences(firebaseUser.uid, { interests: mergedInterests }).catch(() => {});
          setProfile((prev) => (prev ? { ...prev, interests: mergedInterests } : prev));
        }
      }
    },
    [firebaseUser, profile]
  );

  const initProfileForUser = useCallback(async (user: User, displayNameOverride?: string) => {
    setSyncError(null);
    let chosenTopic = 'all';
    try {
      chosenTopic = window.localStorage.getItem(TOPIC_STORAGE_KEY) || 'all';
    } catch {
      chosenTopic = 'all';
    }

    const mergeChosenFirst = (base: string[]) =>
      chosenTopic !== 'all'
        ? [chosenTopic, ...base.filter((id) => id !== chosenTopic)].slice(0, 10)
        : base;

    try {
      const existing = await fetchUserProfile(user.uid);
      if (!existing) {
        const created = await createInitialUserProfile(user, displayNameOverride);
        const nextInterests = mergeChosenFirst(created.interests);
        if (chosenTopic !== 'all') {
          await updateProfilePreferences(user.uid, { interests: nextInterests });
          setProfile({ ...created, interests: nextInterests });
        } else {
          setProfile(created);
        }
      } else {
        if (chosenTopic !== 'all' && existing.interests[0] !== chosenTopic) {
          const nextInterests = mergeChosenFirst(existing.interests);
          void updateProfilePreferences(user.uid, { interests: nextInterests }).catch(() => {});
          setProfile({ ...existing, interests: nextInterests });
        } else {
          setProfile(existing);
        }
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
        setLoading(false);
        return;
      }

      await initProfileForUser(user);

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
      await initProfileForUser(cred.user, cleanName);
    },
    [initProfileForUser]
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
      await updateProfilePreferences(firebaseUser.uid, patch);
      setProfile((prev) => (prev ? { ...prev, ...patch } : prev));
    },
    [firebaseUser]
  );

  const completeLesson = useCallback(
    async (lessonId: string) => {
      if (!firebaseUser || !profile) return { alreadyCompleted: false, xpAwarded: 0 };
      return markLessonCompletedInFirestore(firebaseUser.uid, profile, lessonId);
    },
    [firebaseUser, profile]
  );

  const recordGameResult = useCallback(
    async (input: SaveGameSessionInput) => {
      if (!firebaseUser || !profile) {
        return { newBadges: [], recommendedDifficulty: 'medium' as ConcreteDifficulty };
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
      await saveStudyNoteInFirestore(firebaseUser.uid, targetType, targetId, title, note);
    },
    [firebaseUser]
  );

  const deleteStudyNote = useCallback(
    async (noteId: string) => {
      if (!firebaseUser) return;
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
      syncError,
      effectiveDifficulty,
      activeTopic,
      activeWallpaper,
      setActiveExperience,
      loginWithEmail,
      registerWithEmail,
      loginWithGoogle,
      resetPassword,
      logout,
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
      syncError,
      effectiveDifficulty,
      activeTopic,
      activeWallpaper,
      setActiveExperience,
      loginWithEmail,
      registerWithEmail,
      loginWithGoogle,
      resetPassword,
      logout,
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
