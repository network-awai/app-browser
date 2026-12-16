# network-awai/app-burauza — Palantir OSDK & Kotoba OaC

- **User ontology** (`ontology-spec.mts`, RID `ri.ontology.main.ontology.network-awai-app-burauza-v1`): user browsing data only.
  Profile, BrowserWindow (Window), Tab, BookmarkFolder, Bookmark, HistoryEntry, Download, SitePermission.
- **Cross-app references** (by api name, never copied): hozon `File` (`Download.savedFileId`), renrakusaki `Person` (`Profile.ownerPersonId`).
- **Crawler namespace** (`crawler.spec.mts` → `crawler/ontology.json`, api names `crawler.*`): CrawlEngine, FrontierQueue,
  BrowserAgent, BrowserlessInstance, LlmBrowserPipeline, CrawlResult. They implement `gov.DomainGovernedArtifact` and
  `CrawlResult.indexedDocumentId` links to the kensaku `Document`.
- **Functions** (`functions.mts`, shipped as `$Queries`): openTabs, bookmarksInFolder, historyByDate, historyBySite, downloads.
- **Actions** run VALIDATE_ONLY → VALIDATE_AND_EXECUTE (`runtime.mts`) with validation rules, Green-Cross / ADR-0093
  fail-closed and the KOTOBA-164 consent gate (`consent.mts`): allowing location, camera, microphone or clipboard
  for a site, or turning sync on, needs fresh explicit consent naming the recipient.

`pnpm run generate-sdk` regenerates `ontology.json`, `ontology-metadata.json`, `sdk/`, `crawler/ontology.json` and
`ontology.oac.kotoba`; `pnpm run check` verifies them byte for byte, typechecks and runs the tests.
