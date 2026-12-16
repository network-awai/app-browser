// Maker entry for the app-burauza crawler namespace ("crawler.").
// Source of truth: crawler.spec.mts. Compiled to crawler/ontology.json.
// Crawler objects implement the canonical gov.DomainGovernedArtifact interface
// imported from com-junkawasaki/west-manifest governance-core.
import { type InterfaceType, OntologyEntityTypeEnum, importOntologyEntity, importSharedPropertyType } from "@osdk/maker";
import { crawlerOntologySpec, GOVERNED_PROPERTIES } from "./crawler.spec.mts";
import { buildOntology } from "./oac-maker.mts";

const spt = {
  validationDigest: importSharedPropertyType({ apiName: "validationDigest", packageName: "gov", typeHint: "string" }),
  executionMode: importSharedPropertyType({ apiName: "executionMode", packageName: "gov", typeHint: "string" }),
  egressPermitted: importSharedPropertyType({ apiName: "egressPermitted", packageName: "gov", typeHint: "boolean" }),
  governanceStatus: importSharedPropertyType({ apiName: "governanceStatus", packageName: "gov", typeHint: "string" }),
} as const;

const ifaceProps = Object.fromEntries(GOVERNED_PROPERTIES.map((p) => [`gov.${p}`, { required: true, sharedPropertyType: spt[p] }]));
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: ifaceProps,
  propertiesV3: ifaceProps,
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

const implementsInterfaces = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: GOVERNED_PROPERTIES.map((p) => ({ interfaceProperty: `gov.${p}`, mapsTo: p })),
  },
];

export const crawlerOntology = buildOntology(crawlerOntologySpec, {
  decorateObject: (_apiName, def) => {
    const properties = { ...(def.properties as Record<string, Record<string, unknown>>) };
    for (const p of GOVERNED_PROPERTIES) properties[p] = { ...properties[p], sharedPropertyType: spt[p] };
    return { ...def, properties, implementsInterfaces };
  },
});
