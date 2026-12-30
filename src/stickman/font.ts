import { loadFont } from "@remotion/google-fonts/Nunito";
import { loadFont as loadKhmer } from "@remotion/google-fonts/KantumruyPro";
// House typeface: Nunito (rounded, friendly, matches round heads and round line caps).
const nunito = loadFont("normal", { weights: ["700", "800", "900"], subsets: ["latin"] }).fontFamily;
// Khmer text falls through to Kantumruy Pro, the closest rounded match.
export const KHMER_FONT = loadKhmer("normal", { weights: ["600", "700"], subsets: ["khmer"] }).fontFamily;
export const HOUSE_FONT = `${nunito}, ${KHMER_FONT}`;
