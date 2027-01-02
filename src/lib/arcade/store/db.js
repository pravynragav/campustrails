import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { createClient } from 'redis';

const DEFAULT_STATE = () => ({
  players: [],
  attempts: [],
  leaderboardEntries: [],
  campusRunRecords: [],
  submissions: [],
  reports: [],
  feedback: [],
  packQuestionIds: {},
});

const REMOTE_KEY = 'ct_brainrot_arcade_db_v1';

let sharedRedisClient = null;
let sharedRedisUrl = null;

async function getRedisClient(url) {
  if (sharedRedisClient && sharedRedisUrl === url && sharedRedisClient.isReady) {
    return sharedRedisClient;
  }
  if (sharedRedisClient) {
    try {
      await sharedRedisClient.disconnect();
    } catch {
      // Ignore stale disconnect errors
    }
    sharedRedisClient = null;
    sharedRedisUrl = null;
  }
  const client = createClient({
    url,
    socket: {
      connectTimeout: 5000,
      reconnectStrategy: false,
    },
  });
  client.on('error', (err) => {
    console.error('[arcade-redis] error:', err?.message || err);
    if (sharedRedisClient === client) {
      sharedRedisClient = null;
      sharedRedisUrl = null;
    }
  });
  await Promise.race([
    client.connect(),
    new Promise((_, reject) =>
      setTimeout(() => reject(new Error('Redis connect timeout')), 5500)
    ),
  ]);
  sharedRedisClient = client;
  sharedRedisUrl = url;
  return client;
}

export class JsonStore {
  constructor(filePath = null, remoteConfig = null) {
    this.filePath = filePath;
    this.state = DEFAULT_STATE();
    this.dirty = false;
    this.remoteConfig = remoteConfig || JsonStore.detectRemoteFromEnv();
    if (this.filePath) {
      this.#load();
    }
  }

  static detectRemoteFromEnv() {
    if (process.env.REDIS_URL) {
      return { type: 'redis-url', url: process.env.REDIS_URL };
    }

    const kvUrl = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
    const kvToken = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
    if (kvUrl && kvToken) {
      return { type: 'kv', url: kvUrl.replace(/\/+$/, ''), token: kvToken };
    }

    const binId = process.env.JSONBIN_BIN_ID;
    const binKey = process.env.JSONBIN_API_KEY;
    if (binId && binKey) {
      return { type: 'jsonbin', binId, apiKey: binKey };
    }

    return null;
  }

  #load() {
    try {
      if (fs.existsSync(this.filePath)) {
        const raw = fs.readFileSync(this.filePath, 'utf8');
        const parsed = JSON.parse(raw);
        this.state = {
          ...DEFAULT_STATE(),
          ...parsed,
        };
      } else {
        this.#persist();
      }
    } catch {
      this.state = DEFAULT_STATE();
    }
  }

  #persist() {
    this.dirty = true;
    if (!this.filePath) return;
    try {
      const dir = path.dirname(this.filePath);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      const tmpPath = `${this.filePath}.tmp`;
      fs.writeFileSync(tmpPath, JSON.stringify(this.state, null, 2), 'utf8');
      fs.renameSync(tmpPath, this.filePath);
    } catch {
      // Read-only filesystem in serverless; remote flush() handles persistence
    }
  }

  async init() {
    if (!this.remoteConfig) return;
    try {
      if (this.remoteConfig.type === 'redis-url') {
        const client = await getRedisClient(this.remoteConfig.url);
        const raw = await client.get(REMOTE_KEY);
        if (typeof raw === 'string' && raw.trim()) {
          const parsed = JSON.parse(raw);
          this.state = { ...DEFAULT_STATE(), ...parsed };
        }
      } else if (this.remoteConfig.type === 'kv') {
        const res = await fetch(`${this.remoteConfig.url}/get/${REMOTE_KEY}`, {
          headers: { Authorization: `Bearer ${this.remoteConfig.token}` },
        });
        if (!res.ok) return;
        const payload = await res.json();
        if (typeof payload?.result === 'string' && payload.result.trim()) {
          const parsed = JSON.parse(payload.result);
          this.state = { ...DEFAULT_STATE(), ...parsed };
        }
      } else if (this.remoteConfig.type === 'jsonbin') {
        const res = await fetch(
          `https://api.jsonbin.io/v3/b/${this.remoteConfig.binId}/latest`,
          {
            headers: { 'X-Master-Key': this.remoteConfig.apiKey },
          }
        );
        if (!res.ok) return;
        const payload = await res.json();
        if (payload?.record && typeof payload.record === 'object') {
          this.state = { ...DEFAULT_STATE(), ...payload.record };
        }
      }
    } catch (err) {
      console.error('[arcade-redis] init failed:', err?.message || err);
      // Keep current in-memory state on transient remote read errors
    }
    this.dirty = false;
  }

  async flush() {
    if (!this.dirty || !this.remoteConfig) return;
    this.dirty = false;
    try {
      if (this.remoteConfig.type === 'redis-url') {
        const client = await getRedisClient(this.remoteConfig.url);
        await client.set(REMOTE_KEY, JSON.stringify(this.state));
      } else if (this.remoteConfig.type === 'kv') {
        await fetch(this.remoteConfig.url, {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${this.remoteConfig.token}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(['SET', REMOTE_KEY, JSON.stringify(this.state)]),
        });
      } else if (this.remoteConfig.type === 'jsonbin') {
        await fetch(`https://api.jsonbin.io/v3/b/${this.remoteConfig.binId}`, {
          method: 'PUT',
          headers: {
            'X-Master-Key': this.remoteConfig.apiKey,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(this.state),
        });
      }
    } catch (err) {
      console.error('[arcade-redis] flush failed:', err?.message || err);
      // Non-fatal in case of transient remote error
    }
  }

  findPlayerByNickname(nickname, excludePlayerId = null) {
    const normalized = String(nickname || '').trim().toLowerCase();
    return (
      this.state.players.find(
        (p) =>
          p.id !== excludePlayerId &&
          p.nickname.trim().toLowerCase() === normalized
      ) || null
    );
  }

  upsertGuestPlayer({ id, playerToken, nickname, avatarId, branch, publicDisplayOptIn }) {
    const cleanBranch = typeof branch === 'string' && branch.trim() ? branch.trim().toUpperCase() : 'CSE';
    if (id && playerToken) {
      const existing = this.state.players.find(
        (p) => p.id === id && p.playerToken === playerToken
      );
      if (existing) {
        existing.nickname = nickname;
        existing.avatarId = avatarId;
        existing.branch = cleanBranch;
        existing.publicDisplayOptIn = Boolean(publicDisplayOptIn);
        existing.updatedAt = new Date().toISOString();
        this.#persist();
        return { player: existing };
      }
    }

    const player = {
      id: crypto.randomUUID(),
      playerToken: crypto.randomBytes(24).toString('hex'),
      nickname,
      avatarId,
      branch: cleanBranch,
      publicDisplayOptIn: Boolean(publicDisplayOptIn),
      status: 'active',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    this.state.players.push(player);
    this.#persist();
    return { player };
  }

  getPlayerById(playerId) {
    return this.state.players.find((p) => p.id === playerId) || null;
  }

  getCompletedPackIds(player) {
    if (!player) return [];
    const targetNick = player.nickname.trim().toLowerCase();
    const matchingPlayerIds = new Set(
      this.state.players
        .filter((p) => p.id === player.id || p.nickname.trim().toLowerCase() === targetNick)
        .map((p) => p.id)
    );

    const completed = new Set();
    for (const att of this.state.attempts) {
      if (att.status === 'completed' && matchingPlayerIds.has(att.playerId)) {
        completed.add(att.packId);
      }
    }
    return Array.from(completed);
  }

  hasCompletedPack(player, packId) {
    return this.getCompletedPackIds(player).includes(packId);
  }

  createAttempt(attempt) {
    this.state.attempts.push(attempt);
    this.#persist();
    return attempt;
  }

  getAttemptById(attemptId) {
    return this.state.attempts.find((a) => a.id === attemptId) || null;
  }

  saveAttempt(updatedAttempt) {
    const idx = this.state.attempts.findIndex((a) => a.id === updatedAttempt.id);
    if (idx !== -1) {
      this.state.attempts[idx] = updatedAttempt;
      this.#persist();
    }
    return updatedAttempt;
  }

  addLeaderboardEntry(entry) {
    this.state.leaderboardEntries.push(entry);
    this.#persist();
    return entry;
  }

  resetLeaderboard(packId = 'all') {
    const before = this.state.leaderboardEntries.length;
    if (!packId || packId === 'all') {
      this.state.leaderboardEntries = [];
      const runBefore = this.state.campusRunRecords.length;
      this.state.campusRunRecords = [];
      this.#persist();
      return before + runBefore;
    } else if (packId === 'campus-run') {
      const runBefore = this.state.campusRunRecords.length;
      this.state.campusRunRecords = [];
      this.#persist();
      return runBefore;
    } else {
      this.state.leaderboardEntries = this.state.leaderboardEntries.filter(
        (e) => e.packId !== packId
      );
    }
    this.#persist();
    return before - this.state.leaderboardEntries.length;
  }

  addCampusRunRecord(record) {
    this.state.campusRunRecords.push(record);
    // Keep ghostFrames only on the top 12 fastest runs per route to keep Redis/JSON fast
    const withGhosts = this.state.campusRunRecords
      .filter((r) => r.routeId === record.routeId && Array.isArray(r.ghostFrames) && r.ghostFrames.length > 0)
      .sort((a, b) => a.elapsedMs - b.elapsedMs);
    if (withGhosts.length > 12) {
      const keepIds = new Set(withGhosts.slice(0, 12).map((r) => r.id));
      for (const r of this.state.campusRunRecords) {
        if (r.routeId === record.routeId && r.ghostFrames && !keepIds.has(r.id)) {
          delete r.ghostFrames;
        }
      }
    }
    this.#persist();
    return record;
  }

  getCampusRunRecordById(recordId) {
    return (this.state.campusRunRecords || []).find((r) => r.id === recordId) || null;
  }

  addSubmission(submission) {
    this.state.submissions.push(submission);
    this.#persist();
    return submission;
  }

  listSubmissions() {
    return [...this.state.submissions].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  updateSubmissionStatus(id, moderationStatus, reviewerNote = '') {
    const item = this.state.submissions.find((s) => s.id === id);
    if (!item) return null;
    item.moderationStatus = moderationStatus;
    item.reviewerNote = reviewerNote;
    item.reviewedAt = new Date().toISOString();
    this.#persist();
    return item;
  }

  deleteSubmission(id) {
    const idx = this.state.submissions.findIndex((s) => s.id === id);
    if (idx === -1) return false;
    this.state.submissions.splice(idx, 1);
    this.#persist();
    return true;
  }

  addReport(report) {
    this.state.reports.push(report);
    const matchingReports = this.state.reports.filter(
      (r) => r.targetPlayerId === report.targetPlayerId
    );
    const uniqueReporters = new Set(matchingReports.map((r) => r.reporterFingerprint));
    if (uniqueReporters.size >= 3) {
      const player = this.getPlayerById(report.targetPlayerId);
      if (player) {
        player.status = 'hidden';
      }
    }
    this.#persist();
    return report;
  }

  hidePlayer(playerId) {
    const player = this.getPlayerById(playerId);
    if (!player) return null;
    player.status = 'hidden';
    this.#persist();
    return player;
  }

  addFeedback(item) {
    this.state.feedback.push(item);
    this.#persist();
    return item;
  }

  listFeedback() {
    return [...this.state.feedback].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  getPackQuestionIds(packId) {
    const ids = this.state.packQuestionIds?.[packId];
    return Array.isArray(ids) && ids.length > 0 ? ids : null;
  }

  setPackQuestionIds(packId, questionIds) {
    if (!this.state.packQuestionIds || typeof this.state.packQuestionIds !== 'object') {
      this.state.packQuestionIds = {};
    }
    if (!Array.isArray(questionIds) || questionIds.length === 0) {
      delete this.state.packQuestionIds[packId];
      this.#persist();
      return null;
    }
    this.state.packQuestionIds[packId] = [...questionIds];
    this.#persist();
    return this.state.packQuestionIds[packId];
  }
}
