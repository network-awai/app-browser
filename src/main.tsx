import "./styles/app.css";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App.js";
import { createBurauzaEngine, setUpFirstStart } from "./osdk/burauza.js";
import { createShellHost } from "./osdk/shell.js";

async function bootstrap() {
  const engine = createBurauzaEngine(globalThis.localStorage);
  const client = engine.createOsdkClient();
  if (engine.isEmpty() && !engine.loadError) await setUpFirstStart(client);
  const shell = createShellHost();
  const launch = await shell.launchTarget();
  const root = document.getElementById("root");
  if (!root) throw new Error("Missing #root");
  document.documentElement.classList.add("awai-ui");
  if (shell.native) document.documentElement.classList.add("awai-native-host");
  createRoot(root).render(
    <StrictMode>
      <App client={client} engine={engine} shell={shell} initialUrl={launch?.text} />
    </StrictMode>,
  );
}

void bootstrap();
