// ============================================================
//  Alle Projekte. Neues Projekt: einen Block kopieren, einfügen
//  und ausfüllen. Das oberste steht auf der Startseite ganz groß.
//
//  name      Name vom Projekt
//  status    'released', 'running', 'testing', 'development',
//            'planned' oder 'paused' (bestimmt auch die Farbe)
//  version   z. B. 'Alpha 0.3.0', steht dann statt dem Status  (optional)
//  facts     Zeilen rechts in der Karte: [Name, Wert]          (optional)
//  text      Beschreibung auf Deutsch und Englisch
//  features  Liste mit Funktionen, nur auf der Projektseite    (optional)
//  links     Knöpfe, der erste ist hervorgehoben               (optional)
//            Ohne url führt ein Knopf automatisch zur neuesten Version:
//            {text: 'Download'}
//            Den Link dafür trägt die Team-Website ein. Gibt es noch
//            keinen, ist der Knopf grau.
//            Mit off: true wird ein Knopf grau und ist nicht
//            anklickbar, egal ob es einen Link gibt:
//            {text: 'Modrinth', off: true}
//
//  Ist ein Text in beiden Sprachen gleich, reicht 'Text'
//  statt { de: 'Text', en: 'Text' }.
// ============================================================
const PROJECTS = [

    {
        name: 'Invsee',
        status: 'released',
        version: '',
        facts: [
            [{de: 'Für', en: 'For'}, 'Paper: 1.21.11 - 26.4.1'],
            [{de: 'Sprachen', en: 'Languages'}, {de: 'DE und EN', en: 'DE and EN'}],
        ],
        text: {
            de: 'Über einen Befehl das Inventar jedes Spielers einsehen und/oder Dinge herausnehmen bzw. verschieben.',
            en: 'Taking items out of a players inventory or seeing the whole inventory through a command.',
        },
        links: [
            {text: 'Download'},
            {text: 'GitHub', url: 'https://github.com/Heapdumb/Invsee/'},
        ],
    },

    {
        name: {de: 'MOTD-Designer', en: 'MOTD designer'},
        status: 'running',
        facts: [
            [{de: 'Preis', en: 'Price'}, {de: 'Kostenlos!', en: 'Free!'}]
        ],
        text: {
            de: 'Gestalte den Text für die Serverliste mit Farben, Verläufen und Icon, und sieh sofort, wie er in Minecraft aussieht.',
            en: 'Design the text for your server list with colors, gradients and an icon, and see right away how it looks in Minecraft.',
        },
        links: [
            {text: {de: 'MOTD gestalten', en: 'Design a MOTD'}, url: {de: 'https://motd.heapdumb.de/?lang=de', en: 'https://motd.heapdumb.de/?lang=en'}},
        ],
    },

    {
        name: {de: 'Log-Prüfer', en: 'Log checker'},
        status: 'running',
        facts: [
            [{de: 'Preis', en: 'Price'}, {de: 'Kostenlos!', en: 'Free!'}]
        ],
        text: {
            de: 'Server-Log einfügen und sofort sehen, was nicht stimmt und wie du es behebst.',
            en: 'Paste your server log and see right away what is wrong and how to fix it.',
        },
        links: [
            {text: {de: 'Log prüfen', en: 'Check a log'}, url: 'logs.html'},
        ],
    },

    {
        name: 'Vanish',
        status: 'planned',
        version: '',
        facts: [
            [{de: 'Für', en: 'For'}, 'Paper: 1.21.11 - 26.4.1'],
            [{de: 'Sprachen', en: 'Languages'}, {de: 'DE und EN', en: 'DE and EN'}],
        ],
        text: {
            de: 'Mache dich für andere Spieler auf dem Server unsichtbar.',
            en: 'Make yourself invisible from other players on the server.',
        },
        links: [
            {text: 'Download'},
            {text: 'GitHub', off: true},
        ],
    },

    {
        name: 'Server-Essentials',
        status: 'planned',
        version: '',
        facts: [
            [{de: 'Für', en: 'For'}, 'Paper: 1.21.11 - 26.4.1'],
            [{de: 'Sprachen', en: 'Languages'}, {de: 'DE und EN', en: 'DE and EN'}],
        ],
        text: {
            de: 'Die Grundlagen die so gut wie jeder Server braucht!',
            en: 'The fundamentals almost every server needs!',
        },
        links: [
            {text: 'Download'},
            {text: 'GitHub', off: true},
        ],
    },

    /*{
        name: 'PactSMP',
        status: 'paused',
        version: 'Alpha 0.3.0',
        facts: [
            [{de: 'Für', en: 'For'}, 'Paper: 1.21.11 - 26.4.1'],
            [{de: 'Sprachen', en: 'Languages'}, {de: 'DE und EN', en: 'DE and EN'}],
            [{de: 'Pakte', en: 'Pacts'}, '4'],
        ],
        text: {
            de: 'Jeder Spieler startet mit einem Pakt aus einer Kraft und einem Nachteil. Besiegst du jemanden, stiehlst du seinen, samt Nachteil.',
            en: 'Everyone starts with a pact: one power, one curse. Defeat a player and you steal theirs, including the curse.',
        },
        features: [
            {de: 'Vier Pakte: Glut, Schatten, Gier und Wind', en: 'Four pacts: Ember, Shadow, Greed and Wind'},
            {de: 'Scoreboard und Pakt-Symbole in der Tab-Liste', en: 'Scoreboard and pact symbols in the tab list'},
            {
                de: 'Pakt-Limit und Wartezeit in der Config einstellbar',
                en: 'Pact limit and steal cooldown in the config'
            },
            {de: 'Funktioniert mit deinem Permissions-Plugin', en: 'Works with your permissions plugin'},
        ],
        links: [
            {text: 'Modrinth', off: true},
            {text: 'GitHub', url: 'https://github.com/Heapdumb/PactSMP'}
        ],
    },*/

    {
        name: {de: 'Farb-Generator', en: 'Colour generator'},
        status: 'planned',
        facts: [
            [{de: 'Preis', en: 'Price'}, {de: 'Kostenlos!', en: 'Free!'}]
        ],
        text: {
            de: 'Farben und Verläufe für Minecraft-Texte bauen und den Code kopieren.',
            en: 'Build colours and gradients for Minecraft texts and copy the code.',
        },
        links: [
            {text: 'Generator', off: true},
        ],
    },

    {
        name: 'Heapdumb-Bot',
        status: 'running',
        text: {
            de: 'Hilft auf unserem Discord beim Support und prüft Server-Logs auf häufige Fehler.',
            en: 'Helps with support on our Discord and checks server logs for common problems.',
        },
        links: [
            {text: {de: 'Zum Discord', en: 'Join the Discord'}, url: 'https://discord.gg/VXWcBRu4Sj'},
        ],
    },

    /* ---------- Vorlage ----------
    {
      name: 'Mein Plugin',
      status: 'development',
      version: '0.1.0',
      facts: [
        [{ de: 'Für', en: 'For' }, 'Paper 1.21.11'],
      ],
      text: {
        de: 'Was das Plugin macht, in ein bis zwei Sätzen.',
        en: 'What the plugin does, in one or two sentences.',
      },
      features: [
        { de: 'Erste Funktion', en: 'First feature' },
        { de: 'Zweite Funktion', en: 'Second feature' },
      ],
      links: [
        { text: 'Download' },
        { text: 'Modrinth', url: 'https://modrinth.com/plugin/...' },
        { text: 'GitHub', url: 'https://github.com/heapdumb/...' },
      ],
    },
    */
];