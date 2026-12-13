# Feuillets CSL

[English](README.md)

Feuillets CSL est le moteur de citations facultatif de [Feuillets](https://github.com/Sargon01/Feuillets) pour Obsidian. Il traite localement les citations et bibliographies avec Citation Style Language (CSL). Feuillets fournit l’interface et les ressources bibliographiques.

## Installation

Installez et activez Feuillets et Feuillets CSL dans Obsidian 1.13.0 ou ultérieur. Pour une installation manuelle, téléchargez `main.js` et `manifest.json` depuis une [version publiée](https://github.com/Sargon01/Feuillets-CSL/releases), placez-les dans `.obsidian/plugins/feuillets-csl/`, puis rechargez Obsidian et activez l’extension.

Configurez la bibliographie BibTeX/BibLaTeX et le style CSL dans Feuillets, puis utilisez les citations Pandoc dans vos documents. Consultez le [guide anglais](README.md) pour les détails et la compatibilité.

## Langues bibliographiques

Le moteur prend en charge les six locales **`fr-FR`**, **`en-US`**, **`es-ES`**, **`de-DE`**, **`pt-BR`** et **`tr-TR`**. Les fichiers XML complets du [projet CSL officiel](https://github.com/citation-style-language/locales) sont embarqués localement et ne nécessitent aucun téléchargement à l’exécution. La sélection disponible dépend des possibilités de la version de Feuillets utilisée.

Si Feuillets ne fournit pas de locale, le moteur utilise `en-US`. Une locale demandée mais non prise en charge produit une erreur au lieu de changer silencieusement de langue.

Feuillets CSL est distribué sous [AGPL-3.0-or-later](LICENSE). Les licences et attributions des composants tiers figurent dans [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
