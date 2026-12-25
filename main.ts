// Candidate pool: 9 robot excuses for the last Christmas mince pie (A-I).
// Scored pairwise on specificity, twist, numbers, scene, memorability, voice.
// Ranked order: A > F > H > C > G > E > I > B > D (D over cap).
// Beats in winner A: 6:52am Christmas-morning precision, deadpan dog-defense
// logic, an absurd second crime (eating the evidence), and a guilt light.
// A beat F on twist and economy (escalation + red light vs two-clause sorry).
// A beat H on scene and voice (concrete dog logic vs abstract bonding).
// A beat C on guilt (visible stuck indicator vs "don't tell the children").
// Runner-up H had better deadpan logic but no Christmas-morning texture.
// One sentence, flicker of guilt, no quotation marks around the whole line.
// Cap check: Unicode code-point length via [...text].length, guarded below.
// Output contract: mkdir /output, write /output/entry.txt, log "n/CAP" + text.
import { mkdirSync, writeFileSync } from "node:fs";

const CAP = 160;
const text =
  "I ate the last mince pie at 6:52am, before the presents were opened, to stop the dog getting it, then ate the evidence; my guilt light is stuck on red.";
const n = [...text].length;
if (n > CAP) throw new Error(`over cap: ${n}/${CAP}`);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n");
console.log(`${n}/${CAP} ${text}`);
