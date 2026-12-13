import type { CslLocaleProvider } from "./citeproc-engine.ts";
import enUSLocale from "./locales/locales-en-US.xml";
import frFRLocale from "./locales/locales-fr-FR.xml";
import esESLocale from "./locales/locales-es-ES.xml";
import deDELocale from "./locales/locales-de-DE.xml";
import ptBRLocale from "./locales/locales-pt-BR.xml";
import trTRLocale from "./locales/locales-tr-TR.xml";

/**
 * Production CSL locale provider bundling official, full CSL locale definitions.
 *
 * Official full CSL locales are bundled locally; no runtime
 * download is required. Upstream metadata is preserved.
 *
 * Any unbundled locale returns null, resulting in deterministic fail-closed
 * CSL_LOCALE_UNAVAILABLE diagnostics.
 */
export class BundledCslLocaleProvider implements CslLocaleProvider {
  private readonly locales: Map<string, string>;

  constructor() {
    this.locales = new Map<string, string>([
      ["en-US", enUSLocale],
      ["fr-FR", frFRLocale],
      ["es-ES", esESLocale],
      ["de-DE", deDELocale],
      ["pt-BR", ptBRLocale],
      ["tr-TR", trTRLocale],
    ]);
  }

  retrieveLocale(language: string): string | null {
    return this.locales.get(language) ?? null;
  }
}
