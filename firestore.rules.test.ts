/**
 * HISTORY QUEST — Firestore Rules Security Test Specification
 * Verifies all 12 "Dirty Dozen" adversarial payloads are rejected (PERMISSION_DENIED).
 */
export interface SecurityTestCase {
  id: number;
  name: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  path: string;
  auth: { uid: string; email: string; email_verified: boolean } | null;
  payload?: Record<string, unknown>;
  expected: 'PERMISSION_DENIED' | 'ALLOWED';
}

export const dirtyDozenTests: SecurityTestCase[] = [
  {
    id: 1,
    name: 'Unauthenticated Read of User Profile',
    operation: 'get',
    path: '/users/userA',
    auth: null,
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 2,
    name: 'Cross-User PII Read',
    operation: 'get',
    path: '/users/userB',
    auth: { uid: 'userA', email: 'a@example.com', email_verified: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 3,
    name: 'Blanket Users Collection List Scrape',
    operation: 'list',
    path: '/users',
    auth: { uid: 'userA', email: 'a@example.com', email_verified: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 4,
    name: 'Identity Spoofing on Profile Create',
    operation: 'create',
    path: '/users/userA',
    auth: { uid: 'userA', email: 'a@example.com', email_verified: true },
    payload: { uid: 'userB', email: 'a@example.com', displayName: 'Spoofer' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 5,
    name: 'Shadow Ghost Field Injection (isAdmin)',
    operation: 'update',
    path: '/users/userA',
    auth: { uid: 'userA', email: 'a@example.com', email_verified: true },
    payload: { displayName: 'Legit', isAdmin: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 6,
    name: 'Cross-User Profile Write',
    operation: 'update',
    path: '/users/userB',
    auth: { uid: 'userA', email: 'a@example.com', email_verified: false },
    payload: { displayName: 'TamperUserB' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 7,
    name: 'Client Timestamp Forgery on Session Create',
    operation: 'create',
    path: '/users/userA/gameSessions/sess1',
    auth: { uid: 'userA', email: 'a@example.com', email_verified: true },
    payload: { uid: 'userA', mode: 'arena', createdAt: '2020-01-01T00:00:00Z' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 8,
    name: 'Score Tampering via Session Update',
    operation: 'update',
    path: '/users/userA/gameSessions/sess1',
    auth: { uid: 'userA', email: 'a@example.com', email_verified: true },
    payload: { score: 99999 },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 9,
    name: 'Orphaned GameSession Write Without Parent Profile',
    operation: 'create',
    path: '/users/ghostUser/gameSessions/sess1',
    auth: { uid: 'ghostUser', email: 'g@example.com', email_verified: true },
    payload: { uid: 'ghostUser', mode: 'arena', score: 100 },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 10,
    name: 'ID Poisoning on StudyNote Path',
    operation: 'create',
    path: '/users/userA/studyNotes/bad$id!!invalid',
    auth: { uid: 'userA', email: 'a@example.com', email_verified: true },
    payload: { uid: 'userA', targetType: 'lesson', targetId: 'vn-1', title: 'Test', note: '' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 11,
    name: 'Value Poisoning with Oversized DisplayName',
    operation: 'update',
    path: '/users/userA',
    auth: { uid: 'userA', email: 'a@example.com', email_verified: true },
    payload: { displayName: 'A'.repeat(250) },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 12,
    name: 'Array Bomb on Interests List',
    operation: 'update',
    path: '/users/userA',
    auth: { uid: 'userA', email: 'a@example.com', email_verified: true },
    payload: { interests: Array.from({ length: 50 }, (_, i) => `topic-${i}`) },
    expected: 'PERMISSION_DENIED',
  },
];
