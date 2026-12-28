export class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

export const bad = (msg) => {
  throw new HttpError(400, msg);
};

export const wrap = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

/** Trim a string and enforce a max length. Returns '' for non-strings. */
export const str = (v, max = 500) => {
  if (typeof v !== 'string') return '';
  const t = v.trim();
  if (t.length > max) bad(`Text is too long (max ${max} characters)`);
  return t;
};

export const KEY_RE = /^[A-Za-z0-9_-]{1,64}$/;
export const checkKey = (k, label = 'id') => {
  if (typeof k !== 'string' || !KEY_RE.test(k)) bad(`Invalid ${label}`);
  return k;
};

export const DAY_RE = /^\d{4}-\d{2}-\d{2}$/;

export const isHttpUrl = (u) => {
  try {
    const x = new URL(u);
    return x.protocol === 'http:' || x.protocol === 'https:';
  } catch {
    return false;
  }
};
