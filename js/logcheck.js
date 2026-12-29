// Dieselben Regeln wie in der logcheck.js vom Discord-Bot. Neue Regeln am besten in beide eintragen.
const clean = text => text.replace(/[`*_~|<>@\r\n]/g, '').slice(0, 80);
const javaOf = classVersion => Number(classVersion) - 44; // class file 65 = Java 21

const rules = [
  {
    find: /class file version (\d+)[^\n]{0,200}?up to (\d+)/,
    say: m => ({
      en: `A plugin needs **Java ${javaOf(m[1])}**, your server runs Java ${javaOf(m[2])}. Update Java.`,
      de: `Ein Plugin braucht **Java ${javaOf(m[1])}**, dein Server läuft mit Java ${javaOf(m[2])}. Aktualisiere Java.`,
    }),
  },
  {
    find: /Unknown\/missing dependency plugins: \[([^\]\n]{1,200})\](?:[^\n]{0,100}? to run '([^'\n]{1,80})')?/g,
    say: m => ({
      en: `Missing plugin: **${clean(m[1])}**${m[2] ? `, needed by ${clean(m[2])}` : ''}. Install it and restart.`,
      de: `Es fehlt ein Plugin: **${clean(m[1])}**${m[2] ? `, gebraucht von ${clean(m[2])}` : ''}. Installiere es und starte neu.`,
    }),
  },
  {
    find: /Unsupported API version ([\d.]+)/,
    say: m => ({
      en: `A plugin is made for Minecraft **${m[1]}** or newer. Update the server or use an older plugin version.`,
      de: `Ein Plugin ist für Minecraft **${m[1]}** oder neuer. Aktualisiere den Server oder nimm eine ältere Plugin-Version.`,
    }),
  },
  {
    find: /Ambiguous plugin name [`']([^`'\n]{1,80})[`']/,
    say: m => ({
      en: `**${clean(m[1])}** is in the plugins folder twice. Delete the old file.`,
      de: `**${clean(m[1])}** liegt doppelt im plugins-Ordner. Lösch die alte Datei.`,
    }),
  },
  {
    find: /org\.yaml\.snakeyaml\.(?:scanner\.ScannerException|parser\.ParserException)(?:[\s\S]{0,600}?line (\d+))?/,
    say: m => ({
      en: `A config file has a YAML error${m[1] ? ` near **line ${m[1]}**` : ''}. Check spaces, tabs and quotes.`,
      de: `Eine Config-Datei hat einen YAML-Fehler${m[1] ? ` bei **Zeile ${m[1]}**` : ''}. Prüf Leerzeichen, Tabs und Anführungszeichen.`,
    }),
  },
  {
    find: /FAILED TO BIND TO PORT|Address already in use/i,
    say: () => ({
      en: 'The **port is already in use**. The server is probably still running in the background.',
      de: 'Der **Port ist schon belegt**. Wahrscheinlich läuft der Server noch im Hintergrund.',
    }),
  },
  {
    find: /java\.lang\.OutOfMemoryError/,
    say: () => ({
      en: 'The server **ran out of memory**. Give it more RAM with `-Xmx`.',
      de: 'Dem Server ging der **Arbeitsspeicher aus**. Gib ihm mit `-Xmx` mehr RAM.',
    }),
  },
  {
    find: /You need to agree to the EULA/,
    say: () => ({
      en: 'The **EULA** is not accepted yet. Read it and set `eula=true` in `eula.txt`.',
      de: 'Die **EULA** ist noch nicht akzeptiert. Lies sie und setz `eula=true` in der `eula.txt`.',
    }),
  },
  {
    find: /java\.lang\.(?:NoSuchMethodError|NoSuchFieldError|NoClassDefFoundError)/,
    say: () => ({
      en: 'A plugin **probably does not match** your server version or another plugin. Update it.',
      de: 'Ein Plugin **passt wahrscheinlich nicht** zu deiner Server-Version oder einem anderen Plugin. Aktualisiere es.',
    }),
  },
  {
    find: /Error occurred while enabling ([^\n(]{1,80})/g,
    say: m => ({
      en: `**${clean(m[1]).trim()}** crashed while starting.`,
      de: `**${clean(m[1]).trim()}** ist beim Starten abgestürzt.`,
    }),
  },
  {
    find: /Can't keep up!/g,
    atLeast: 5,
    say: () => ({
      en: 'The server is **overloaded** again and again. A profile from the plugin spark shows why.',
      de: 'Der Server ist **immer wieder überlastet**. Ein Profil mit dem Plugin spark zeigt, warum.',
    }),
  },
];

function checkLog(text) {
  const problems = [];
  for (const { find, say, atLeast = 1 } of rules) {
    const hits = find.global ? [...text.matchAll(find)] : [text.match(find)].filter(Boolean);
    if (hits.length < atLeast) continue;
    for (const hit of atLeast > 1 ? hits.slice(0, 1) : hits) {
      const problem = say(hit);
      if (!problems.some(p => p.en === problem.en)) problems.push(problem);
    }
  }
  return {
    server: text.match(/This server is running (\w{1,30}) version/)?.[1] ?? null,
    minecraft: text.match(/Starting minecraft server version ([\w.-]{1,30})/i)?.[1] ?? text.match(/\(MC: ([\w.-]{1,30})\)/)?.[1] ?? null,
    java: text.match(/Running Java (\d{1,3})/)?.[1] ?? null,
    problems: problems.slice(0, 10),
  };
}
