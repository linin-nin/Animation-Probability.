import { loadFont } from "@remotion/google-fonts/Nunito";
// House typeface: Nunito (rounded, friendly, matches round heads and round line caps).
export const { fontFamily: HOUSE_FONT } = loadFont("normal", { weights: ["700", "800", "900"], subsets: ["latin"] });
import { loadFont as loadHand } from "@remotion/google-fonts/Kalam";
// Handwriting (notebook pages, notes on screen). Used ONLY for things a character writes.
export const { fontFamily: HAND_FONT } = loadHand("normal", { weights: ["400", "700"], subsets: ["latin"] });
