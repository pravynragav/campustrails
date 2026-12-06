const BLOCKED_TERMS = [
  'fuck',
  'shit',
  'bitch',
  'asshole',
  'bastard',
  'dick',
  'cunt',
  'whore',
  'slut',
  'nigger',
  'faggot',
  'retard',
  'admin',
  'moderator',
];

const PERSONAL_INFO_PATTERNS = [
  /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/i, // email
  /\b(?:\+?91[-\s]?)?[6-9]\d{9}\b/, // 10-digit phone number
  /\b\d{2}[a-z]{2,4}\d{3,4}\b/i, // common college roll-number pattern e.g. 23CS045
];

export function validateNickname(rawNickname) {
  if (typeof rawNickname !== 'string') {
    return { valid: false, error: 'Nickname must be text.' };
  }

  const trimmed = rawNickname.trim().replace(/\s+/g, ' ');
  if (trimmed.length < 2 || trimmed.length > 20) {
    return { valid: false, error: 'Nickname must be between 2 and 20 characters.' };
  }

  if (!/^[a-zA-Z0-9 _.-]+$/.test(trimmed)) {
    return {
      valid: false,
      error: 'Use only letters, numbers, spaces, underscores, dots, or hyphens.',
    };
  }

  const normalized = trimmed.toLowerCase().replace(/[^a-z0-9]/g, '');
  for (const term of BLOCKED_TERMS) {
    if (normalized.includes(term)) {
      return {
        valid: false,
        error: 'Please choose a friendly, respectful arcade nickname.',
      };
    }
  }

  for (const pattern of PERSONAL_INFO_PATTERNS) {
    if (pattern.test(trimmed)) {
      return {
        valid: false,
        error: 'For your privacy, do not use a roll number, phone number, or email as your nickname.',
      };
    }
  }

  return { valid: true, nickname: trimmed };
}

export function validateSubmissionPayload(payload) {
  const category = typeof payload?.category === 'string' ? payload.category.trim() : '';
  const prompt = typeof payload?.prompt === 'string' ? payload.prompt.trim() : '';
  const options = Array.isArray(payload?.options)
    ? payload.options.map((o) => String(o).trim()).filter(Boolean)
    : [];
  const suggestedByNickname =
    typeof payload?.suggestedByNickname === 'string'
      ? payload.suggestedByNickname.trim().slice(0, 20)
      : '';

  if (!category || category.length > 50) {
    return { valid: false, error: 'Please select a valid category.' };
  }
  if (prompt.length < 10 || prompt.length > 260) {
    return { valid: false, error: 'Question prompt must be between 10 and 260 characters.' };
  }

  const lowerPrompt = prompt.toLowerCase();
  for (const term of BLOCKED_TERMS) {
    if (lowerPrompt.includes(term)) {
      return { valid: false, error: 'Please keep community questions respectful and friendly.' };
    }
  }

  for (const pattern of PERSONAL_INFO_PATTERNS) {
    if (pattern.test(prompt)) {
      return {
        valid: false,
        error: 'Do not include personal details, emails, phone numbers, or roll numbers.',
      };
    }
  }

  if (options.length > 4) {
    return { valid: false, error: 'Provide at most 4 answer options.' };
  }
  for (const opt of options) {
    if (opt.length > 100) {
      return { valid: false, error: 'Each answer option must be 100 characters or less.' };
    }
  }

  return {
    valid: true,
    value: {
      category,
      prompt,
      options,
      suggestedByNickname: suggestedByNickname || 'Anonymous Student',
    },
  };
}
