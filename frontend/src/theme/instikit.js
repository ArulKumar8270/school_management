export const INSTIKIT = {
  maroon: "#9B1B4B",
  maroonDark: "#7A153C",
  maroonDeep: "#6B1234",
  signIn: "#C48B9A",
  signInHover: "#B57A8A",
  inputBg: "#F4F4F5",
  pageBg: "#F7F7F8",
  cardBg: "#FFFFFF",
  text: "#1A1A1A",
  muted: "#8A8A8A",
  chipBlue: "#3B82F6",
  chipPink: "#EC4899",
  chipGreen: "#22C55E",
  chipTeal: "#14B8A6",
  chipOrange: "#F59E0B",
  chipMaroon: "#9B1B4B",
};

export const academicYear = () => {
  const now = new Date();
  const year = now.getFullYear();
  const start = now.getMonth() >= 3 ? year : year - 1;
  return `${start}-${start + 1}`;
};

export const chipColor = (text) => {
  const t = String(text || "").toLowerCase();
  if (!t) return INSTIKIT.chipBlue;
  if (t.includes("approv") || t.includes("board") || t.includes("done") || t.includes("present")) return INSTIKIT.chipGreen;
  if (t.includes("pending") || t.includes("open") || t.includes("leave")) return INSTIKIT.chipOrange;
  if (t.includes("reject") || t.includes("absent") || t.includes("overdue")) return INSTIKIT.chipMaroon;
  if (t.includes("homework")) return INSTIKIT.chipPink;
  if (t.includes("health")) return INSTIKIT.chipTeal;
  if (t.includes("family") || t.includes("function")) return INSTIKIT.chipTeal;
  return INSTIKIT.chipBlue;
};
