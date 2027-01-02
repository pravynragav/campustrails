import crypto from "node:crypto";
import os from "node:os";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import {
  ARCHETYPES,
  CAMPUS_BRANCHES,
  PRESET_AVATARS,
  QUESTION_BANK,
  QUESTION_GROUPS,
  QUESTION_MAP,
  getPublicPackSummary,
  getResolvedPacks,
  resolvePack,
  sanitizePackForClient,
} from "@/lib/arcade/data/quizData.js";
import {
  validateNickname,
  validateSubmissionPayload,
} from "@/lib/arcade/services/moderation.js";
import {
  buildLeaderboardRows,
  computeAnswerSpeedBonus,
  evaluateAttempt,
} from "@/lib/arcade/services/scoring.js";
import { JsonStore } from "@/lib/arcade/store/db.js";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

interface PlayerRecord {
  id: string;
  playerToken: string;
  nickname: string;
  avatarId: string;
  branch?: string;
  publicDisplayOptIn: boolean;
  status: string;
}

interface LockedAnswerRecord {
  questionId: string;
  optionId: string;
  speedBonus: number;
  answeredAt: string;
}

interface AttemptRecord {
  id: string;
  attemptToken: string;
  playerId: string;
  packId: string;
  packVersion: number;
  gameMode: string;
  questionOrder: string[];
  lockedAnswers: LockedAnswerRecord[];
  submittedAnswers: Array<{ questionId: string; optionId: string }>;
  scoreBreakdown: unknown;
  archetypeId: string | null;
  startedAt: string;
  lastStepAt: string;
  completedAt: string | null;
  status: string;
  cachedResult?: unknown;
}

interface GhostFrameItem {
  t: number;
  x: number;
  z: number;
  h: number;
}

interface CampusRecord {
  id: string;
  playerId: string;
  routeId: string;
  branch?: string;
  errandMode?: string;
  metricLabel?: string;
  vehicleId: string;
  elapsedMs: number;
  score: number;
  collectedCount: number;
  ghostFrames?: GhostFrameItem[];
  achievedAt: string;
}

interface QuestionItem {
  id: string;
  group?: string;
  tag: string;
  prompt: string;
  correctOptionId?: string;
  options: Array<{ id: string; label: string; feedback: string }>;
}

interface ResolvedPack {
  id: string;
  title: string;
  version: number;
  mode: string;
  scored: boolean;
  active: boolean;
  defaultQuestionIds: string[];
  questions: QuestionItem[];
}

const FALLBACK_TMP_DB = path.join(os.tmpdir(), "ct-brainrot-arcade-db.json");

function getStore() {
  const remote = JsonStore.detectRemoteFromEnv();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return new (JsonStore as any)(remote ? undefined : FALLBACK_TMP_DB, remote);
}

function getAdminSecret() {
  const pw = process.env.ADMIN_PASSWORD || "ctbrainrot27";
  return {
    password: pw,
    secret: crypto.createHash("sha256").update(`ct-admin:${pw}`).digest("hex"),
  };
}

function constantTimeEquals(a: string, b: string) {
  const bufA = Buffer.from(String(a || ""), "utf8");
  const bufB = Buffer.from(String(b || ""), "utf8");
  if (bufA.length !== bufB.length || bufA.length === 0) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function signAdminToken(secret: string) {
  const exp = Date.now() + 12 * 60 * 60 * 1000;
  const payload = String(exp);
  const sig = crypto.createHmac("sha256", secret).update(payload).digest("hex");
  return `${payload}.${sig}`;
}

function verifyAdminToken(token: string | null, secret: string) {
  if (!token || !token.includes(".")) return false;
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return false;
  const exp = Number(payload);
  if (!Number.isFinite(exp) || Date.now() > exp) return false;
  const expected = crypto.createHmac("sha256", secret).update(payload).digest("hex");
  return constantTimeEquals(sig, expected);
}

function shuffleIds(ids: string[]) {
  const arr = [...ids];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

async function parseBody(req: NextRequest): Promise<Record<string, unknown>> {
  try {
    const data = await req.json();
    return data && typeof data === "object" ? (data as Record<string, unknown>) : {};
  } catch {
    return {};
  }
}

const avatarIds = new Set(PRESET_AVATARS.map((a) => a.id));
const branchIds = new Set(CAMPUS_BRANCHES.map((b: { id: string }) => b.id));

type RouteContext = { params: Promise<{ slug?: string[] }> };

export async function GET(req: NextRequest, context: RouteContext) {
  const { slug = [] } = await context.params;
  const store = getStore();
  const { secret } = getAdminSecret();
  const url = new URL(req.url);

  if (slug.length === 1 && slug[0] === "health") {
    return NextResponse.json({
      ok: true,
      service: "ct-brainrot-arcade",
      remoteStore: store.remoteConfig ? store.remoteConfig.type : "local-tmp",
      timestamp: new Date().toISOString(),
    });
  }

  if (slug.length === 1 && slug[0] === "meta") {
    return NextResponse.json({
      avatars: PRESET_AVATARS,
      branches: CAMPUS_BRANCHES,
      archetypes: Object.values(ARCHETYPES),
      disclaimer:
        "CT Brainrot Arcade is a student-created entertainment experience for Campus Trails. It is unofficial and intended for light-hearted fun. Game scenarios are fictionalised; they are not statements of college policy or representations of any individual.",
    });
  }

  await store.init();

  if (slug.length === 1 && slug[0] === "quiz-packs") {
    const playerId = url.searchParams.get("playerId") || "";
    const player = playerId ? (store.getPlayerById(playerId) as PlayerRecord | null) : null;
    const completedPackIds = player ? store.getCompletedPackIds(player) : [];
    const resolvedPacks = getResolvedPacks(store) as ResolvedPack[];
    return NextResponse.json({
      packs: resolvedPacks.map(getPublicPackSummary),
      completedPackIds,
    });
  }

  if (slug.length === 2 && slug[0] === "quiz-packs") {
    const pack = resolvePack(slug[1], store) as ResolvedPack | null;
    if (!pack || !pack.active) {
      return NextResponse.json({ error: "Quiz pack not found." }, { status: 404 });
    }
    return NextResponse.json({ pack: sanitizePackForClient(pack) });
  }

  if (slug.length === 1 && slug[0] === "leaderboard") {
    const rawPeriod = url.searchParams.get("period") || "weekly";
    const period = ["daily", "weekly", "all-time"].includes(rawPeriod)
      ? rawPeriod
      : "weekly";
    const packId = url.searchParams.get("packId") || "all";

    const rows = buildLeaderboardRows({
      entries: store.state.leaderboardEntries,
      players: store.state.players,
      packs: getResolvedPacks(store),
      period,
      packId,
    });

    const resetLabels: Record<string, string> = {
      daily: "Resets daily at 00:00 local time",
      weekly: "Resets every Monday at 00:00 local time",
      "all-time": "Highest verified scored rounds (Vibe Check excluded)",
    };

    return NextResponse.json({
      period,
      packId,
      resetLabel: resetLabels[period],
      entries: rows,
    });
  }

  if (slug.length === 2 && slug[0] === "campus-run" && slug[1] === "leaderboard") {
    const routeId = url.searchParams.get("routeId") || "attendance-gate-cse";
    const branchParam = url.searchParams.get("branch");
    const branchFilter =
      branchParam && branchParam !== "all" ? branchParam.toUpperCase() : null;
    const players = store.state.players as PlayerRecord[];
    const records = (store.state.campusRunRecords || []) as CampusRecord[];
    const playerMap = new Map<string, PlayerRecord>(players.map((p) => [p.id, p]));
    const bestByPlayer = new Map<string, CampusRecord>();

    for (const rec of records) {
      if (rec.routeId !== routeId) continue;
      const p = playerMap.get(rec.playerId);
      if (!p || p.status === "hidden" || !p.publicDisplayOptIn) continue;
      const recBranch = (rec.branch || p.branch || "CSE").toUpperCase();
      if (branchFilter && recBranch !== branchFilter) continue;

      const existing = bestByPlayer.get(rec.playerId);
      if (
        !existing ||
        rec.elapsedMs < existing.elapsedMs ||
        (rec.elapsedMs === existing.elapsedMs && rec.score > existing.score)
      ) {
        bestByPlayer.set(rec.playerId, { ...rec, branch: recBranch });
      }
    }

    const sorted = Array.from(bestByPlayer.values()).sort((a, b) => {
      if (a.elapsedMs !== b.elapsedMs) return a.elapsedMs - b.elapsedMs;
      return b.score - a.score;
    });

    let prevMs: number | null = null;
    let prevRank = 0;
    const entries = sorted.slice(0, 30).map((rec, idx) => {
      const rank = prevMs === rec.elapsedMs ? prevRank : idx + 1;
      prevMs = rec.elapsedMs;
      prevRank = rank;
      const p = playerMap.get(rec.playerId);
      return {
        rank,
        recordId: rec.id,
        playerId: rec.playerId,
        nickname: p?.nickname || "Guest",
        avatarId: p?.avatarId || "chill-capybara",
        branch: rec.branch || p?.branch || "CSE",
        vehicleId: rec.vehicleId,
        elapsedMs: rec.elapsedMs,
        score: rec.score,
        collectedCount: rec.collectedCount,
        metricLabel: rec.metricLabel || "",
        hasGhost: Array.isArray(rec.ghostFrames) && rec.ghostFrames.length > 1,
        achievedAt: rec.achievedAt,
      };
    });

    const branchAggMap = new Map<string, number[]>();
    for (const rec of sorted) {
      const br = rec.branch || "CSE";
      if (!branchAggMap.has(br)) branchAggMap.set(br, []);
      branchAggMap.get(br)!.push(rec.elapsedMs);
    }
    const branchStandings = Array.from(branchAggMap.entries())
      .map(([branchId, times]) => {
        const sortedTimes = [...times].sort((a, b) => a - b);
        const top3 = sortedTimes.slice(0, 3);
        const avgTop3Ms = Math.round(top3.reduce((s, t) => s + t, 0) / top3.length);
        return {
          branch: branchId,
          bestElapsedMs: sortedTimes[0],
          avgTop3Ms,
          runnersCount: sortedTimes.length,
        };
      })
      .sort((a, b) => a.bestElapsedMs - b.bestElapsedMs)
      .map((row, idx) => ({ rank: idx + 1, ...row }));

    return NextResponse.json({ routeId, entries, branchStandings });
  }

  if (slug.length === 3 && slug[0] === "campus-run" && slug[1] === "ghost") {
    const rec = store.getCampusRunRecordById(slug[2]) as CampusRecord | null;
    if (!rec || !Array.isArray(rec.ghostFrames) || rec.ghostFrames.length < 2) {
      return NextResponse.json(
        { error: "Ghost recording not available for this run." },
        { status: 404 }
      );
    }
    const p = store.getPlayerById(rec.playerId) as PlayerRecord | null;
    return NextResponse.json({
      recordId: rec.id,
      nickname: p?.nickname || "Ghost Racer",
      avatarId: p?.avatarId || "chill-capybara",
      branch: rec.branch || p?.branch || "CSE",
      vehicleId: rec.vehicleId,
      routeId: rec.routeId,
      elapsedMs: rec.elapsedMs,
      ghostFrames: rec.ghostFrames,
    });
  }

  if (slug.length === 2 && slug[0] === "admin" && slug[1] === "submissions") {
    if (!verifyAdminToken(req.headers.get("x-admin-token"), secret)) {
      return NextResponse.json({ error: "Admin login required." }, { status: 401 });
    }
    return NextResponse.json({
      submissions: store.listSubmissions(),
      feedback: store.listFeedback(),
    });
  }

  if (slug.length === 2 && slug[0] === "admin" && slug[1] === "questions") {
    if (!verifyAdminToken(req.headers.get("x-admin-token"), secret)) {
      return NextResponse.json({ error: "Admin login required." }, { status: 401 });
    }
    const resolvedPacks = getResolvedPacks(store) as ResolvedPack[];
    return NextResponse.json({
      groups: QUESTION_GROUPS,
      questions: (QUESTION_BANK as QuestionItem[]).map((q) => ({
        id: q.id,
        group: q.group || "",
        tag: q.tag,
        prompt: q.prompt,
        scoredCapable: Boolean(q.correctOptionId),
        correctLabel: q.correctOptionId
          ? q.options.find((o) => o.id === q.correctOptionId)?.label || null
          : null,
      })),
      packs: resolvedPacks.map((p) => ({
        id: p.id,
        title: p.title,
        scored: p.scored,
        selectedQuestionIds: p.questions.map((q) => q.id),
        defaultQuestionIds: p.defaultQuestionIds,
      })),
    });
  }

  return NextResponse.json({ error: "Not found." }, { status: 404 });
}

export async function POST(req: NextRequest, context: RouteContext) {
  const { slug = [] } = await context.params;
  const body = await parseBody(req);
  const { password: adminPassword, secret } = getAdminSecret();

  if (slug.length === 2 && slug[0] === "admin" && slug[1] === "login") {
    const pass = typeof body.password === "string" ? body.password : "";
    if (!constantTimeEquals(pass, adminPassword)) {
      return NextResponse.json({ error: "Incorrect admin password." }, { status: 401 });
    }
    return NextResponse.json({ ok: true, adminToken: signAdminToken(secret) });
  }

  const store = getStore();
  await store.init();

  if (slug.length === 2 && slug[0] === "players" && slug[1] === "guest") {
    const check = validateNickname(body.nickname);
    if (!check.valid) {
      return NextResponse.json({ error: check.error }, { status: 400 });
    }
    const avatarId = body.avatarId;
    if (typeof avatarId !== "string" || !avatarIds.has(avatarId)) {
      return NextResponse.json({ error: "Please select an avatar character." }, { status: 400 });
    }

    const rawBranch = typeof body.branch === "string" ? body.branch.trim().toUpperCase() : "CSE";
    const resolvedBranch = branchIds.has(rawBranch) ? rawBranch : "CSE";

    const upsert = store.upsertGuestPlayer({
      id: typeof body.id === "string" ? body.id : undefined,
      playerToken: typeof body.playerToken === "string" ? body.playerToken : undefined,
      nickname: check.nickname,
      avatarId,
      branch: resolvedBranch,
      publicDisplayOptIn: body.publicDisplayOptIn !== false,
    }) as { player: PlayerRecord };

    await store.flush();
    const player = upsert.player;
    return NextResponse.json(
      {
        player: {
          id: player.id,
          playerToken: player.playerToken,
          nickname: player.nickname,
          avatarId: player.avatarId,
          branch: player.branch || "CSE",
          publicDisplayOptIn: player.publicDisplayOptIn,
        },
        completedPackIds: store.getCompletedPackIds(player),
      },
      { status: 201 }
    );
  }

  if (slug.length === 1 && slug[0] === "attempts") {
    const pack = resolvePack(String(body.packId || ""), store) as ResolvedPack | null;
    if (!pack || !pack.active) {
      return NextResponse.json({ error: "Quiz pack not found." }, { status: 404 });
    }

    let player =
      typeof body.playerId === "string"
        ? (store.getPlayerById(body.playerId) as PlayerRecord | null)
        : null;
    if (!player) {
      const randNick = `Guest-${Math.floor(1000 + Math.random() * 9000)}`;
      const upsert = store.upsertGuestPlayer({
        id: undefined,
        playerToken: undefined,
        nickname: randNick,
        avatarId: PRESET_AVATARS[0].id,
        publicDisplayOptIn: true,
      }) as { player: PlayerRecord };
      player = upsert.player;
    }

    const rawIds = pack.questions.map((q) => q.id);
    const questionOrder =
      pack.id === "mepco-vibe-check" && rawIds.includes("v1")
        ? ["v1", ...shuffleIds(rawIds.filter((id) => id !== "v1"))]
        : shuffleIds(rawIds);
    const nowIso = new Date().toISOString();

    const attempt = store.createAttempt({
      id: crypto.randomUUID(),
      attemptToken: crypto.randomBytes(24).toString("hex"),
      playerId: player.id,
      packId: pack.id,
      packVersion: pack.version,
      gameMode: pack.mode,
      questionOrder,
      lockedAnswers: [],
      submittedAnswers: [],
      scoreBreakdown: null,
      archetypeId: null,
      startedAt: nowIso,
      lastStepAt: nowIso,
      completedAt: null,
      status: "in_progress",
    }) as AttemptRecord;

    await store.flush();

    const sanitized = sanitizePackForClient(pack);
    const orderedQuestionMap = new Map(
      sanitized.questions.map((q: { id: string }) => [q.id, q])
    );
    sanitized.questions = questionOrder
      .map((qId) => orderedQuestionMap.get(qId))
      .filter((q): q is NonNullable<typeof q> => Boolean(q));

    return NextResponse.json(
      {
        attemptId: attempt.id,
        attemptToken: attempt.attemptToken,
        player: {
          id: player.id,
          playerToken: player.playerToken,
          nickname: player.nickname,
          avatarId: player.avatarId,
          publicDisplayOptIn: player.publicDisplayOptIn,
        },
        pack: sanitized,
        startedAt: attempt.startedAt,
      },
      { status: 201 }
    );
  }

  if (slug.length === 3 && slug[0] === "attempts" && slug[2] === "answer") {
    const attempt = store.getAttemptById(slug[1]) as AttemptRecord | null;
    if (!attempt) {
      return NextResponse.json({ error: "Attempt not found." }, { status: 404 });
    }
    if (!body.attemptToken || body.attemptToken !== attempt.attemptToken) {
      return NextResponse.json({ error: "Invalid attempt token." }, { status: 403 });
    }
    if (attempt.status === "completed") {
      return NextResponse.json(
        { error: "This quiz attempt is already completed." },
        { status: 409 }
      );
    }

    const pack = resolvePack(attempt.packId, store) as ResolvedPack | null;
    const question = pack?.questions.find((q) => q.id === body.questionId);
    if (!pack || !question) {
      return NextResponse.json({ error: "Question not found in this pack." }, { status: 404 });
    }
    const option = question.options.find((o) => o.id === body.optionId);
    if (!option) {
      return NextResponse.json({ error: "Invalid option selected." }, { status: 400 });
    }

    const existing = attempt.lockedAnswers.find((a) => a.questionId === body.questionId);
    if (existing) {
      const existingOpt = question.options.find((o) => o.id === existing.optionId);
      return NextResponse.json({
        questionId: body.questionId,
        selectedOptionId: existing.optionId,
        correctOptionId: pack.scored ? (question.correctOptionId ?? null) : null,
        isCorrect: pack.scored ? existing.optionId === question.correctOptionId : null,
        speedBonus: existing.speedBonus || 0,
        feedback: existingOpt?.feedback || "Answer recorded!",
      });
    }

    const now = new Date();
    const prevTime = new Date(attempt.lastStepAt || attempt.startedAt).getTime();
    const elapsedMs = Math.max(0, now.getTime() - prevTime);
    const isCorrect = pack.scored ? body.optionId === question.correctOptionId : null;
    const speedBonus = pack.scored && isCorrect ? computeAnswerSpeedBonus(elapsedMs) : 0;

    attempt.lockedAnswers.push({
      questionId: String(body.questionId),
      optionId: String(body.optionId),
      speedBonus,
      answeredAt: now.toISOString(),
    });
    attempt.lastStepAt = now.toISOString();
    store.saveAttempt(attempt);
    await store.flush();

    return NextResponse.json({
      questionId: body.questionId,
      selectedOptionId: body.optionId,
      correctOptionId: pack.scored ? (question.correctOptionId ?? null) : null,
      isCorrect,
      speedBonus,
      feedback: option.feedback,
    });
  }

  if (slug.length === 3 && slug[0] === "attempts" && slug[2] === "submit") {
    const attempt = store.getAttemptById(slug[1]) as AttemptRecord | null;
    if (!attempt) {
      return NextResponse.json({ error: "Attempt not found." }, { status: 404 });
    }
    if (!body.attemptToken || body.attemptToken !== attempt.attemptToken) {
      return NextResponse.json({ error: "Invalid attempt token." }, { status: 403 });
    }
    if (attempt.status === "completed") {
      return NextResponse.json(
        {
          error: "This quiz attempt has already been submitted.",
          result: attempt.cachedResult,
        },
        { status: 409 }
      );
    }

    const pack = resolvePack(attempt.packId, store) as ResolvedPack | null;
    if (!pack || !pack.active) {
      return NextResponse.json({ error: "Quiz pack no longer exists." }, { status: 404 });
    }

    const mergedMap = new Map<string, string>();
    if (Array.isArray(body.submittedAnswers)) {
      for (const item of body.submittedAnswers) {
        if (item && typeof item.questionId === "string" && typeof item.optionId === "string") {
          mergedMap.set(item.questionId, item.optionId);
        }
      }
    }
    for (const locked of attempt.lockedAnswers || []) {
      mergedMap.set(locked.questionId, locked.optionId);
    }

    const finalAnswers = Array.from(mergedMap.entries()).map(([questionId, optionId]) => ({
      questionId,
      optionId,
    }));

    const completedAt = new Date().toISOString();
    const evaluation = evaluateAttempt({
      pack,
      questionOrder: attempt.questionOrder,
      submittedAnswers: finalAnswers,
      lockedAnswers: (attempt.lockedAnswers || []) as never[],
      startedAt: attempt.startedAt,
      completedAt,
    });

    const player = store.getPlayerById(attempt.playerId) as PlayerRecord | null;
    let leaderboardEntry = null;
    if (
      pack.scored &&
      evaluation.scoreBreakdown &&
      player &&
      player.publicDisplayOptIn &&
      player.status !== "hidden"
    ) {
      leaderboardEntry = store.addLeaderboardEntry({
        id: crypto.randomUUID(),
        playerId: player.id,
        gameMode: pack.mode,
        packId: pack.id,
        packVersion: pack.version,
        score: evaluation.scoreBreakdown.totalScore,
        achievedAt: completedAt,
        attemptId: attempt.id,
      });
    }

    const rows = pack.scored
      ? buildLeaderboardRows({
          entries: store.state.leaderboardEntries,
          players: store.state.players,
          packs: getResolvedPacks(store),
          period: "all-time",
          packId: pack.id,
        })
      : [];
    const playerRankRow = player
      ? (rows.find((r: { playerId: string }) => r.playerId === player.id) as
          | { rank: number }
          | undefined)
      : undefined;

    const resultPayload = {
      attemptId: attempt.id,
      packId: pack.id,
      packTitle: pack.title,
      packVersion: pack.version,
      mode: pack.mode,
      scored: evaluation.scored,
      archetype: evaluation.archetype,
      scoreBreakdown: evaluation.scoreBreakdown,
      correctCount: evaluation.correctCount,
      answeredCount: evaluation.answeredCount,
      totalQuestions: evaluation.totalQuestions,
      questionReviews: evaluation.questionReviews,
      leaderboardRank: playerRankRow ? playerRankRow.rank : null,
      leaderboardRecorded: Boolean(leaderboardEntry),
      player: player
        ? {
            nickname: player.nickname,
            avatarId: player.avatarId,
            publicDisplayOptIn: player.publicDisplayOptIn,
          }
        : null,
      completedAt,
    };

    attempt.submittedAnswers = finalAnswers;
    attempt.scoreBreakdown = evaluation.scoreBreakdown;
    attempt.archetypeId = evaluation.archetype.id;
    attempt.completedAt = completedAt;
    attempt.status = "completed";
    attempt.cachedResult = resultPayload;
    store.saveAttempt(attempt);
    await store.flush();

    return NextResponse.json({
      result: resultPayload,
      completedPackIds: player ? store.getCompletedPackIds(player) : [],
    });
  }

  if (slug.length === 2 && slug[0] === "leaderboard" && slug[1] === "report") {
    const playerId = body.playerId;
    if (typeof playerId !== "string" || !store.getPlayerById(playerId)) {
      return NextResponse.json({ error: "Player entry not found." }, { status: 404 });
    }
    const cleanReason =
      typeof body.reason === "string"
        ? body.reason.trim().slice(0, 200)
        : "Inappropriate nickname";
    const ip = req.headers.get("x-forwarded-for") || "local";
    const ua = req.headers.get("user-agent") || "";
    const reporterFingerprint = crypto
      .createHash("sha256")
      .update(`${ip}:${ua}`)
      .digest("hex")
      .slice(0, 16);

    store.addReport({
      id: crypto.randomUUID(),
      targetPlayerId: playerId,
      reason: cleanReason || "Inappropriate nickname",
      reporterFingerprint,
      createdAt: new Date().toISOString(),
    });
    await store.flush();

    return NextResponse.json(
      {
        ok: true,
        message: "Thanks! This nickname has been flagged for editorial review.",
      },
      { status: 201 }
    );
  }

  if (slug.length === 1 && slug[0] === "submissions") {
    const check = validateSubmissionPayload(body);
    if (!check.valid) {
      return NextResponse.json({ error: check.error }, { status: 400 });
    }

    const submission = store.addSubmission({
      id: crypto.randomUUID(),
      ...check.value,
      moderationStatus: "pending",
      reviewerNote: "",
      createdAt: new Date().toISOString(),
    }) as { id: string; moderationStatus: string };
    await store.flush();

    return NextResponse.json(
      {
        ok: true,
        submissionId: submission.id,
        moderationStatus: submission.moderationStatus,
        message:
          "Awesome! Your brainrot question is saved privately for the admin/editorial review queue.",
      },
      { status: 201 }
    );
  }

  if (slug.length === 1 && slug[0] === "feedback") {
    const message = typeof body.message === "string" ? body.message.trim() : "";
    const topic =
      typeof body.topic === "string" ? body.topic.trim().slice(0, 60) : "General";
    if (message.length < 5 || message.length > 400) {
      return NextResponse.json(
        { error: "Feedback must be between 5 and 400 characters." },
        { status: 400 }
      );
    }

    store.addFeedback({
      id: crypto.randomUUID(),
      topic,
      message,
      createdAt: new Date().toISOString(),
    });
    await store.flush();

    return NextResponse.json(
      {
        ok: true,
        message: "Thanks for helping keep CT Brainrot Arcade fun and respectful!",
      },
      { status: 201 }
    );
  }

  if (slug.length === 2 && slug[0] === "campus-run" && slug[1] === "records") {
    const player =
      typeof body.playerId === "string"
        ? (store.getPlayerById(body.playerId) as PlayerRecord | null)
        : null;
    if (!player) {
      return NextResponse.json({ error: "Player profile not found." }, { status: 404 });
    }
    if (!["bike", "auto", "buggy", "bus"].includes(String(body.vehicleId))) {
      return NextResponse.json({ error: "Invalid vehicle selection." }, { status: 400 });
    }
    const elapsedMs = body.elapsedMs;
    if (typeof elapsedMs !== "number" || elapsedMs < 4000 || elapsedMs > 600000) {
      return NextResponse.json({ error: "Invalid run time." }, { status: 400 });
    }

    const rawBranch = typeof body.branch === "string" ? body.branch.trim().toUpperCase() : "";
    const resolvedBranch = branchIds.has(rawBranch)
      ? rawBranch
      : player.branch || "CSE";

    const cleanGhostFrames = Array.isArray(body.ghostFrames)
      ? body.ghostFrames
          .slice(0, 450)
          .filter(
            (f): f is GhostFrameItem =>
              Boolean(f) &&
              typeof f === "object" &&
              typeof (f as GhostFrameItem).t === "number" &&
              typeof (f as GhostFrameItem).x === "number" &&
              typeof (f as GhostFrameItem).z === "number" &&
              typeof (f as GhostFrameItem).h === "number"
          )
          .map((f) => ({
            t: Math.round(f.t),
            x: Math.round(f.x * 10) / 10,
            z: Math.round(f.z * 10) / 10,
            h: Math.round(f.h * 100) / 100,
          }))
      : undefined;

    const record = store.addCampusRunRecord({
      id: crypto.randomUUID(),
      playerId: player.id,
      routeId: typeof body.routeId === "string" ? body.routeId : "attendance-gate-cse",
      branch: resolvedBranch,
      errandMode: typeof body.errandMode === "string" ? body.errandMode : "attendance",
      metricLabel: typeof body.metricLabel === "string" ? body.metricLabel.slice(0, 40) : "",
      vehicleId: String(body.vehicleId),
      elapsedMs: Math.round(elapsedMs),
      score: Math.max(0, Math.min(5000, Math.round(Number(body.score) || 0))),
      collectedCount: Math.max(
        0,
        Math.min(50, Math.round(Number(body.collectedCount) || 0))
      ),
      ...(cleanGhostFrames && cleanGhostFrames.length > 1
        ? { ghostFrames: cleanGhostFrames }
        : {}),
      achievedAt: new Date().toISOString(),
    }) as CampusRecord;
    await store.flush();

    return NextResponse.json(
      {
        record: {
          id: record.id,
          elapsedMs: record.elapsedMs,
          branch: record.branch,
          hasGhost: Boolean(record.ghostFrames),
        },
      },
      { status: 201 }
    );
  }

  if (
    slug.length === 3 &&
    slug[0] === "admin" &&
    slug[1] === "leaderboard" &&
    slug[2] === "reset"
  ) {
    if (!verifyAdminToken(req.headers.get("x-admin-token"), secret)) {
      return NextResponse.json({ error: "Admin login required." }, { status: 401 });
    }
    const packId = typeof body.packId === "string" ? body.packId : "all";
    const clearedCount = store.resetLeaderboard(packId);
    await store.flush();
    return NextResponse.json({ ok: true, packId, clearedCount });
  }

  return NextResponse.json({ error: "Not found." }, { status: 404 });
}

export async function PUT(req: NextRequest, context: RouteContext) {
  const { slug = [] } = await context.params;
  const store = getStore();
  await store.init();
  const body = await parseBody(req);
  const { secret } = getAdminSecret();

  if (
    slug.length === 4 &&
    slug[0] === "admin" &&
    slug[1] === "packs" &&
    slug[3] === "questions"
  ) {
    if (!verifyAdminToken(req.headers.get("x-admin-token"), secret)) {
      return NextResponse.json({ error: "Admin login required." }, { status: 401 });
    }

    const basePack = resolvePack(slug[2], null) as ResolvedPack | null;
    if (!basePack || !basePack.active) {
      return NextResponse.json({ error: "Quiz pack not found." }, { status: 404 });
    }

    const rawIds = body.questionIds;
    if (rawIds === null) {
      store.setPackQuestionIds(basePack.id, null);
      await store.flush();
      const updatedPack = resolvePack(basePack.id, store) as ResolvedPack;
      return NextResponse.json({
        ok: true,
        pack: getPublicPackSummary(updatedPack),
        selectedQuestionIds: updatedPack.questions.map((q) => q.id),
      });
    }

    if (!Array.isArray(rawIds)) {
      return NextResponse.json(
        { error: "questionIds must be an array or null." },
        { status: 400 }
      );
    }

    const qMap = QUESTION_MAP as Map<string, QuestionItem>;
    const seen = new Set<string>();
    const validIds: string[] = [];
    for (const qId of rawIds) {
      if (typeof qId !== "string" || seen.has(qId)) continue;
      const question = qMap.get(qId);
      if (!question) continue;
      if (basePack.scored && !question.correctOptionId) continue;
      seen.add(qId);
      validIds.push(qId);
    }

    if (validIds.length === 0) {
      return NextResponse.json(
        {
          error: basePack.scored
            ? "Select at least one scored-capable question for this section."
            : "Select at least one question for this section.",
        },
        { status: 400 }
      );
    }

    store.setPackQuestionIds(basePack.id, validIds);
    await store.flush();
    const updatedPack = resolvePack(basePack.id, store) as ResolvedPack;
    return NextResponse.json({
      ok: true,
      pack: getPublicPackSummary(updatedPack),
      selectedQuestionIds: updatedPack.questions.map((q) => q.id),
    });
  }

  return NextResponse.json({ error: "Not found." }, { status: 404 });
}

export async function PATCH(req: NextRequest, context: RouteContext) {
  const { slug = [] } = await context.params;
  const store = getStore();
  await store.init();
  const body = await parseBody(req);
  const { secret } = getAdminSecret();

  if (slug.length === 3 && slug[0] === "admin" && slug[1] === "submissions") {
    if (!verifyAdminToken(req.headers.get("x-admin-token"), secret)) {
      return NextResponse.json({ error: "Admin login required." }, { status: 401 });
    }
    const status = body.moderationStatus;
    if (typeof status !== "string" || !["pending", "approved", "rejected"].includes(status)) {
      return NextResponse.json({ error: "Invalid moderation status." }, { status: 400 });
    }
    const updated = store.updateSubmissionStatus(
      slug[2],
      status,
      typeof body.reviewerNote === "string" ? body.reviewerNote.trim().slice(0, 200) : ""
    );
    if (!updated) {
      return NextResponse.json({ error: "Submission not found." }, { status: 404 });
    }
    await store.flush();
    return NextResponse.json({ submission: updated });
  }

  return NextResponse.json({ error: "Not found." }, { status: 404 });
}

export async function DELETE(req: NextRequest, context: RouteContext) {
  const { slug = [] } = await context.params;
  const store = getStore();
  await store.init();
  const { secret } = getAdminSecret();

  if (slug.length === 3 && slug[0] === "admin" && slug[1] === "submissions") {
    if (!verifyAdminToken(req.headers.get("x-admin-token"), secret)) {
      return NextResponse.json({ error: "Admin login required." }, { status: 401 });
    }
    const deleted = store.deleteSubmission(slug[2]);
    if (!deleted) {
      return NextResponse.json({ error: "Submission not found." }, { status: 404 });
    }
    await store.flush();
    return NextResponse.json({ ok: true });
  }

  return NextResponse.json({ error: "Not found." }, { status: 404 });
}
