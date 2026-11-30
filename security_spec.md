# HISTORY QUEST — Security Specification (Phase 0 TDD)

## 1. Data Invariants
1. **Strict Ownership & PII Isolation**: `users/{userId}` stores PII (`email`) and private progression (`xp`, `level`, `unlockedBadges`). Only the authenticated owner (`request.auth.uid == userId`) can read or write their own profile. No cross-user reads or blanket `list` access is permitted.
2. **Master Gate Relational Sync**: Every subcollection document under `users/{userId}/gameSessions/{sessionId}` and `users/{userId}/studyNotes/{noteId}` requires verifying that the parent `users/{userId}` document exists (`exists(...)`) and belongs to `request.auth.uid`.
3. **Immutable Audit Trail**: `gameSessions/{sessionId}` records are append-only (`update` and `delete` denied) so users cannot retroactively alter historical scores.
4. **Temporal & Identity Integrity**: `uid` and `createdAt` are immutable after creation. All `createdAt` and `updatedAt` fields MUST equal `request.time`.
5. **Volumetric & Schema Guarding**: Every string has explicit `.size()` bounds, every array has strict `.size()` bounds plus element type checks, and every path ID satisfies `isValidId()`.
6. **Verified Writes**: All write operations require `request.auth.token.email_verified == true`.

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Unauthenticated Read** — Anonymous request to `GET /users/user123` -> `PERMISSION_DENIED`.
2. **Cross-User PII Read** — User A attempts `GET /users/userB` -> `PERMISSION_DENIED`.
3. **Blanket Collection Scrape** — User A attempts `LIST /users` -> `PERMISSION_DENIED`.
4. **Identity Spoofing on Create** — User A creates `/users/userA` with `{ uid: "userB" }` -> `PERMISSION_DENIED`.
5. **Shadow Ghost Field Injection** — User A updates `/users/userA` adding `{ isAdmin: true }` -> `PERMISSION_DENIED`.
6. **Unverified Email Write** — Authenticated user with `email_verified: false` writes `/users/userA` -> `PERMISSION_DENIED`.
7. **Timestamp Forgery** — User A creates `/users/userA/gameSessions/s1` with client backdated `createdAt` -> `PERMISSION_DENIED`.
8. **Score Tampering via Session Update** — User A attempts `UPDATE /users/userA/gameSessions/s1` to raise `score` -> `PERMISSION_DENIED`.
9. **Orphaned Subcollection Write** — User A creates `/users/userA/gameSessions/s1` when parent `/users/userA` does not exist -> `PERMISSION_DENIED`.
10. **ID Poisoning** — User A creates `/users/userA/studyNotes/bad$id!!with..invalid..chars` -> `PERMISSION_DENIED`.
11. **Value Poisoning (Oversized String)** — User A updates `displayName` with a 500-character string -> `PERMISSION_DENIED`.
12. **Array Bomb** — User A updates `interests` with 50 items or non-string element -> `PERMISSION_DENIED`.
