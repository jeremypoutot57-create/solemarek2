// Pré-chiffrage decision table — validated at Gate 1 (SPEC §3.1).
// A table, not a score: every rule is readable and testable.

export type ProblemType =
  | "fuite_visible" | "wc_bouche" | "chauffe_eau"
  | "chaudiere_panne" | "robinetterie" | "autre";
export type Zone = "arras" | "limitrophe" | "hors_zone";
export type Urgency = "normal" | "sous_24h" | "sous_2h";
export type Classification = "COVERED_89" | "QUOTE_EXPRESS" | "EMERGENCY_CALL";

export function classify(problem: ProblemType, zone: Zone, urgency: Urgency): Classification {
  // A slot picker is the wrong tool at two hours' notice.
  if (urgency === "sous_2h") return "EMERGENCY_CALL";
  // The 89 € perimeter is Arras + 5 km — honesty here IS the scope block.
  if (zone === "hors_zone") return "QUOTE_EXPRESS";
  // Boiler/water-heater failures price on the part, never on a 30-minute forfait.
  if (problem === "chauffe_eau" || problem === "chaudiere_panne" || problem === "autre") {
    return "QUOTE_EXPRESS";
  }
  return "COVERED_89";
}
