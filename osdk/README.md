<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# network-awai/app-burauza — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.network-awai-app-burauza-v1`
- **Display Name**: Browser Orchestration Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `networkAwaiBrowserOrchestrationToRepositoryAnchor` -> `gov.RepositoryAnchor`, `networkAwaiBrowserOrchestrationToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 15 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `BrowserAgent` (PK: `entityId`) — A WASM-compiled browser agent instance managed by the etzhayyim graph orchestrator.
- `BrowserlessInstance` (PK: `entityId`) — A headless browserless runtime spun up for crawl execution.
- `CrawlEngine` (PK: `entityId`) — The crawl execution engine that dispatches URLs to browser agents.
- `FrontierQueue` (PK: `entityId`) — A queue of URLs awaiting crawl dispatch, managed by the WASM frontier module.
- `LlmBrowserPipeline` (PK: `entityId`) — An AI-LLM-augmented browser pipeline combining WASM inference with browser automation.
- `CrawlResult` (PK: `entityId`) — The output artifact of a crawl execution, containing extracted content and metadata.
