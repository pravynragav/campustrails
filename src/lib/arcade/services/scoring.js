import { ARCHETYPES } from '../data/quizData.js';

export const POINTS_PER_CORRECT = 100;
export const COMPLETION_BONUS = 50;
export const MAX_ANSWER_SPEED_BONUS = 20;

/**
 * Computes per-answer speed bonus for a correct answer based on response time.
 */
export function computeAnswerSpeedBonus(elapsedMs) {
  if (typeof elapsedMs !== 'number' || Number.isNaN(elapsedMs) || elapsedMs < 0) {
    return 0;
  }
  if (elapsedMs <= 5000) return MAX_ANSWER_SPEED_BONUS;
  if (elapsedMs <= 10000) return 10;
  return 0;
}

/**
 * Evaluates a submitted quiz attempt strictly on the server.
 * Personality packs never produce a competitive score.
 */
export function evaluateAttempt({
  pack,
  questionOrder,
  submittedAnswers,
  lockedAnswers = [],
  startedAt,
  completedAt,
}) {
  const lockedMap = new Map();
  for (const item of lockedAnswers) {
    if (item && typeof item.questionId === 'string') {
      lockedMap.set(item.questionId, item);
    }
  }

  const answerMap = new Map();
  for (const item of submittedAnswers || []) {
    if (item && typeof item.questionId === 'string' && typeof item.optionId === 'string') {
      answerMap.set(item.questionId, item.optionId);
    }
  }
  for (const [qId, locked] of lockedMap.entries()) {
    answerMap.set(qId, locked.optionId);
  }

  const questionMap = new Map(pack.questions.map((q) => [q.id, q]));
  const orderedQuestions = (questionOrder || pack.questions.map((q) => q.id))
    .map((id) => questionMap.get(id))
    .filter(Boolean);

  if (!pack.scored) {
    return evaluatePersonalityAttempt(orderedQuestions, answerMap);
  }

  return evaluateScoredAttempt({
    pack,
    orderedQuestions,
    answerMap,
    lockedMap,
    startedAt,
    completedAt,
  });
}

function evaluatePersonalityAttempt(orderedQuestions, answerMap) {
  const counts = {};
  const questionReviews = [];

  for (const q of orderedQuestions) {
    const selectedId = answerMap.get(q.id) || null;
    const selectedOpt = q.options.find((o) => o.id === selectedId) || null;
    if (selectedOpt?.archetype) {
      counts[selectedOpt.archetype] = (counts[selectedOpt.archetype] || 0) + 1;
    }
    questionReviews.push({
      questionId: q.id,
      selectedOptionId: selectedId,
      correctOptionId: null,
      isCorrect: null,
      speedBonus: 0,
      feedback: selectedOpt?.feedback || 'Skipped — mysterious campus aura.',
    });
  }

  let topArchetypeId = 'campus-explorer';
  let topCount = -1;
  for (const [archId, count] of Object.entries(counts)) {
    if (count > topCount) {
      topCount = count;
      topArchetypeId = archId;
    }
  }

  const archetype = ARCHETYPES[topArchetypeId] || ARCHETYPES['campus-explorer'];

  return {
    scored: false,
    archetype,
    scoreBreakdown: null,
    correctCount: null,
    answeredCount: questionReviews.filter((r) => r.selectedOptionId !== null).length,
    totalQuestions: orderedQuestions.length,
    questionReviews,
  };
}

function evaluateScoredAttempt({
  pack,
  orderedQuestions,
  answerMap,
  lockedMap,
  startedAt,
  completedAt,
}) {
  let correctCount = 0;
  let answeredCount = 0;
  let speedBonus = 0;
  const questionReviews = [];

  const totalElapsedMs = Math.max(
    0,
    new Date(completedAt).getTime() - new Date(startedAt).getTime()
  );
  const avgMs = totalElapsedMs / Math.max(1, orderedQuestions.length);

  for (const q of orderedQuestions) {
    const selectedId = answerMap.get(q.id) || null;
    if (selectedId) answeredCount += 1;
    const selectedOpt = q.options.find((o) => o.id === selectedId) || null;
    const isCorrect = Boolean(selectedId && selectedId === q.correctOptionId);
    if (isCorrect) correctCount += 1;

    let qSpeed = 0;
    if (isCorrect) {
      const locked = lockedMap.get(q.id);
      if (locked && typeof locked.speedBonus === 'number') {
        qSpeed = locked.speedBonus;
      } else {
        qSpeed = computeAnswerSpeedBonus(avgMs);
      }
      speedBonus += qSpeed;
    }

    questionReviews.push({
      questionId: q.id,
      selectedOptionId: selectedId,
      correctOptionId: q.correctOptionId,
      isCorrect,
      speedBonus: qSpeed,
      feedback:
        selectedOpt?.feedback ||
        'Timed out on this one — keep that campus reflex sharp!',
    });
  }

  const answerPoints = correctCount * POINTS_PER_CORRECT;
  const completedRound = pack.timed
    ? answeredCount >= 1
    : answeredCount === orderedQuestions.length;
  const completionPoints = completedRound ? COMPLETION_BONUS : 0;

  const totalScore = answerPoints + completionPoints + speedBonus;
  const archetype = pickScoredArchetype(pack, correctCount, orderedQuestions.length);

  return {
    scored: true,
    archetype,
    scoreBreakdown: {
      answerPoints,
      completionPoints,
      speedBonus,
      totalScore,
    },
    correctCount,
    answeredCount,
    totalQuestions: orderedQuestions.length,
    questionReviews,
  };
}

function pickScoredArchetype(pack, correctCount, totalQuestions) {
  const ratio = totalQuestions > 0 ? correctCount / totalQuestions : 0;
  if (pack.mode === 'brainrot60') {
    if (correctCount >= 7) return ARCHETYPES['academic-speedrunner'];
    if (correctCount >= 4) return ARCHETYPES['campus-explorer'];
    return ARCHETYPES['last-bench-philosopher'];
  }
  if (ratio >= 0.85) return ARCHETYPES['feast-regular'];
  if (ratio >= 0.55) return ARCHETYPES['syllabus-archaeologist'];
  return ARCHETYPES['hostel-social-secretary'];
}

export function getPeriodStart(period, now = new Date()) {
  const d = new Date(now);
  if (period === 'daily') {
    d.setHours(0, 0, 0, 0);
    return d;
  }
  if (period === 'weekly') {
    const day = d.getDay();
    const diffToMonday = day === 0 ? 6 : day - 1;
    d.setDate(d.getDate() - diffToMonday);
    d.setHours(0, 0, 0, 0);
    return d;
  }
  return null;
}

export function buildLeaderboardRows({
  entries,
  players,
  packs,
  period = 'all-time',
  packId = 'all',
  now = new Date(),
}) {
  const start = getPeriodStart(period, now);
  const playerMap = new Map(players.map((p) => [p.id, p]));
  const packMap = new Map(packs.map((p) => [p.id, p]));

  const filtered = entries.filter((entry) => {
    const pack = packMap.get(entry.packId);
    if (!pack || !pack.scored) return false;
    if (packId && packId !== 'all' && entry.packId !== packId) return false;

    const player = playerMap.get(entry.playerId);
    if (!player || player.status === 'hidden' || !player.publicDisplayOptIn) return false;

    if (start && new Date(entry.achievedAt).getTime() < start.getTime()) {
      return false;
    }
    return true;
  });

  const bestByKey = new Map();
  for (const entry of filtered) {
    const key = `${entry.playerId}:${entry.packId}`;
    const existing = bestByKey.get(key);
    if (
      !existing ||
      entry.score > existing.score ||
      (entry.score === existing.score &&
        new Date(entry.achievedAt).getTime() < new Date(existing.achievedAt).getTime())
    ) {
      bestByKey.set(key, entry);
    }
  }

  const collapsed = new Map();
  for (const entry of bestByKey.values()) {
    const key = entry.playerId;
    const existing = collapsed.get(key);
    if (
      !existing ||
      entry.score > existing.score ||
      (entry.score === existing.score &&
        new Date(entry.achievedAt).getTime() < new Date(existing.achievedAt).getTime())
    ) {
      collapsed.set(key, entry);
    }
  }

  const sorted = Array.from(collapsed.values()).sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return new Date(a.achievedAt).getTime() - new Date(b.achievedAt).getTime();
  });

  let prevScore = null;
  let prevRank = 0;
  return sorted.slice(0, 50).map((entry, idx) => {
    const rank = prevScore === entry.score ? prevRank : idx + 1;
    prevScore = entry.score;
    prevRank = rank;

    const player = playerMap.get(entry.playerId);
    const pack = packMap.get(entry.packId);
    return {
      rank,
      entryId: entry.id,
      playerId: entry.playerId,
      nickname: player?.nickname || 'Guest',
      avatarId: player?.avatarId || 'chill-capybara',
      packId: entry.packId,
      packTitle: pack?.title || entry.packId,
      gameMode: entry.gameMode,
      score: entry.score,
      achievedAt: entry.achievedAt,
    };
  });
}
