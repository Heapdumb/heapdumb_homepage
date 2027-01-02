// Schreibt die Team-Website automatisch, bitte nicht von Hand ändern.
// Projekte, die hier fehlen, zeigen die Version aus projects.js.
const VERSIONS = [
  {
    "name": "Invsee",
    "versions": [
      {
        "version": "0.2.3",
        "date": "2027-01-01",
        "link": "https://github.com/Heapdumb/Invsee/releases/tag/v0.2.3",
        "text": {
          "de": "Der Logger-Bug wurde behoben.",
          "en": "The Logger-Bug got fixed"
        }
      },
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
        "version": "0.2.2-beta2",
        "channel": "beta",
        "date": "2027-01-02",
        "link": "https://github.com/Heapdumb/Server-Essentials/releases/tag/v0.2.2-beta2",
        "text": {
          "de": "Der Fehler, dass Nachrichten bei Befehlen wie /food zwei Mal gesendet wurden, wurde behoben.",
          "en": "The bug that messages with commands like /food got sent twice."
        }
      },
      {
        "version": "0.2.2-beta1",
        "channel": "beta",
        "date": "2027-01-02",
        "link": "https://github.com/Heapdumb/Server-Essentials/releases/tag/v0.2.2-beta1",
        "text": {
          "de": "Kleine Bugfixes.",
          "en": "Small bugfixes."
        }
      },
      {
        "version": "0.2.2-alpha1",
        "channel": "alpha",
        "date": "2027-01-01",
        "link": "https://github.com/Heapdumb/Server-Essentials/releases/tag/v0.2.2-alpha1",
        "text": {
          "de": "/msg- und /r-Command hinzugefügt.",
          "en": "/msg- und /r-Command added."
        }
      },
      {
        "version": "0.2.1-alpha1",
        "channel": "alpha",
        "date": "2027-01-01",
        "link": "https://github.com/Heapdumb/Server-Essentials/releases/tag/v0.2.1-alpha1",
        "text": {
          "de": "Wetter-Command hinzugefügt.",
          "en": "Weather-Command added."
        }
      },
      {
        "version": "0.2.0",
        "date": "2027-01-01",
        "link": "https://github.com/Heapdumb/Server-Essentials/releases/tag/v0.2.0",
        "text": {
          "de": "Der Logger-Bug wurde behoben.",
          "en": "The Logger-Bug got fixed."
        }
      }
    ]
  }
];
