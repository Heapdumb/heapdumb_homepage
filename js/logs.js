// Log-Prüfer auf logs.html. Alles läuft im Browser, es wird nichts hochgeladen.
const MAX_LOG = 20 * 1024 * 1024;
const MAX_SHOWN = 200000; // Größere Dateien machen das Textfeld langsam, sie werden nur geprüft
let loaded = ''; // Inhalt so einer großen Datei
let shown = null; // letztes Ergebnis, damit es beim Wechsel der Sprache mitkommt

const EXAMPLE = `[12:00:01 INFO]: Running Java 21 (OpenJDK 64-Bit Server VM) on Linux
[12:00:03 INFO]: Starting minecraft server version 1.21.11
[12:00:04 ERROR]: [DirectoryProviderSource] Error loading plugin: Unknown/missing dependency plugins: [Vault]. Please download and install these plugins to run 'MyShop'.
[12:00:05 ERROR]: Cannot load configuration from stream
org.yaml.snakeyaml.scanner.ScannerException: while scanning for the next token
 in 'string', line 14, column 1:
[12:00:09 WARN]: **** FAILED TO BIND TO PORT!`;

// Macht aus **fett** und `code` echte Elemente, ohne innerHTML
function rich(text) {
    const box = make('span');
    for (const part of text.split(/(\*\*[^*]+\*\*|`[^`]+`)/)) {
        if (part.startsWith('**')) box.append(make('b', part.slice(2, -2)));
        else if (part.startsWith('`')) box.append(make('code', part.slice(1, -1)));
        else box.append(part);
    }
    return box;
}

function showResult() {
    if (!shown) return;
    const de = lang === 'de', box = $('result');
    box.hidden = false;
    if (shown.error) {
        box.replaceChildren(make('h2', translate(shown.error)));
        return;
    }
    const {problems, server, minecraft, java} = shown;
    const count = problems.length;
    const title = !count ? (de ? 'Kein bekanntes Problem gefunden' : 'No known problem found')
        : count === 1 ? (de ? '1 Problem gefunden' : '1 problem found')
        : de ? `${count} Probleme gefunden` : `${count} problems found`;
    box.replaceChildren(make('h2', title));
    const facts = [server, minecraft && `Minecraft ${minecraft}`, java && `Java ${java}`].filter(Boolean);
    if (facts.length) box.append(make('p', facts.join(', '), 'soft'));
    if (count) {
        const list = make('ol');
        list.append(...problems.map(problem => {
            const item = make('li');
            item.append(rich(translate(problem)));
            return item;
        }));
        box.append(list);
    } else box.append(make('p', de
        ? 'Der Prüfer kennt nur häufige Fehler. Läuft trotzdem etwas nicht, zeig uns das Log auf dem Discord.'
        : 'The checker only knows common errors. If something still does not work, show us the log on Discord.', 'soft'));
}

function show(result) {
    shown = result;
    showResult();
    $('result').focus({preventScroll: true});
    $('result').scrollIntoView({block: 'nearest'});
}
const fail = (de, en) => show({error: {de, en}});

function check() {
    const text = $('log').value || loaded;
    if (!text.trim()) return fail('Füg zuerst ein Log ein.', 'Paste a log first.');
    show(checkLog(text));
}

async function readFile(file) {
    if (!file) return;
    const tooBig = () => fail('Die Datei ist zu groß. Nimm eine unter 20 MB.', 'The file is too large. Use one under 20 MB.');
    if (file.size > MAX_LOG) return tooBig();
    try {
        let stream = file.stream();
        if (/\.gz$/i.test(file.name)) stream = stream.pipeThrough(new DecompressionStream('gzip'));
        const reader = stream.getReader(), decoder = new TextDecoder();
        let text = '', size = 0;
        for (;;) {
            const {done, value} = await reader.read();
            if (done) break;
            size += value.length;
            if (size > MAX_LOG) {
                reader.cancel();
                return tooBig();
            }
            text += decoder.decode(value, {stream: true});
        }
        text += decoder.decode();
        const big = text.length > MAX_SHOWN;
        loaded = big ? text : '';
        $('log').value = big ? '' : text;
        $('log').placeholder = big ? file.name : '';
        check();
    } catch {
        fail('Die Datei lässt sich nicht lesen.', 'The file cannot be read.');
    }
}

$('logform').onsubmit = event => {
    event.preventDefault();
    check();
};
$('pick').onclick = () => $('file').click();
$('file').onchange = () => {
    readFile($('file').files[0]);
    $('file').value = '';
};
$('example').onclick = () => {
    $('log').value = EXAMPLE;
    check();
};
const form = $('logform');
// Auf der ganzen Seite, sonst öffnet der Browser die Datei, wenn man daneben loslässt
document.addEventListener('dragover', event => {
    event.preventDefault();
    form.classList.add('drop');
});
document.addEventListener('dragleave', event => {
    if (!event.relatedTarget) form.classList.remove('drop');
});
document.addEventListener('drop', event => {
    form.classList.remove('drop');
    if (!event.dataTransfer.files.length) return;
    event.preventDefault();
    readFile(event.dataTransfer.files[0]);
});
onLanguage(showResult);
