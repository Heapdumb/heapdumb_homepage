// ============================================================
//  Alle Projekte. Neues Projekt: einen Block kopieren, oben
//  einfügen und ausfüllen. Das oberste steht ganz vorne.
//
//  name      Name vom Projekt
//  status    'released', 'testing', 'development', 'planned' oder 'paused'
//  versions  z. B. 'Paper 1.21.11'                       (optional)
//  color     'orange', 'yellow', 'purple' oder 'grey'
//  text      Beschreibung auf Deutsch und Englisch
//  features  Liste mit Funktionen                        (optional)
//  links     Knöpfe, der erste ist hervorgehoben         (optional)
//
//  Ist ein Text in beiden Sprachen gleich, reicht 'Text'
//  statt { de: 'Text', en: 'Text' }.
// ============================================================
const PROJECTS = [
    {
        name: 'PactSMP',
        status: 'testing',
        versions: 'Paper 1.21.11',
        color: 'orange',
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
            {de: 'Funktioniert mit deinem Rechte-Plugin', en: 'Works with your permissions plugin'},
        ],
        links: [
            {text: {de: 'Demo ausprobieren', en: 'Try the demo'}, url: 'index.html#try'},
            {text: 'Modrinth', url: 'https://modrinth.com/plugin/pactsmp'},
            {text: 'GitHub', url: 'https://github.com/Heapdumb/PactSMP'}
        ],
    },

    /* ---------- Vorlage ----------
    {
      name: 'Mein Plugin',
      status: 'development',
      versions: 'Paper 1.21.11',
      color: 'purple',
      text: {
        de: 'Was das Plugin macht, in ein bis zwei Sätzen.',
        en: 'What the plugin does, in one or two sentences.',
      },
      features: [
        { de: 'Erste Funktion', en: 'First feature' },
        { de: 'Zweite Funktion', en: 'Second feature' },
      ],
      links: [
        { text: 'Modrinth', url: 'https://modrinth.com/plugin/...' },
        { text: 'GitHub', url: 'https://github.com/heapdumb/...' },
      ],
    },
    */
];
