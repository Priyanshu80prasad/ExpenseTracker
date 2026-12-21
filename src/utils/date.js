export const toISO = (d) => {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
};

export const fromISO = (iso) => {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
};

// Purani "dd/mm/yyyy" dates ko ISO mein badalta hai
export const normalizeDate = (value) => {
  if (!value) return toISO(new Date());
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) return value;
  const parts = String(value).split("/");
  if (parts.length === 3) {
    const [d, m, y] = parts;
    return `${y}-${m.padStart(2, "0")}-${d.padStart(2, "0")}`;
  }
  return toISO(new Date());
};

export const formatDisplay = (iso) =>
  fromISO(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

export const monthKey = (iso) => iso.slice(0, 7);

export const monthLabel = (key) => {
  const [y, m] = key.split("-").map(Number);
  return new Date(y, m - 1, 1).toLocaleDateString("en-IN", {
    month: "long",
    year: "numeric",
  });
};

export const shiftMonth = (key, delta) => {
  const [y, m] = key.split("-").map(Number);
  return toISO(new Date(y, m - 1 + delta, 1)).slice(0, 7);
};
