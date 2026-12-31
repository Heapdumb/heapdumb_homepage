// Schreibt die Team-Website automatisch, bitte nicht von Hand ändern.
// Projekte, die hier fehlen, zeigen die Version aus projects.js.
const VERSIONS = [
  {
    "name": "Invsee",
    "versions": [
      {
        "version": "0.2.2",
        "date": "2026-12-30",
        "link": "https://github.com/Heapdumb/Invsee/releases/tag/v0.2.2",
        "text": {
          "de": "Eine GPL-3 Lizenz wurde zum Projekt hinzugefügt.",
          "en": "Added a GPL-3 license to the project."
        }
      },
      {
        "version": "0.2.1",
        "date": "2026-12-29",
        "link": "https://github.com/Heapdumb/Invsee/releases/tag/v0.2.1",
        "text": {
          "de": "Bessere Lesbarkeit und Funktionalität der beiden Konfigurationsdateien für die Nachrichten.",
          "en": "Better readability and functionality of the config files for the messages."
        }
      },
      {
        "version": "0.2.1-beta1",
        "channel": "beta",
        "date": "2026-12-29",
        "text": {
          "de": "Bessere Lesbarkeit und Funktionalität der beiden Konfigurationsdateien für die Nachrichten.",
          "en": "Better readability and functionality of the config files for the messages."
        }
      },
      {
        "version": "0.2.0",
        "date": "2026-12-29",
        "link": "https://github.com/Heapdumb/Invsee/releases/tag/v0.2.0",
        "text": {
          "de": "Alle Tests liefen fehlerfrei.",
          "en": "All tests went without any errors"
        }
      },
      {
        "version": "0.2.0-beta1",
        "channel": "beta",
        "date": "2026-12-29",
        "text": {
          "de": "Ein paar Rechtschreibfehler behoben.",
          "en": "Fixed some typos."
        }
      }
    ]
  },
  {
    "name": "PactSMP",
    "versions": [
      {
        "version": "0.3.0",
        "channel": "alpha",
        "date": "2026-12-27",
        "text": {
          "de": "Einen Befehl zum Wechseln der Hauptsprache des Plugins hinzugefügt.",
          "en": "Added a command to switch the main language of the plugin."
        }
      }
    ]
  },
  {
    "name": "Server-Essentials",
    "versions": [
      {
        "version": "0.1.1-beta3",
        "channel": "beta",
        "date": "2026-12-31",
        "link": "https://github.com/Heapdumb/Server-Essentials/releases/tag/v0.1.1-beta3",
        "text": {
          "de": "Einige Fehler wurden behoben.",
          "en": "Some bugfixes."
        }
      },
      {
        "version": "0.1.1-beta2",
        "channel": "beta",
        "date": "2026-12-31",
        "link": "https://github.com/Heapdumb/Server-Essentials/releases/tag/v0.1.1-beta2",
        "text": {
          "de": "Der Fehler, dass Nachricht nicht richtig angezeigt wurden, wurde behoben.",
          "en": "Fixed the bug that messages were not displayed properly."
        }
      },
      {
        "version": "0.1.1-beta1",
        "channel": "beta",
        "date": "2026-12-31",
        "link": "https://github.com/Heapdumb/Server-Essentials/releases/tag/v0.1.1-beta1",
        "text": {
          "de": "Bessere Funktionalität zum /gamemode-Command hinzugefügt. Kleine Bugfixes bei anderen Commands.",
          "en": "Added better functionality to the /gamemode-Command. Small bugfixes with other commands"
        }
      },
      {
        "version": "0.1.0-alpha3",
        "channel": "alpha",
        "date": "2026-12-31",
        "link": "https://github.com/Heapdumb/Server-Essentials/releases/tag/v0.1.0-alpha3",
        "text": {
          "de": "Grundlegende Features eingebaut.",
          "en": "Basic features implemented"
        }
      },
      {
        "version": "0.0.1-alpha1",
        "channel": "alpha",
        "date": "2026-12-31",
        "link": "https://github.com/Heapdumb/Server-Essentials/releases/tag/v0.0.1-alpha1",
        "text": {
          "de": "Drei neue Commands wurden zu dem Plugin hinzugefügt.",
          "en": "Three new command got added to the plugin."
        }
      }
    ]
  }
];
