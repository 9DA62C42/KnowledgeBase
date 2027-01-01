// SPDX-License-Identifier: MIT
// Renders the upstream Quartz Community graph component
// (@quartz-community/graph, MIT) for build-time HTML and returns its CSS and
// client runtime. Only the two CDN script URLs in the upstream runtime are
// rewritten to local, base-aware copies of d3 and PixiJS.

import { Graph } from '@quartz-community/graph/components';
import { h } from 'preact';
import { renderToString } from 'preact-render-to-string';

export interface QuartzGraphOptions {
  drag: boolean;
  zoom: boolean;
  depth: number;
  scale: number;
  repelForce: number;
  centerForce: number;
  linkDistance: number;
  fontSize: number;
  opacityScale: number;
  removeTags: string[];
  showTags: boolean;
  focusOnHover: boolean;
  enableRadial: boolean;
}

/** Options from the old Quartz site's local note graph. */
export const QUARTZ_LOCAL_GRAPH_OPTIONS: QuartzGraphOptions = {
  drag: true,
  zoom: true,
  depth: 1,
  scale: 1.1,
  repelForce: 0.8,
  centerForce: 0.3,
  linkDistance: 42,
  fontSize: 0.6,
  opacityScale: 0.25,
  removeTags: [],
  showTags: false,
  focusOnHover: false,
  enableRadial: false,
};

/** Options from the old Quartz site's full graph view (all notes). */
export const QUARTZ_FULL_GRAPH_OPTIONS: QuartzGraphOptions = {
  drag: true,
  zoom: true,
  depth: -1,
  scale: 0.9,
  repelForce: 0.85,
  centerForce: 0.2,
  linkDistance: 50,
  fontSize: 0.55,
  opacityScale: 0.25,
  removeTags: [],
  showTags: false,
  focusOnHover: true,
  enableRadial: true,
};

const UPSTREAM_D3_URL = 'https://cdn.jsdelivr.net/npm/d3@7/dist/d3.min.js';
const UPSTREAM_PIXI_URL = 'https://cdn.jsdelivr.net/npm/pixi.js@8/dist/pixi.js';

export interface QuartzGraphRenderInput {
  variant: 'local' | 'full';
  /** Base path without trailing slash, e.g. "/KnowledgeBase" or "". */
  basePath: string;
  /** Static no-JavaScript content placed inside the graph container. */
  fallbackHtml: string;
}

export interface QuartzGraphRenderOutput {
  html: string;
  css: string;
  script: string;
}

export function renderQuartzGraph(input: QuartzGraphRenderInput): QuartzGraphRenderOutput {
  const localGraph =
    input.variant === 'full' ? QUARTZ_FULL_GRAPH_OPTIONS : QUARTZ_LOCAL_GRAPH_OPTIONS;
  const globalGraph = QUARTZ_FULL_GRAPH_OPTIONS;
  const component = Graph({ localGraph, globalGraph });
  let html = renderToString(h(component, { cfg: { locale: 'en-US' } }));

  // The upstream local container is intentionally empty until PixiJS mounts.
  // Put a static fallback inside it; the upstream runtime clears the container
  // (ke(d)) before drawing, so the fallback is shown only without JavaScript.
  html = html.replace(
    /(<div class="graph-container"[^>]*>)<\/div>/,
    (_match, opening: string) => `${opening}${input.fallbackHtml}</div>`,
  );

  const base = input.basePath.replace(/\/+$/, '');
  const rawScript = String(component.afterDOMLoaded);
  const localGraphPathHook = 'm===""&&(m="index");';
  if (!rawScript.includes(localGraphPathHook)) {
    throw new Error(
      'Unsupported @quartz-community/graph runtime: local graph path normalization hook not found.',
    );
  }
  const script = rawScript
    .replaceAll(UPSTREAM_D3_URL, `${base}/vendor/quartz-graph/d3.min.js`)
    .replaceAll(UPSTREAM_PIXI_URL, `${base}/vendor/quartz-graph/pixi.min.js`)
    // Upstream derives the local graph page id from the URL without a trailing
    // slash, while the validated route-style graph index keys and note links
    // keep their trailing slash. Restore the slash so local graphs resolve the
    // current note and its neighbours and node links stay canonical routes.
    .replace(
      localGraphPathHook,
      `${localGraphPathHook}m.endsWith("/")||(m+="/");if(m==="notes/graph/"){var _kbF=new URLSearchParams(window.location.search).get("focus");if(_kbF&&/^[a-z0-9-]+$/.test(_kbF))m="notes/"+_kbF+"/";}`,
    )
    .replace(/<\/script/gi, '<\\/script');

  return {
    html,
    css: String(component.css),
    script,
  };
}
