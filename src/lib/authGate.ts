const GATE_KEY = 'uniacque_auth_v3';
const LEGACY_KEYS = ['uniacque_auth', 'uniacque_auth_v2'];
const TTL_MS = 90 * 24 * 60 * 60 * 1000;

export interface GateRecord {
  email: string;
  registeredAt: number;
  expiresAt: number;
}

export interface GateStatus {
  valid: boolean;
  record?: GateRecord;
}

function purgeLegacy(): void {
  for (const key of LEGACY_KEYS) {
    try {
      localStorage.removeItem(key);
    } catch {}
  }
}

export function readGate(): GateStatus {
  if (typeof window === 'undefined') return { valid: false };
  purgeLegacy();
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(GATE_KEY);
  } catch {
    return { valid: false };
  }
  if (!raw) return { valid: false };
  try {
    const record = JSON.parse(raw) as GateRecord;
    if (
      typeof record?.email !== 'string' ||
      typeof record?.expiresAt !== 'number' ||
      Date.now() >= record.expiresAt
    ) {
      return { valid: false };
    }
    return { valid: true, record };
  } catch {
    return { valid: false };
  }
}

export function writeGate(email: string): GateRecord {
  const now = Date.now();
  const record: GateRecord = {
    email,
    registeredAt: now,
    expiresAt: now + TTL_MS,
  };
  try {
    localStorage.setItem(GATE_KEY, JSON.stringify(record));
  } catch {}
  return record;
}

export function clearGate(): void {
  try {
    localStorage.removeItem(GATE_KEY);
  } catch {}
}
