import type { ReactNode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./app/App.tsx";
import { rememberAttribution } from "./app/attribution";
import { LangProvider, langFromPath } from "./i18n";
import "./styles/index.css";

rememberAttribution();

const container = document.getElementById("root")!;
const path = window.location.pathname;

// In production the HTML is prerendered at build time, so hydrate it.
// In dev the container is empty, so mount normally.
function mount(app: ReactNode) {
  if (container.hasChildNodes()) {
    hydrateRoot(container, app);
  } else {
    createRoot(container).render(app);
  }
}

if (/^\/blog(\/|$)/.test(path)) {
  // The blog loads its own code, so the landing page never carries the articles.
  import("./blog/BlogApp").then(({ BlogApp, blogRoute }) => {
    const route = blogRoute(path);
    if (route) {
      mount(
        <LangProvider lang="mk">
          <BlogApp route={route} />
        </LangProvider>
      );
    }
  });
} else {
  // "/" is Macedonian, "/en/" is English. Each page is prerendered in its own
  // language, so the client must pick the same one to hydrate cleanly.
  mount(
    <LangProvider lang={langFromPath(path)}>
      <App />
    </LangProvider>
  );
}
