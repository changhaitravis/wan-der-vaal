'use strict';

// Preload bridge: exposes a minimal, safe API to the renderer.
// The renderer has no nodeIntegration; OS-level actions go through here.
const { contextBridge, shell } = require('electron');

function openSafeExternal(targetUrl) {
  try {
    const parsed = new URL(targetUrl);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      shell.openExternal(targetUrl);
    }
  } catch {
    // Ignore malformed or unsupported URLs.
  }
}

contextBridge.exposeInMainWorld('electronAPI', {
  openExternal: openSafeExternal
});
