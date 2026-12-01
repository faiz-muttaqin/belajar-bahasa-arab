/**
 * Shared, non-persistent choice for every root-family view on the page (same approach as
 * `roleColourPrefs` in VP-02). It resets on reload on purpose: persisting a setting needs a schema
 * version and export/import (AGENTS.md). Only ever changed from a click, never during prerender.
 */
export const rootKindPrefs = $state({ noColour: false });
