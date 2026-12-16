// Maker entry for the Burauza user ontology (user browsing data only).
// Source of truth: ontology-spec.mts. Crawler types: ontology.crawler.mts.
import { buildOntology } from "./oac-maker.mts";
import { userOntologySpec } from "./ontology-spec.mts";

export const userOntology = buildOntology(userOntologySpec);
