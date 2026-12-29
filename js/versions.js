// Schreibt die Team-Website automatisch, bitte nicht von Hand ändern.
// Projekte, die hier fehlen, zeigen die Version aus projects.js.
const VERSIONS = [
  {
    "name": "Invsee",
    "versions": [
      {
        "version": "0.2.0-beta1",
        "channel": "beta",
        "date": "2026-12-29",
        "text": {
          "de": "Ein paar Rechtschreibfehler behoben.",
          "en": "Fixed some typos."
        }
      },
      {
        "version": "0.2.0-alpha3",
        "channel": "alpha",
        "date": "2026-12-28",
        "text": {
          "de": "Vertauschte Nachrichten bei falsche Commandausführung behoben.",
          "en": "Fixed switched usage messages."
        }
      },
      {
        "version": "0.2.0-alpha2",
        "channel": "alpha",
        "date": "2026-12-28",
        "text": {
          "de": "Plugin konnte durch einen Initialisierungsfehler nicht gestartet werden welcher nun behoben wurde.",
          "en": "Plugin could not start due to an initialization error which has now been fixed."
        }
      },
      {
        "version": "0.2.0-alpha1",
        "channel": "alpha",
        "date": "2026-12-28",
        "text": {
          "de": "Konfiguration der Nachrichten verändert, /ecsee <Spieler>-Command hinzugefügt und die Permissions wurden verändert.",
          "en": "The messages configuration changed, /ecsee <Player>-Command added and the permission got changed."
        }
      },
      {
        "version": "0.1.1",
        "date": "2026-12-28",
        "text": {
          "de": "Das Inventar eines beliebigen Spielers ansehen und bearbeiten hat in der Testphase fehlerfrei funktioniert. Alle Nachrichten sind auf Englisch und Deutsch verfügbar und werden automatisch anhand der Sprache des Spielers ausgesucht.",
          "en": "Viewing and editing the inventory of any online player worked flawlessly during testing. All messages are available in English and German, picked automatically from the player's Minecraft language."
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
  }
];
