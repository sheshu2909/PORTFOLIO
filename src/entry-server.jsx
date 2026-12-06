import React from "react";
import { renderToString } from "react-dom/server";
import App from "./App";

/**
 * Build-time only. Renders the whole page to static HTML so crawlers that do
 * not run JavaScript (Bing, most social scrapers) receive real content instead
 * of an empty <div id="root">. The client bundle still takes over in browsers.
 */
export function render() {
  return renderToString(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}
