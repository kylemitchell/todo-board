// Preload script - runs in a context that has access to both
// the DOM and Node.js APIs, but is isolated from the main renderer
// For this app, we don't need any special Node.js access since
// everything uses localStorage, so this file can be minimal

window.addEventListener('DOMContentLoaded', () => {
  // App is ready
});

