// Gemeinsam für alle Seiten: Sprache, Darkmode und Projekte
const $ = id => document.getElementById(id);

// Deutsche Texte. Die englischen stehen direkt im HTML.
const DE = {
    navProjects: 'Projekte',
    h1: 'Hallo, wir sind Heapdumb.',
    intro: 'Wir bauen Plugins für Minecraft-Server.',
    ask: 'Fragen oder eine Idee?',
    askLink: 'Komm auf den Discord',
    demoP: 'So funktioniert PactSMP: Jeder Kill stiehlt einen zufälligen Pakt. Drei kannst du haben, und jeder bringt seinen Nachteil mit.',
    projectsH: 'Projekte',
    projectsP: 'Alles, woran wir arbeiten und was du schon benutzen kannst.',
    ideaH: 'Dir fehlt ein Plugin oder ein System?',
    ideaP: 'Schreib uns auf Discord, was dein Server braucht. Vielleicht steht es bald hier.',
    demoH: 'Besieg jemanden und schau, was du bekommst',
    mineH: 'Deine Pakte',
    foeH: 'Besiege einen Spieler',
    elseH: 'Oder das hier',
    lava: 'Ins Void fallen',
    again: 'Neu starten',
    note: 'Vereinfachte Demo. Im Spiel kannst du denselben Spieler nur alle 30 Minuten bestehlen.',
    joinH: 'Welcher Pakt fehlt noch?',
    joinP: 'Schreib uns deine Idee auf Discord: eine starke Kraft und ein fairer Nachteil. Dort suchen wir auch Leute zum Testen.',
    join1: 'Zum Discord',
    missingH: 'Diese Seite gibt es nicht',
    missingP: 'Vielleicht ist sie umgezogen, oder in der Adresse steckt ein Tippfehler.',
    missingHome: 'Zur Homepage',
    missingProjects: 'Alle Projekte',
    logH: 'Log-Prüfer für Minecraft-Server',
    logP: 'Füg dein Server-Log ein und sieh, was nicht stimmt und wie du es behebst. Dein Log bleibt in deinem Browser und wird nicht hochgeladen.',
    logLabel: 'Dein Log',
    logHint: 'Du findest es auf deinem Server unter logs/latest.log. Du kannst die Datei auch hierher ziehen.',
    logCheck: 'Log prüfen',
    logFile: 'Datei auswählen',
    logExample: 'Beispiel zeigen',
    logHelpH: 'Du kommst nicht weiter?',
    logHelpP: 'Frag auf unserem Discord. Wir helfen bei jedem Minecraft-Server, nicht nur bei unseren eigenen Plugins.',
    imprint: 'Impressum',
    privacy: 'Datenschutz',
    foot: 'Heapdumb. Kein offizielles Minecraft-Produkt. Nicht von Mojang oder Microsoft genehmigt oder mit ihnen verbunden.'
};
const STATUS = {
    released: {de: 'Fertig', en: 'Released'},
    running: {de: 'Läuft', en: 'Running'},
    testing: {de: 'Im Test', en: 'In testing'},
    development: {de: 'In Arbeit', en: 'In development'},
    planned: {de: 'Geplant', en: 'Planned'},
    paused: {de: 'Pausiert', en: 'Paused'}
};

// ---------- Adressen ohne .html ----------
// GitHub findet zu /projects von selbst die projects.html. Alte Links mit .html gehen weiter, oben steht dann die kurze Adresse
if (location.hostname === 'heapdumb.de') {
    if (location.pathname.endsWith('.html')) history.replaceState(null, '', location.pathname.replace(/(index)?\.html$/, '') + location.search + location.hash);
} else document.addEventListener('click', event => {
    // Am PC kann das nicht jede Vorschau, deshalb hängt hier ein Klick das .html wieder an
    const link = event.target.closest?.('a[href]');
    if (!link || link.origin !== location.origin || link.protocol !== location.protocol || /\.\w+$/.test(link.pathname)) return;
    event.preventDefault();
    location.href = link.pathname.replace(/\/$/, '/index') + '.html' + link.search + link.hash;
});

let lang = 'en';
const listeners = [];
const onLanguage = run => {
    listeners.push(run);
    run()
};
const translateTo = (text, l) => typeof text === 'string' ? text : text?.[l] ?? text?.en ?? text?.de ?? '';
const translate = text => translateTo(text, lang);

// ---------- Projekte aus projects.js ----------
const make = (tag, text, cls) => {
    const e = document.createElement(tag);
    if (text) e.textContent = text;
    if (cls) e.className = cls;
    return e
};
const slug = project => translateTo(project.name, 'en').toLowerCase().replace(/[^a-z0-9]+/g, '-');

// ---------- Versionen aus versions.js ----------
const versionsOf = project => {
    const names = [translateTo(project.name, 'de'), translateTo(project.name, 'en')].map(name => name.toLowerCase());
    return (typeof VERSIONS === 'undefined' ? [] : VERSIONS).find(entry => names.includes(entry.name.toLowerCase()))?.versions ?? [];
};
// Farbiges Schild wie auf der Team-Website. Ohne Kanal ist es eine fertige Version
const CHANNELS = {alpha: 'Alpha', beta: 'Beta', release: 'Release'};
const badge = v => {
    const channel = CHANNELS[v.channel] ? v.channel : 'release';
    return make('span', CHANNELS[channel], 'badge ' + channel);
};
// Die neueste Version mit Schild, sonst Version oder Status aus projects.js
const hasVersion = project => versionsOf(project).length > 0 || Boolean(translate(project.version));
function mark(project) {
    const newest = versionsOf(project)[0];
    if (!newest) return make('span', translate(project.version) || translate(STATUS[project.status] ?? project.status), 'mark ' + project.status);
    const box = make('span', '', 'version');
    box.append(make('span', newest.version), badge(newest));
    return box;
}

// Die letzten Versionen zum Aufklappen
const unfolded = new Set(); // bleibt beim Wechsel der Sprache offen
function versionList(project) {
    const box = make('details', '', 'history'), list = make('ul'), key = slug(project);
    box.open = unfolded.has(key);
    box.ontoggle = () => box.open ? unfolded.add(key) : unfolded.delete(key);
    list.append(...versionsOf(project).map((v, i) => {
        const item = make('li'), head = make('div');
        head.append(make('b', v.version), badge(v));
        if (i === 0) head.append(make('span', lang === 'de' ? 'Neueste' : 'Latest', 'badge newest'));
        if (v.date) head.append(make('span', new Date(v.date + 'T12:00').toLocaleDateString(lang === 'de' ? 'de-AT' : 'en-GB', {day: 'numeric', month: 'long', year: 'numeric'}), 'soft'));
        if (v.link) {
            const a = make('a', lang === 'de' ? 'Ansehen' : 'View');
            a.href = v.link;
            a.setAttribute('aria-label', `${a.textContent}: ${v.version}`);
            head.append(a);
        }
        item.append(head);
        if (translate(v.text)) item.append(make('p', translate(v.text), 'soft'));
        return item;
    }));
    box.append(make('summary', lang === 'de' ? 'Letzte Versionen' : 'Latest versions'), list);
    return box;
}

// Große weiße Karte. Auf der Projektseite mit Funktionen
function bigCard(project, tag, label, withFeatures) {
    const card = make('article', '', 'card'), about = make('div', '', 'about');
    card.id = slug(project);
    if (label) about.append(make('span', label, 'soft'));
    about.append(make(tag, translate(project.name)), make('p', translate(project.text), 'soft'));
    if (withFeatures && project.features?.length) {
        const list = make('ul');
        list.append(...project.features.map(f => make('li', translate(f))));
        about.append(list);
    }
    if (project.links?.length) {
        const row = make('div', '', 'row');
        // Ohne url führt ein Knopf zur neuesten Version, die einen Link hat. Gibt es noch keine, bleibt er grau
        const newest = versionsOf(project).find(v => v.link)?.link;
        const links = project.links.map(link => ({text: link.text, url: link.off ? '' : translate(link.url) || newest}));
        const first = links.find(link => link.url);
        links.forEach(link => {
            const a = make('a', translate(link.text), !link.url ? 'btn off' : link === first ? 'btn' : 'btn line');
            if (!link.url) {
                a.title = lang === 'de' ? 'Kommt bald' : 'Coming soon';
                a.setAttribute('role', 'link');
                a.setAttribute('aria-disabled', 'true');
            } else a.href = link.url;
            row.append(a)
        });
        about.append(row);
    }
    const facts = make('dl');
    const fact = (name, value) => {
        const line = make('div'), dd = make('dd');
        dd.append(value);
        line.append(make('dt', name), dd);
        facts.append(line)
    };
    fact(hasVersion(project) ? 'Version' : 'Status', mark(project));
    project.facts?.forEach(([name, value]) => fact(translate(name), translate(value)));
    card.append(about, facts);
    if (withFeatures && versionsOf(project).length) card.append(versionList(project));
    return card;
}

// Kleine Karte auf der Startseite, führt zur Projektseite
function smallCard(project) {
    const card = make('a', '', 'mini'), head = make('div');
    card.href = 'projects#' + slug(project);
    head.append(make('b', translate(project.name)), mark(project));
    card.append(head, make('p', translate(project.text), 'soft'));
    return card;
}

const all = typeof PROJECTS === 'undefined' ? [] : PROJECTS;
if (!all.length && ($('newest') || $('projects'))) console.error('Keine Projekte gefunden. Ist in js/projects.js ein Komma oder eine Klammer falsch?');

if ($('newest') && all.length) onLanguage(() => {
    $('newest').replaceChildren(bigCard(all[0], 'h2', lang === 'de' ? 'Neuestes Projekt' : 'Newest project'));
    $('more').replaceChildren(...all.slice(1, 5).map(smallCard));
});
if ($('projects')) onLanguage(() => $('projects').replaceChildren(...all.map(p => bigCard(p, 'h2', '', true))));

// ---------- Sprache ----------
const keyed = [...document.querySelectorAll('[data-k]')], EN = {};
for (const e of keyed) EN[e.dataset.k] = e.textContent;

function setLang(l) {
    lang = l;
    document.documentElement.lang = l;
    $('docs').textContent = l === 'de' ? 'Doku' : 'Docs';
    for (const id of ['status', 'tools']) $(id).href = `https://${id}.heapdumb.de/?lang=${l}`;
    $('dev').href = 'https://dev.heapdumb.de/' + (l === 'de' ? 'de/' : '');
    $('docs').href = 'https://docs.heapdumb.de/' + (l === 'de' ? 'de/' : '');
    const t = l === 'de' ? DE : EN;
    for (const e of keyed) e.textContent = t[e.dataset.k] ?? EN[e.dataset.k];
    $('lang').setAttribute('aria-checked', l === 'en');
    listeners.forEach(run => run());
}

$('lang').onclick = () => {
    const l = lang === 'de' ? 'en' : 'de';
    setLang(l);
    if (asked) history.replaceState(null, '', location.pathname + location.hash); // sonst gilt nach dem Neuladen wieder die alte Sprache
    try {
        localStorage.setItem('lang', l)
    } catch {
    }
};

// ---------- Darkmode (Startwert kommt aus theme.js) ----------
const isDark = () => document.documentElement.dataset.theme === 'dark';
const labelTheme = () => {
    const text = lang === 'de' ? (isDark() ? 'Heller Modus' : 'Dunkler Modus') : (isDark() ? 'Light mode' : 'Dark mode');
    $('theme').title = text;
    $('theme').setAttribute('aria-label', text);
};
$('theme').onclick = () => {
    const theme = isDark() ? 'light' : 'dark';
    document.documentElement.dataset.theme = theme;
    labelTheme();
    try {
        localStorage.setItem('theme', theme)
    } catch {
    }
};
onLanguage(labelTheme);

let first = 'en'; // Standard, eine eigene Auswahl wird gemerkt
try {
    const s = localStorage.getItem('lang');
    if (s === 'de' || s === 'en') first = s
} catch {
}
// Links von der Doku geben die Sprache mit: ?lang=de
const asked = new URLSearchParams(location.search).get('lang');
if (asked === 'de' || asked === 'en') first = asked;
setLang(first);

// Beim Öffnen gleiten die Karten herein, beim Wechsel der Sprache nicht nochmal
document.documentElement.classList.add('enter');
setTimeout(() => document.documentElement.classList.remove('enter'), 1000);

// Kommt man über ein Projekt, öffnet sich die Seite oben, scrollt zur Karte und lässt sie kurz aufleuchten.
// Das # muss vorher aus der Adresse, sonst springt der Browser selbst sofort hin
const wanted = document.getElementById(location.hash.slice(1));
if (wanted?.closest('#projects')) {
    const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, key = wanted.id;
    history.replaceState(null, '', location.pathname + location.search);
    const card = () => document.getElementById(key); // immer neu suchen, beim Wechsel der Sprache entsteht eine neue Karte
    const glow = () => {
        card().classList.add('found');
        setTimeout(() => card().classList.remove('found'), 1600);
    };
    const scroll = () => {
        const goal = Math.min(card().getBoundingClientRect().top - 20 + scrollY, document.documentElement.scrollHeight - innerHeight);
        if (goal - scrollY < 2) return glow(); // liegt schon oben
        let done = false;
        const finish = () => { if (!done) glow(); done = true; };
        addEventListener('scrollend', finish, {once: true});
        setTimeout(finish, 1500); // für Browser ohne scrollend
        card().scrollIntoView({behavior: 'smooth'});
    };
    const go = () => {
        if (calm) return card().scrollIntoView();
        scrollTo(0, 0);
        setTimeout(scroll, 350);
    };
    if (document.readyState === 'complete') go(); else addEventListener('load', go, {once: true});
} else if (wanted) wanted.scrollIntoView();
