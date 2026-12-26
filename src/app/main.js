// Verdrahtung der Anwendung.
//
// Nach Grundsatz 3 der Architektur hängt kein Modul der Oberfläche von einem
// anderen ab; zusammengesteckt wird ausschließlich hier. Das ist die einzige
// Datei, die den Browserspeicher, die Sprachliste und die Systemvorgaben
// anfasst. Alle Module bekommen sie hereingereicht und bleiben damit ohne
// Browser prüfbar.

import {
  solvedCube,
  toFacelets,
  applyMoves,
  equals,
  isSolved,
  MOVE_COUNT,
  FACES,
} from '../core/cube.js';
import { formatMove, formatMoves, parseMovesOrThrow } from '../core/notation.js';
import { scramble } from '../core/scramble.js';
import { twoLayers } from '../core/goals.js';
import { erzeugeVerlauf } from '../input/verlauf.js';
import { erzeugeEingabe, MITTEN } from '../input/eingabe.js';
import { waehleSprache, erzeugeTexte } from '../i18n/texte.js';
import { KATALOG, SCHLUESSEL, vorgaben } from '../settings/katalog.js';
import { erzeugeEinstellungen } from '../settings/einstellungen.js';
import { erzeugeWuerfel, DAUERN } from '../view/wuerfel.js';
import { erzeugeNetz } from '../view/netz.js';
import { erzeugeWiedergabe } from '../view/wiedergabe.js';
import { zugInWorten } from '../view/zugtext.js';
import { erzeugeLektionsbereich, bereichsstand } from '../view/lektion.js';
import { erzeugeStufenbereich, stufenstand } from '../view/stufe.js';
import { erzeugeTrainingsbereich, trainingsstand } from '../view/training.js';
import {
  erzeugeZeitnahmeBereich,
  zeitnahmestand,
  zeitsignal,
  zeitverlaufstand,
} from '../view/zeitnahme.js';
import { erzeugeTon } from '../view/ton.js';
import { beschrifte } from '../view/beschriftung.js';
import { haltRollbereich, setzeRollpfeil } from '../view/rollbereich.js';
import { drueckeEinmal, merkeFokus, rolleInsBild, uebergib } from '../view/fokus.js';
import { createStopwatch, STOPWATCH_PHASES, TIMING_MODES } from '../timing/stopwatch.js';
import { createHistory, AVERAGE_WINDOWS, METHODS } from '../timing/history.js';
import { zugFuerTaste } from '../input/tasten.js';
import { erzeugeTastenfeld } from '../input/tastenfeld.js';
import { solveBeginner, nextStep, SEQUENCES, STEPS } from '../solver/beginner.js';
import { createRunner, BEGINNER, TWO_PHASE } from '../solver/runner.js';
import {
  demosFor,
  drillFor,
  focusFor,
  helpFor,
  isLesson,
  lessonFor,
  sequencesFor,
  viewFor,
  FOCUS,
  HELP,
  VIEW,
} from '../lessons/catalog.js';
import {
  PATHS,
  STAGES,
  requiredApplications as stufenAnwendungen,
  anyEditionFilled,
  editionsOfStage,
  goalSeesOrientation,
  masteredByCoverage,
  pathOf,
  pathsSharingCases,
  stageFor,
  basisHolds,
  stagesOfPath,
  viewsOf,
} from '../lessons/stages.js';
import { casesForStage, createOwnSetup, createStageSetup } from '../lessons/stageSetup.js';
import {
  CASES,
  CASE_TEXTS,
  EDITIONS,
  caseFor,
  caseIdFor,
  solvedIdFor,
  textKeyFor,
  viewOfPlace,
} from '../lessons/cases.js';
import {
  EXERCISE_MODES,
  createExercise,
  goalNameFor,
  judgeExercise,
  liesOnWay,
  topTurnFor,
  viewSolved,
} from '../lessons/exercise.js';
import { EDGE_AXES, createEdgeTask, judgeEdgeTask } from '../lessons/kantenUebung.js';
import { erzeugeKantenbereich, kantenstand } from '../view/kantenbereich.js';
import { compareMethods, oneLookLastLayerZz } from '../lessons/comparison.js';
import { erzeugeVergleichsbereich, hilfestand, vergleichsstand } from '../view/vergleich.js';
import { QUESTIONS, suggestPaths } from '../lessons/decisionAid.js';
import { UNTERANSICHT, zugDerTaste } from '../view/blick.js';
import { ARBEITSECKE, NACH_AUGENZAHL } from '../view/geometrie.js';
import { createPath } from '../lessons/progress.js';
import { createSetup } from '../lessons/setup.js';

// ------------------------------------------------------------- Umgebung

/**
 * Der Browserspeicher als Ablage.
 *
 * Jeder Zugriff kann werfen, weil ein Browser ihn verweigern kann, statt nur
 * nichts zu liefern; aufgefangen wird es in `erzeugeEinstellungen`. **Lesen und
 * Schreiben sind getrennt**, seit 4T-0795: Ein voller Speicher nimmt nichts mehr
 * an und gibt trotzdem her, was darin liegt. Bis dahin galt er als fehlend, und
 * das Programm begann von vorn.
 */
const BROWSERABLAGE = {
  lies: () => localStorage.getItem(SCHLUESSEL),
  schreibe: (text) => localStorage.setItem(SCHLUESSEL, text),
  pruefe: () => {
    const probe = '__probe__';
    localStorage.setItem(probe, '1');
    localStorage.removeItem(probe);
  },
};

// Die Umgebung wird hier ermittelt und nach unten gereicht. Die Zuordnung der
// Browserangaben zu einer Sprache leistet `i18n`, die Bewertung der
// Systemvorgabe der Katalog; `app` bringt beides zusammen.
const umgebung = {
  sprache: waehleSprache(navigator.languages ?? [navigator.language]),
  wenigerBewegung: window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false,
};

const einstellungen = erzeugeEinstellungen({ ablage: BROWSERABLAGE, umgebung });
let text = erzeugeTexte(einstellungen.wert('sprache'));

// --------------------------------------------------------------- Texte

/** Füllt alle Knoten mit Bezeichner aus der gewählten Sprache. */
export function wendeTexteAn(wurzel, uebersetze) {
  for (const knoten of wurzel.querySelectorAll('[data-text]')) {
    knoten.textContent = uebersetze(knoten.dataset.text);
  }
}

// ------------------------------------------------------- Bedienelemente

/** Beschriftung eines Wertes, etwa «Für Farbfehlsichtigkeit». */
const wertText = (name, wert) => text(`wert.${name}.${wert}`);

/**
 * Baut das Bedienelement eines Feldes aus dem Katalog.
 *
 * Die Werte stehen nicht im Dokument, sondern kommen von hier. Zwei
 * Wahrheiten über den Wertebereich wären eine zu viel, und der Katalog ist
 * die, die geprüft wird.
 */
function baueBedienelement(feld, eintrag) {
  const art = feld.dataset.art;
  const beschriftung = feld.querySelector('label');

  if (art === 'auswahl') {
    const auswahl = document.createElement('select');
    auswahl.id = `e-${eintrag.name}`;
    for (const wert of eintrag.werte) {
      const eintragKnoten = document.createElement('option');
      eintragKnoten.value = wert;
      auswahl.append(eintragKnoten);
    }
    auswahl.addEventListener('change', () => einstellungen.setze(eintrag.name, auswahl.value));
    beschriftung.htmlFor = auswahl.id;
    beschriftung.after(auswahl);
    return auswahl;
  }

  if (art === 'segmente') {
    const gruppe = document.createElement('div');
    gruppe.className = 'segmente';
    gruppe.id = `e-${eintrag.name}`;
    gruppe.role = 'group';
    for (const wert of eintrag.werte) {
      const schalter = document.createElement('button');
      schalter.type = 'button';
      schalter.dataset.wert = wert;
      schalter.addEventListener('click', () => einstellungen.setze(eintrag.name, wert));
      gruppe.append(schalter);
    }
    beschriftung.after(gruppe);
    return gruppe;
  }

  // Kippschalter. Er trägt zwei Werte und steht deshalb neben seiner
  // Beschriftung statt darunter.
  const schalter = document.createElement('input');
  schalter.type = 'checkbox';
  schalter.className = 'kippschalter';
  schalter.id = `e-${eintrag.name}`;
  schalter.addEventListener('change', () =>
    einstellungen.setze(eintrag.name, schalter.checked ? 'an' : 'aus'),
  );
  feld.classList.add('feld-waagerecht');
  beschriftung.htmlFor = schalter.id;
  beschriftung.after(schalter);
  return schalter;
}

/**
 * Die Fußzeile mit Vorgabewert und Rückweg.
 *
 * S-0030 verlangt in AK3, dass jede Einstellung ihren Vorgabewert nennt und
 * sich einzeln darauf zurücksetzen lässt. Die Schaltfläche erscheint nur bei
 * abweichendem Wert: Ein Rücksetzen, das nichts zurücksetzt, ist Ballast in
 * jeder Zeile.
 */
function baueFuss(feld, eintrag) {
  const fuss = document.createElement('div');
  fuss.className = 'feld-fuss';
  const vorgabe = document.createElement('span');
  vorgabe.className = 'leise';
  const zurueck = document.createElement('button');
  zurueck.type = 'button';
  zurueck.className = 'zuruecksetzen';
  zurueck.hidden = true;
  zurueck.addEventListener('click', () => einstellungen.setzeZurueck(eintrag.name));
  fuss.append(vorgabe, zurueck);
  feld.append(fuss);
  return { vorgabe, zurueck };
}

const felder = new Map();
for (const eintrag of KATALOG) {
  const feld = document.querySelector(`[data-einstellung="${eintrag.name}"]`);
  if (!feld) continue;
  felder.set(eintrag.name, {
    eintrag,
    element: baueBedienelement(feld, eintrag),
    ...baueFuss(feld, eintrag),
  });
}

/** Zeigt den aktuellen Wert einer Einstellung in ihrem Bedienelement. */
function zeigeWert(name) {
  const feld = felder.get(name);
  if (!feld) return;
  const wert = einstellungen.wert(name);
  const { element, eintrag } = feld;

  if (element.tagName === 'SELECT') {
    for (const knoten of element.options) knoten.textContent = wertText(name, knoten.value);
    element.value = wert;
  } else if (element.classList.contains('segmente')) {
    for (const schalter of element.children) {
      schalter.textContent = wertText(name, schalter.dataset.wert);
      schalter.setAttribute('aria-pressed', String(schalter.dataset.wert === wert));
    }
  } else {
    element.checked = wert === 'an';
  }

  const vorgabewert = vorgaben(umgebung)[name];
  feld.vorgabe.textContent = text('einstellung.vorgabe', { wert: wertText(name, vorgabewert) });
  feld.zurueck.textContent = text('einstellung.zuruecksetzen');
  const gibFokusWeiter = merkeFokus(feld.zurueck);
  feld.zurueck.hidden = wert === vorgabewert;
  // Nicht auf einen Schalter, seit 4T-0803: Die Leertaste stellte ihn wieder um.
  gibFokusWeiter(
    element.classList.contains('segmente')
      ? element.querySelector('[aria-pressed="true"]')
      : element.type !== 'checkbox' && element,
  );

  // Einstellungen, deren Ziel noch nicht gebaut ist, sagen das. Ein Regler
  // ohne erkennbare Wirkung wird sonst für kaputt gehalten.
  if (eintrag.wirkt !== 'sofort') {
    feld.vorgabe.textContent += ` · ${text('einstellung.spaeter')}`;
  }
}

// ------------------------------------------------------------- Wirkung

/**
 * Wendet eine Einstellung auf das Dokument an.
 *
 * Palette und Schriftgröße stehen als Merkmal am Wurzelknoten; das Stilblatt
 * liest sie und setzt die Farbwerte beziehungsweise die Grundgröße. Damit
 * bleibt die Zuordnung von Seite zu Farbe eine Frage der Anzeige und fasst
 * den Würfelzustand nicht an.
 */
function wirke(name) {
  const wert = einstellungen.wert(name);
  if (name === 'sprache') {
    text = erzeugeTexte(wert);
    document.documentElement.lang = wert;
    wendeTexteAn(document, text);
    for (const anderer of felder.keys()) zeigeWert(anderer);
    // Zähler, Abspieltaste und die Anzeige des anstehenden Zuges tragen keinen
    // festen Bezeichner, weil ihr Text vom Zustand abhängt. Sie werden deshalb
    // eigens nachgezogen, die Zugliste samt ihrer Schrittnamen ebenso.
    if (wiedergabeLaeuft()) baueZugliste();
    zeigeWiedergabestand();
    zeigeLektion();
    zeigeCfop();
    // Und die Zeitnahme, 4T-0147. Sie steht nicht in `zeigeCfop`, denn sie
    // gehört zu keinem Verfahren; ihre Uhr, ihr Hinweis und der Name ihres
    // Weges sind Sätze über einen Zustand und tragen deshalb keinen festen
    // Bezeichner im Dokument.
    zeigeZeitnahme();
    // Und der Verlauf, 4T-0153. Er läuft nicht im Takt der Uhr mit und braucht
    // deshalb seinen eigenen Ruf; sein Bestand bleibt, seine Beschriftung
    // wechselt, und dazu gehören die Schreibweise des Datums und der
    // Dezimaltrenner.
    zeigeZeitverlauf();
    // Dasselbe gilt für die Eingabe: Ihre Zählung und die vorgelesenen
    // Beschriftungen sind Sätze über einen Zustand und tragen deshalb keinen
    // festen Bezeichner. Am 2026-08-18 in der Prüfung am Dokument gefunden;
    // die sichtbaren Texte gingen mit, die vorgelesenen blieben deutsch.
    zeigeEingabe();
    // Und dasselbe für die Hinweiszeile, 4T-0084. Sie meldet ein Ereignis, das
    // nach dem Wechsel weiter gilt, und muss deshalb mitgehen statt zu weichen.
    if (hinweisStand !== null) hinweisZeile.textContent = text(hinweisStand);
    zeigeSpeicherlage();
    return;
  }
  if (name === 'palette' || name === 'schriftgroesse' || name === 'kennzeichnung') {
    document.documentElement.dataset[name] = wert;
    // **Der Befund der Prüfung nennt Farben beim Namen**, und zwei der sechs
    // heißen in der anderen Palette anders. Ohne dieses Nachziehen spräche der
    // Satz von Grün, während am Netz Türkis leuchtet. Derselbe Fall wie beim
    // Sprachwechsel darüber, nur eine Einstellung weiter.
    // Die vorgelesenen Namen der Eingabe nennen sie ebenso, seit 4T-0769;
    // `zeigeEingabe` zieht beides nach.
    if (name === 'palette') zeigeEingabe();
    return;
  }
  if (name === 'bewegung') {
    setzeBewegungsdauer();
    return;
  }
  if (name === 'ansicht') {
    // Sichtbar ist immer genau eine der beiden Ansichten. Beide zugleich
    // zu zeigen hieße, denselben Zustand zweimal zu erklären.
    //
    // **Eine laufende Eingabe überstimmt die Einstellung, ohne sie zu ändern.**
    // Sie findet auf dem Netz statt, und wer währenddessen auf «räumlich»
    // stellt, bekäme sonst einen Würfel zu sehen, während er ein Feldchen
    // sucht. Weil allein die Anzeige überstimmt wird und nicht der gespeicherte
    // Wert, genügt derselbe Aufruf zum Zurückstellen, und ein Abbruch mitten in
    // der Eingabe hinterlässt nichts.
    const raeumlich = wert === 'raeumlich' && !eingabeOffen;
    wuerfelHalter.hidden = !raeumlich;
    netzHalter.hidden = raeumlich;
    // Der Blick lässt sich nur am Würfel drehen, und der Hinweis darauf gehört
    // mit ihm weg, seit 4T-0530: Das Netz kennt kein Ziehen.
    ansichtZurueck.hidden = !raeumlich;
    ansichtHinweis.hidden = !raeumlich;
    meldeNachspielen();
    // Eine verborgene Ansicht dreht nicht, siehe `bewegungSichtbar`.
    setzeBewegungsdauer();
  }
}

/**
 * Ist eine Drehung am Würfel gerade zu sehen?
 *
 * **Nur dann bekommt die Darstellung eine Dauer**, seit 4T-0212. Bis dahin
 * drehte der Würfel auch verborgen, in der Netzansicht und während einer
 * Eingabe, und das Netz wartete auf jede dieser Drehungen, weil es erst nach
 * ihr wechselt: 280 ms je Zug bei «Mittel», 520 bei «Langsam». Rasch getippte
 * Züge liefen entsprechend hinterher. Gefunden im Abnahmelauf vom 2026-11-20,
 * B1.
 *
 * **Verworfen: den Würfel verborgen weiterdrehen und nur das Netz vorziehen.**
 * Das gäbe zwei Takte für denselben Zustand, und wer zurückschaltet, sähe eine
 * halb abgearbeitete Schlange von Drehungen.
 */
function bewegungSichtbar() {
  return (
    einstellungen.wert('bewegung') !== 'aus' &&
    einstellungen.wert('ansicht') === 'raeumlich' &&
    !eingabeOffen
  );
}

/**
 * Gibt der Darstellung die Dauer, die zur Sichtbarkeit passt.
 *
 * Läuft bei jeder Änderung von Bewegung und Ansicht, und die Ansicht wird auch
 * beim Öffnen und Schließen der Eingabe nachgezogen. Wird die Bewegung dabei
 * sichtbar, geht die Hervorhebung des letzten Zuges, siehe `zeigeLetztenZug`:
 * Mit laufender Bewegung meint eine Hervorhebung den **anstehenden** Zug, und
 * ein stehengebliebener vergangener läse sich als Aufforderung.
 */
function setzeBewegungsdauer() {
  const sichtbar = bewegungSichtbar();
  wuerfel.setzeDauer(sichtbar ? DAUERN[einstellungen.wert('bewegung')] : 0);
  if (sichtbar && letzterZug !== null) {
    letzterZug = null;
    wuerfel.hebeHervor(stehendeHervorhebung());
  }
}

einstellungen.aufAenderung((name) => {
  wirke(name);
  zeigeWert(name);
});

// ------------------------------------------------------ Sichern und Holen

const hinweisZeile = document.getElementById('hinweis');

/**
 * Der Bezeichner der stehenden Hinweiszeile, oder `null`.
 *
 * **Gehalten wird der Bezeichner und nicht der fertige Satz**, wie bei der
 * Rückmeldung des Pfades, der Auskunft der Hilfe und dem Fortschritt der
 * kurzen Lösung. Ein fertiger Satz bliebe beim Sprachwechsel in der alten
 * Sprache stehen, und zwar mitten in einer Anzeige, die sonst umgeschaltet
 * hat; S-0033 verlangt in AK2 ausdrücklich, dass kein Text zurückbleibt.
 *
 * **Am 2026-08-20 mit 4T-0084 nachgezogen.** Bis dahin traf es alle vier
 * Meldungen dieser Zeile, den fehlenden Speicher, den ergänzten Stand und die
 * beiden Antworten auf «Aus Datei holen». Aufgefallen ist es beim Prüfen der
 * fünften, der Meldung über den gelöschten Fortschritt.
 */
let hinweisStand = null;

function zeigeHinweis(bezeichner) {
  hinweisStand = bezeichner;
  hinweisZeile.textContent = text(bezeichner);
  hinweisZeile.hidden = false;
}

/** Dasselbe als Antwort auf einen Druck: Sie lag am Telefon halb unter dem Rand, 4T-0904. */
function antworteImHinweis(bezeichner) {
  zeigeHinweis(bezeichner);
  hinweisZeile.scrollIntoView({ block: 'nearest' });
}

const speicherZeile = document.getElementById('speicher-hinweis');

/** Was im Kopf der Seite zum Speicher steht, oder `null`, wenn gespeichert wird. */
function speicherlage() {
  if (einstellungen.istZuNeu()) return 'ablage.zuNeu';
  if (!einstellungen.speicherFehlt()) return null;
  return einstellungen.standLiegtVor() ? 'ablage.stockt' : 'ablage.kein';
}

/** Zeigt sie, seit 4T-0792 am Anfang der Seite, und räumt sie wieder weg. */
function zeigeSpeicherlage() {
  const lage = speicherlage();
  const satz = lage === null ? '' : text(lage);
  speicherZeile.hidden = lage === null;
  // Nur bei einer Änderung, sonst sagte ihn eine Vorlesehilfe womöglich bei jedem
  // Abgleich neu an.
  if (speicherZeile.textContent !== satz) speicherZeile.textContent = satz;
}

/**
 * Gleicht nach einer Rückfrage mit dem anderen Fenster ab, 4T-0793.
 *
 * **Solange eine Frage steht, ruht dieses Fenster**, und was im anderen derweil
 * gelernt oder gemessen wird, überschriebe die bestätigte Handlung. Unmittelbar
 * nach der Frage liest es noch den alten Speicher, gemessen 40 von 40 Mal: Nach
 * einem Takt ist die erste Schreibung da, nach zweien sind es alle, auch 200,
 * binnen 1,4 ms. Abgeglichen wird an fünf Takten statt nach einer festen Zeit,
 * denn ein Takt dauert auf einem langsamen Gerät von selbst länger.
 */
let gestellteFragen = 0;
async function nachRueckfrage() {
  // Kommt derweil eine Frage, ruht das Fenster noch einmal, und es gilt wieder
  // dasselbe, seit 4T-0802 bei der vor der Übernahme und seit 4T-0827 bei jeder.
  let bisher = gestellteFragen;
  for (let takt = 0; takt < 5; takt++) {
    await new Promise((weiter) => window.setTimeout(weiter, 0));
    folgeDemAnderenFenster();
    if (gestellteFragen !== bisher) takt = -1;
    bisher = gestellteFragen;
  }
}

let rueckfrageSteht = false;
let abgleichWartet = false;

/**
 * Der eine Weg zu einer Rückfrage des Browsers, seit 4T-0825.
 *
 * **Steht eine, stellt der Abgleich seine eigene nicht darüber**: Firefox meldet eine
 * Änderung von drüben auch währenddessen, und das «Ja» zu «Jetzt sichern?» sicherte
 * danach den Stand von drüben. Der Abgleich wartet und kommt nach der Antwort dran.
 */
function stelleFrage(satz) {
  gestellteFragen += 1;
  rueckfrageSteht = true;
  try {
    return window.confirm(satz);
  } finally {
    rueckfrageSteht = false;
    if (abgleichWartet) nachRueckfrage();
    abgleichWartet = false;
  }
}

/**
 * Stellt eine Rückfrage und gleicht nach dem Ja mit dem anderen Fenster ab.
 *
 * Liefert auch dann `false`, wenn die Stelle, nach der gefragt wurde, danach nicht
 * mehr gezeigt ist, etwa weil der Fortschritt drüben gelöscht wurde: Das Ja galt
 * etwas anderem.
 *
 * **Die Stelle wird vor der Frage gemerkt**, seit 4T-0814: Firefox arbeitet die
 * Meldung des anderen Fensters ab, während die Frage noch steht. Danach gemerkt war
 * es schon die neue Stelle, und das Ja übersprang eine Lektion, nach der niemand
 * gefragt hatte.
 */
async function bestaetige(frage, stelle = () => null) {
  const gefragt = stelle();
  if (!stelleFrage(frage)) return false;
  await nachRueckfrage();
  return stelle() === gefragt;
}

document.getElementById('alles-zuruecksetzen').addEventListener('click', async () => {
  if (!(await bestaetige(text('einstellung.allesWirklich')))) return;
  einstellungen.setzeAllesZurueck();
  // Bis 4T-0904 blieb offen, ob nach dem Ja etwas geschehen war.
  // Bei einem Stand aus einer neueren Fassung ist nichts gespeichert, wie beim Löschen.
  antworteImHinweis(einstellungen.istZuNeu() ? 'ablage.zuNeu' : 'einstellung.zurueckgesetzt');
});

function sichereAlsDatei() {
  // Als lesbarer Text, damit ein Anwender die Datei öffnen und verstehen
  // kann, was er da in der Hand hält.
  const blob = new Blob([einstellungen.alsText()], { type: 'application/json' });
  const adresse = URL.createObjectURL(blob);
  const verweis = document.createElement('a');
  verweis.href = adresse;
  verweis.download = `${SCHLUESSEL}.json`;
  verweis.click();
  URL.revokeObjectURL(adresse);
}

document.getElementById('sichern').addEventListener('click', sichereAlsDatei);

const dateiFeld = document.getElementById('datei');
document.getElementById('holen').addEventListener('click', () => {
  if (stelleFrage(text('ablage.ueberschreiben'))) dateiFeld.click();
});

dateiFeld.addEventListener('change', async () => {
  const datei = dateiFeld.files?.[0];
  if (!datei) return;
  const ergebnis = einstellungen.uebernimm(await datei.text());
  // Das Feld wird geleert, damit dieselbe Datei ein zweites Mal ausgewählt
  // werden kann. Ohne das bleibt der Wert stehen und die Änderung bleibt aus.
  dateiFeld.value = '';
  // Drei Ausgänge und nicht zwei: Eine Datei aus einer neueren Fassung ist
  // weder angenommen noch fremd. «Gehört nicht zu diesem Programm» wäre bei
  // seiner eigenen Sicherung falsch und schickte ihn auf eine Fehlersuche.
  //
  // **Der laufende Stand folgt der Datei, seit 4T-0151.** Bis dahin hielten
  // der Pfad und der Zeitverlauf ihren alten Stand, und das nächste Sichern
  // schrieb ihn über den geholten. Nachgezogen wird allein bei der angenommenen
  // Datei; eine abgewiesene hat nichts geändert.
  if (ergebnis.ok) {
    folgeDerDatei();
    antworteImHinweis('ablage.geholt');
    // Das Holen hebt die Schreibsperre einer neueren Fassung auf.
    zeigeSpeicherlage();
  } else antworteImHinweis(ergebnis.zuNeu ? 'ablage.dateiZuNeu' : 'ablage.abgewiesen');
});

// --------------------------------------------------------------- Würfel

// Der Zustand liegt im Kern, die Darstellung zeigt ihn. Ab hier gibt es kein
// Lebenszeichen mehr: Dass die Modulkette trägt, sieht man am Würfel.
const wuerfel = erzeugeWuerfel(document);
const netz = erzeugeNetz(document);
const buehneBereich = document.getElementById('buehne');
const lernpfadBereich = document.getElementById('lernpfad');
const uebergangBereich = document.getElementById('uebergang');
const trainingBereich = document.getElementById('training');
const zeitnahmeFlaeche = document.getElementById('zeitnahme');
const wuerfelHalter = document.getElementById('wuerfel-halter');
const netzHalter = document.getElementById('netz-halter');
wuerfelHalter.append(wuerfel.knoten);
netzHalter.append(netz.knoten);

/**
 * Läuft gerade eine Zustandseingabe über das Netz?
 *
 * Steht hier oben und nicht im Abschnitt der Eingabe, weil das Netz und die
 * Sperrung der übrigen Bedienung sie lesen und vor ihm laufen. Der Abschnitt
 * selbst steht unten, denn er braucht den Lektionsbereich.
 *
 * **Eingabe und Wiedergabe schließen einander aus.** Die Schaltfläche zum
 * Beginnen wird während einer Wiedergabe gesperrt, und damit gibt es keinen
 * Zustand, in dem beide laufen. Das erspart die Frage, was eine Eingabe mit
 * einer halb abgespielten Lösung anstellt.
 */
let eingabeOffen = false;

// Das Netz zeigt denselben Zustand und folgt der räumlichen Ansicht
// unmittelbar. Es hängt sich an deren Meldung, damit es nach einer Bewegung
// im selben Augenblick wechselt und nicht schon beim Auslösen des Zuges.
//
// **Nicht während einer Eingabe**, seit 4T-0810: Eine Drehung, die beim Öffnen noch
// lief, färbte an ihrem Ende die leere Eingabe. Beim Schließen zeichnet
// `beendeEingabe` den Übungswürfel.
wuerfel.aufZustand((facelets) => {
  if (!eingabeOffen) netz.zeige(facelets);
});

// Dasselbe für die Hervorhebung des anstehenden Zuges: Das Netz folgt der
// räumlichen Ansicht und führt keinen eigenen Takt. Damit erlischt sie dort im
// selben Augenblick, in dem eine Bewegung anläuft.
wuerfel.aufHervorhebung((zug) => netz.hebeHervor(zug));

// Der Zustand liegt im Verlauf, nicht in der Darstellung. Sie bekommt nach
// jedem Zug das fertige Ergebnis und rechnet selbst nichts nach; zwei
// Wahrheiten über den Würfel liefen früher oder später auseinander.
//
// Der Verlauf lebt hier und nicht in einer der beiden Ansichten. Deshalb
// übersteht er den Wechsel zwischen räumlicher Darstellung und Netz, wie
// S-0008 in AK5 verlangt.
//
// **Gezeigt wird das Bild und nicht der Zustand**, seit 4T-0257. Nach M steht
// der Würfel in einer anderen Haltung als das Modell, und erst Zustand und
// Haltung zusammen ergeben, was der Anwender sieht. Bei der Haltung des Anfangs
// ist beides dasselbe. Wer am Zustand rechnet, rechnet weiter am Zustand.
const verlauf = erzeugeVerlauf();
wuerfel.zeige(verlauf.bild());

/**
 * Der zuletzt eigenhändig gedrehte Zug, solange er hervorgehoben steht, oder
 * `null`.
 */
let letzterZug = null;

/** Die zuletzt gezeichnete Arbeitsstelle, `null` für keine, siehe `hebeArbeitsstelleHervor`. */
let gezeigteArbeitsstelle = null;

/**
 * Hebt einen eben gedrehten Zug hervor, wenn keine Bewegung ihn gezeigt hat.
 *
 * **Seit 4T-0212.** Bei abgeschalteter Bewegung sprang der Würfel bis dahin
 * stumm in den neuen Zustand, und nichts zeigte, welche Schicht sich gedreht
 * hatte und wohin. S-0032 verlangt in AK5 genau das; erkennbar war es nur beim
 * Abspielen einer Lösung, weil die Wiedergabe den anstehenden Zug hervorhebt.
 * Gefunden im Abnahmelauf vom 2026-11-20, B8, und seit Release 1 so gebaut.
 *
 * Genommen wird dieselbe Hervorhebung. Am Würfel zeigt sie Schicht und
 * Richtung, am Netz allein die Schicht, denn dort zeichnet es bewusst keine
 * Pfeile, siehe `netz.js`.
 * **Sie bleibt stehen, bis etwas sie ablöst:** der nächste Zug, ein gesetzter
 * Zustand, eine Wiedergabe oder eine wieder sichtbare Bewegung. Wer kurz auf
 * eine Zugtaste zeigt, findet sie danach wieder vor, siehe
 * `stehendeHervorhebung`.
 *
 * Läuft die Bewegung sichtbar, bleibt alles beim Alten: Dann zeigt die Drehung
 * selbst, was geschah, und eine Hervorhebung danach meinte den nächsten Zug.
 */
function zeigeLetztenZug(zug) {
  if (bewegungSichtbar()) return;
  letzterZug = zug;
  wuerfel.hebeHervor(zug);
}

// Nach jedem Zug am Übungswürfel wird geprüft, ob das Ziel der laufenden
// Lektion steht. Das Rückwärtsgehen zählt mit: Es ist der Zustand des Würfels,
// der entscheidet, und nicht der Weg dorthin.
function spiele(zug) {
  beginneMessungMitZug();
  verlauf.fuehreAus(zug);
  wuerfel.spieleZug(zug, verlauf.bild());
  zeigeLetztenZug(zug);
  zeigeVerlaufsstand();
  sperreAuskuenfte();
  verwirfHilfe();
  pruefeUebung();
}

/** Nimmt den letzten Zug zurück und zeigt die Rückdrehung. */
function nimmZurueck() {
  const gegenzug = verlauf.nimmZurueck();
  if (gegenzug === null) return;
  beginneMessungMitZug();
  wuerfel.spieleZug(gegenzug, verlauf.bild());
  zeigeLetztenZug(gegenzug);
  zeigeVerlaufsstand();
  sperreAuskuenfte();
  verwirfHilfe();
  pruefeUebung();
}

/** Stellt den nächsten zurückgenommenen Zug wieder her. */
function stelleWieder() {
  const zug = verlauf.stelleWieder();
  if (zug === null) return;
  beginneMessungMitZug();
  wuerfel.spieleZug(zug, verlauf.bild());
  zeigeLetztenZug(zug);
  zeigeVerlaufsstand();
  sperreAuskuenfte();
  verwirfHilfe();
  pruefeUebung();
}

/**
 * Setzt den Würfel auf einen Zustand.
 *
 * Wartende Bewegungen werden verworfen: Eine Drehung, die nach dem Setzen
 * eintrifft, gehörte zu einem Würfel, den es nicht mehr gibt.
 *
 * **Eine laufende Übung endet hier, ohne zu zählen.** Sie lief auf einer Lage,
 * die es nach dem Setzen nicht mehr gibt. Ohne diesen Abbruch erfüllte ein
 * gesetzter gelöster Würfel beim nächsten Zug jedes Ziel des Pfades, und die
 * Prüfung am Würfel wäre mit zwei Klicks zu umgehen. Wer eine Übung auflegt,
 * beginnt sie unmittelbar danach neu; die Reihenfolge in `beginneUebung` ist
 * genau deshalb setzen und dann beginnen.
 */
function setze(neu, haltung) {
  return uebernimmZustand(() => verlauf.setze(neu, haltung));
}

/**
 * Setzt den Würfel aus einer Eingabe über das Netz, gegeben als die 54
 * Seitenbuchstaben. Liefert den Befund der Prüfung.
 *
 * Der zweite Eingang aus 4T-0070. Er ist nötig, weil eine Eingabe, die die
 * Prüfung nicht besteht, gar keinen Zustand auf Steinebene ergibt.
 */
function setzeAusFeldern(facelets) {
  return uebernimmZustand(() => verlauf.setzeAusFeldern(facelets));
}

/**
 * Führt eine Setzung aus und zieht die Anzeige nach, wenn sie bestanden hat.
 *
 * **Die Nebenwirkungen laufen erst nach bestandener Prüfung**, seit 4T-0070.
 * Bis dahin liefen sie immer, weil hier ausschließlich Zustände ankamen, für
 * die die Prüfung eine Formsache ist. Mit der Eingabe von Hand kommt der erste
 * an, der sie nicht besteht, und ein abgewiesener Zustand darf nicht abbrechen,
 * was noch gilt: Der Anwender verlöre seine laufende Übung für einen Druck,
 * der gar nichts bewirkt hat.
 *
 * Geprüft wird nicht hier, sondern in `verlauf`. Diese Stelle wertet nur den
 * Befund aus, den sie ohnehin zurückbekommt.
 */
function uebernimmZustand(setzung) {
  const befund = setzung();
  if (!befund.ok) return befund;
  wuerfel.haltAn();
  wuerfel.zeige(verlauf.bild());
  // Der zuletzt gedrehte Zug gehört zu einem Würfel, den es nach dem Setzen
  // nicht mehr gibt, siehe `zeigeLetztenZug`.
  if (letzterZug !== null) {
    letzterZug = null;
    wuerfel.hebeHervor(stehendeHervorhebung());
  }
  zeigeVerlaufsstand();
  raeumeSchonGeloest();
  // Das Setzen bringt eine neue Haltung mit, die des Anfangs oder seit
  // 4T-0259 die einer Übungslage; die Sperren ziehen nach.
  sperreAuskuenfte();
  pfad.abort();
  // Die Meldung geht mit der Übung. Am 2026-08-16 im Handtest gefunden: Sie
  // blieb nach dem Abbruch stehen und sagte «die Übungslage steht», während
  // eine ganz andere Lage auf dem Tisch lag. Eine Meldung, die einen Zustand
  // behauptet, den es nicht mehr gibt, ist schlimmer als keine.
  rueckmeldung = null;
  // Dasselbe für den Übergang, seit 4T-0121, und dort kommt die gehaltene
  // Fallkennung mit: Sie benennt den Fall der aufgelegten Lage, und die liegt
  // nach dem Setzen nicht mehr. Bliebe sie stehen, zählte der nächste gelöste
  // Würfel einen Fall, den niemand geübt hat.
  stufenRueckmeldung = null;
  stufenaufgabe = null;
  letzteUebungslage = null;
  // Und aus demselben Grund die Übungsaufgabe des Trainings samt ihrem Urteil,
  // 4T-0139. `pfad.abort()` eine Zeile weiter oben hat die Buchung bereits
  // beendet; ohne diese beiden Zeilen zeigte der Bereich weiter eine Frage zu
  // einer Lage, die nicht mehr liegt, und nähme eine Antwort darauf entgegen.
  trainingsaufgabe = null;
  trainingsurteil = null;
  trainingsWiederholung = null;
  // Und aus demselben Grund die Aufgabe der Kantenübung, 4T-0312, samt Urteil
  // und Hinweis: Sie fragt nach den Kanten einer Lage, die nicht mehr liegt.
  raeumeKantenuebung();
  // Aus demselben Grund geht auch die Auskunft der Hilfe. Sie nennt den
  // nächsten Schritt für eine Lage, die es nach dem Setzen nicht mehr gibt.
  hilfe = null;
  hilfeNummer++;
  // Und aus demselben Grund der Rückweg in die Lösung: Sie ist zu diesem Würfel
  // gerechnet worden, und den gibt es nach dem Setzen nicht mehr. Der Weg führt
  // über `knopfBeenden` und über `beginneUebung` hierher, also über beide
  // Stellen, an denen eine Lösung endet. Mit ihm die verdrängte Lösung, seit
  // 4T-0553.
  rueckweg = null;
  verdraengteLoesung = null;
  // Und aus demselben Grund die Verwürfelung in Notation, 4T-0083: Sie
  // beschreibt den Zustand, auf dem der Verlauf bis eben aufsetzte. Sie steht
  // hier und nicht an den fünf Stellen, die setzen; die Anzeige entscheidet
  // selbst über ihre Gültigkeit, siehe `zeigeVerwuerfelung`.
  zeigeVerwuerfelung();
  // Und aus demselben Grund ein Durchgang der Zeitnahme, 4T-0147 — **aber
  // allein der über den Bildschirm**. Am eigenen Würfel beschreibt der
  // Übungswürfel den Versuch nicht, und die Entscheidung dazu steht bei
  // `raeumeZeitnahmeAb`.
  raeumeZeitnahmeAb();
  zeigeLektion();
  zeigeCfop();
  return befund;
}

// Die Rückstellung ist nicht Beiwerk: Eine verdrehte Ansicht macht die
// Notation unbrauchbar, weil der Anwender nicht mehr weiß, welche Seite vorn
// ist. Die Schaltfläche bleibt stehen und wird nur untätig, damit das Layout
// beim Drehen nicht springt.
const ansichtZurueck = document.getElementById('ansicht-zurueck');
const ansichtHinweis = document.getElementById('ansicht-hinweis');
ansichtZurueck.addEventListener('click', () => wuerfel.zurueck());
wuerfel.aufBlickwechsel(() => {
  ansichtZurueck.disabled = wuerfel.istAusgangsansicht();
});
ansichtZurueck.disabled = wuerfel.istAusgangsansicht();

// Den Blick dreht auch die Tastatur, seit 4T-0796, und wie das Ziehen in jeder
// Betriebsart: Er ändert nichts am Würfel. In der Netzansicht gibt es nichts zu
// drehen, und eine markierte Textstelle erweitert Umschalt mit Pfeil wie gewohnt.
document.addEventListener('keydown', (ereignis) => {
  const zug = zugDerTaste({
    taste: ereignis.key,
    umschalt: ereignis.shiftKey,
    alt: ereignis.altKey,
    strg: ereignis.ctrlKey || ereignis.metaKey,
  });
  // Gefragt wird der Halter. `offsetParent` des Würfels ist auch dann leer, wenn
  // er beim Nachspielen oben haftet, und dort blieb die Taste tot, 4T-0798.
  if (zug === null || wuerfelHalter.hidden) return;
  if (ereignis.target?.matches?.('input, select, textarea, [contenteditable]')) return;
  // Gefragt wird der Text und nicht `isCollapsed`: Firefox legt bei Umschalt mit
  // Pfeil im flachen Netz eine Markierung ohne Text an, die niemand sieht, und die
  // Taste blieb danach tot, 4T-0814.
  if ((window.getSelection()?.toString() ?? '') !== '') return;
  ereignis.preventDefault();
  wuerfel.ziehe(zug.dx, zug.dy);
});

drueckeEinmal(document);
rolleInsBild(document);

// Das Tastenfeld aus 4T-0031. Achtzehn Drucktasten, jede mit ihrer
// Tastenkombination beschriftet, und damit zugleich die Übersicht der
// Belegung.
//
// **Zeigen hebt hervor, 4T-0065.** Wer auf eine Taste zeigt oder sie mit der
// Tastatur ansteuert, sieht am Würfel, welche Schicht sie dreht und wohin.
// Beim Verlassen fällt die Hervorhebung auf den Stand der Wiedergabe zurück
// und nicht einfach auf nichts; sonst löschte ein Streifen über das Tastenfeld
// den anstehenden Zug.
const tastenfeld = erzeugeTastenfeld(document, spiele, (zug) =>
  wuerfel.hebeHervor(zug ?? stehendeHervorhebung()),
);
document.getElementById('tastenfeld-halter').append(tastenfeld.knoten);

// Die Tastatur ist der schnelle Weg. Sie hört am Dokument, damit sie überall
// greift, und hält sich von Eingabefeldern fern: Wer in ein Textfeld tippt,
// will keinen Würfel drehen.
document.addEventListener('keydown', (ereignis) => {
  // Während einer Wiedergabe ist der Übungswürfel gesperrt. Ein eigener Zug
  // machte die abgespielte Zugfolge ungültig, und der Zähler nennte danach
  // eine Stelle in einer Folge, die zu diesem Würfel nicht mehr passt.
  //
  // Während einer Eingabe ebenso, und dort aus einem zweiten Grund: Die
  // Notationsbuchstaben lägen sonst über der Bedienung des Netzes, und ein
  // Druck auf F drehte den Übungswürfel, während der Anwender ein Feldchen
  // sucht.
  if (wiedergabeLaeuft() || eingabeOffen) return;
  // Geprüft wird über die Fähigkeit und nicht über den Typ: Das Ziel eines
  // Tastendrucks ist nicht in jedem Fall ein Element.
  const ziel = ereignis.target;
  if (ziel?.matches?.('input, select, textarea, [contenteditable]')) return;
  // Die Steuerungstaste bleibt dem Browser. Alle sechs Kombinationen sind
  // dort belegt, von der Quelltextanzeige bis zum Lesezeichen.
  if (ereignis.ctrlKey || ereignis.metaKey) return;

  const zug = zugFuerTaste({
    taste: ereignis.key,
    lage: ereignis.code,
    umschalt: ereignis.shiftKey,
    alt: ereignis.altKey,
  });
  if (zug === null) return;
  // Erst hier unterdrückt, nicht vorher: Tasten ohne Bedeutung sollen ihre
  // gewohnte Wirkung behalten.
  ereignis.preventDefault();
  spiele(zug);
  tastenfeld.melde(zug);
});

document.getElementById('vorfuehr-folge').addEventListener('click', () => {
  // Zehn Züge in einem Wimpernschlag: Sie müssen sich einreihen, statt sich
  // gegenseitig zu überschreiben.
  for (let i = 0; i < 10; i++) spiele(Math.floor(Math.random() * MOVE_COUNT));
});

// --------------------------------------------------------------- Verlauf

const knopfZurueck = document.getElementById('verlauf-zurueck');
const knopfWieder = document.getElementById('verlauf-wieder');

/** Zeigt an, was zurückgenommen und was wiederhergestellt werden kann. */
function zeigeVerlaufsstand() {
  // Am Ende der Reihe sperrt sich der gedrückte Knopf, und der Fokus geht **nicht**
  // weiter: Jeder Nachbar kehrte um, was eben geschah, siehe `merkeFokus`.
  sperreAmEnde(knopfZurueck, !verlauf.kannZurueck());
  sperreAmEnde(knopfWieder, !verlauf.kannWieder());
}

/**
 * Sperrt einen Knopf, ohne ihm den Fokus zu nehmen, seit 4T-0814.
 *
 * **Safari vergisst mit `disabled` die Stelle**: Die Tabulatortaste sprang vom letzten
 * «Zurück» aus nicht zu «Vor», sondern zur ersten Zugtaste, gemessen am 2026-12-23.
 * Solange er den Fokus hat, ruht der Knopf deshalb nur, wie «Abspielen» am Ende der
 * Folge; `nimmZurueck` und `stelleWieder` tun am Ende von sich aus nichts.
 */
function sperreAmEnde(knopf, ende) {
  const ruht = ende && document.activeElement === knopf;
  knopf.disabled = ende && !ruht;
  if (ruht) knopf.setAttribute('aria-disabled', 'true');
  else knopf.removeAttribute('aria-disabled');
}

knopfZurueck.addEventListener('click', nimmZurueck);
knopfWieder.addEventListener('click', stelleWieder);
for (const knopf of [knopfZurueck, knopfWieder]) {
  knopf.addEventListener('blur', () => {
    if (knopf.hasAttribute('aria-disabled')) sperreAmEnde(knopf, true);
  });
}

/**
 * Fragt vor einem Zurücksetzen, wenn seit dem letzten Setzen geübt wurde.
 *
 * Ohne die Frage verliert ein Fehlgriff eine halbe Übungsstunde. Mit ihr
 * kostet er einen Tastendruck.
 */
function setzeMitRueckfrage(neu) {
  if (verlauf.stelle() > 0 && !stelleFrage(text('verlauf.wirklich'))) return false;
  // Der Befund kommt zurück, damit der Aufrufer weiß, ob wirklich gesetzt
  // wurde. Die Verwürfelung braucht das: Ihre Anzeige darf erst entstehen,
  // nachdem der Zustand steht, sonst löschte eine abgelehnte Rückfrage die
  // Folge, die noch am Bildschirm gilt.
  return setze(neu).ok;
}

document
  .getElementById('verlauf-geloest')
  .addEventListener('click', () => setzeMitRueckfrage(solvedCube()));

// --------------------------- Die Verwürfelung in Notation, aus 4T-0083

const verwuerfelungZeile = document.getElementById('verwuerfelung');
const verwuerfelungZuege = document.getElementById('verwuerfelung-zuege');

/**
 * Die zuletzt erzeugte Verwürfelung, oder `null`.
 *
 * Geführt werden die Zugfolge und die 54 Felder des Zustands, den sie erzeugt
 * hat. Beide entstehen an derselben Stelle und im selben Augenblick; die
 * Felder ein zweites Mal auszurechnen hieße, die Annahme «eine Verwürfelung
 * beginnt am gelösten Würfel» ein zweites Mal aufzuschreiben.
 */
let verwuerfelung = null;

/**
 * Zeigt die Verwürfelung, solange sie den Würfel beschreibt.
 *
 * **Sichtbar oder nicht wird gerechnet und nicht mitgeführt.** Die Folge gilt
 * genau so lange, wie der Verlauf auf dem Zustand aufsetzt, den sie erzeugt
 * hat. Damit ist AK3 nicht eine Zusage, sondern eine Eigenschaft: Sie
 * verschwindet bei jedem der vier Fälle, die der Product Owner am 2026-08-20
 * benannt hat, also beim gelösten Würfel, bei einer neuen Verwürfelung, bei
 * einer übernommenen Eingabe und bei einer Übungslage aus dem Lernpfad. Eine
 * eigene Angabe wäre an fünf Stellen zurückzusetzen, und die vergessene sechste
 * ließe eine Folge stehen, die nichts mehr beschreibt.
 *
 * **Eigene Züge nehmen sie nicht fort**, denn sie ändern den Ausgangszustand
 * nicht. Das ist die erste Festlegung des Product Owners: Wer die Folge auf
 * seinen eigenen Würfel überträgt, dreht dabei am Bildschirm mit, und eine
 * Anzeige, die beim ersten Zug verschwindet, ist genau dann fort, wenn sie
 * gebraucht wird. «Zehn zufällige Züge» führt aus demselben Grund weder zum
 * Löschen noch zum Füllen.
 *
 * **Der fünfte Fall ist «Wiedergabe beenden»**, und er ist der Grund für den
 * Vergleich statt eines schlichten Löschens. Dort wird der gezeigte Stand
 * übernommen; hat der Anwender die Lösung abgespielt, ist es ein anderer
 * Würfel und die Folge geht, hat er sie nur erzeugt und sofort beendet, steht
 * derselbe Würfel und die Folge bleibt.
 */
function zeigeVerwuerfelung() {
  const gilt =
    verwuerfelung !== null &&
    verwuerfelung.felder === toFacelets(verlauf.ausgangszustand()).join('');
  verwuerfelungZeile.hidden = !gilt;
  verwuerfelungZuege.textContent = gilt ? formatMoves(verwuerfelung.zuege) : '';
}

/**
 * Verwürfelt den Übungswürfel und zeigt die Folge an.
 *
 * **Eine Stelle für beide Aufrufer**, seit 4T-0147: die Schaltfläche in der
 * Bedienung und die Wahl der Messart in der Zeitnahme. Zwei Stellen wären zwei
 * Wahrheiten darüber, was eine Verwürfelung ist und was danach angezeigt wird,
 * und die zweite liefe der ersten davon.
 *
 * Liefert, ob wirklich gesetzt wurde. Der Befund zählt: Eine abgelehnte
 * Rückfrage lässt den Würfel stehen, und wer daraufhin einen Durchgang eröffnete,
 * begänne ihn auf einer Lage, die niemand hergestellt hat.
 */
function verwuerfele() {
  // Die Verwürfelung kommt aus dem Kern und hält dessen zwei Regeln ein.
  const zuege = scramble();
  const neu = applyMoves(solvedCube(), zuege);
  // Erst setzen, dann festhalten. Andersherum verlöre eine abgelehnte
  // Rückfrage die Folge, die bis dahin galt.
  if (!setzeMitRueckfrage(neu)) return false;
  verwuerfelung = { zuege, felder: toFacelets(neu).join('') };
  zeigeVerwuerfelung();
  return true;
}

document.getElementById('verlauf-verwuerfeln').addEventListener('click', () => {
  verwuerfele();
});

// Zurücknehmen und Wiederherstellen auch über die Tastatur, mit den
// Kombinationen, die jeder kennt. Außerhalb von Eingabefeldern sind sie im
// Browser frei; die Prüfung darauf steht oben in derselben Behandlung.
document.addEventListener('keydown', (ereignis) => {
  if (!ereignis.ctrlKey && !ereignis.metaKey) return;
  if (ereignis.target?.matches?.('input, select, textarea, [contenteditable]')) return;
  const taste = ereignis.key.toLowerCase();
  if (taste !== 'z' && taste !== 'y') return;
  ereignis.preventDefault();
  // **Während einer Eingabe gehört die Rücknahme ihr**, 4T-0068. Ohne diese
  // Weiche drehte Strg+Z den Übungswürfel zurück, während die Schaltfläche
  // dafür gesperrt ist und das Netz die Eingabe zeigt: Der Anwender sähe die
  // Wirkung erst nach dem Beenden, an einem Würfel, den er nicht angefasst
  // hat. Am 2026-08-18 an der laufenden Seite gemessen.
  //
  // Ein Wiederherstellen gibt es in der Eingabe nicht. Sie kennt nur die
  // Rücknahme, und eine Taste ohne Gegenstand tut hier besser nichts.
  if (eingabeOffen) {
    if (taste === 'z' && !ereignis.shiftKey) nimmSetzungZurueck();
    return;
  }
  // **Während einer Wiedergabe gilt dasselbe wie für das Tastenfeld**, seit
  // 4T-0212: Der Übungswürfel ist gesperrt. Bis dahin drehte Strg+Z ihn unter
  // der laufenden Wiedergabe zurück und machte die abgespielte Folge ungültig;
  // die Schaltflächen dafür waren gesperrt, die Tastatur nicht. Gefunden von
  // der unabhängigen Prüfung am 2026-11-20, seit Release 1 so.
  if (wiedergabeLaeuft()) return;
  if (taste === 'y' || ereignis.shiftKey) stelleWieder();
  else nimmZurueck();
});

zeigeVerlaufsstand();

// ----------------------------------------------------------- Wiedergabe

// Die Wiedergabe kennt weder Löser noch Einstellung. Sie bekommt die
// Darstellung, die Uhr und den Takt hereingereicht; verdrahtet wird hier.
const wiedergabe = erzeugeWiedergabe({
  darstellung: wuerfel,
  warte: (millisekunden) => new Promise((fertig) => window.setTimeout(fertig, millisekunden)),
  // Bei abgeschalteter Bewegung ruht die Darstellung sofort, und ohne Takt
  // liefen hundertfünfzig Züge in einem Wimpernschlag durch. «Aus» bedeutet
  // keine Bewegung, nicht keine Zeit; deshalb gilt dann die mittlere Stufe.
  // Läuft eine Bewegung sichtbar, ist sie selbst der Takt.
  //
  // **Ist sie verborgen, gilt ihre eingestellte Dauer als Pause**, seit
  // 4T-0212: In der Netzansicht dreht der Würfel nicht mehr, siehe
  // `bewegungSichtbar`, und das Abspielen behält trotzdem das gewählte Tempo.
  pause: () => (bewegungSichtbar() ? 0 : DAUERN[einstellungen.wert('bewegung')] || DAUERN.mittel),
});

/**
 * Woher die geladene Zugfolge stammt, oder `null`.
 *
 * Beide Arten sperren den Übungswürfel, denn ein eigener Zug machte die
 * abgespielte Folge in beiden Fällen ungültig. Sie unterscheiden sich allein
 * beim Beenden, siehe `knopfBeenden`.
 */
const WIEDERGABE = { LOESUNG: 'loesung', VORFUEHRUNG: 'vorfuehrung' };
let wiedergabeArt = null;
const wiedergabeLaeuft = () => wiedergabeArt !== null;

const standZeile = document.getElementById('wiedergabe-stand');
const knopfAbspielen = document.getElementById('wg-abspielen');
const knopfBeenden = document.getElementById('wiedergabe-beenden');
// Die beiden Schaltflächen, die zwischen Eingabe und Wiedergabe vermitteln.
// Sie stehen hier, weil `zeigeWiedergabestand` sie sperrt und vor dem
// Abschnitt der Eingabe läuft.
const knopfEingabe = document.getElementById('eingabe-beginnen');
/** Der Hinweis, solange der Würfel nach M gedreht steht, 4T-0258. */
const haltungHinweis = document.getElementById('haltung-hinweis');
const knopfLoesen = document.getElementById('loesung-erzeugen');
const knopfKurz = document.getElementById('loesung-kurz');
const knopfAbbrechen = document.getElementById('loesung-abbrechen');
const kurzFortschritt = document.getElementById('loesung-fortschritt');

/**
 * Der Stand der kurzen Lösung, 4T-0082.
 *
 * `kurzStand` hält den Bezeichner und seine Werte statt des fertigen Satzes,
 * aus demselben Grund wie bei der Hilfe: Ein fertiger Satz bliebe beim
 * Sprachwechsel in der alten Sprache stehen.
 *
 * `kurzNummer` zählt die Anfragen. Eine Antwort, die eintrifft, nachdem der
 * Würfel sich weitergedreht hat, gehört zu einer Lage, die es nicht mehr gibt.
 * Der Läufer weiß davon nichts; er rechnet die Anfrage zu Ende.
 */
let kurzStand = null;
let kurzNummer = 0;
let kurzLaeuft = false;
/** Ob sie mit der Tastatur begonnen oder abgebrochen wurde, seit 4T-0793. */
let kurzPerTaste = false;
let kurzAbbruch = null;
/**
 * Ob die laufende Wiedergabe die kurze Lösung zeigt.
 *
 * **Abgeleitet und nicht mitgeführt.** Die kurze Lösung ist die einzige
 * Wiedergabe, die eine Lösung ist und keine Gliederung trägt: Eine Vorführung
 * ist keine Lösung, und die Lernlösung hat immer Schritte. Eine eigene Angabe
 * müsste an vier Stellen zurückgesetzt werden, an denen die Art wechselt, und
 * die vergessene fünfte ließe den Satz über die kurze Lösung neben einer
 * Lernlösung stehen.
 *
 * Keine dritte Art in `WIEDERGABE`, denn die kurze Lösung **ist** eine Lösung
 * und verhält sich überall so: beim Beenden, beim Rückweg aus der Lektion und
 * beim Übernehmen des gezeigten Standes.
 */
const zeigtKurzloesung = () => wiedergabeArt === WIEDERGABE.LOESUNG && !wiedergabe.hatGliederung();
const uebungsknoepfe = [
  knopfZurueck,
  knopfWieder,
  document.getElementById('verlauf-geloest'),
  document.getElementById('verlauf-verwuerfeln'),
  document.getElementById('vorfuehr-folge'),
];
/**
 * Am gelösten Würfel gibt es nichts zu lösen, 4T-0929. Bis dahin entstand eine Lösung ohne Zug,
 * sperrte das Tastenfeld und klappte die Lektion zu; das traf, wer das Programm zum ersten Mal
 * öffnet und den hervorgehobenen Knopf drückt.
 */
function nichtsZuLoesen(ausgang) {
  if (!isSolved(ausgang)) return false;
  // Eine Vorführung zeigt den Würfel verdreht und sperrt «Verwürfeln»; sie endet deshalb zuerst.
  if (wiedergabeArt === WIEDERGABE.VORFUEHRUNG) {
    vorfuehrort = null;
    knopfBeenden.click();
  }
  zeigeOberseite();
  kurzStand = { bezeichner: SCHON_GELOEST, werte: {} };
  zeigeLoesungsstand();
  return true;
}

/** Der Satz gilt der Lage, an der er entstand, und geht mit dem nächsten Zug oder Setzen. */
const SCHON_GELOEST = 'wiedergabe.schonGeloest';
function raeumeSchonGeloest() {
  if (kurzStand?.bezeichner === SCHON_GELOEST) loescheKurzmeldung();
}

/** Wer eine Lösung weiterspielt, hat ausgelesen: Der Blick der Lektion geht, 4T-0912. */
const spieleWeiter = (handlung) => {
  if (wiedergabeArt === WIEDERGABE.LOESUNG && !wiedergabe.spielt()) zeigeOberseite();
  handlung();
};
const steuerknoepfe = [
  ['wg-anfang', () => wiedergabe.zumAnfang()],
  ['wg-schritt-zurueck', () => wiedergabe.vorigerSchritt()],
  ['wg-zug-zurueck', () => wiedergabe.zurueck()],
  ['wg-zug-vor', () => wiedergabe.vor()],
  ['wg-schritt-vor', () => wiedergabe.naechsterSchritt()],
  ['wg-ende', () => wiedergabe.zumEnde()],
].map(([kennung, handlung]) => {
  const knopf = document.getElementById(kennung);
  knopf.addEventListener('click', () => spieleWeiter(handlung));
  return knopf;
});

// ------------------------------------------- Anstehender Zug, aus 4T-0034

const anstehendBereich = document.getElementById('anstehend');
const anstehendNotation = document.getElementById('anstehend-notation');
const anstehendKlartext = document.getElementById('anstehend-klartext');
const anstehendSatz = document.getElementById('anstehend-satz');
const anstehendStelle = document.getElementById('anstehend-stelle');
const anstehendGriff = document.getElementById('anstehend-griff');
const anstehendSchritt = document.getElementById('anstehend-schritt');
const anstehendFortschritt = document.getElementById('anstehend-fortschritt');
const anstehendBegruendung = document.getElementById('anstehend-begruendung');
const anstehendLektion = document.getElementById('anstehend-lektion');
const vorfuehrHaltung = document.getElementById('vorfuehr-haltung');
const zuglisteKnoten = document.getElementById('zugliste');

/** Die Zug-Indizes der Zugliste, in der Reihenfolge ihrer Elemente. */
const zuglisteFelder = new Map();

/**
 * Der Zug in Worten, etwa «rechte Seite, gegen den Uhrzeigersinn».
 *
 * **Die Rechnung steht seit 4T-0100 in `view/zugtext.js`** und nicht mehr
 * hier. Für die sechsunddreißig erweiterten Züge wird die Bezugsfläche aus der
 * Zugbeschreibung des Kerns gerechnet, und diese Rechnung gehört geprüft;
 * hinter einem `document` wäre sie ohne Browser nicht erreichbar. Hier bleibt
 * allein die Sprache, die gerade gilt.
 */
const klartext = (zug) => zugInWorten(zug, text);

const laengster = (saetze) => saetze.reduce((a, b) => (b.length > a.length ? b : a), '');

/**
 * Der längste Satz, der beim Abspielen dort stehen kann, 4T-0827.
 *
 * Er hält der Zeile den Platz, unsichtbar über das Stilblatt: Mal eine, mal zwei
 * Zeilen, und der Knopf darunter spränge. Die Flächenzüge genügen: Die Sätze der
 * erweiterten sind deutsch kürzer und englisch höchstens ein Zeichen länger.
 */
const laengsterHandgriff = () =>
  laengster([
    ...Array.from({ length: MOVE_COUNT }, (_, zug) => klartext(zug)),
    text('anstehend.hebtAuf', { anzahl: 2 }),
    satzAmEnde(),
  ]);

/** Was dasteht, wenn nichts mehr zu drehen ist. */
const satzAmEnde = () =>
  text(wiedergabeArt === WIEDERGABE.VORFUEHRUNG ? 'anstehend.vorgefuehrt' : 'anstehend.keiner');

/** Woraus ein Griff entsteht; leer bei einem einzelnen Zug, der stünde sonst zweimal da. */
const herkunft = ({ von, anzahl }) =>
  anzahl < 2
    ? ''
    : text('anstehend.griff', {
        anzahl,
        zuege: formatMoves(wiedergabe.zuege().slice(von, von + anzahl)),
      });

/** Die längste Herkunft dieser Zugfolge, aus demselben Grund. */
function laengsteHerkunft() {
  const alle = [];
  for (let n = 0; n < wiedergabe.anzahl();) {
    const griff = wiedergabe.griffAb(n);
    alle.push(herkunft(griff));
    n += griff.anzahl;
  }
  return laengster(alle);
}

/** Wo eine Stelle innerhalb eines Bereichs liegt. Für die beiden Kennzeichnungen. */
const lage = (n, von, anzahl) => {
  if (anzahl === 1) return 'einzeln';
  if (n === von) return 'anfang';
  return n === von + anzahl - 1 ? 'ende' : 'mitte';
};

/**
 * Baut die Zugliste neu auf, nach Schritten gegliedert.
 *
 * **Gegliedert und nicht flach.** Bei gemessen 108 Zügen im Median ist eine
 * flache Liste eine Wand aus Buchstaben, in der man die Stelle sucht statt sie
 * zu finden. Eine Zugfolge ohne Gliederung, also die Kurzlösung, bleibt eine
 * einzige Gruppe ohne Überschrift.
 *
 * **Zwei Kennzeichnungen, die einander überlappen**, aus 4T-0040: die gelernte
 * Zugfolge und der Griff. Gemessen berühren 12 590 von 17 173 mehrzügigen
 * Griffen eine gelernte Folge an ihrem Rand und 4 583 sogar zwei; keiner liegt
 * in ihrem Inneren. Beide hängen deshalb an den **einzelnen Zügen** und nicht an einem
 * umschließenden Element: Ein Element, das die Folge umschlösse, könnte den
 * Griff nicht mehr aufnehmen, und umgekehrt.
 *
 * Sie entsteht nur beim Laden und beim Sprachwechsel neu. Bei jeder Änderung
 * der Stelle wandert allein die Markierung; ein Neuaufbau setzte den Bildlauf
 * jedes Mal zurück.
 */
function baueZugliste() {
  zuglisteKnoten.textContent = '';
  zuglisteFelder.clear();
  const zuege = wiedergabe.zuege();
  const schritte = wiedergabe.schritte();
  // Leere Schritte bekommen keine Überschrift: Eine Gruppe ohne Züge sagt
  // nichts und macht die Liste nur länger.
  const gruppen = wiedergabe.hatGliederung()
    ? schritte.filter((schritt) => schritt.count > 0)
    : [{ from: 0, count: zuege.length, number: null, key: null, lesson: null, blocks: [] }];

  for (const gruppe of gruppen) {
    if (gruppe.number !== null) {
      const marke = document.createElement('p');
      marke.className = 'zugliste-marke leise';
      // Der Name kommt aus der Lektion, seit 4T-0052. Der Bezeichner des
      // Schrittes ist genau der ihre, die Zuordnung also die Identität und
      // keine Tabelle, die auseinanderlaufen könnte.
      marke.textContent = text('zugliste.schritt', {
        nummer: gruppe.number,
        name: text(`lektion.${gruppe.key}.titel`),
        lektion: gruppe.lesson,
      });
      zuglisteKnoten.append(marke);
    }

    // Die gelernten Zugfolgen des Schrittes, je Stelle nachschlagbar.
    const blockAn = new Map();
    for (const block of gruppe.blocks ?? []) {
      for (let n = block.from; n < block.from + block.count; n++) blockAn.set(n, block);
    }

    // Die Griffe des Schrittes. Nur die mehrzügigen werden gekennzeichnet;
    // ein einzelner Zug ist ohnehin ein Griff und braucht keine Klammer.
    const griffAn = new Map();
    const griffzug = new Map();
    for (let n = gruppe.from; n < gruppe.from + gruppe.count;) {
      const griff = wiedergabe.griffAb(n);
      if (griff.anzahl > 1) {
        for (let k = 0; k < griff.anzahl; k++) {
          griffAn.set(n + k, lage(n + k, griff.von, griff.anzahl));
        }
        // Ein Griff, der sich aufhebt, trägt keinen Zug. Der Strich sagt das,
        // und der Klartext beim anstehenden Zug erklärt es.
        griffzug.set(n + griff.anzahl - 1, griff.zug === null ? '–' : formatMove(griff.zug));
      }
      n += griff.anzahl;
    }

    const reihe = document.createElement('p');
    reihe.className = 'zugliste-reihe';
    let zusammen = [];
    for (let n = gruppe.from; n < gruppe.from + gruppe.count; n++) {
      const block = blockAn.get(n);
      // Was in einer Zeile bleibt, 4T-0892: der Name mit dem ersten Zug seiner Folge und, seit
      // 4T-0895, der ganze Griff bis zu seinem «= U2». Der Umbruch riss sonst die Klammer auf.
      if (!['mitte', 'ende'].includes(griffAn.get(n))) zusammen = [];
      if (block && block.from === n) {
        // **Vor jeder Folge und nicht nur beim Wechsel.** Die erste Fassung
        // nannte den Namen nur, wenn er sich änderte, um die Liste kurz zu
        // halten. Der Product Owner hat am 2026-08-14 daran gesehen, was das
        // kostet: Eine unterstrichene Gruppe ohne Namen ist ein Strich und
        // sagt nichts. Der Name ist die eigentliche Erklärung der Linie.
        const folgenmarke = document.createElement('span');
        folgenmarke.className = 'zugliste-folgemarke leise';
        // **Steht der Name mitten in einem Griff, läuft dessen Klammer über
        // ihn hinweg.** Sonst zerrisse er sie, und aus einer Klammer würden
        // zwei Striche, die nichts mehr zusammenhalten. Der Fall ist der
        // Regelfall und nicht die Ausnahme: Gemessen beginnt ein Drittel der
        // gelernten Folgen mit einem Zug, der mit dem davorstehenden zu einem
        // Handgriff verschmilzt.
        if (griffAn.has(n) && griffAn.get(n) !== 'anfang') folgenmarke.dataset.griff = 'mitte';
        folgenmarke.textContent = text(`folge.${block.sequence}`);
        zusammen.push(folgenmarke);
      }

      const feld = document.createElement('span');
      feld.className = 'zugliste-zug';
      feld.dataset.stelle = String(n);
      if (block) feld.dataset.folge = lage(n, block.from, block.count);
      if (griffAn.has(n)) feld.dataset.griff = griffAn.get(n);
      feld.textContent = formatMove(zuege[n]);
      zusammen.push(feld);
      zuglisteFelder.set(n, feld);

      if (griffzug.has(n)) {
        const zeichen = document.createElement('span');
        zeichen.className = 'zugliste-griffzug';
        zeichen.textContent = `= ${griffzug.get(n)}`;
        zusammen.push(zeichen);
      }
      if (['anfang', 'mitte'].includes(griffAn.get(n))) continue;
      if (zusammen.length === 1) {
        reihe.append(feld);
        continue;
      }
      const halt = document.createElement('span');
      halt.className = 'zugliste-halt';
      halt.append(...zusammen);
      reihe.append(halt);
    }
    zuglisteKnoten.append(reihe);
  }
}

/** Zeigt den anstehenden Griff, den laufenden Schritt und die Stelle in der Liste. */
/**
 * Zeigt oder nimmt den Rat zum Ausrichten, 4T-0861. **Er hängt als Beschreibung an
 * «Abspielen»**, seit 4T-0862: Dorthin geht der Fokus, und so hört ihn auch, wer ihn nicht
 * sieht; die Beschreibung muss mit ihm weg, denn gelesen würde sie auch verborgen.
 */
function zeigeHaltungsrat(an) {
  vorfuehrHaltung.hidden = !an;
  if (an) knopfAbspielen.setAttribute('aria-describedby', vorfuehrHaltung.id);
  else knopfAbspielen.removeAttribute('aria-describedby');
}

function zeigeAnstehendes() {
  anstehendBereich.hidden = !wiedergabeLaeuft();
  meldeNachspielen();
  if (!wiedergabeLaeuft()) return;

  // Angesagt wird der Griff und nicht der Einzelzug, aus 4T-0040. Wer den
  // Würfel in der Hand hält, folgt dieser Anzeige; eine Zusammenfassung, die
  // nur in der Liste stünde, wiese die Ersparnis aus, ohne sie zu geben.
  const griff = wiedergabe.naechsterGriff();
  const zug = griff === null ? null : griff.zug;
  // Vor dem Text, denn es zählt, was beim Wechsel gilt. Beim Abspielen wechselt
  // die Zeile rascher, als sie sich vorlesen ließe.
  anstehendKlartext.setAttribute('aria-live', wiedergabe.spielt() ? 'off' : 'polite');
  anstehendNotation.textContent = griff === null ? '' : zug === null ? '–' : formatMove(zug);
  const inWorten =
    griff === null
      ? satzAmEnde()
      : zug === null
        ? text('anstehend.hebtAuf', { anzahl: griff.anzahl })
        : klartext(zug);
  // **Die Stelle steht unsichtbar dahinter**, seit 4T-0776. Angesagt wird nur,
  // was sich ändert, und der Satz allein ändert sich nicht immer: An der Grenze
  // zweier Schritte folgt in zwei von fünf Lösungen derselbe Handgriff noch
  // einmal, und ohne Ansage drehte der Anwender einmal zu wenig. Beim Abspielen
  // fehlt sie; ihr Erscheinen ist danach die Änderung, die den Stand ansagt.
  //
  // **Sie sagt «erledigt» und nicht «Zug 1 von 107»**, seit 4T-0782: Gezählt
  // sind die gedrehten Züge, der Satz davor nennt den kommenden, und in einem
  // Atemzug gehört wäre die Zahl dessen Nummer, um eins zu klein.
  const stelle = wiedergabe.spielt()
    ? ''
    : `${inWorten.endsWith('.') ? ' ' : '. '}${text('anstehend.erledigt', {
        stelle: wiedergabe.stelle(),
        anzahl: wiedergabe.anzahl(),
      })}`;
  // Nur bei einem Wechsel: Diese Funktion läuft auch ohne neuen Griff, und
  // derselbe Satz, neu geschrieben, würde noch einmal angesagt.
  if (anstehendSatz.textContent !== inWorten) anstehendSatz.textContent = inWorten;
  anstehendKlartext.dataset.platz = laengsterHandgriff();
  if (anstehendStelle.textContent !== stelle) anstehendStelle.textContent = stelle;

  // **Geleert und nicht verborgen**, seit 4T-0825: Die Zeile behält ihren Platz, sonst
  // spränge der Knopf darunter beim Abspielen, und ein Klick darauf ginge daneben.
  anstehendGriff.textContent = griff === null ? '' : herkunft(griff);
  anstehendGriff.parentElement.dataset.platz = laengsteHerkunft();

  // Vier Anzeigen zum laufenden Schritt, und alle vier verschwinden zusammen:
  // Eine Vorführung trägt keine Gliederung, und dann läuft auch kein Schritt.
  //
  // **Die Begründung ist die Ausnahme, seit 4T-0082.** Bei der kurzen Lösung
  // wird ihr Platz frei, und F-0009 verlangt, dass das Programm dort
  // ausspricht, warum es hier nichts zu begründen gibt. Der Satz steht damit
  // genau dann, wenn er gilt, und kostet keine zusätzliche Höhe. Eine
  // Vorführung bekommt ihn nicht: Sie zeigt eine Zugfolge und behauptet nicht,
  // eine Lösung zu sein.
  if (wiedergabeArt !== WIEDERGABE.VORFUEHRUNG) zeigeHaltungsrat(false);
  const schritt = wiedergabe.aktuellerSchritt();
  anstehendSchritt.hidden = schritt === null;
  anstehendFortschritt.hidden = schritt === null;
  anstehendBegruendung.hidden = schritt === null && !zeigtKurzloesung();
  anstehendLektion.hidden = schritt === null;
  if (schritt === null) {
    anstehendSchritt.textContent = '';
    anstehendFortschritt.textContent = '';
    anstehendBegruendung.textContent = zeigtKurzloesung() ? text('wiedergabe.ohneSystematik') : '';
  }
  if (schritt !== null) {
    anstehendSchritt.textContent = text('anstehend.schritt', {
      nummer: schritt.nummer,
      von: schritt.von,
      name: text(`lektion.${schritt.kennung}.titel`),
    });
    anstehendFortschritt.textContent = text('anstehend.fortschritt', {
      getan: schritt.getan,
      anzahl: schritt.anzahl,
    });
    // Die Begründung wird geholt und nicht zweitgeschrieben, aus 4T-0052. Es
    // ist die Vorstellung der Lektion und nicht ihre Erklärung: Jene ist der
    // eine Satz, an dem der Anwender den Schritt wiedererkennt, diese trägt
    // zwischen 1834 und 3974 Zeichen und stünde hier neben der Zugliste.
    anstehendBegruendung.textContent = text(`lektion.${schritt.kennung}.vorstellung`);
    beschrifte(anstehendLektion, text('anstehend.lektion', { nummer: schritt.lektion }));
  }

  // Die Markierung wandert, die Liste bleibt stehen. Markiert ist der ganze
  // anstehende Griff und nicht nur sein erster Zug: Er ist das, was der
  // Anwender als Nächstes in einer Bewegung dreht.
  for (const [stelle, feld] of zuglisteFelder) {
    const jetzt = griff !== null && stelle >= griff.von && stelle < griff.von + griff.anzahl;
    feld.classList.toggle('jetzt', jetzt);
    // Am Ende der Folge gibt es keine anstehende Stelle mehr; dann bleibt die
    // Liste unmarkiert und der Klartext sagt, dass sie abgespielt ist.
    if (jetzt && stelle === griff.von) rolleListe(feld);
  }
}

/**
 * Rollt ein Feld der Zugliste ins Bild der Liste, **und allein die Liste**.
 *
 * `scrollIntoView` rollt jeden Vorfahren, auch die Seite. Lag die Liste unter
 * der Bildkante, schob jedes Weiterschalten Würfel und Steuerung nach oben
 * hinaus; am 2026-12-16 gemessen bei 1366 × 768 und auf jedem Telefon, seit
 * 4T-0034 so.
 */
function rolleListe(feld) {
  const liste = zuglisteKnoten.getBoundingClientRect();
  const ort = feld.getBoundingClientRect();
  if (ort.top < liste.top) zuglisteKnoten.scrollTop += ort.top - liste.top;
  else if (ort.bottom > liste.bottom) zuglisteKnoten.scrollTop += ort.bottom - liste.bottom;
}

/** Ob gerade etwas geübt wird, das im Bereich Training steht, samt Urteil danach. */
function trainingLaeuft() {
  return [trainingsaufgabe, trainingsurteil, kantenAufgabe, kantenUrteil].some((x) => x !== null);
}

/**
 * Meldet dem Stilblatt, dass die Ansicht des Würfels mitgehen soll, und welche es ist,
 * seit 4T-0780: Auf schmalen Geräten haftet sie dann am oberen Rand.
 *
 * **Sie haftet erst, wenn ihr eigener Platz hinausgerollt ist.** Stünde sie
 * immer oben, läge ganz am Anfang der Seite der Kopf dahinter und ließe sich
 * nicht hervorrollen. `position: sticky` leistet das nicht: Es endet mit der
 * Bühne, und die Steuerung liegt dahinter.
 *
 * **Auch beim Üben**, seit 4T-0837, solange der Bereich der Übung im Fenster steht:
 * Gefragt ist nach dem Würfel, und er lag drei Bildschirme über den Antworten. Seit
 * 4T-0839 bei jeder Übung, auch in einer Lektion und an einer Stufe ohne Fallmenge.
 *
 * **Und in seinem eigenen Bereich immer**, seit 4T-0842: Zugtasten, «Verwürfeln» und
 * «Zurück» wirken am Würfel, und am Telefon lag er zwei Bildschirme darüber.
 */
function meldeNachspielen() {
  const wurzel = document.documentElement;
  const netz = !netzHalter.hidden;
  const halter = netz ? netzHalter : wuerfelHalter;
  const uebung = pfad.running();
  let uebt = null;
  // Am Bildschirm gemessen, sieht man sich die Lage vor dem ersten Zug an, 4T-0850.
  if (zeitWirdAmBildschirmGenommen()) uebt = zeitnahmeFlaeche;
  else if (trainingLaeuft()) uebt = trainingBereich;
  else if (uebung !== null) uebt = isLesson(uebung) ? lernpfadBereich : uebergangBereich;
  // Die Eingabe hat ihre eigene Ansicht, auch wenn noch ein Urteil steht.
  if (eingabeOffen) uebt = null;
  const laeuft = wiedergabeLaeuft();
  wurzel.toggleAttribute('data-uebt', uebt !== null);
  wurzel.toggleAttribute('data-spielt', laeuft);
  const platz = halter.getBoundingClientRect();
  const zuSehen = (bereich) => {
    const ort = bereich.getBoundingClientRect();
    return ort.top < window.innerHeight && ort.bottom > platz.height;
  };
  const anDerBuehne = !eingabeOffen && zuSehen(buehneBereich);
  if (laeuft || uebt !== null || anDerBuehne) {
    wurzel.dataset.nachspielen = netz ? 'netz' : 'wuerfel';
    // Die Schwelle ist der Ort der haftenden Ansicht im Stilblatt, damit der
    // Wechsel nicht zu sehen ist.
    const offen = uebt !== null && uebt.querySelector(':scope > .klappe')?.open !== false;
    const dort = laeuft || anDerBuehne || (offen && zuSehen(uebt));
    wurzel.toggleAttribute('data-haftet', dort && platz.top < (netz ? 16 : 4));
  } else {
    delete wurzel.dataset.nachspielen;
    delete wurzel.dataset.haftet;
  }
  // **Verdreht geht er am breiten Fenster ohnehin mit; gefragt ist allein, wann gelöst**, seit
  // 4T-0906: solange eine Folge spielt, oder neben einer Übung, die vom gelösten Würfel ausgeht.
  // Vorher zählte jede laufende Übung, und wer in einer die Lösung abspielte, dem ging er
  // danach beim Lesen mit. Eine zu Ende gespielte Folge bleibt geladen, bis man sie beendet.
  // Und eine geladene, die niemand begonnen hat, zeigt noch nichts, 4T-0910.
  const spieltNoch =
    laeuft && (wiedergabe.spielt() || (wiedergabe.kannVor() && wiedergabe.kannZurueck()));
  // Nur neben ihrer eigenen Lektion, 4T-0910: Beim Umsehen zählt kein Zug, und man liest.
  const vomGeloesten = !laeuft && uebt === lernpfadBereich && drillFor(uebung) !== null;
  // Hier genügt ein sichtbarer Rest: Der Knopf steht ganz unten in seinem Bereich.
  const ort = lernpfadBereich.getBoundingClientRect();
  const daneben =
    vomGeloesten && uebung === laufendeLektion && ort.top < window.innerHeight && ort.bottom > 0;
  meldeMitlauf(halter, spieltNoch || daneben, vomGeloesten && !daneben);
}

/** Die Höhe im Fenster, ab der unter dem Inhalt der Bühne leerer Platz steht. */
function unterDerBuehne(halter) {
  const inhalt = [...buehneBereich.children]
    .filter((e) => e !== halter && e.getClientRects().length > 0)
    .map((e) => e.getBoundingClientRect().bottom);
  return Math.max(...inhalt) + 16;
}

/**
 * Rollt am breiten Fenster weiter, bis die Ansicht neben der eben begonnenen Übung ganz
 * steht, 4T-0847. **Nötig, wenn der Knopf am unteren Rand stand**: Dann reicht der Inhalt
 * der Bühne so weit hinunter, dass sie darunter keinen Platz hat. Der Knopf rückt dabei
 * nach oben und bleibt im Bild, und unter ihm erscheint die Meldung.
 *
 * **Nach dem Rollen zur Meldung**, seit 4T-0901, nie davor: Jenes schob eine Ansicht an, die
 * eben noch ganz stand, und niemand holte sie zurück; gefunden in WebKit.
 */
function holeAnsicht(bereich) {
  meldeNachspielen();
  const halter = netzHalter.hidden ? wuerfelHalter : netzHalter;
  const { top, bottom, height } = halter.getBoundingClientRect();
  const schmal = window.matchMedia('(max-width: 59.99rem)').matches;
  if (schmal || top >= 0 || document.documentElement.dataset.mitlauf) return;
  // Ist er nur angeschnitten, genügt ein kleines Stück zurück, solange die Meldung im Bild
  // bleibt; der Knopf steht über ihr.
  const meldung = meldungIn(bereich)?.getBoundingClientRect().bottom ?? Infinity;
  if (bottom > 0 && meldung - top + 8 <= window.innerHeight) {
    window.scrollBy(0, Math.floor(top) - 8);
    return;
  }
  const ende = unterDerBuehne(halter) + height + 16;
  if (ende > buehneBereich.getBoundingClientRect().bottom || height + 32 > window.innerHeight)
    return;
  // Einen Punkt mehr als nötig, denn gerollt wird auf ganze Punkte.
  window.scrollBy(0, Math.ceil(Math.max(ende - window.innerHeight, bottom)) + 1);
}

/**
 * Ob der Browser die feste Ansicht an der Bühne ausrichtet statt am Fenster. Ältere tun
 * das, weil die Bühne nach ihrer Breite abgefragt wird; gefunden in Firefox 132.
 */
let festAnBuehne = false;

/** Ob er zuletzt mitging, weil an ihm etwas zu sehen war, und ob er deshalb noch bleibt. */
let gingMitGrund = false;
let bleibtStehen = false;
/**
 * Wo die Seite beim letzten Druck stand oder als endete, was ihn zeigte, und ob seither eine
 * Fensterhöhe weitergerollt ist.
 */
let druckBei = 0;
let weitergelesen = false;

/**
 * Lässt die Ansicht am breiten Fenster in ihrer Spalte mitgehen, seit 4T-0837, sobald sie
 * hinausgerollt ist und **unter dem Inhalt der Bühne genug leerer Platz** steht.
 *
 * Verworfen war das mit 4T-0060, weil ein haftender Würfel über die Knöpfe der Bühne
 * wanderte und die Seite kaum rollte. Seit Übergang, Vergleich und Training ist die Spalte
 * daneben mehrere Bildschirme hoch und links leer; allein dort steht er, mittig im Fenster.
 *
 * **Und allein, solange an ihm etwas zu sehen ist**, seit 4T-0885, nach dem Befund des
 * Sponsors zu K1: eine Tätigkeit läuft, er ist verdreht, oder «Geschafft» steht an ihm. Wer
 * nur liest, dem tauchte er sonst gelöst in der leeren Spalte auf, und das sah wie ein Fehler
 * aus.
 *
 * **Endet dabei, was ihn zeigte, etwa weil er gelöst ist, bleibt er bis zum nächsten Druck
 * stehen**, seit 4T-0888. Gefragt wird gleich nach dem Zug und noch vor seiner Drehung; er
 * verschwände, ehe sie zu sehen ist. **Wer aber eine Fensterhöhe weiterrollt, liest wieder**,
 * seit 4T-0896, und dem ginge er sonst doch gelöst mit.
 *
 * **Reicht der Inhalt der Bühne noch in die Mitte, steht er gleich darunter**, seit
 * 4T-0847: So liegt die Seite, wenn jemand am Ende einer Lektion «Übung beginnen» drückt.
 * Dort rollt er mit seiner Spalte; festgehalten, folgte er dem Inhalt um ein Bild verzögert.
 */
function meldeMitlauf(halter, taetig, verlassen) {
  const wurzel = document.documentElement;
  const spalte = buehneBereich.getBoundingClientRect();
  const { bottom, height } = halter.getBoundingClientRect();
  const oben = (window.innerHeight - height) / 2;
  const breit = !window.matchMedia('(max-width: 59.99rem)').matches;
  // Zuerst die beiden billigen Fragen: Diese Stelle läuft bei jedem Rollen.
  const fort = breit && !eingabeOffen && bottom < 0 && oben >= 16;
  let frei = fort;
  // Gefragt nach dem, was zu sehen ist: Eine geladene Folge zeigt ihren eigenen Stand, und
  // der Übungswürfel darunter bleibt bis zu ihrem Ende verwürfelt.
  const zuSehen = wiedergabeLaeuft() ? wiedergabe.zustand() : verlauf.zustand();
  const mitGrund = taetig || !isSolved(zuSehen);
  // Der Grund kann auch ohne Druck enden, wenn eine Folge von selbst abspielt, 4T-0902. Wer
  // aber nur von seiner Übung wegrollt, liest anderes.
  if (gingMitGrund && !mitGrund && !verlassen) {
    bleibtStehen = true;
    druckBei = window.scrollY;
    weitergelesen = false;
  }
  weitergelesen ||= Math.abs(window.scrollY - druckBei) >= window.innerHeight;
  const geschafft = halter.firstElementChild.dataset.geschafft !== undefined;
  frei &&= mitGrund || (!weitergelesen && (bleibtStehen || geschafft));
  let darunter = -Infinity;
  if (frei) {
    darunter = unterDerBuehne(halter);
    const ende = Math.max(oben, darunter) + height + 16;
    frei = ende <= spalte.bottom && ende <= window.innerHeight;
  }
  gingMitGrund = frei && mitGrund;
  if (!frei) {
    // Erst wieder daheim und nicht schon, wenn der Platz fehlt, 4T-0902: Endet eine Folge ganz
    // unten, wird die Seite in Firefox in zwei Schritten kürzer, und dazwischen fehlt er.
    if (!fort) bleibtStehen = false;
    delete wurzel.dataset.mitlauf;
    return;
  }
  wurzel.dataset.mitlauf = darunter > oben ? 'darunter' : 'mitte';
  if (darunter > oben) {
    const daheim = halter.getBoundingClientRect().top;
    wurzel.style.setProperty('--mitlauf-oben', `${Math.round(darunter - daheim)}px`);
    return;
  }
  const buehneOben = spalte.top + buehneBereich.clientTop;
  const stelle = () => {
    wurzel.style.setProperty('--mitlauf-oben', `${oben - (festAnBuehne ? buehneOben : 0)}px`);
  };
  stelle();
  if (festAnBuehne) return;
  // **Gefragt wird nach genau dem Ort an der Bühne und nicht nach irgendeiner
  // Abweichung**, seit 4T-0854: Mitten im Rollen meldet Safari für ein festes Element
  // einen Ort, der um einige Punkte veraltet ist. Der galt als Fund, und der Würfel stand
  // danach außerhalb des Fensters, bis man die Seite neu lud.
  const { top } = halter.firstElementChild.getBoundingClientRect();
  festAnBuehne = Math.abs(top - (oben + buehneOben)) <= 2;
  if (festAnBuehne) stelle();
}

// Auch beim Drehen des Geräts: Der Kopf der Seite bricht dann anders um.
for (const ereignis of ['scroll', 'resize']) {
  window.addEventListener(ereignis, () => meldeNachspielen(), { passive: true });
}
// Und wenn die Seite wächst oder schrumpft, ohne zu rollen, seit 4T-0839: Eine Klappe,
// eine größere Schrift, der Hinweis nach M. Der Würfel stünde sonst über der Bedienung.
const wachser = new window.ResizeObserver(() => meldeNachspielen());
wachser.observe(document.body);
for (const teil of buehneBereich.children) wachser.observe(teil);

// Der Weg in die Lektion, aus 4T-0052. Gefragt wird beim Druck und nicht beim
// Einrichten: Welcher Schritt läuft, entscheidet sich erst dann. Was der Sprung
// alles mitnimmt, steht bei `springeZurLektion` im Abschnitt Lernpfad.
anstehendLektion.addEventListener('click', () => {
  const schritt = wiedergabe.aktuellerSchritt();
  if (schritt !== null) springeZurLektion(schritt.kennung);
});

/** Zeigt Stelle, Beschriftung und Verfügbarkeit der Wiedergabe. */
/**
 * Sperrt, was am Zustand des Modells rechnet, und zeigt den Hinweis dazu.
 *
 * **Eine Stelle für die Bedingung**, seit 4T-0258. Sie läuft nach jedem Zug
 * und aus `zeigeWiedergabestand`; stünde sie an beiden Orten ausgeschrieben,
 * liefe die eine Fassung der anderen davon.
 *
 * Die Eingabe ruht während einer Wiedergabe und einer Eingabe, beide Arten der
 * Lösung während einer Eingabe, denn der Zustand, zu dem gelöst würde, ist
 * dann erst im Entstehen. **Alle drei ruhen, solange der Würfel nach M gedreht
 * steht**, nach Frage 4, Option B: Löser und Netz rechnen am Modell in fester
 * Haltung und nennten Seiten, die der Anwender nicht dort sieht.
 */
function sperreAuskuenfte() {
  const gedreht = verlauf.gedreht();
  knopfEingabe.disabled = wiedergabeLaeuft() || eingabeOffen || gedreht;
  knopfLoesen.disabled = eingabeOffen || gedreht;
  knopfKurz.disabled = eingabeOffen || gedreht;
  zeigeHaltungshinweis();
}

/**
 * Der Hinweis unter dem Tastenfeld, solange der Würfel nach M gedreht steht, 4T-0867.
 *
 * **Er sagt, was an dieser Stelle gilt, und nicht, was überall gilt.** Eine ungeprüfte
 * Kantenaufgabe endet mit einem Zug, dort darf kein «Drehe M» stehen; eine Stufe, deren Ziel
 * am Bild urteilt, zählt trotzdem, mit derselben Bedingung wie in `pruefeUebung`.
 */
function zeigeHaltungshinweis() {
  const gedreht = verlauf.gedreht();
  haltungHinweis.hidden = !gedreht;
  if (!gedreht) {
    haltungHinweis.textContent = '';
    return;
  }
  const uebung = pfad.running();
  let satz = 'bewegung.gedreht';
  if (kantenAufgabe !== null && kantenUrteil === null) satz = 'bewegung.gedrehtKanten';
  else if (uebung !== null && uebung === laufendeStufe && goalSeesOrientation(uebung)) {
    satz = 'bewegung.gedrehtStufe';
  }
  // Nur bei einer Änderung, sonst läse eine Vorlesehilfe ihn nach jedem Zug erneut.
  if (haltungHinweis.textContent !== text(satz)) haltungHinweis.textContent = text(satz);
}

function zeigeWiedergabestand() {
  standZeile.hidden = !wiedergabeLaeuft();
  if (wiedergabeLaeuft()) {
    standZeile.textContent = text('wiedergabe.stand', {
      stelle: wiedergabe.stelle(),
      anzahl: wiedergabe.anzahl(),
    });
  }
  // Die Beschriftung wechselt mit dem Zustand. Ein Knopf, der «Abspielen»
  // sagt, während abgespielt wird, ist schlimmer als gar keiner.
  // Nur bei einer Änderung: Jeder abgespielte Zug zeichnet hier neu.
  beschrifte(
    knopfAbspielen,
    text(wiedergabe.spielt() ? 'wiedergabe.anhalten' : 'wiedergabe.abspielen'),
  );
  // **Am Ende der Folge ruht «Abspielen», ohne gesperrt zu sein**, seit 4T-0788.
  // Es trägt dann meist den Fokus, und `disabled` nähme ihn ihm. Ihn an den
  // Nachbarn zu geben, wie in 4T-0786, machte die Leertaste dort zu «Handgriff
  // zurück», auch nach Pos 1. `spieleAb` tut am Ende von sich aus nichts.
  knopfAbspielen.disabled = !wiedergabeLaeuft();
  if (wiedergabeLaeuft() && !wiedergabe.spielt() && !wiedergabe.kannVor()) {
    knopfAbspielen.setAttribute('aria-disabled', 'true');
  } else knopfAbspielen.removeAttribute('aria-disabled');
  for (const knopf of steuerknoepfe) knopf.disabled = !wiedergabeLaeuft();
  knopfBeenden.disabled = !wiedergabeLaeuft();
  // Am Ende der Folge ist er der nächste Schritt und sieht so aus, 4T-0841.
  knopfBeenden.classList.toggle('ruhend', !wiedergabeLaeuft() || wiedergabe.kannVor());

  // Der Übungswürfel ist während der Wiedergabe gesperrt, sichtbar und nicht
  // stumm: Ein Bedienelement, das ohne erkennbaren Grund nichts tut, wird für
  // kaputt gehalten.
  //
  // **Dasselbe gilt während einer Eingabe**, und die Sperrung ist dieselbe.
  // Der Unterschied liegt allein beim Erzeugen einer Lösung: Es bleibt während
  // der Wiedergabe erreichbar, denn eine neue Lösung ersetzt die alte; während
  // einer Eingabe ist es gesperrt, weil der Zustand, zu dem gelöst würde, erst
  // im Entstehen ist.
  //
  // **Der Einstieg in die Eingabe bleibt stehen und wird untätig**, wie jede
  // gesperrte Schaltfläche seit 4T-0063. Ihn zu verbergen ließe die Reihe der
  // Zustände beim Öffnen um einen Knopf schrumpfen und die übrigen springen.
  const ruhend = wiedergabeLaeuft() || eingabeOffen;
  tastenfeld.sperre(ruhend);
  for (const knopf of uebungsknoepfe) knopf.disabled = ruhend;
  sperreAuskuenfte();
  // Zieht die Reihe nach. Steht hier, weil diese Funktion auch beim
  // Sprachwechsel läuft und der Fortschritt keinen festen Bezeichner trägt.
  zeigeLoesungsstand();
  if (!ruhend) zeigeVerlaufsstand();

  // Die Hervorhebung meldet nur den Wunsch an. Wann sie erscheint, entscheidet
  // die Darstellung: Läuft noch eine Bewegung, gehört sie zu einem Zug, der
  // schon zwei Drehungen weiter liegt. Hervorgehoben wird die Schicht des
  // Griffs; hebt er sich auf, gibt es nichts hervorzuheben.
  //
  // Eine geladene Wiedergabe löst den zuletzt eigenhändig gedrehten Zug ab,
  // siehe `zeigeLetztenZug`; ihre Hervorhebung meint den anstehenden.
  if (wiedergabeLaeuft()) letzterZug = null;
  wuerfel.hebeHervor(stehendeHervorhebung());
  zeigeAnstehendes();
}

/**
 * Welche Schicht die Wiedergabe gerade hervorgehoben haben will.
 *
 * Eigens benannt seit 4T-0065, weil es dafür jetzt zwei Aufrufer gibt: den
 * Takt der Wiedergabe und das Verlassen einer Zugtaste. Zweimal geschrieben
 * liefe die eine Fassung der anderen davon.
 *
 * **Ohne Wiedergabe ist es der zuletzt gedrehte Zug**, seit 4T-0212, solange
 * er stehen soll, und sonst `null`. Sonst löschte ein Streifen über das
 * Tastenfeld die Hervorhebung, die `zeigeLetztenZug` eben gesetzt hat. Bis
 * dahin hieß die Funktion `hervorhebungDerWiedergabe`.
 *
 * **Während einer Eingabe ist es immer `null`.** Das Netz zeigt dann die
 * Eingabe, und ein Saum aus dem letzten Zug läge auf Feldchen, mit denen er
 * nichts zu tun hat. Gefunden von der unabhängigen Prüfung am 2026-11-20. Beim
 * Abbrechen kehrt er mit `zeigeWiedergabestand` zurück, beim Übernehmen geht
 * er mit dem gesetzten Zustand.
 */
function stehendeHervorhebung() {
  if (eingabeOffen) return null;
  return wiedergabeLaeuft() ? (wiedergabe.naechsterGriff()?.zug ?? null) : letzterZug;
}

wiedergabe.aufAenderung(zeigeWiedergabestand);

knopfLoesen.addEventListener('click', () => {
  // Der Anschluss an den Löser sitzt hier und nicht in der Wiedergabe: Sie
  // bekommt eine fertige Zugfolge übergeben und weiß nicht, woher sie stammt.
  //
  // **Hier wird unmittelbar gerechnet und nicht über den Läufer**, anders als
  // bei der Hilfe der Lektion 9. Der Grund ist nicht die Dauer, denn die ist
  // dieselbe: Die Lernlösung braucht gemessen im Mittel 8,6 ms, Median 8,2,
  // über 2000 Verwürfelungen am 2026-08-17. Der Grund ist, dass dieser Druck
  // die Anzeige ohnehin ersetzt, während die Hilfe mitten in eine laufende
  // Übung fällt und sie nicht anhalten darf.
  //
  // **Die Zahl stand bis zum 2026-08-17 mit 0,22 ms hier** und stammte aus der
  // Zeit vor 4T-0039. Seitdem wählt der Löser die Reihenfolge der Teilaufgaben
  // und rechnet dafür mehrere durch. Eine gemessene Zahl im Kommentar altert
  // mit dem Code, den sie beschreibt.
  loescheKurzmeldung();
  const ausgang = verlauf.zustand();
  if (nichtsZuLoesen(ausgang)) return;
  const { moves, steps } = solveBeginner(ausgang);
  zeigeOberseite();
  wiedergabe.lade({ ausgang, zuege: moves, schritte: steps });
  wiedergabeArt = WIEDERGABE.LOESUNG;
  // Eine neue Lösung macht den Rückweg in die alte gegenstandslos. Er bliebe
  // sonst als Schaltfläche stehen und führte in eine Lösung, die niemand mehr
  // sieht. Ebenso eine verdrängte, seit 4T-0553.
  rueckweg = null;
  verdraengteLoesung = null;
  baueZugliste();
  zeigeWiedergabestand();
  zeigeLektion();
  // Der Lernpfad tritt zurück, 4T-0061. Wer eine Lösung abarbeitet, lernt
  // nicht, und der Druck auf diese Schaltfläche ist der Wechsel der Tätigkeit.
  lektionsbereich.klappe(false);
  // **Der Fokus geht auf «Abspielen»**, seit 4T-0530. Er lag bis dahin auf
  // dieser Schaltfläche, und die Leertaste, die laut Hinweis abspielt, erzeugte
  // so die Lösung neu. Allein hier und nicht bei der kurzen Lösung: Die
  // entsteht im Hintergrund, und wer inzwischen anderswo ist, behält seinen
  // Fokus.
  uebergib(knopfAbspielen, {});
  zeigeSchmal(anstehendBereich);
});

// ------------------------------------------------ Die kurze Lösung, 4T-0082

/**
 * Zeigt die Reihe im Zustand, der zur Rechnung passt.
 *
 * Während der Rechnung treten Fortschritt und Abbruch an die Stelle der beiden
 * Erzeugen-Schaltflächen. Die Zeile bleibt dieselbe, und damit bleibt die Höhe
 * der Bühne unverändert.
 *
 * **Der Fortschritt bleibt nach dem Ende stehen, wenn er etwas zu sagen hat**,
 * also bei Fehlschlag und Abbruch. Eine Meldung, die mit dem Ende der Rechnung
 * verschwindet, ist keine.
 */
function zeigeLoesungsstand() {
  // Die beiden Knöpfe lösen einander ab, und der Fokus geht mit, seit 4T-0790.
  // Wurde während der Rechnung nach M gedreht, ruht «Kurze Lösung», und er geht
  // auf «Zurück», seit 4T-0793; damit kommt man wieder zur Lösung. **Allein nach
  // der Tastatur**: Nach der Maus bräche sonst die Leertaste die Rechnung ab.
  //
  // Wer mit der Maus begann und mit der Tastatur auf «Abbrechen» ging, behält ihn
  // ebenso, seit 4T-0795; das weiß der Browser, der dort den Fokus zeigt.
  const aktiv = document.activeElement;
  const nachfolger = kurzLaeuft
    ? kurzPerTaste && aktiv === knopfKurz && knopfAbbrechen
    : aktiv === knopfAbbrechen &&
      (kurzPerTaste || aktiv.matches(':focus-visible')) &&
      [knopfKurz, knopfZurueck].find((knopf) => !knopf.disabled);
  knopfLoesen.hidden = kurzLaeuft;
  knopfKurz.hidden = kurzLaeuft;
  knopfAbbrechen.hidden = !kurzLaeuft;
  if (nachfolger) uebergib(nachfolger);
  kurzFortschritt.hidden = kurzStand === null;
  kurzFortschritt.textContent =
    kurzStand === null ? '' : text(kurzStand.bezeichner, kurzStand.werte);
}

/**
 * Zeigt die kurze Lösung erst, wenn kein Zeiger mehr gedrückt ist, 4T-0827.
 *
 * Mit ihr erscheint der Bereich über dem Lernpfad, und der klappt zu; ein Klick, der
 * gerade begonnen hat, ginge ins Leere. **Sie kommt nach dem Klick**, seit 4T-0830, denn
 * er gilt dem, was beim Drücken zu sehen war: «Anhalten» meint die laufende Wiedergabe
 * und nicht die neue. **Allein vor «Vorführen» kommt sie davor**: Danach ersetzte sie die
 * eben begonnene Vorführung, so verdrängt diese sie wie jede stehende Lösung.
 *
 * Folgt kein Klick, etwa nach dem Ziehen, kommt sie kurz nach dem Loslassen; bis dahin
 * gilt der Druck weiter, denn bei Berührung folgt der Klick mit Abstand.
 *
 * **Liegen mehrere Finger, zählt der letzte, der abhebt**, seit 4T-0836. Bis dahin war
 * allein der zuletzt aufgesetzte gemerkt, und mit ihm kam sie unter dem anderen. Auch hier
 * geht «Vorführen» vor: Es beendet den Druck, gleich was noch liegt.
 */
let druck = null;
const liegendeZeiger = new Set();
let druckende = 0;
let wartendeLoesung = null;
function beendeDruck() {
  window.clearTimeout(druckende);
  const inBegleitung = druck?.inBegleitung ?? false;
  druck = null;
  const zeige = wartendeLoesung;
  wartendeLoesung = null;
  zeige?.(inBegleitung);
}
function beendeDruckNach(ms) {
  window.clearTimeout(druckende);
  druckende = window.setTimeout(beendeDruck, ms);
}
document.addEventListener(
  'pointerdown',
  ({ button, isPrimary, pointerId, pointerType, target }) => {
    if (button !== 0) return;
    window.clearTimeout(druckende);
    // Der erste Finger einer Berührung ist es allein, wenn kein anderer liegt, 4T-0838.
    // Ging ein Loslassen verloren, wartete die Lösung sonst auf einen, den es nicht gibt.
    if (isPrimary && pointerType === 'touch') liegendeZeiger.clear();
    // Liegt schon ein Finger, gilt auch, wo er liegt; sonst beginnt ein neuer Druck.
    const schon = liegendeZeiger.size > 0 && (druck?.inBegleitung ?? false);
    druck = { inBegleitung: schon || target.closest('#begleitung') !== null };
    liegendeZeiger.add(pointerId);
  },
  true,
);
// Nach einem Kontextmenü oder einem Fensterwechsel kommt das Loslassen nicht immer an.
for (const art of ['pointerup', 'pointercancel', 'contextmenu', 'blur']) {
  window.addEventListener(
    art,
    (ereignis) => {
      if (art === 'blur' && ereignis.target !== window) return;
      if (!art.startsWith('pointer')) liegendeZeiger.clear();
      else if (!liegendeZeiger.delete(ereignis.pointerId)) return;
      if (liegendeZeiger.size === 0) beendeDruckNach(100);
    },
    true,
  );
}
// Und nach einem Druck auf den Rollbalken nie, seit 4T-0830: Dann verrät es der Zeiger,
// der sich ohne Taste bewegt. **Nicht die Tastatur**, seit 4T-0834: Mit ihr kam die Lösung
// auch, während die Maustaste noch unten war. Wer danach nur noch tippt, sieht sie deshalb
// erst, wenn sich die Maus wieder rührt.
window.addEventListener(
  'pointermove',
  ({ buttons, pointerId }) => {
    if (buttons !== 0 || !liegendeZeiger.delete(pointerId)) return;
    if (liegendeZeiger.size === 0) beendeDruckNach(0);
  },
  true,
);

document.addEventListener(
  'click',
  ({ detail, target }) => {
    // Allein der Klick eines Zeigers; einer von der Tastatur, `detail` 0, beendet nichts.
    if (detail === 0) return;
    const vorfuehren = '.lektion-zuege button, .lektion-folgen button, .stufe-folgen button';
    if (target.closest(vorfuehren)) beendeDruck();
    else if (liegendeZeiger.size === 0) beendeDruckNach(0);
  },
  true,
);

/** Löscht eine stehende Meldung der Kurzlösung, sobald sie nicht mehr gilt. */
function loescheKurzmeldung() {
  if (kurzLaeuft || kurzStand === null) return;
  kurzStand = null;
  zeigeLoesungsstand();
}

knopfKurz.addEventListener('click', (ereignis) => {
  // Der Läufer bedient einen Vorgang zur Zeit, und die Hilfe der Lektion 9
  // benutzt denselben. Ohne diese Sperre wirft `solve` «Es läuft bereits ein
  // Vorgang», und der Anwender sähe einen Fehler, wo er nur zu früh war.
  if (kurzLaeuft || hilfeLaeuft) return;

  const ausgang = verlauf.zustand();
  if (nichtsZuLoesen(ausgang)) return;
  const meine = ++kurzNummer;
  let teile = 0;
  kurzLaeuft = true;
  kurzPerTaste = ereignis.detail === 0;
  kurzStand = { bezeichner: 'wiedergabe.rechnetVorbereitung', werte: { nummer: 1 } };
  zeigeLoesungsstand();
  // Die Hilfe im Lernpfad teilt sich den Läufer und ruht so lange sichtbar.
  zeigeLektion();

  // Der Aufruf geht über den Läufer und nicht unmittelbar, anders als bei der
  // Lernlösung. Der Grund ist die Dauer: Der erste Aufruf baut die Tabellen
  // auf und braucht dafür am 2026-08-20 gemessene 1553 bis 2744 ms im Browser,
  // gegen 8,6 ms der Lernlösung. Davon entfallen 94 bis 96 Prozent auf die
  // Vorbereitung; ab dem zweiten Aufruf bleiben 82 ms.
  const { promise, cancel } = laeufer.solve(TWO_PHASE, ausgang, {
    onProgress: (meldung) => {
      if (meine !== kurzNummer) return;
      if (meldung.stage === 'preparation') {
        teile += 1;
        // Gezeigt wird die laufende Nummer und nicht der Name des Teils. Die
        // Namen des Lösers heißen «Abschätzung Drehung mal Lage» und sagen der
        // Zielgruppe nichts; die steigende Zahl sagt ihr das Wesentliche,
        // nämlich dass es vorangeht.
        kurzStand = {
          bezeichner: 'wiedergabe.rechnetVorbereitung',
          werte: { nummer: teile + 1 },
        };
      } else {
        kurzStand = { bezeichner: 'wiedergabe.rechnetSuche', werte: {} };
      }
      zeigeLoesungsstand();
    },
  });
  kurzAbbruch = cancel;

  promise.then(function zeige(ergebnis, taetigDarunter = false) {
    if (meine !== kurzNummer) return;
    if (ergebnis.ok && druck !== null) {
      wartendeLoesung = (inBegleitung) => zeige(ergebnis, inBegleitung);
      // Der Läufer ist fertig; ein Abbruch verwirft jetzt, was wartet.
      kurzAbbruch = () => {
        wartendeLoesung = null;
        zeige({ ok: false, grund: 'abgebrochen' });
      };
      return;
    }
    kurzLaeuft = false;
    kurzAbbruch = null;
    zeigeLektion();
    if (!ergebnis.ok) {
      // Der Läufer meldet den Abbruch als eigenen Grund. Ihn wie einen
      // Fehlschlag zu melden hieße, dem Anwender ein Misslingen anzuzeigen,
      // das er selbst ausgelöst hat.
      const abgebrochen = ergebnis.grund === 'abgebrochen';
      kurzStand = {
        bezeichner: abgebrochen ? 'wiedergabe.rechnetAbgebrochen' : 'wiedergabe.rechnetMisslungen',
        werte: {},
      };
      zeigeLoesungsstand();
      return;
    }
    // **Eine Lösung zu einem Würfel, den es nicht mehr gibt, wird verworfen**,
    // seit 4T-0264 nach der Gegenprüfung von 3E-0076. Das Tastenfeld bleibt
    // während der Rechnung frei, und wer inzwischen gedreht hat, bekäme sonst
    // die Lösung zur Lage von vorhin vorgespielt; nach M zudem an einem Würfel,
    // dessen Haltung die Wiedergabe nicht kennt.
    if (verlauf.gedreht() || !equals(ausgang, verlauf.zustand())) {
      kurzStand = { bezeichner: 'wiedergabe.rechnetVeraltet', werte: {} };
      zeigeLoesungsstand();
      return;
    }
    kurzStand = null;
    // Wer noch auf die Rechnung sieht, kommt auf dem Telefon zur Steuerung; wer
    // inzwischen anderswo liest, bleibt dort, wie beim Fokus oben.
    const ort = knopfAbbrechen.getBoundingClientRect();
    const siehtZu = ort.bottom > 0 && ort.top < window.innerHeight;
    const wartet = document.activeElement === knopfAbbrechen;
    // Ohne `schritte`: Die kurze Lösung hat keine Gliederung, und die
    // Wiedergabe nimmt den Wert deshalb wahlfrei. Die Zugliste bleibt damit
    // eine einzige Gruppe ohne Überschrift.
    wiedergabe.lade({ ausgang, zuege: ergebnis.ergebnis.moves });
    wiedergabeArt = WIEDERGABE.LOESUNG;
    rueckweg = null;
    verdraengteLoesung = null;
    baueZugliste();
    zeigeWiedergabestand();
    zeigeLektion();
    // **Wer in der Spalte gedrückt hat, ist dort tätig**, seit 4T-0827: Der Lernpfad
    // bleibt offen, und die Seite rollt nicht.
    if (taetigDarunter) return;
    zeigeOberseite();
    lektionsbereich.klappe(false);
    // Wer auf «Abbrechen» gewartet hat, kann gleich abspielen, wie nach «Lösung
    // erzeugen»; wer inzwischen anderswo ist, behält seinen Fokus.
    if (wartet) uebergib(knopfAbspielen);
    if (siehtZu) zeigeSchmal(anstehendBereich);
  });
});

knopfAbbrechen.addEventListener('click', (ereignis) => {
  kurzPerTaste = ereignis.detail === 0;
  if (kurzAbbruch !== null) kurzAbbruch();
});

knopfBeenden.addEventListener('click', () => {
  wiedergabe.halteAn();
  // **Die beiden Arten enden verschieden, und das ist der ganze Unterschied
  // zwischen ihnen.** Bei der Lösung übernimmt der Übungswürfel den gezeigten
  // Stand: Wer bis zum dritten Schritt mitgespielt hat und selbst weitermachen
  // will, findet den Würfel dort vor. Bei einer Vorführung kehrt er auf den
  // Ausgangszustand zurück, denn Vorführen ist ein Zeigen und kein Üben; sonst
  // wäre die Übungslage nach einmal Zusehen verbraucht.
  //
  // **Eine Vorführung setzt dabei nichts**, seit 4T-0544 nach der zwanzigsten
  // Prüfrunde. Der Übungswürfel ist während jeder Wiedergabe gesperrt, und ihr
  // Ausgang ist sein Zustand; es genügt, ihn wieder zu zeigen. Bis dahin lief
  // auch sie über `setze`, und das gilt als Setzen von außen: Es beendete die
  // laufende Übung, die Trainings- und die Kantenaufgabe und einen Durchgang
  // der Zeitnahme, und wer die vorgeführte Folge nachdrehte, bekam kein
  // «Geschafft». Die Übungslage war damit nach einmal Zusehen doch verbraucht.
  if (wiedergabeArt === WIEDERGABE.VORFUEHRUNG) {
    // **Hat sie eine Lösung verdrängt, kehrt sie in diese zurück**, an deren
    // Stelle, seit 4T-0553. Die Lösung läuft damit weiter, und mit ihr ein
    // offener Rückweg aus dem Abstecher.
    if (verdraengteLoesung !== null) {
      vorfuehrort = null;
      const { ausgang, zuege, schritte, stelle } = verdraengteLoesung;
      verdraengteLoesung = null;
      wiedergabe.lade({ ausgang, zuege, schritte });
      wiedergabe.springeZu(stelle);
      wiedergabeArt = WIEDERGABE.LOESUNG;
      baueZugliste();
      zeigeWiedergabestand();
      zeigeLektion();
      // Der Knopf bleibt und beendet jetzt die Lösung. Ein zweiter Druck gleich
      // danach galt noch der Vorführung, seit 4T-0810.
      if (document.activeElement === knopfBeenden) uebergib(knopfBeenden);
      return;
    }
    wiedergabeArt = null;
    // **Der Rückweg in die Lösung verfällt trotzdem**, seit 4T-0550 nach der
    // einundzwanzigsten Prüfrunde, wie bis 4T-0544 über `uebernimmZustand`.
    // **Seit 4T-0553 ein Schutz ohne heutigen Weg**: Ein Rückweg entsteht nur
    // aus einer laufenden Lösung, und eine Vorführung, die sie verdrängt, nimmt
    // den Zweig darüber. Bliebe er hier stehen, bekäme, wer dreht und dann
    // zurückkehrt, die alte Lösung auf ihrem alten Ausgang.
    rueckweg = null;
    wuerfel.haltAn();
    wuerfel.zeige(verlauf.bild());

    // Vor dem Zeichnen, denn danach geht der Fokus auf einen Knopf, der stehen bleiben muss.
    const geschafft = zaehleNach();
    zeigeWiedergabestand();
    zeigeLektion();
    zeigeCfop();
    kehreZumVorfuehrortZurueck();
    zeigeErfolgNach(geschafft);
    return;
  }
  // Der Weg über `setze` lässt die Lösung die Prüfung der Lösbarkeit passieren
  // und beginnt den Verlauf leer. `setze` zieht den Lektionsbereich selbst
  // nach, weil es die laufende Übung beendet.
  const stand = wiedergabe.zustand();
  wiedergabeArt = null;
  setze(stand);
  zeigeWiedergabestand();
  // Der Bereich mit dem Knopf ist fort, und am Telefon stünde an seiner Stelle, was
  // zufällig darunter liegt. Weiter geht es am Würfel, der den Stand übernommen hat.
  zeigeSchmal(buehneBereich);
});

// **Der Knopf sperrt sich selbst, und der Fokus fiele auf das Dokument**, seit
// 4T-0786. Wo ihn kein Rückweg übernommen hat, steht er beim nächsten Anfang.
// Der liegt seit 4T-0841 in der Bühne und wird deshalb ins Bild gerollt.
// Ein eigener Zuhörer, denn er gilt für jedes Ende darüber.
//
// **Allein nach der Tastatur**, seit 4T-0788; `detail` zählt die Klicks eines
// Zeigers und ist dort 0. Nach der Maus stünde der Fokus unsichtbar auf «Lösung
// erzeugen», und wer mit der Leertaste rollen will, erzeugte eine Lösung.
knopfBeenden.addEventListener('click', (ereignis) => {
  const aktiv = document.activeElement;
  const vergeben = aktiv !== null && aktiv !== document.body && !aktiv.disabled;
  if (ereignis.detail > 0 || !knopfBeenden.disabled || vergeben) return;
  // Während die kurze Lösung rechnet, steht «Abbrechen» an dieser Stelle.
  uebergib(kurzLaeuft ? knopfAbbrechen : knopfLoesen, {});
});

/**
 * Die Tastenbelegung der Wiedergabe.
 *
 * Sie greift nur, solange eine Lösung geladen ist. Die Notationsbuchstaben
 * bleiben davon unberührt, denn keiner von ihnen steht hier.
 */
const WIEDERGABE_TASTEN = {
  ' ': () => (wiedergabe.spielt() ? wiedergabe.halteAn() : wiedergabe.spieleAb()),
  ArrowRight: () => wiedergabe.vor(),
  ArrowLeft: () => wiedergabe.zurueck(),
  PageDown: () => wiedergabe.naechsterSchritt(),
  PageUp: () => wiedergabe.vorigerSchritt(),
  Home: () => wiedergabe.zumAnfang(),
  End: () => wiedergabe.zumEnde(),
};

knopfAbspielen.addEventListener('click', () => spieleWeiter(WIEDERGABE_TASTEN[' ']));

document.addEventListener('keydown', (ereignis) => {
  if (!wiedergabeLaeuft()) return;
  if (ereignis.ctrlKey || ereignis.metaKey || ereignis.altKey) return;
  if (ereignis.target?.matches?.('input, select, textarea, [contenteditable]')) return;
  // **Über einer Schaltfläche schweigt allein die Leertaste.** Sie löste sonst
  // zugleich die Schaltfläche und diese Belegung aus, und ein Anhalten wäre ein
  // Anhalten mit sofortigem Wiederanlauf. Bis 4T-0530 schwiegen dort alle
  // Tasten, und nach «Lösung erzeugen» liegt der Fokus auf einer Schaltfläche:
  // Die Pfeiltasten taten dann nichts, gegen den Hinweis unter der Zugliste.
  if (ereignis.key === ' ' && ereignis.target?.matches?.('button')) return;
  // Mit Umschalt drehen die Pfeiltasten den Blick, 4T-0796.
  if (ereignis.shiftKey && ereignis.key.startsWith('Arrow')) return;
  const handlung = WIEDERGABE_TASTEN[ereignis.key];
  if (!handlung) return;
  // Erst hier unterdrückt: Leertaste und Pfeiltasten rollen sonst die Seite,
  // und ohne geladene Lösung sollen sie das weiterhin tun.
  ereignis.preventDefault();
  spieleWeiter(handlung);
});

// Ein verborgenes Fenster zeichnet keine Bilder, und eine Bewegung, die dort
// läuft, löst ihr Versprechen nicht ein: Am laufenden Stand gemessen war eine
// Animation über 200 Millisekunden auch nach 1000 noch offen. Das fortlaufende
// Abspielen wartet aber auf die Bewegung, und bliebe es dabei einfach stehen,
// sähe das nach einem Fehler aus. Angehalten ist es ein Zustand, den der
// Anwender kennt und mit einem Druck aufhebt.
document.addEventListener('visibilitychange', () => {
  if (document.hidden) wiedergabe.halteAn();
});

// -------------------------------------------------- Lernpfad, aus 4T-0045

// Der Pfad bekommt den Fortschritt hereingereicht und kennt die Einstellungen
// nicht. Das Gefäß entsteht hier nicht neu: Datensatz, Fassung, Datei-Sicherung
// und der Fall ohne Speicher stehen seit 4T-0026, hierher gehört allein die
// Verdrahtung der beiden Enden.
const pfad = createPath({
  load: () => einstellungen.fortschritt(),
  save: (wert) => einstellungen.setzeFortschritt(wert),
});

/** Die angezeigte Lektion. Beim Start die, an der zuletzt gearbeitet wurde. */
let laufendeLektion = pfad.resume().key;

/**
 * Die letzte Meldung des Pfades, oder `null`.
 *
 * Gehalten werden Bezeichner und Kennungen, nicht der fertige Satz. Ein
 * fertiger Satz bliebe beim Sprachwechsel in der alten Sprache stehen, und
 * zwar mitten in einer Anzeige, die sonst umgeschaltet hat.
 */
let rueckmeldung = null;

/**
 * Woher der nebenläufige Strang kommt, und als was er zu starten ist.
 *
 * **Zwei Stände, zwei Wege, aus 4T-0078.** Über den Entwicklungsserver liegt
 * `loeser-strang.js` als Datei daneben und wird als Modul geladen. In der
 * Auslieferungsdatei gibt es keine zweite Adresse, die sich laden ließe; dort
 * steht das Löser-Bündel als Textblock im Dokument, und daraus entsteht hier
 * eine `blob:`-Adresse.
 *
 * **Der Textblock trägt ein klassisches Bündel und keinen Modulbaum**, deshalb
 * ohne `type: 'module'`. Ein klassischer Strang aus einem Blob läuft in jedem
 * Browser, der Stränge überhaupt kennt; Modul-Stränge sind jünger. Das
 * Ergebnis ist eine Datei, die weitergegeben wird, und in welchem Browser sie
 * landet, weiß niemand. Genau diesen Weg hat der Spike aus 4T-0011 erprobt.
 *
 * **Die Fallunterscheidung hängt am Dokument und nicht an einer Kennung des
 * Baus.** Fehlt der Block, gilt der Weg über die Datei. Damit bleibt `src/`
 * unverändert lauffähig, ohne dass der Bau etwas in den Quellcode schreiben
 * müsste.
 *
 * **Die Adresse wird nicht wieder freigegeben.** Der Läufer startet den Strang
 * erst bei der ersten Anfrage, und eine freigegebene Adresse ließe sich dann
 * nicht mehr laden. Es bleibt eine je Sitzung.
 */
function strangQuelle() {
  const block = document.getElementById('loeser-strang');
  if (!block) {
    return {
      adresse: new URL('./loeser-strang.js', import.meta.url).href,
      optionen: { type: 'module' },
    };
  }
  const blob = new Blob([block.textContent], { type: 'text/javascript' });
  return { adresse: URL.createObjectURL(blob), optionen: {} };
}

const strang = strangQuelle();

/**
 * Der Läufer für die Hilfe der Lektion 9, aus 4T-0021.
 *
 * **Er bekommt die Umgebung von hier und sucht sie sich nicht.** Derselbe
 * Quelltext läuft im nebenläufigen Strang, wo es weder Fenster noch Dokument
 * gibt; welcher Weg möglich ist, entscheidet allein, was hier hereingereicht
 * wird. Läuft der Strang nicht an, wechselt der Läufer dauerhaft in den
 * Hauptstrang und rechnet dort stückweise mit einer Freigabe zwischen den
 * Schritten.
 *
 * **Wann das eintritt, entscheidet der Versuch und keine Annahme.** Eine lokal
 * geöffnete Datei ist der Fall, für den die Rückfallebene gebaut wurde; ob der
 * Strang dort aus einem Blob doch anläuft, ist Gegenstand der Messung in
 * 4T-0079 und hier bewusst nicht vorweggenommen.
 */
const laeufer = createRunner({
  startWorker: (quelle) => new Worker(quelle, strang.optionen),
  setTimer: (handlung, dauer) => window.setTimeout(handlung, dauer),
  clearTimer: (kennung) => window.clearTimeout(kennung),
  // **Die Freigabe zwischen den Schritten im Hauptstrang**, seit 4T-0787. Sie
  // fehlte hier seit Release 1, und der Ersatz des Läufers, ein aufgelöstes
  // Versprechen, lässt den Browser weder zeichnen noch einen Klick annehmen:
  // Ohne Strang stand die Seite still, ohne Fortschritt und ohne Abbrechen.
  defer: (handlung) => window.setTimeout(handlung, 0),
  workerSource: strang.adresse,
});

/**
 * Die letzte Auskunft der Hilfe, oder `null`.
 *
 * Gehalten wird der Schritt und nicht der fertige Satz, aus demselben Grund wie
 * bei der Rückmeldung: Ein fertiger Satz bliebe beim Sprachwechsel stehen.
 *
 * `hilfeNummer` zählt die Anfragen. Eine Antwort, die eintrifft, nachdem der
 * Würfel sich weitergedreht hat, gehört zu einer Lage, die es nicht mehr gibt,
 * und wird verworfen. Ohne diese Nummer stünde sie da und nennte einen Schritt,
 * der längst ein anderer ist.
 */
let hilfe = null;
let hilfeNummer = 0;
let hilfeLaeuft = false;

/**
 * Der Weg zurück aus einer Lektion in die Lösung, oder `null`.
 *
 * Er entsteht allein beim Sprung von einem Schritt der Lösung in die Lektion,
 * die ihn lehrt, und trägt zweierlei: die Lektion, die vorher angezeigt wurde,
 * und einen Stand der Wiedergabe für den Fall, dass sie verdrängt wird.
 *
 * **Gehalten wird die Lektion und nicht nur die Rollstelle.** Der Sprung
 * verändert mehr als den Bildausschnitt: Er richtet den Blick neu aus und nimmt
 * in Lektion 8 alles außer der Arbeitsstelle zurück. Ein Rückweg, der das
 * stehen ließe, gäbe einen Würfel unter einem Schleier zurück, den an dieser
 * Stelle kein Text mehr erklärt.
 */
let rueckweg = null;

/**
 * Der Stand einer Lösung, die eine Vorführung verdrängt hat, samt der Lage an
 * ihrer Stelle; sonst `null`. Seit 4T-0553 nach der zweiundzwanzigsten
 * Prüfrunde.
 *
 * **Die Vorführung zeigt auf der Lage, die gerade zu sehen ist**, wie es der
 * Kopf von `fuehreNotationVor` zusagt, und ihr Ende kehrt an dieselbe Stelle der
 * Lösung zurück. Bis dahin führte sie ab dem Übungswürfel vor, und der stand
 * während der Lösung noch auf der Verwürfelung: Der Würfel sprang beim
 * «Vorführen» zurück, und nach dem Ende war die Lösung verloren.
 *
 * **Getrennt vom Rückweg**, denn verdrängt wird eine Lösung auch ohne Abstecher,
 * wenn jemand während der Lösung im Lernpfad «Vorführen» drückt. Sie verfällt
 * mit jedem Setzen und mit jeder neu geladenen Lösung.
 */
let verdraengteLoesung = null;

/**
 * Wo die laufende Vorführung begonnen hat, seit 4T-0784, oder `null`.
 * «Wiedergabe beenden» gibt dorthin den Fokus zurück. Hat der Beginn gerollt,
 * steht der Knopf danach wieder an seiner Stelle im Bild; sonst rollt die Seite
 * nur, wenn er außerhalb liegt.
 */
let vorfuehrort = null;

/**
 * Die Schaltfläche, die in Lektion oder Stufe zuletzt gedrückt wurde, 4T-0788.
 * **Nicht aus dem Fokus gelesen**, denn nicht jeder Browser gibt ihn einer
 * angetippten Schaltfläche. Aufgezeichnet vor ihrer Handlung, deshalb `true`.
 */
let zuletztGedrueckt = null;
for (const kennung of ['lektion-halter', 'stufe-halter']) {
  document.getElementById(kennung).addEventListener(
    'click',
    (ereignis) => {
      zuletztGedrueckt = ereignis.target.closest('button');
    },
    true,
  );
}

/**
 * Ob gerade an der Bühne gedreht wird, also mit Maus oder Finger an ihren Tasten, seit
 * 4T-0855. Ein Druck auf der Tastatur beendet das: Dann liegt keine Hand darauf.
 */
let handAnDerBuehne = false;
document.addEventListener(
  'click',
  ({ target, detail }) => {
    handAnDerBuehne = detail > 0 && buehneBereich.contains(target);
  },
  true,
);
document.addEventListener('keydown', () => (handAnDerBuehne = false), true);

/**
 * Schreibt «Geschafft» an den Würfel, seit 4T-0857. Die Meldung selbst steht bei der Übung,
 * und wer an den Zugtasten dreht, hat sie dabei selten im Bild. **Bis zum nächsten Druck,
 * gleich worauf**: Danach gilt die Lage nicht mehr, oder der Blick ist schon woanders.
 */
function meldeAmWuerfel() {
  for (const halter of [wuerfelHalter, netzHalter]) {
    halter.firstElementChild.dataset.geschafft = text('bewegung.geschafft');
  }
}
function raeumeMarkeAmWuerfel() {
  for (const halter of [wuerfelHalter, netzHalter]) {
    delete halter.firstElementChild.dataset.geschafft;
  }
}
// Auch bei `click` allein: Vorlesehilfen lösen ihn ohne Zeiger und ohne Taste aus.
for (const ereignis of ['pointerdown', 'keydown', 'click']) {
  document.addEventListener(
    ereignis,
    () => {
      raeumeMarkeAmWuerfel();
      bleibtStehen = gingMitGrund;
      druckBei = window.scrollY;
      weitergelesen = false;
    },
    true,
  );
}

const lektionHalter = document.getElementById('lektion-halter');
const stufeHalter = document.getElementById('stufe-halter');
// Der äußere Aufklapper des Bereichs, 4T-0130. Er steht in `index.html` und
// kommt ohne Programm aus; angefasst wird er in `springeZurLektion`, die Begründung steht
// dort, und während der Eingabe.
const lernpfadKlappe = document.getElementById('lernpfad-klappe');
const lektionsbereich = erzeugeLektionsbereich(document, {
  waehle: waehleLektion,
  fuehreVor: (folge) => fuehreNotationVor(SEQUENCES[folge], lektionHalter),
  // Ein einzelner Zug läuft gleich, seit 4T-0929: Die Lektion sagt «drücken und dabei den Würfel
  // ansehen», und bis dahin geschah am Würfel nichts, bevor man anderswo «Abspielen» fand.
  fuehreZugVor: (notation) => {
    if (verlauf.gedreht()) return;
    fuehreNotationVor(notation, lektionHalter);
    wiedergabe.spieleAb();
  },
  beginneUebung: () => {
    beginneUebung();
    zeigeMeldung(lektionHalter);
    holeAnsicht(lektionHalter);
  },
  melde: meldeAnwendung,
  geheWeiter: geheZurLektion,
  ueberspringe: ueberspringeLektion,
  hilf: holeHilfe,
  kehreZurueck: kehreZurLoesungZurueck,
  steigeEin: steigeInLektionEin,
});
lektionHalter.append(lektionsbereich.knoten);

// --------------------------------- Der Übergang zum Verfahren CFOP, 4T-0121
//
// **Ein zweiter Bereich neben dem Lernpfad und kein Umschalter in ihm.**
// Entschieden am 2026-08-27, und die Grundlage ist gemessen: Alle zehn
// Funktionen, die oben `laufendeLektion` anfassen, brauchen Lektionswissen,
// unmittelbar oder über eine Kette. Ein Umschalter hätte jede von ihnen
// verzweigen lassen.
//
// Was hier steht, ist deshalb ein zweiter Satz derselben Wege und keine
// Erweiterung der ersten. Geteilt werden allein die Vorführung, die für beide
// dieselbe ist, und die Auflösung der Rückmeldungen.

/**
 * Die angezeigte Stufe des Übergangs.
 *
 * Aus `stageResume` und nicht aus `resume`: Jede der beiden Auskünfte antwortet
 * nur über ihren eigenen Bestand, seit 4T-0127. Ein gemeinsames `resume` gäbe
 * dem Lektionsbereich eine Stufe, deren Bezeichner sein Bestand nicht kennt.
 */
let laufendeStufe = pfad.stageResume(pfad.chosenPath()).key;

/**
 * Die aufgelegte Übungsaufgabe als `{ kennung, blick }`, oder `null`.
 *
 * **Die Kennung ist der einzige Weg, nach dem Lösen noch zu wissen, welcher
 * Fall gelungen ist.** Der gelöste Würfel verrät es nicht mehr, und `caseFor`
 * nennt dann folgerichtig die Lage, an der nichts mehr zu tun ist. Gehalten
 * wird beides wie `rueckweg` und verfällt mit jedem Setzen von außen, denn dann
 * liegt die Lage nicht mehr, für die es galt.
 *
 * **Der Blick gehört dazu, und das ist am 2026-08-27 in der Prüfung von Hand
 * aufgefallen.** Eine Stufe hat bis zu zwei Blicke, und wer den Fall des ersten
 * löst, hat das Ziel der **Stufe** noch nicht erreicht: Nach dem Kippen der
 * Kanten stehen die Ecken weiterhin gedreht. Gemessen wird deshalb am Blick des
 * Falls und nicht am Ziel der Stufe.
 *
 * `null` heißt zweierlei und beides ist richtig: Es läuft keine Übung, oder die
 * Stufe hat keine Fallmenge und misst Anwendungen.
 */
let stufenaufgabe = null;

/**
 * Die zuletzt aufgelegte Übungslage, `{ stelle, kennung, blick, lage }`, seit 4T-0928.
 *
 * **Sie überdauert das Gelingen, jeden Zug und den nächsten Fall, nicht aber ein Setzen des
 * Würfels**: «Gleiche Übungslage» soll sie wiederholen, nachdem sie gelöst oder verdreht ist.
 */
let letzteUebungslage = null;

/**
 * Ist mit dem letzten Zug ein Fall gelungen? Danach läuft die Übung oft weiter, seit 4T-0928, und
 * «es läuft keine mehr» sagt dann nicht mehr, dass etwas gelungen ist.
 */
let fallEbenGelungen = false;
/** Die Rückmeldung des Übergangs, getrennt von der des Lernpfads. */
let stufenRueckmeldung = null;

/** Der Fall hinter einer Kennung, für die Namen der Deckungsliste. */
const FALL_JE_KENNUNG = new Map(CASES.map((fall) => [`${fall.view}/${fall.id}`, fall]));

const stufenbereich = erzeugeStufenbereich(document, {
  waehle: waehleStufe,
  // Dieselbe Wiedergabe wie beim Lernpfad. Ein zweiter Abspielweg wäre ein
  // zweiter Ort für dieselbe Sache; der Bereich meldet nur den Wunsch an.
  fuehreVor: (notation) => {
    legeFallZurueck();
    const gehalten = gehaltenerFall();
    const kennung = gehalten?.kennung ?? fallDerLage(laufendeStufe).fall?.kennung;
    fuehreNotationVor(
      notation,
      stufeHalter,
      kennung === undefined ? null : viewOfPlace(kennung),
      gehalten === null ? null : stufenaufgabe.lage,
    );
  },
  beginneUebung: () => zeigeUebungsbeginn(),
  wiederhole: () => zeigeUebungsbeginn(null, letzteUebungslage),
  uebeFall: async (kennung) => {
    // An einer gesperrten Stufe führt derselbe Weg hinein wie «Hier einsteigen», mit derselben
    // Rückfrage: Wer auf einen Fall drückt, will ihn üben und nicht erst einen Knopf suchen.
    const frei = () =>
      pfad.stageOverview(pfad.chosenPath()).find((stufe) => stufe.key === laufendeStufe)?.unlocked;
    if (!frei()) await steigeInStufeEin();
    if (frei()) zeigeUebungsbeginn(kennung);
  },
  geheWeiter: (kennung) => {
    if (!waehleStufe(kennung)) zeigeAnfang(stufeHalter);
  },
  ueberspringe: ueberspringeStufe,
  waehleFassung: waehleStufenfassung,
  steigeEin: steigeInStufeEin,
});
stufeHalter.append(stufenbereich.knoten);

/** Beginnt eine Übung der Stufe und bringt ins Bild, was dazugehört. */
function zeigeUebungsbeginn(kennung = null, dieselbe = null) {
  beginneStufenuebung(kennung, dieselbe);
  zeigeMeldung(stufeHalter);
  holeAnsicht(stufeHalter);
  // Der Name des Falls sagt, was aufliegt, und er stand ab der zweiten Übung über dem
  // Fenster, 4T-0853. Gleich darunter steht das Ziel, 4T-0903.
  stufeHalter.querySelector('.stufe-fall:not([hidden])')?.scrollIntoView({ block: 'nearest' });
}

// --------------------------------------------- Die Wahl des Pfades, 4T-0244
//
// **Am Ort der Stufen und nicht in den Einstellungen**, nach S-0052: Die Wahl
// ist keine Vorliebe, sondern der Gegenstand, an dem der Anwender gerade lernt.
// Sie erscheint erst, wenn es mindestens zwei Pfade mit Stufen gibt; vorher
// zeigte sie einen leeren Weg.

/**
 * Die Schaltflächen der Wahl, je Pfad mit Stufen eine, beim ersten Zeichnen
 * angelegt und im Dokument gehalten. Die Wahl ist verborgen, solange es nur
 * einen Pfad mit Stufen gibt.
 */
function pfadKnoepfe() {
  const reihe = document.getElementById('pfad-wahl-reihe');
  if (reihe.childElementCount > 0) {
    return [...reihe.children].map((knopf) => [knopf.dataset.weg, knopf]);
  }
  const waehlbar = Object.values(PATHS).filter((weg) => stagesOfPath(weg).length > 0);
  const knoepfe = [];
  for (const weg of waehlbar) {
    const knopf = document.createElement('button');
    knopf.type = 'button';
    knopf.className = 'pfad-wahl-punkt';
    // Der Name kommt über `data-text`, damit ihn der Wechsel der Sprache mitnimmt.
    knopf.dataset.text = `bereich.${weg}`;
    knopf.textContent = text(knopf.dataset.text);
    knopf.dataset.weg = weg;
    knopf.addEventListener('click', () => waehlePfad(weg));
    reihe.append(knopf);
    knoepfe.push([weg, knopf]);
  }
  document.getElementById('pfad-wahl').hidden = waehlbar.length < 2;
  return knoepfe;
}

/**
 * Zeichnet Marke und Wahl nach dem gewählten Pfad.
 *
 * **Die gewählte Schaltfläche ist markiert und nicht gesperrt**, in der Bauform
 * der Umschaltung der Fassungen: Ein gesperrter Knopf sähe aus, als sei der Weg
 * nicht erreichbar, und er ist es gerade. `aria-pressed` sagt dasselbe der
 * Vorlesehilfe.
 */
function zeigePfadwahl() {
  const knoepfe = pfadKnoepfe();
  const gewaehlt = pfad.chosenPath();
  const marke = document.getElementById('verfahren-marke');
  marke.dataset.text = `bereich.${gewaehlt}`;
  marke.textContent = text(marke.dataset.text);
  // Der Bereich heißt nach dem, was man darin tut, seit 4T-0928: Unter «Übergang» suchte niemand
  // den Ort, an dem CFOP gelernt wird.
  const titel = document.getElementById('uebergang-marke');
  titel.dataset.text = `uebergang.titel.${gewaehlt}`;
  titel.textContent = text(titel.dataset.text);
  for (const [weg, knopf] of knoepfe) {
    knopf.dataset.gilt = String(weg === gewaehlt);
    knopf.setAttribute('aria-pressed', String(weg === gewaehlt));
  }
}

/**
 * Wechselt den Pfad.
 *
 * **Kein Stand ändert sich dabei**, AK3 von S-0052: Gesichert wird allein die
 * Wahl, und `progress.js` hält die Stände je Stufe ohnehin getrennt. Die
 * laufende Stufe springt auf die Stelle zum Fortsetzen im neuen Pfad.
 *
 * **Was zum alten Pfad gehört, geht mit ihm**, seit der Gegenprüfung von
 * 3E-0071: eine laufende Übung an einer Stufe samt ihrer Anmeldung im Pfad, die
 * gewählte Stufe und die Aufgabe des Trainings, und der Hinweis des Lernpfads,
 * der die Stufen des alten Pfades nannte. Vorher blieb die Trainingsstufe stehen,
 * und das Training warf bei jedem Zeichnen, weil sie in der neuen Übersicht
 * fehlt. **Eine laufende Lektionsübung bleibt**, denn sie gehört keinem Pfad.
 */
function waehlePfad(weg) {
  const ergebnis = pfad.choosePath(weg);
  if (!ergebnis.ok || !ergebnis.changed) return;
  // Eine Stufenübung meldet sich über `begin` an, eine Trainingsaufgabe über
  // `beginAttempt`; `abort` beendet beide. Läuft keines von beiden, bleibt eine
  // laufende Lektionsübung stehen.
  if (stageFor(pfad.running()) !== null || trainingsaufgabe !== null) pfad.abort();
  raeumeUebergangUndTraining();
  if (rueckmeldung?.bezeichner === 'pfad.bautAufDiese') {
    rueckmeldung = null;
    zeigeLektion();
  }
  laufendeStufe = pfad.stageResume(weg).key;
  zeigeCfop();
}

/**
 * Räumt, was Übergang und Training an Auswahl und laufender Aufgabe halten.
 *
 * **Eine Stelle für den Wechsel des Pfades und für einen neuen Stand**, denn
 * beide tauschen die Stufen aus, auf die sich diese Werte beziehen. Eine Stufe,
 * die in der neuen Übersicht fehlt, lässt `trainingsstand` und `stufenstand`
 * werfen.
 */
function raeumeUebergangUndTraining() {
  stufenaufgabe = null;
  letzteUebungslage = null;
  stufenRueckmeldung = null;
  trainingsstufe = null;
  trainingsaufgabe = null;
  trainingsurteil = null;
  trainingsWiederholung = null;
}

// ------------------------------- Das Training von Erkennung und Ausführung, 4T-0138
//
// **Der zweite Bereich desselben Verfahrens**, und er teilt mit dem Übergang
// seine Quelle: Beide lesen `pfad.stageOverview(pfad.chosenPath())`. Seit 4T-0139 teilt er auch
// die Tätigkeit, und seit 4T-0141 in beiden Übungsformen: Die Erkennung fragt
// nach dem Fall, die Ausführung nach der Zugfolge.
//
// **Der Unterschied zwischen beiden ist die Antwort und sonst nichts.** Bei der
// Erkennung ist sie eine Fallkennung und kommt aus einer Schaltfläche, bei der
// Ausführung ist sie die Lage des Übungswürfels und kommt aus den Zügen.
// Aufgabe, Buchung und Anzeige gehen für beide denselben Weg; `exercise.js`
// hält es in seinem Kopf ebenso.

/**
 * Die im Training gewählte Stufe und Übungsform.
 *
 * **Beide werden nicht abgelegt**, entschieden vom Product Owner am
 * 2026-08-31. Der Datensatz steht seit 4T-0134 auf Fassung 4, und eine fünfte
 * für zwei Werte, die ein Klick wiederherstellt, wäre ein hoher Preis;
 * dieselbe Zurückhaltung übt der Bereich «Bedienung» seit 4T-0060 mit seinem
 * Aufklapper.
 *
 * **`null` ist die Vorgabe und kein fehlender Wert.** `trainingsstand` fällt
 * dann auf die erste erreichbare Stufe und die erste Übungsform zurück, und
 * die erste Form ist die Erkennung: Sie ist beim schnellen Lösen der Engpass,
 * und darum steht 3E-0045 vor 3E-0046.
 */
let trainingsstufe = null;
let trainingsform = null;

/**
 * Die laufende Übungsaufgabe des Trainings und das letzte Urteil, 4T-0139.
 *
 * `trainingsaufgabe` ist, was `createExercise` geliefert hat, also
 * `{ mode, key, kennung, view, state }`, und trägt damit die **gesuchte
 * Antwort**. Sie bleibt deshalb hier und geht nicht in den gerechneten Stand
 * des Bereichs; die Begründung steht im Kopf von `view/training.js`.
 *
 * `trainingsurteil` hält fest, wie die letzte Antwort ausfiel, als
 * `{ richtig, bezeichner, name, merkmale }` mit dem Bezeichner des Fallnamens
 * und, seit 4T-0141, dem des Wortlauts. **Erst hier darf die Lösung in die
 * Anzeige**, denn dann wird sie ohnehin gesagt.
 *
 * Beide werden in `uebernimmZustand` geräumt, neben `stufenaufgabe` und aus
 * demselben Grund: Eine Aufgabe zu einer Lage, die nicht mehr liegt, ist keine.
 */
let trainingsaufgabe = null;
let trainingsurteil = null;

/**
 * Die Aufgabe des letzten Fehlversuchs, für die Wiederholung, 4T-0142.
 *
 * **Sie steht neben dem Urteil und nicht in ihm.** Was im Urteil steht, geht an
 * den Trainingsbereich und damit ins Dokument; die Lage einer Aufgabe hat dort
 * nichts zu suchen. Der Bereich bekommt aus dem Urteil die Auskunft, also
 * Zugfolge und Ausrichtungshinweis, und diese Stelle behält, was die
 * Wiederholung braucht.
 *
 * Geräumt wird sie mit den beiden darüber und aus demselben Grund.
 */
let trainingsWiederholung = null;

/** Die Übungsformen in der Reihenfolge der Anzeige, Erkennung zuerst. */
const UEBUNGSFORMEN = [EXERCISE_MODES.RECOGNITION, EXERCISE_MODES.EXECUTION];

/**
 * Führt eine Handlung der Übung aus, ohne dass ihr Bereich dabei wegrutscht, 4T-0840.
 *
 * Während einer Aufgabe ist im Übergang darüber der Fall verdeckt; mit ihrem Ende kommt
 * er wieder, und alles darunter rückte um 650 Punkte hinunter, samt dem Urteil. **Dem
 * Browser ist das nicht zu überlassen**: Chromium gleicht es am schmalen Fenster aus und
 * am breiten nicht, Safari nirgends.
 *
 * Danach steht die Zeile im Bild, die sagt, was geschehen ist: die Frage oder das Urteil.
 * Steht der Bereich gar nicht im Fenster, bleibt die Seite, wie sie ist. Ebenso, wenn an
 * der Bühne gedreht wird, seit 4T-0857: Dort ist ihr Platz die Taste unter dem Finger.
 */
function haltePlatz(bereich, handlung) {
  const vorher = bereich.getBoundingClientRect();
  const zuSehen = vorher.top < window.innerHeight && vorher.bottom > 0;
  handlung();
  if (!zuSehen || handAnDerBuehne) return;
  const verrutscht = bereich.getBoundingClientRect().top - vorher.top;
  if (Math.abs(verrutscht) >= 1) window.scrollBy(0, verrutscht);
  const zeilen = bereich.querySelectorAll(
    ':is(.training-urteil, .training-frage, .kantenuebung-frage, .kantenuebung-urteil):not([hidden])',
  );
  // Die letzte: Die Kantenübung lässt über dem Urteil die Frage stehen.
  [...zeilen].at(-1)?.scrollIntoView({ block: 'nearest' });
}

const trainingHalter = document.getElementById('training-halter');
const kantenHalter = document.getElementById('kanten-halter');

/** Dieselben Handlungen, jede an ihrem Platz gehalten. */
const amPlatz = (bereich, handlungen) =>
  Object.fromEntries(
    Object.entries(handlungen).map(([name, tue]) => [
      name,
      (...werte) => haltePlatz(bereich, () => tue(...werte)),
    ]),
  );

const trainingshandlungen = {
  waehleStufe: (kennung) => {
    trainingsstufe = kennung;
    // Die Aufgabe gehört zur alten Wahl und endet mit ihr. **Dass dabei keine
    // Übung des Übergangs mitfällt, folgt aus dem Bestand:** Der Beginn einer
    // Trainingsaufgabe setzt den Würfel, und das hat eine laufende
    // Stufenübung ohnehin schon beendet.
    beendeTrainingsaufgabe();
    zeigeCfop();
  },
  waehleForm: (kennung) => {
    trainingsform = kennung;
    beendeTrainingsaufgabe();
    zeigeCfop();
  },
  stelleAufgabe: () => beginneTrainingsaufgabe(),
  antworte: (kennung) => beantworteTrainingsaufgabe(kennung),
  gibAuf: () => gibTrainingsaufgabeAuf(),
  wiederhole: () => wiederholeTrainingsaufgabe(),
};
const trainingsbereich = erzeugeTrainingsbereich(document, {
  ...amPlatz(trainingHalter, trainingshandlungen),
  setzeZurueck: () => setzeMesswerteZurueck(),
});
trainingHalter.append(trainingsbereich.knoten);

// Die Bereiche, die in sich selbst rollen, je mit der Überschrift, die sie
// benennt, aus 4T-0766. **Hier und nicht in den Anzeigen**: Was rollt, sagt das
// Stilblatt, und die Anzeigen kennen keine Maße. Dass keiner fehlt, hält der
// Lauf `zugang`, der jedes rollende Element der Seite ansieht.
for (const [bereich, name] of [
  ['.lektion-text', '.lektion-titel'],
  ['.stufe-lehrtext', '.stufe-titel'],
  ['.stufe-text', '.stufe-fall'],
  ['.stufe-deckung', '.stufe-deckung-marke'],
  ['.training-messwerte-rahmen', '.training-messwerte-marke'],
  ['#zugliste', '#zugliste-name'],
]) {
  haltRollbereich(document.querySelector(bereich), document.querySelector(name));
  setzeRollpfeil(document.querySelector(bereich));
}

// ------------------------------- Die Übung schlechter Kanten, aus 4T-0312

/**
 * Die gewählte Achse, oder `null`, solange der Anwender keine gewählt hat.
 *
 * **Ohne Wahl folgt sie dem gewählten Weg**: ZZ bei ZZ, sonst Roux. CFOP kennt
 * keine schlechten Kanten als eigene Stufe, und Roux ist der Weg, der die
 * Frage zuerst stellt.
 */
let kantenAchseGewaehlt = null;

/**
 * Die laufende Aufgabe, aus `createEdgeTask`, oder `null`.
 *
 * **Sie bleibt an dieser Stelle und geht nicht in den Stand**, denn sie trägt
 * die Antwort; was die Anzeige davon braucht, sind die Plätze.
 */
let kantenAufgabe = null;

/** Die angetippten Plätze der laufenden Aufgabe. */
let kantenGenannt = new Set();

/** Das Urteil zur letzten Aufgabe, aus `judgeEdgeTask`, oder `null`. */
let kantenUrteil = null;

/** Ein Hinweis, warum eine Aufgabe ohne Urteil endete, oder `null`. */
let kantenHinweis = null;

/** Die Achsen in der Reihenfolge der Anzeige, die der Wege. */
const KANTENACHSEN = [EDGE_AXES.ROUX, EDGE_AXES.ZZ];

function geltendeKantenachse() {
  if (kantenAchseGewaehlt !== null) return kantenAchseGewaehlt;
  return pfad.chosenPath() === PATHS.ZZ ? EDGE_AXES.ZZ : EDGE_AXES.ROUX;
}

/**
 * Stellt eine Aufgabe und legt ihre Lage mit ihrer Haltung auf.
 *
 * **Erst `setze`, dann die Aufgabe**, aus demselben Grund wie bei
 * `legeTrainingsaufgabeAuf`: `uebernimmZustand` räumt jede Aufgabe ab, und
 * umgekehrt gebaut räumte es die eben gestellte gleich mit.
 */
function stelleKantenaufgabe() {
  schliesseOffeneEingabe();
  const aufgabe = createEdgeTask({ achse: geltendeKantenachse() });
  if (aufgabe === null) return;
  wiedergabe.halteAn();
  wiedergabeArt = null;
  zeigeOberseite();
  const befund = setze(aufgabe.cube, aufgabe.orientation);
  // Wie bei `legeTrainingsaufgabeAuf`, seit 4T-0538: die beendete Wiedergabe
  // nachzeichnen. Scheitert das Setzen, was nur ein ungültiger Zustand und
  // damit ein Programmfehler bewirkt, bleibt das Bild der Wiedergabe stehen.
  zeigeWiedergabestand();
  if (!befund.ok) return;
  kantenAufgabe = aufgabe;
  zeigeCfop();
}

/** Schaltet einen Platz der laufenden Aufgabe um. */
function tippeKante(platz) {
  if (kantenAufgabe === null || kantenUrteil !== null) return;
  if (!kantenAufgabe.plaetze.includes(platz)) return;
  zeigeOberseite();
  if (kantenGenannt.has(platz)) kantenGenannt.delete(platz);
  else kantenGenannt.add(platz);
  zeigeKanten();
}

/** Urteilt über die laufende Aufgabe und bucht das Ergebnis. */
function pruefeKantenaufgabe() {
  // Ein zweites Prüfen derselben Aufgabe buchte einen zweiten Versuch.
  if (kantenAufgabe === null || kantenUrteil !== null) return;
  const urteil = judgeEdgeTask(kantenAufgabe, [...kantenGenannt]);
  if (urteil === null) return;
  zeigeOberseite();
  pfad.recordEdgeTask(kantenAufgabe.achse, urteil.richtig);
  // **Das Urteil trägt die Achse seiner Aufgabe**, Befund 1 aus 4T-0314: Nach
  // einem Zug ist die Aufgabe fort und das Urteil bleibt; die geltende Achse
  // folgt dann dem Weg, und unter ihr gibt es die Regeln der Plätze dieses
  // Urteils womöglich nicht.
  kantenUrteil = { ...urteil, achse: kantenAufgabe.achse };
  zeigeKanten();
}

/**
 * Räumt Aufgabe, Antippen, Urteil und Hinweis der Kantenübung ab.
 *
 * **Eine Stelle für drei Anlässe**: das Setzen des Würfels, den Wechsel der
 * Achse und einen neuen Stand. Jeder macht die Aufgabe und ihr Urteil
 * gegenstandslos.
 */
function raeumeKantenuebung() {
  kantenAufgabe = null;
  kantenGenannt = new Set();
  kantenUrteil = null;
  kantenHinweis = null;
}

/**
 * Beendet eine ungeprüfte Aufgabe nach einem Zug, mit Hinweis.
 *
 * **Gefragt ist die Lage, wie sie aufgelegt wurde**, und S-0069 verlangt das
 * Erkennen ohne Zug. Nach einem Zug urteilte die Rechnung über eine andere
 * Lage, als der Anwender angesehen hat. Eine geprüfte Aufgabe endet ebenso,
 * ohne Hinweis; ihr Urteil bleibt stehen.
 */
function beendeKantenaufgabeNachZug() {
  if (kantenAufgabe === null) return;
  if (kantenUrteil === null) kantenHinweis = 'gedreht';
  kantenAufgabe = null;
  kantenGenannt = new Set();
}

function zeigeKanten() {
  zeigeHaltungshinweis();
  const stand = kantenstand({
    achsen: KANTENACHSEN,
    achse: kantenAufgabe?.achse ?? geltendeKantenachse(),
    plaetze: kantenAufgabe?.plaetze ?? null,
    genannt: kantenGenannt,
    urteil: kantenUrteil,
    quote: Object.fromEntries(KANTENACHSEN.map((achse) => [achse, pfad.edgeTaskStats(achse)])),
    hinweis: kantenHinweis,
  });
  kantenbereich.zeige({ stand, text });
  // Als Letztes von allem, was eine Übung zeigt; danach richtet sich, ob der Würfel mitgeht.
  meldeNachspielen();
}

const kantenhandlungen = {
  waehleAchse: (kennung) => {
    kantenAchseGewaehlt = kennung;
    // Die Aufgabe gehört zur alten Achse und endet mit ihr, ohne zu zählen.
    raeumeKantenuebung();
    zeigeKanten();
  },
  stelleAufgabe: () => stelleKantenaufgabe(),
  pruefe: () => pruefeKantenaufgabe(),
};
const kantenbereich = erzeugeKantenbereich(document, {
  ...amPlatz(kantenHalter, kantenhandlungen),
  // Ohne Halten: Das Antippen verschiebt nichts, und die Frage darf hinausgerollt sein.
  tippe: (platz) => tippeKante(platz),
});
kantenHalter.append(kantenbereich.knoten);

// --------------------------------- Die Verfahren im Vergleich, aus 4T-0334

/**
 * Die Rechnung der Gegenüberstellung, einmal beim Laden.
 *
 * **Sie hängt allein am Bestand**, der sich zur Laufzeit nicht ändert; die
 * Zählung der letzten Schicht bei ZZ in einem Blick rechnet ein Bruchteil
 * einer Sekunde und hält sich selbst.
 */
const VERGLEICH = compareMethods();

/**
 * Die Antworten der Entscheidungshilfe, 4T-0339.
 *
 * **Sie leben hier und nirgends sonst**, 15.5 des Didaktik-Konzepts: kein
 * Fortschritt, keine Einstellung, kein Browserspeicher. Ein Neuladen leert sie
 * wie «Neu beginnen».
 */
let hilfeAntworten = {};

const vergleichshalter = document.getElementById('vergleich-halter');
const vergleichsbereich = erzeugeVergleichsbereich(document, {
  kennung: vergleichshalter.getAttribute('aria-labelledby'),
  handlungen: {
    waehleAntwort: (frage, antwort) => {
      hilfeAntworten = { ...hilfeAntworten, [frage]: antwort };
      zeigeVergleich();
    },
    neuBeginnen: () => {
      hilfeAntworten = {};
      zeigeVergleich();
    },
  },
});
vergleichshalter.append(vergleichsbereich.knoten);

/**
 * Zeichnet die Gegenüberstellung, mit den eigenen Zeiten aus derselben
 * Auskunft, die die Zeitnahme bekommt; eine zweite Abfrage des Verlaufs liefe
 * ihr davon. Dazu die Entscheidungshilfe mit ihrem Vorschlag, gerechnet aus
 * derselben Gegenüberstellung. **Sie wählt nichts**: Nichts hier führt zur
 * Wahl des Weges, und die Prüfung sucht danach.
 */
function zeigeVergleich() {
  const stand = vergleichsstand({
    verfahren: VERGLEICH,
    verlauf: zeitverlaufsauskunft(),
    ausbauZz: oneLookLastLayerZz(),
  });
  const hilfe = hilfestand({
    fragen: QUESTIONS,
    antworten: hilfeAntworten,
    vorschlag: suggestPaths(hilfeAntworten, VERGLEICH),
  });
  vergleichsbereich.zeige({ stand, hilfe, text });
}

// ------------------------------------------- Die Zeitnahme, aus 4T-0147

/**
 * Der Ablauf der Zeitnahme, mit beiden Uhren von hier.
 *
 * **`jetzt` läuft monoton und trägt die Dauer.** Die Kalenderzeit taugt dafür
 * nicht: Sie folgt der Systemzeit, und eine Korrektur über das Netz oder die
 * Umstellung auf Winterzeit verschöbe sie mitten im Versuch.
 *
 * **`zeitpunkt` benennt, wann der Versuch war**, sekundengenau nach ISO 8601 in
 * UTC gemäß Abschnitt H der globalen Projektstandards. Die Millisekunden fallen
 * weg, weil sie an einem Kalenderzeitpunkt nichts aussagen; die Dauer misst die
 * andere Uhr.
 *
 * **Beide stehen hier und nicht im Modul.** `src/timing` steht seit 4T-0146 im
 * strengen Block der ESLint-Konfiguration und liest keinen globalen Namen; eine
 * Rechnung, die selbst auf die Uhr sieht, ließe sich nicht in Millisekunden
 * prüfen, sondern nur in Wartezeit.
 */
const stoppuhr = createStopwatch({
  jetzt: () => performance.now(),
  zeitpunkt: () => `${new Date().toISOString().slice(0, 19)}Z`,
});

/**
 * Die beiden Messarten, wie der Bereich sie braucht.
 *
 * **Er bekommt die eine Frage mit, die sie trennt**, und nicht die Kennungen
 * zum Vergleichen: Ob der Anwender selbst beendet, entscheidet, ob «Fertig»
 * dasteht. Damit steht die Verzweigung nach der Messart auch in der Oberfläche nur
 * einmal, wie im Ablauf.
 */
const ZEITWEGE = [
  { kennung: TIMING_MODES.SCREEN, beendetSelbst: false },
  { kennung: TIMING_MODES.OWN_CUBE, beendetSelbst: true },
];

/**
 * Die Inspektionsdauer je Katalogwert, in Millisekunden.
 *
 * **Die Zuordnung steht hier und nicht im Katalog**, seit 4T-0148. Eine
 * Einstellung trägt einen Katalogwert und keine Zahl, denn nur über eine feste
 * Werteliste fällt ein fremder Wert aus dem Browserspeicher auf die Vorgabe
 * zurück; welche Dauer daraus wird, ist eine Frage der Verdrahtung, wie die
 * beiden Uhren darüber.
 *
 * **Die Null ist kein Sonderfall.** Der Ablauf führt sie auf denselben Weg wie
 * jede andere Dauer: Der Messbeginn ist dann der Beginn des Versuchs, und die
 * Inspektionsphase hat keine Ausdehnung.
 */
const ZEIT_INSPEKTION = { aus: 0, s15: 15_000, s30: 30_000 };

/** Die gewählte Messart vor dem Start, oder `null`. */
let zeitnahmeVorbereitet = null;

/** Die Zugfolge, mit der er eröffnet wurde, zum Nachdrehen am eigenen Würfel. */
let zeitnahmeFolge = null;

/**
 * Das Ergebnis des letzten Durchgangs, oder `null`.
 *
 * **Es liegt hier und nicht im Ablauf**, der es abliefert und nicht behält.
 * Gehalten wird es, damit die Anzeige es nach dem Abräumen des Ablaufs noch
 * zeigen kann. **Abgelegt wird es daneben im Zeitverlauf**, seit 4T-0150; die
 * Anzeige liest weiterhin diese eine Größe und nicht den Bestand.
 */
let zeitergebnis = null;

/**
 * Das Verfahren, das der Anwender für die Zeitnahme selbst gewählt hat, oder
 * `null`, solange der Vorschlag gilt, seit 4T-0307.
 *
 * **Nicht abgelegt**: S-0067 verlangt einen Vorschlag vor jedem Versuch, und
 * wer neu lädt, bekommt ihn wieder. Eine abgelegte Wahl hätte den Datensatz
 * um ein Feld erweitert, das niemand verlangt.
 */
let zeitverfahrenGewaehlt = null;

/**
 * Das Verfahren des laufenden Durchgangs, festgehalten beim Eröffnen.
 *
 * **Festgehalten und nicht beim Ablegen erfragt**: Der Vorschlag folgt dem
 * gewählten Lernweg, und wer während der Messung den Weg wechselt, soll den
 * Versuch nicht unter einem anderen Verfahren ablegen, als die Marke zeigte.
 */
let durchgangsVerfahren = null;

/**
 * Das vorgeschlagene Verfahren, seit 4T-0307: der gewählte Lernweg, sobald
 * darin eine Stufe frei ist, sonst das Anfängerverfahren.
 *
 * **«Ohne eine Wahl» aus S-0067 ist hier die freie Stufe**, denn der
 * Fortschritt unterscheidet einen gewählten CFOP nicht von der Vorgabe CFOP;
 * wer noch keine Stufe eines Weges erreicht hat, löst nach dem
 * Anfängerverfahren.
 */
function vorgeschlagenesZeitverfahren() {
  // **Der Weg der zuletzt bearbeiteten Stelle**, seit 4T-0311 nach der
  // Gegenprüfung von 3E-0084. Bis dahin genügte eine freie Stufe des gewählten
  // Weges, und die ist frei, sobald der Anfängerkurs fertig ist; vorgeschlagen
  // war dann CFOP, auch wenn niemand CFOP begonnen hatte.
  for (const weg of Object.values(PATHS)) {
    if (pfad.stageResume(weg)?.stored === true) return weg;
  }
  return METHODS.BEGINNER;
}

/** Das Verfahren, das gerade gilt: die eigene Wahl, sonst der Vorschlag. */
function geltendesZeitverfahren() {
  return zeitverfahrenGewaehlt ?? vorgeschlagenesZeitverfahren();
}

/**
 * Wählt das Verfahren für die folgenden Durchgänge, seit 4T-0307.
 *
 * **Nur in Ruhe**: Die Wahl steht allein dort, wo die Messarten zur Wahl stehen,
 * und diese Zeile ist der Schutz gegen einen Griff, der in einen laufenden
 * Durchgang fiele.
 */
function waehleZeitverfahren(kennung) {
  if (zeitLaeuft() || zeitnahmeVorbereitet !== null) return;
  if (!Object.values(METHODS).includes(kennung)) return;
  zeitverfahrenGewaehlt = kennung;
  zeigeZeitnahme();
}
/**
 * Der Zeitverlauf, neben dem Pfad und gleich gebaut, aus 4T-0150.
 *
 * Er bekommt das dritte Feld des Datensatzes hereingereicht und kennt die
 * Einstellungen nicht. **Neben dem Fortschritt und nicht darin**, denn der
 * Pfad schreibt allein, was er kennt, und ein fremdes Feld dort wäre beim
 * nächsten Beginn einer Lektion verloren.
 */
const zeitverlauf = createHistory({
  load: () => einstellungen.zeiten(),
  save: (wert) => einstellungen.setzeZeiten(wert),
});

/** Läuft der Takt der Anzeige gerade? */
let zeittaktLaeuft = false;

/**
 * Der zuletzt gezeigte Schritt, für die Flanke des Tonsignals.
 *
 * **Die Flanke entsteht im Takt der Anzeige und nicht in einem Weckruf.** Ein
 * `setTimeout` auf das Ende der Frist wäre eine zweite Uhr neben der, die
 * ohnehin gefragt wird; `timing/stopwatch.js` begründet im Kopf, warum es die
 * nicht gibt. **Der Preis ist benannt und nicht behoben:** In einem verborgenen
 * Reiter feuert der Takt nicht, und das Signal kommt erst beim Zurückkommen.
 */
let zeitschrittVorher = null;

/**
 * Die Tonausgabe, aus 4T-0149.
 *
 * **Der Klangkontext entsteht erst beim ersten Signal**, und deshalb wird hier
 * ein Bauer hereingereicht und kein Kontext. Ein vor der ersten Nutzergeste
 * angelegter wird vom Browser abgewiesen oder angehalten; beide Signale folgen
 * ohnehin auf einen Griff. **Fehlt die Klangschnittstelle**, liefert der Bauer
 * `null`, und das Programm bleibt still statt zu scheitern.
 */
const ton = erzeugeTon({
  baueKontext: () => (window.AudioContext ? new window.AudioContext() : null),
});

/**
 * Führt einen Griff der Zeitnahme aus und holt danach Knöpfe und Uhr unter der haftenden
 * Ansicht hervor, 4T-0852. Sie beginnt erst mit dem Durchgang zu haften, und der Knopf dazu
 * kann oben im Fenster stehen.
 */
function mitSichtbarerUhr(handlung) {
  handlung();
  // Nach abgelehnter Rückfrage steht kein Durchgang, und nichts ist zu zeigen.
  if (!zeitLaeuft() && zeitnahmeVorbereitet === null) return;
  for (const teil of ['.zeitnahme-steuerung', '.zeitnahme-uhr']) {
    zeitnahmeFlaeche.querySelector(teil).scrollIntoView({ block: 'nearest' });
  }
}

const zeitnahmeBereich = erzeugeZeitnahmeBereich(document, {
  waehle: (kennung) => mitSichtbarerUhr(() => eroeffneZeitnahme(kennung)),
  waehleVerfahren: (kennung) => waehleZeitverfahren(kennung),
  starte: () => mitSichtbarerUhr(starteZeitnahme),
  jetzt: () => mitSichtbarerUhr(beendeInspektion),
  beende: () => beendeZeitnahme(),
  brich: () => brichZeitnahmeAb(),
  verwirf: (weg, stelle) => verwirfZeit(weg, stelle),
  loesche: () => loescheZeiten(),
});
document.getElementById('zeitnahme-halter').append(zeitnahmeBereich.knoten);

/** Läuft gerade eine Messung oder eine Inspektion? */
function zeitLaeuft() {
  const phase = stoppuhr.status().phase;
  return phase === STOPWATCH_PHASES.RUNNING || phase === STOPWATCH_PHASES.INSPECTION;
}

/**
 * Nimmt das Ergebnis eines beendeten Durchgangs entgegen: ablegen und halten.
 *
 * **Die eine Stelle für beide Messarten.** Ein Ergebnis entsteht am eigenen Würfel
 * durch «Fertig» und am Bildschirm durch den gelösten Würfel, und beide
 * führen hierher; zwei Stellen, die ablegen, liefen einander davon. Der Ablauf
 * liefert das Ergebnis in der Gestalt, die der Verlauf nimmt, und der Bereich
 * bekommt seine eigene.
 */
function nimmZeitergebnis() {
  const ergebnis = stoppuhr.result();
  if (ergebnis === null) return;
  // **Mit dem Verfahren des Durchgangs**, seit 4T-0307, AK2 von S-0067.
  zeitverlauf.record({ ...ergebnis, method: durchgangsVerfahren ?? geltendesZeitverfahren() });
  zeitergebnis = { weg: ergebnis.mode, dauer: ergebnis.duration };
  // Der Verlauf hat einen Versuch mehr, 4T-0153. **Hier und nicht in
  // `zeigeZeitnahme`**, denn das läuft im Takt des Zeichnens; der Grund steht
  // bei `zeigeZeitverlauf`.
  zeigeZeitverlauf();
}

/**
 * Die Auskunft des Zeitverlaufs, wie die Anzeige sie liest, aus 4T-0153.
 *
 * **Je Messart alles, was der Bereich braucht**, und die Fenster kommen als Daten
 * mit: `AVERAGE_WINDOWS` sagt, welche Durchschnitte es gibt, und ein drittes
 * Fenster wäre damit eine Zahl in einer Liste und keine Änderung an zwei
 * Modulen.
 *
 * **Für jede Messart und nicht für eine gewählte.** Beide stehen nebeneinander,
 * und das ist AK6 von S-0029: Wer sie einzeln holte, müsste hier entscheiden,
 * welche gilt, und die Anzeige zeigte einen Vergleich, den es nicht geben
 * darf.
 *
 * **Je Verfahren**, seit 4T-0307, und für jedes, das in dieser Messart Versuche
 * hat; AK3 von S-0067. Die Auskunft ohne Verfahren entfällt, denn sie hieße
 * seitdem «ohne Angabe» und steht als solche in der Liste. **Der Rumpf trägt
 * keine Ziffer**, auch im Kommentar nicht, denn eine Prüfung hält dort jede
 * Zahl als zweite Wahrheit über die Fenster fest.
 */
function zeitverlaufsauskunft() {
  return ZEITWEGE.map(({ kennung }) => ({
    kennung,
    versuche: zeitverlauf.entries(kennung),
    jeVerfahren: zeitverlauf.methodsOf(kennung).map((verfahren) => ({
      verfahren,
      bestzeit: zeitverlauf.best(kennung, verfahren),
      schnitte: AVERAGE_WINDOWS.map((fenster) => ({
        fenster,
        ms: zeitverlauf.averageOf(kennung, fenster, verfahren),
      })),
    })),
  }));
}

/**
 * Zeichnet den Verlauf, aus 4T-0153.
 *
 * **Eine eigene Stelle neben `zeigeZeitnahme` und nicht darin.** Jene läuft
 * während einer Messung im Takt des Zeichnens, also etwa sechzigmal in der
 * Sekunde. Der Verlauf ändert sich dagegen nur an drei Anlässen: ein Versuch
 * kommt hinzu, einer fällt weg, oder der ganze Bestand wird aus einer Datei
 * ersetzt. Ihn mitzuziehen wäre sechzigmal in der Sekunde dieselbe Liste, und
 * das ist eine Last ohne Gegenstand, wie ein Takt, der immer liefe.
 *
 * **Der Sprachwechsel ist der vierte Anlass**, und er ändert den Bestand nicht,
 * sondern seine Beschriftung; er ruft diese Stelle deshalb eigens, wie er
 * `zeigeZeitnahme` eigens ruft.
 */
function zeigeZeitverlauf() {
  zeitnahmeBereich.zeigeVerlauf({ verlauf: zeitverlaufsanzeige(), text });
  // Die Gegenüberstellung trägt die eigenen Zeiten je Verfahren, 4T-0334, und
  // ändert sich an denselben Anlässen wie der Verlauf, dazu mit der Sprache;
  // auch die führt hierher.
  zeigeVergleich();
}

/**
 * Der gerechnete Stand des Verlaufs, für Anzeige und Griffe.
 *
 * **Eine Stelle für die Rechnung**, wie `trainingsanzeige` im Trainingsbereich:
 * Das Löschen fragt vor der Rückfrage, ob es überhaupt etwas zu löschen gibt,
 * und liest dafür denselben Stand, den die Anzeige zeigt. Zwei Stellen liefen
 * einander früher oder später davon.
 */
function zeitverlaufsanzeige() {
  return zeitverlaufstand({ wege: ZEITWEGE, verlauf: zeitverlaufsauskunft() });
}

/**
 * Verwirft einen einzelnen Versuch, aus 4T-0154.
 *
 * **Ohne Rückfrage**, entschieden vom Product Owner am 2026-09-03: AK6 von
 * S-0049 verlangt die Ankündigung ausdrücklich für den ganzen Verlauf und AK5
 * für den einzelnen Versuch nicht. Ein Versuch ist ein Wert, sein Verlust ist
 * an der Liste unmittelbar zu sehen, und die nächste Messung stellt ihn wieder
 * her; wer drei Ausreißer aufräumt, müsste sonst dreimal bestätigen, und eine
 * Rückfrage, die man reflexhaft wegklickt, schützt nichts mehr.
 *
 * **Der Verlauf entscheidet, ob der Griff greift**, und nicht diese Stelle:
 * `discard` liefert für eine Stelle, die es nicht gibt, `false` und fasst den
 * Speicher nicht an. Gezeichnet wird nur, wenn wirklich einer gefallen ist.
 */
function verwirfZeit(weg, stelle) {
  if (!zeitverlauf.discard(weg, stelle)) return;
  zeigeZeitverlauf();
}

/**
 * Löscht den ganzen Verlauf, beide Messarten, aus 4T-0154.
 *
 * **Mit Rückfrage, und sie nennt ihren Gegenstand beim Namen**, wie
 * `loescheFortschritt` und `setzeMesswerteZurueck`. Was hier verloren geht, ist
 * nicht in einem Zug wiederherzustellen, und die Ankündigung sagt auch, was
 * bleibt: der Lernfortschritt hängt nicht an den Zeiten.
 *
 * **Die erste Zeile prüft den Bestand und nicht das Bild.** Die Schaltfläche
 * ist gesperrt, solange kein Versuch abgelegt ist; diese Zeile ist der Schutz
 * gegen einen Bestand, der sich unter der Anzeige geändert hat. Dieselbe
 * Vorsicht übt `setzeMesswerteZurueck`.
 */
async function loescheZeiten() {
  if (!zeitverlaufsanzeige().gebucht) return;
  if (!(await bestaetige(text('zeitnahme.verlaufLoeschenWirklich')))) return;
  zeitverlauf.clear();
  zeigeZeitverlauf();
}

/**
 * Meldet den Wechsel des Schrittes an die Tonausgabe.
 *
 * **Die Einstellung wird hier gefragt und nicht im Ton**, wie die Dauer der
 * Inspektionszeit beim Start: Das Modul erzeugt Klänge und liest keine
 * Einstellung. Der Schritt wird in jedem Fall fortgeschrieben, auch bei
 * abgeschaltetem Ton; sonst hinge die Flanke davon ab, wann zuletzt geklungen
 * hat, und das erste Signal nach dem Einschalten käme an der falschen Stelle.
 */
function meldeZeitschritt(schritt, weg) {
  const signal = zeitsignal({ vorher: zeitschrittVorher, jetzt: schritt, weg, wege: ZEITWEGE });
  zeitschrittVorher = schritt;
  if (signal !== null && einstellungen.wert('ton') === 'an') ton.spiele(signal);
}

function zeigeZeitnahme() {
  const lage = stoppuhr.status();
  const stand = zeitnahmestand({
    wege: ZEITWEGE,
    // Die Messart des laufenden Durchgangs, sonst die vorgemerkte. Beide zugleich
    // gibt es nicht: Der Start räumt die Vormerkung ab.
    weg: lage.mode ?? zeitnahmeVorbereitet,
    vorbereitet: zeitnahmeVorbereitet !== null,
    // **Die beiden Phasen getrennt und nicht als ein «läuft»**, seit
    // 4T-0148. Der Bereich zeigt in der Inspektion die verbleibende Frist und
    // in der Messung die verstrichene Zeit; welche von beiden gilt, weiß der
    // Ablauf und nicht die Anzeige.
    inspiziert: lage.phase === STOPWATCH_PHASES.INSPECTION,
    laeuft: lage.phase === STOPWATCH_PHASES.RUNNING,
    dauer: lage.duration,
    verbleibend: lage.remaining,
    ergebnis: zeitergebnis,
    // Das Verfahren, seit 4T-0307: in Ruhe das geltende, während eines
    // Durchgangs das festgehaltene.
    verfahren: Object.values(METHODS),
    gewaehltesVerfahren:
      zeitLaeuft() || zeitnahmeVorbereitet !== null
        ? (durchgangsVerfahren ?? geltendesZeitverfahren())
        : geltendesZeitverfahren(),
  });
  // **Erst melden, dann zeigen.** Der Ton begleitet den Wechsel, und ein
  // Klang, der auf das Zeichnen wartet, käme später als das Bild, das er
  // begleiten soll.
  const gewechselt = stand.schritt !== zeitschrittVorher;
  meldeZeitschritt(stand.schritt, stand.weg);
  const amEigenen = zeitnahmeVorbereitet === TIMING_MODES.OWN_CUBE;
  zeitnahmeBereich.zeige({ stand, text, folge: amEigenen ? zeitnahmeFolge : null });
  // Allein beim Wechsel, denn diese Stelle läuft im Takt der Uhr.
  if (gewechselt) meldeNachspielen();
}

/**
 * Eröffnet einen Durchgang: Messart merken, verwürfeln, bereitstellen.
 *
 * **Der vorige Durchgang wird zuerst abgeräumt.** `begin` weist einen zweiten
 * Beginn ab, solange der erste steht, und nach einem beendeten steht er noch;
 * ohne das Abräumen liefe der nächste Start ins Leere.
 *
 * **Die Vormerkung entsteht nach dem Setzen und nicht davor**, wie die Anzeige
 * der Verwürfelung seit 4T-0083. Eine abgelehnte Rückfrage ließe den Bereich
 * sonst bereitstehen für eine Lage, die es nicht gibt.
 */
function eroeffneZeitnahme(kennung) {
  schliesseOffeneEingabe();
  const verwuerfelt = verwuerfele();
  if (verwuerfelt) {
    // **Das Zurücksetzen der Zeitnahme erst nach dem Setzen**, seit 4T-0538
    // nach der achtzehnten Prüfrunde: Davor gelöscht, verschwand bei
    // abgelehnter Rückfrage das angezeigte Ergebnis des letzten Versuchs.
    stoppuhr.abort();
    zeitnahmeVorbereitet = null;
    zeitergebnis = null;
    // **Eine laufende Wiedergabe endet hier**, seit 4T-0530: Sonst stand die
    // neue Verwürfelung am Würfel, und der nächste Griff der Wiedergabe
    // zeichnete den Stand der alten Lösung darüber. **Erst nach dem Setzen und
    // nur, wenn gesetzt wurde**, seit 4T-0533 nach der siebzehnten Prüfrunde:
    // Vorher beendet, ließ eine abgelehnte Rückfrage den Würfel mit dem Bild
    // der Wiedergabe und dem Verlauf auf dem alten Stand zurück. `halteAn`
    // zeichnet nichts, es setzt den Lauf ab.
    wiedergabe.halteAn();
    wiedergabeArt = null;
    rueckweg = null;
    zeigeOberseite();
    zeigeWiedergabestand();
    zeigeLektion();
    zeitnahmeVorbereitet = kennung;
    zeitnahmeFolge = formatMoves(verwuerfelung.zuege);
    // Das Verfahren des Durchgangs, seit 4T-0307; der Grund steht bei
    // `durchgangsVerfahren`.
    durchgangsVerfahren = geltendesZeitverfahren();
  }
  zeigeZeitnahme();
}

/**
 * Startet den vorbereiteten Durchgang, also die Inspektionszeit oder, wenn sie
 * abgeschaltet ist, unmittelbar die Messung.
 *
 * **Die Dauer wird hier gelesen und nicht festgehalten**, seit 4T-0148: Wer die
 * Einstellung zwischen zwei Durchgängen ändert, meint den nächsten. Einen
 * laufenden nachträglich zu verlängern wäre eine Frist, die sich beim Ansehen
 * ändert.
 */
function starteZeitnahme() {
  if (zeitnahmeVorbereitet === null) return;
  const dauer = ZEIT_INSPEKTION[einstellungen.wert('inspektion')];
  if (!stoppuhr.begin({ mode: zeitnahmeVorbereitet, inspection: dauer })) return;
  zeigeOberseite();
  zeitnahmeVorbereitet = null;
  zeigeZeitnahme();
  taktZeitnahme();
}

/**
 * Beendet die Inspektionszeit vorzeitig und beginnt die Messung.
 *
 * **Der Ablauf entscheidet, ob der Griff greift**, und nicht diese Stelle:
 * `start` liefert außerhalb der Inspektion `false`. Der Takt läuft weiter, denn
 * er hängt an derselben Frage wie die Anzeige und nicht an der Phase.
 */
function beendeInspektion() {
  if (!stoppuhr.start()) return;
  zeigeZeitnahme();
}

/**
 * Beginnt am Bildschirm die Messung mit dem ersten Zug, seit 4T-0544.
 *
 * **Vor «Los» samt Inspektion, während der Inspektion als ihr vorzeitiges
 * Ende.** Das ist die übliche Regel virtueller Würfel, und sie schließt die
 * Lücke, die die zwanzigste Prüfrunde fand: Der Übungswürfel war vor «Los» und
 * während der Inspektion frei, und wer dort löste und dann R und R' drehte,
 * legte eine Zeit von Bruchteilen einer Sekunde ab. Mit dieser Regel ist die
 * Lage beim Beginn der Messung stets die Verwürfelung. **Eine Sperre wäre die
 * schwächere Lösung**: Sie müsste mit dem Ablauf der Inspektion ohne Ereignis
 * fallen und bliebe sonst stumm.
 *
 * Am eigenen Würfel greift das nicht, dort hat der Übungswürfel mit dem
 * Versuch nichts zu tun. Läuft die Messung schon oder ist sie vorbei, ändern
 * `starteZeitnahme` und `start` nichts.
 */
function beginneMessungMitZug() {
  const weg = stoppuhr.status().mode ?? zeitnahmeVorbereitet;
  if (weg !== TIMING_MODES.SCREEN) return;
  starteZeitnahme();
  beendeInspektion();
}

/** Steht oder läuft ein Durchgang am Bildschirm? */
function zeitWirdAmBildschirmGenommen() {
  if (zeitnahmeVorbereitet !== null) return zeitnahmeVorbereitet === TIMING_MODES.SCREEN;
  return zeitLaeuft() && stoppuhr.status().mode === TIMING_MODES.SCREEN;
}

/** Beendet den Durchgang von Hand, also am eigenen Würfel. */
function beendeZeitnahme() {
  if (!stoppuhr.finish()) return;
  nimmZeitergebnis();
  zeigeZeitnahme();
}

/** Bricht den Durchgang ab; ein Abbruch liefert kein Ergebnis. */
function brichZeitnahmeAb() {
  stoppuhr.abort();
  zeitnahmeVorbereitet = null;
  zeitergebnis = null;
  zeigeZeitnahme();
}

/**
 * Der Takt der Anzeige.
 *
 * **Die Phase wird gerechnet und nicht gemeldet**, und deshalb braucht die
 * Anzeige einen eigenen Takt. Er läuft allein während eines Durchgangs und
 * hält sich selbst an: Ein Takt, der immer liefe, wäre eine Last ohne
 * Gegenstand.
 *
 * **`requestAnimationFrame` und nicht `setInterval`.** Jener ist an das
 * Zeichnen gekoppelt und zeichnet nie öfter, als das Bild wechselt; dieser wäre
 * eine zweite Uhr neben der, die ohnehin gefragt wird.
 */
function taktZeitnahme() {
  if (zeittaktLaeuft) return;
  zeittaktLaeuft = true;
  const schritt = () => {
    if (!zeitLaeuft()) {
      zeittaktLaeuft = false;
      return;
    }
    zeigeZeitnahme();
    requestAnimationFrame(schritt);
  };
  requestAnimationFrame(schritt);
}

/**
 * Meldet die Lage des Übungswürfels an den Ablauf.
 *
 * **Der Ablauf entscheidet, ob sie zählt**, und nicht diese Stelle: Am eigenen
 * Würfel greift die Meldung nicht, und während der Inspektion ebenso wenig.
 * Hier steht deshalb kein Vergleich auf die Messart, sondern der Befund.
 */
function pruefeZeitnahme() {
  // **Der Zustand genügt auch nach M**, gemessen in 4T-0258: Ein gelöster
  // Würfel ist im Modell gelöst, gleich in welcher Haltung, siehe
  // `isSolvedInAnyOrientation`. Die Zeitnahme ruht deshalb nicht.
  if (!stoppuhr.observe(verlauf.zustand())) return;
  nimmZeitergebnis();
  zeigeZeitnahme();
}

/**
 * Räumt einen Durchgang ab, dessen Lage gesetzt worden ist.
 *
 * **Allein für die Messart am Bildschirm**, entschieden vom Product Owner am
 * 2026-09-03. Dort ist der Übungswürfel der Gegenstand des Versuchs; wer ihn
 * ersetzt, hat den Versuch beendet, und die Uhr misst sonst gegen eine Lage,
 * die mit ihm nichts mehr zu tun hat. **Am eigenen Würfel greift der Abbruch
 * nicht:** Dort hat der Übungswürfel mit dem Versuch nichts zu tun, und der
 * Ablauf sagt zu, dass allein der Anwender beendet.
 *
 * **Ein abgeschlossener Durchgang bleibt stehen.** Sein Ergebnis beschreibt
 * keine Lage, sondern eine Zeit, die gemessen worden ist; es mit dem Würfel
 * abzuräumen nähme dem Anwender die Auskunft, für die er gerade gelöst hat.
 */
function raeumeZeitnahmeAb() {
  const weg = stoppuhr.status().mode ?? zeitnahmeVorbereitet;
  if (weg === null || weg === TIMING_MODES.OWN_CUBE) return;
  if (!zeitLaeuft() && zeitnahmeVorbereitet === null) return;
  stoppuhr.abort();
  zeitnahmeVorbereitet = null;
  zeigeZeitnahme();
}

/**
 * Der Titel einer Stelle des Pfades, gleich aus welchem Bestand.
 *
 * **Die Weiche sitzt an dieser einen Stelle**, seit 4T-0121. Bis dahin löste
 * die Anzeige jeden Bezeichner als `lektion.<kennung>.titel` auf, und genau
 * das hielt `abhaengigeVon` in `progress.js` auf den eigenen Bestand
 * beschränkt: Wer die letzte Lektion übersprang, hätte sonst vier fehlende
 * Textbausteine gesehen.
 */
function titelVon(kennung) {
  return text(`${isLesson(kennung) ? 'lektion' : 'stufe'}.${kennung}.titel`);
}

/** Die Nummer einer Stelle des Pfades, gleich aus welchem Bestand. */
function nummerVon(kennung) {
  return (lessonFor(kennung) ?? stageFor(kennung)).number;
}

/**
 * Setzt eine gehaltene Meldung in die Werte der laufenden Sprache um.
 *
 * **Eine Funktion für beide Bereiche.** Welcher Wortlaut erscheint, steht im
 * Bezeichner der Meldung selbst, und der kommt aus dem Bereich, der sie gesetzt
 * hat; aufzulösen sind hier allein Nummer, Name und Liste, und die sind seit
 * 4T-0121 bestandsneutral.
 */
function rueckmeldungFuerAnzeige(quelle) {
  if (quelle === null) return null;
  const werte = { ...(quelle.werte ?? {}) };
  if (quelle.stelle) {
    werte.nummer = nummerVon(quelle.stelle);
    werte.name = titelVon(quelle.stelle);
  }
  if (quelle.stellen) {
    werte.liste = quelle.stellen.map(titelVon).join(', ');
  }
  // Die Kennung und nicht der Name, seit 4T-0928: Nach einem Wechsel der Sprache stünde er sonst in
  // der alten da.
  for (const [platz, fall] of Object.entries(quelle.faelle ?? {})) {
    werte[platz] = fall === null ? '' : titelDesFalls(fall);
  }
  if (quelle.uebung) {
    const { stelle, blick = null } = quelle.uebung;
    werte.ziel = text(`uebungsziel.${goalNameFor(stelle, blick)}`, { folge: drillFor(stelle) });
  }
  return { bezeichner: quelle.bezeichner, art: quelle.art, werte };
}

/** Setzt die gehaltene Auskunft in die Worte der laufenden Sprache um. */
function hilfeFuerAnzeige() {
  if (hilfe === null) return null;
  if (hilfe.grund !== null) return { bezeichner: hilfe.grund };
  return {
    bezeichner: 'pfad.hilfeSchritt',
    werte: {
      nummer: hilfe.schritt.number,
      von: STEPS.length,
      // Derselbe Name wie in der Zugliste und in der Schrittanzeige, seit
      // 4T-0052 der der Lektion. Die Auskunft verweist auf sie, und sie mit
      // einem anderen Namen zu nennen als dem, der dort über dem Text steht,
      // hieße den Anwender zweimal suchen zu lassen.
      name: text(`lektion.${hilfe.schritt.key}.titel`),
      lektion: hilfe.schritt.lesson,
    },
  };
}

/**
 * Nimmt eine stehende Auskunft zurück, sobald sich der Würfel gedreht hat.
 *
 * Die Anzeige wird nur dann neu gebaut, wenn wirklich eine stand. Ein
 * Neuaufbau nach jedem Zug wäre bei einem Text aus zehn Absätzen Verschwendung,
 * und er setzte nebenbei den Bildlauf zurück.
 */
function verwirfHilfe() {
  hilfeNummer++;
  if (hilfe === null) return;
  hilfe = null;
  zeigeLektion();
}

/**
 * Holt die Auskunft, welcher Schritt als Nächstes dran ist.
 *
 * **Sie nennt den Schritt und nicht die Züge.** `nextStep` liefert dafür eine
 * Kopie aus Nummer, Bezeichner und Lektionsnummer; die Zugfolge steht in der
 * Lektion, auf die die Auskunft verweist, und wird hier nicht wiederholt. Wer
 * bei jedem Zögern die Lösung vorgesetzt bekommt, lernt sie nie selbst.
 *
 * **Der Anschluss an den Löser sitzt hier**, wie bei der Vorführung und bei der
 * Wiedergabe: Nach dem Modulschnitt der Architektur kennt `lessons` den
 * `solver` nicht, und die Lektion verlangt eine Auskunft, ohne zu wissen, wer
 * sie rechnet.
 */
function holeHilfe() {
  // Auch hier die gemeinsame Sperre des Läufers, 4T-0082: Er bedient einen
  // Vorgang zur Zeit, und die Kurzlösung benutzt denselben.
  if (hilfeLaeuft || kurzLaeuft) return;
  const meine = ++hilfeNummer;
  // Der Löser rechnet am Modell und nennte nach M Seiten, die der Anwender
  // nicht dort sieht; statt der Auskunft steht der Grund, 4T-0258.
  if (verlauf.gedreht()) {
    hilfe = { grund: 'pfad.hilfeGedreht', schritt: null };
    zeigeLektion();
    return;
  }
  hilfeLaeuft = true;
  hilfe = null;
  zeigeLektion();

  laeufer.solve(BEGINNER, verlauf.zustand()).promise.then((ergebnis) => {
    hilfeLaeuft = false;
    // Eine Antwort zu einer Lage, die es nicht mehr gibt, wird verworfen. Der
    // Läufer selbst weiß davon nichts; er rechnet die Anfrage zu Ende.
    // Der Knopf der Hilfe wird trotzdem wieder frei, seit 4T-0790.
    if (meine !== hilfeNummer) {
      zeigeLektion();
      return;
    }
    if (!ergebnis.ok) {
      hilfe = { grund: 'pfad.hilfeMisslungen', schritt: null };
    } else {
      const schritt = nextStep(ergebnis.ergebnis.steps);
      hilfe =
        schritt === null ? { grund: 'pfad.hilfeGeloest', schritt: null } : { grund: null, schritt };
    }
    zeigeLektion();
  });
}

/**
 * Die einzeln vorgeführten Züge einer Lektion, zerlegt für die Anzeige.
 *
 * Der Lektionsbereich bekommt Seite und Richtung getrennt und nicht «R'». Die
 * Zerlegung ist Notationswissen, und der Bereich hängt nach AK8 aus 4T-0045 von
 * keinem anderen Modul ab. Die Rechnung ist dieselbe wie in `klartext`.
 */
function zuegeDerLektion(kennung) {
  const arten = ['uhr', 'halb', 'gegen'];
  return parseMovesOrThrow(demosFor(kennung)).map((zug) => ({
    notation: formatMove(zug),
    seite: FACES[Math.floor(zug / 3)],
    art: arten[zug % 3],
  }));
}

/**
 * Die Werte, die in den Text einer Lektion eingesetzt werden.
 *
 * Zwei Arten von Zugfolge, und beide kommen über einen Platzhalter in den Text
 * statt abgeschrieben zu werden: die vorgegebene Übungsfolge unter `folge`, die
 * gelernten Zugfolgen unter ihrer eigenen Kennung. Eine Änderung am Wortlaut
 * machte den Text sonst stillschweigend falsch, und zwar in beiden Sprachen
 * zugleich.
 *
 * **Die Kennung als Platzhaltername und nicht eine Nummer.** Lektion 4 trägt
 * zwei Folgen; `{secondLayerRight}` sagt im Text, welche gemeint ist, eine Zwei
 * dagegen nicht.
 */
function textwerteDerLektion(kennung) {
  const werte = {};
  const drill = drillFor(kennung);
  if (drill !== null) werte.folge = drill;
  for (const name of sequencesFor(kennung)) werte[name] = SEQUENCES[name];
  return Object.keys(werte).length === 0 ? null : werte;
}

/**
 * Richtet den Blick auf das aus, was die Lektion zeigen will.
 *
 * Die Lektionen 2 und 3 sehen auf die Unterseite, weil dort die erste Schicht
 * entsteht; alle anderen auf die Ausgangsansicht. **Verändert wird allein die
 * Neigung**, der Würfel bleibt liegen und die Notation unangetastet.
 *
 * Der Blick wird beim Wechsel gesetzt und danach nicht mehr festgehalten. Wer
 * weiterdreht, behält seine Ansicht bis zum nächsten Wechsel; eine Ansicht, die
 * sich gegen den Anwender zurückstellt, wäre eine Bevormundung.
 */
function richteBlickAus(kennung) {
  blickNachUnten = viewFor(kennung) === VIEW.BOTTOM;
  if (blickNachUnten) wuerfel.richteAus(UNTERANSICHT);
  else wuerfel.zurueck();
}

/**
 * Wohin das Programm den Blick zuletzt gerichtet hat. **Wer selbst zieht, ändert daran
 * nichts**, und nur wo sich das Ziel ändert, wird neu gerichtet; so bleibt ein eigener Blick.
 *
 * **Das Ziel folgt dem Ort, an dem zuletzt gedrückt wurde**, seit 4T-0914: Im Lernpfad gilt die
 * Seite der Lektion, an Stufe, Training, Lösung und Zeitnahme die Oberseite. Was darunter noch
 * läuft, zählt nicht; danach gefragt, kippte der Würfel jemandem weg, der gerade las.
 */
let blickNachUnten = false;

/**
 * Holt die Oberseite hervor, wenn eine Lektion sie weggekippt hat, seit 4T-0909.
 *
 * Stufen, Training und Kantenübung sehen auf die Oberseite, und eine Lösung geht über den
 * ganzen Würfel. Wer aus Lektion 2 oder 3 kam, sah ihn dabei weiter von unten: Beim
 * Erkennen war das Gesuchte gar nicht im Bild. **Wer selbst von unten sehen will, behält
 * das**, solange keine Lektion gekippt hat.
 */
function zeigeOberseite() {
  if (!blickNachUnten) return;
  blickNachUnten = false;
  if (wuerfel.vonUnten()) wuerfel.zurueck();
}

/** Der Gegenzug, wenn es in derselben Lektion weitergeht. */
function zeigeBlickDerLektion() {
  if (!blickNachUnten && viewFor(laufendeLektion) === VIEW.BOTTOM) richteBlickAus(laufendeLektion);
}

/**
 * Nimmt alles außer der Arbeitsstelle zurück, wo die Lektion es verlangt.
 *
 * Beide Ansichten bekommen dieselbe Stellung, denn beide zeigen denselben
 * Würfel. Das Netz folgt hier ausnahmsweise nicht der räumlichen Ansicht wie
 * bei der Hervorhebung des Zuges: Diese Auszeichnung hängt an keiner Bewegung
 * und braucht deshalb keinen gemeinsamen Takt.
 *
 * **Sie steht, solange die Lektion angezeigt wird, und nicht nur während der
 * Übung.** Der Lektionstext spricht von ihr, und ein Anwender, der ihn liest,
 * soll sehen, wovon die Rede ist. Entscheid des Product Owners vom 2026-08-17.
 *
 * **Ausgenommen ist eine geladene Lösung**, seit 4T-0212. Wer sie abspielt,
 * arbeitet am ganzen Würfel, und der Lernpfad tritt dabei zurück; bis dahin
 * blieb der Würfel trotzdem bis auf eine Ecke abgedunkelt, weil die
 * Auszeichnung am Lektionswechsel hing und nicht an der Tätigkeit. Gefunden im
 * Abnahmelauf vom 2026-11-20, B7. **Eine Vorführung behält sie**, denn dort
 * zeigt die Lektion ihre eigene Folge, und die Ecke ist deren Gegenstand.
 *
 * **Ebenso ausgenommen ist eine offene Eingabe**, aus demselben Grund: Auch
 * dort tritt der Lernpfad zurück, und das abgedunkelte Netz ist genau die
 * Fläche, auf der getippt wird. Gefunden von der unabhängigen Prüfung am
 * 2026-11-20. Beginn und Ende der Eingabe ziehen die Ecke deshalb selbst
 * nach, denn sie zeichnen den Lernpfad nicht.
 *
 * Gerechnet wird deshalb aus dem Zustand und nachgezogen bei jeder Zeichnung
 * des Lernpfads, die an allen Wechseln der Wiedergabe ohnehin läuft. Gezeichnet
 * wird nur bei einer Änderung, denn diese Zeichnung läuft oft.
 *
 * Der Anschluss sitzt hier und nicht im Lektionsbereich: Der Katalog nennt
 * einen Bezeichner, die Geometrie kennt die Stellung, und zusammen kommen beide
 * allein in der Verdrahtung.
 */
function hebeArbeitsstelleHervor() {
  const stellung =
    wiedergabeArt !== WIEDERGABE.LOESUNG &&
    !eingabeOffen &&
    focusFor(laufendeLektion) === FOCUS.WORKING_CORNER
      ? ARBEITSECKE
      : null;
  if (stellung === gezeigteArbeitsstelle) return;
  gezeigteArbeitsstelle = stellung;
  wuerfel.hebeSteinHervor(stellung);
  netz.hebeSteinHervor(stellung);
}

/**
 * Die vorgegebene Folge über den Zugtasten, solange ihre Übung läuft, 4T-0861.
 *
 * **Nur wo ein Zug auch zählt**, seit 4T-0862: `pruefeUebung` wertet allein die angezeigte
 * Lektion, und während einer Wiedergabe oder Eingabe ruhen die Tasten.
 *
 * **Auch die Folge des Falls, der gerade geübt wird**, seit 4T-0932: Er steht am Telefon vier
 * Bildschirme unter den Tasten. Im Training steht hier nichts, dort ist sie die Antwort.
 */
function zeigeUebungsfolge() {
  const zaehlt = !wiedergabeLaeuft() && !eingabeOffen;
  const lektionsfolge =
    zaehlt && pfad.running() === laufendeLektion ? drillFor(laufendeLektion) : null;
  const fallfolge =
    zaehlt && gehaltenerFall() !== null
      ? FALL_JE_KENNUNG.get(stufenaufgabe.kennung).sequence
      : null;
  const folge = lektionsfolge ?? fallfolge;
  const satz = lektionsfolge === null ? 'bewegung.auszufuehrenFall' : 'bewegung.auszufuehren';
  const zeile = document.getElementById('uebungsfolge');
  zeile.hidden = folge === null;
  zeile.textContent = folge === null ? '' : text(satz, { folge });
  zeile.toggleAttribute('data-fall', lektionsfolge === null && fallfolge !== null);
  ansichtHinweis.toggleAttribute('data-folge', folge !== null);
}

function zeigeLektion() {
  // Die Zurücknahme hängt an Lektion und Wiedergabe, und beide ändern sich nur
  // an Stellen, die hierher führen.
  hebeArbeitsstelleHervor();
  zeigeUebungsfolge();
  zeigeHaltungshinweis();
  // Wie in `zeigeCfop`, seit 4T-0311: Eine bearbeitete Lektion macht das
  // Anfängerverfahren zum Vorschlag der Zeitnahme.
  zeigeZeitnahme();
  lektionsbereich.zeige({
    stand: bereichsstand({
      uebersicht: pfad.overview(),
      laufend: laufendeLektion,
      folgen: sequencesFor(laufendeLektion),
      zuege: zuegeDerLektion(laufendeLektion),
      textwerte: textwerteDerLektion(laufendeLektion),
      hilfe: helpFor(laufendeLektion) !== HELP.NONE,
    }),
    text,
    laeuft: pfad.running() === laufendeLektion,
    rueckmeldung: rueckmeldungFuerAnzeige(rueckmeldung),
    hilfe: hilfeFuerAnzeige(),
    hilfeLaeuft: hilfeLaeuft || kurzLaeuft,
    rueckweg: rueckweg !== null,
  });
}

/**
 * Wechselt die angezeigte Lektion.
 *
 * **Der Fortschritt bleibt dabei unberührt**, auch die zuletzt bearbeitete
 * Lektion. Blättern ist kein Arbeiten; wer sich umsieht und den Browser
 * schließt, soll beim nächsten Start dort weitermachen, wo er zuletzt geübt
 * hat, und nicht dort, wo er zuletzt hingesehen hat.
 *
 * `abstecherVon` nennt die Lektion, die vorher angezeigt wurde, und macht den
 * Wechsel damit zu einem Abstecher mit Rückweg. Ohne die Angabe ist er ein
 * Blättern, und ein etwaiger Rückweg verfällt: Wer von Hand weiterwählt, hat
 * den Abstecher verlassen, und eine Schaltfläche, die ihn weiter anböte,
 * führte an eine Stelle, an die niemand mehr zurückwill.
 *
 * `zurLoesung` sagt, dass jemand den Rückweg gerade geht; dann behält er seinen Blick.
 */
function waehleLektion(kennung, abstecherVon = null, zurLoesung = false) {
  let geschafft = null;
  rueckweg = abstecherVon === null ? null : { lektion: abstecherVon, stand: null };
  if (kennung !== laufendeLektion) {
    laufendeLektion = kennung;
    // Läuft ihre Übung noch, steht ihr Ziel wieder da, 4T-0902.
    rueckmeldung = pfad.running() === kennung ? zielDerLektion() : null;
    // Die Auskunft gehört zur Lektion, in der sie geholt wurde, und keine
    // andere bietet sie überhaupt an.
    hilfe = null;
    hilfeNummer++;
    richteBlickAus(kennung);
    if (zaehleLektion()) geschafft = kennung;
  } else if (viewFor(kennung) === VIEW.BOTTOM && !zurLoesung) {
    // Wer sie noch einmal wählt oder zum Nachlesen herkommt, sieht, wovon sie spricht, 4T-0912,
    // auch nach «Ansicht zurücksetzen». Wer von dort zur Lösung geht, will es gerade nicht.
    if (wuerfel.vonUnten()) blickNachUnten = true;
    else richteBlickAus(kennung);
  }
  // Auch bei gleicher Lektion, denn der Rückweg hat sich in jedem Fall
  // geändert. Vorher endete die Funktion hier ohne jede Wirkung.
  zeigeLektion();
  // Ob der Würfel mitgeht, hängt auch an der gezeigten Lektion, 4T-0912. Wer eine wählt, liest:
  // Der Druck, der ihn sonst noch stehen ließe, zählt hier nicht.
  bleibtStehen = false;
  meldeNachspielen();
  // Gesagt wird es wie nach einem Zug, sonst stünde es am Telefon unter dem Rand, 4T-0910.
  zeigeErfolgNach(geschafft);
  return geschafft !== null;
}

/**
 * Zählt die Übung der gezeigten Lektion, wenn ihr Ziel beim Umsehen am Würfel schon erreicht
 * ist, 4T-0906: Es stünde sonst als offen da, und der nächste Zug nähme es wieder. Nicht
 * während einer Wiedergabe, denn der Würfel zeigt dann etwas anderes, 4T-0910; nach ihr holt
 * `zaehleNach` es ein.
 */
function zaehleLektion() {
  if (verlauf.gedreht() || wiedergabeLaeuft()) return false;
  const ergebnis = pfad.check(laufendeLektion, verlauf.zustand());
  verarbeiteAnwendung(ergebnis);
  if (ergebnis.counted) zeigeCfop();
  return ergebnis.counted;
}

/** Dasselbe für die gezeigte Stufe. */
function zaehleStufe() {
  if (pfad.running() !== laufendeStufe || wiedergabeLaeuft()) return false;
  if (verlauf.gedreht() && !goalSeesOrientation(laufendeStufe)) return false;
  pruefeStufenuebung(laufendeStufe);
  return pfad.running() === null || fallEbenGelungen;
}

/**
 * Nach einer Vorführung, die zwischen dem Ziel und dem Zählen stand, 4T-0912. Nennt, was dabei
 * gezählt worden ist, oder `null`.
 */
function zaehleNach() {
  const uebung = pfad.running();
  if (uebung === null) return null;
  const gezaehlt = uebung === laufendeLektion ? zaehleLektion() : zaehleStufe();
  return gezaehlt ? uebung : null;
}

/**
 * Rollt an den Anfang einer eben gewählten Lektion oder Stufe, 4T-0843, wenn er über dem
 * Fenster liegt. **Am breiten Fenster an den Anfang der Bühne**, wo es geht: Dort steht
 * neben der Lektion der Würfel.
 */
function zeigeAnfang(bereich) {
  const oben = () => bereich.getBoundingClientRect().top;
  if (oben() >= 0) return;
  const schmal = window.matchMedia('(max-width: 59.99rem)').matches;
  if (!schmal) buehneBereich.scrollIntoView({ block: 'start' });
  if (schmal || oben() > window.innerHeight / 2) bereich.scrollIntoView({ block: 'start' });
}

/** Der Weg weiter, wenn eine Lektion geschafft ist. */
function geheZurLektion(kennung) {
  // Wurde dabei gezählt, steht «Geschafft» im Bild, und dort bleibt es, 4T-0912.
  if (!waehleLektion(kennung)) zeigeAnfang(lektionHalter);
}

/**
 * Springt vom laufenden Schritt der Lösung in die Lektion, die ihn lehrt.
 *
 * **Auch eine gesperrte Lektion wird gezeigt.** Wer zuerst den Löser benutzt,
 * hat den Pfad noch nicht gegangen, und ein Verweis, der bei ihm ins Leere
 * liefe, wäre keiner. Verschenkt wird dabei nichts: Die Sperre regelt das
 * Weiterkommen und nicht das Lesen, und der Fortschritt bleibt unberührt.
 *
 * Der Bildausschnitt wandert mit. Der Lektionsbereich steht über der Anzeige
 * des anstehenden Zuges, und ein Text, der sich lautlos oberhalb des Bildrandes
 * ändert, sieht aus, als sei nichts geschehen.
 */
function springeZurLektion(kennung) {
  // Der Bereich kann seit 4T-0061 eingeklappt sein, und dann führte dieser Weg
  // ins Leere: Der Sprung landete auf einer Marke, hinter der die Lektion
  // steckt, die er zeigen soll. **Vor dem Zeichnen**, seit 4T-0852: Der Text wird
  // dabei an seinen Anfang gerollt, und das wirkt nur an einem sichtbaren Kasten.
  lektionsbereich.klappe(true);
  // **Der äußere Aufklapper gehört dem Anwender**, 4T-0130, und deshalb steht hier
  // kein Gegenzug in `kehreZurLoesungZurueck`: Aufklappen beantwortet eine Bitte,
  // Zuklappen nähme etwas weg, das der Anwender selbst geöffnet haben kann. Außer
  // hier öffnet ihn allein «Zum Lernpfad» im Kopf.
  //
  // Die Bitte ist ausdrücklich. «Zur Lektion» steht in der Wiedergabeanzeige
  // und damit außerhalb des Bereichs; wer ihn weggeräumt hat, kann trotzdem
  // drücken, und eine geschlossene Marke wäre keine Antwort darauf.
  lernpfadKlappe.open = true;
  waehleLektion(kennung, laufendeLektion);
  lektionHalter.scrollIntoView({ block: 'start' });
}

/** Der Stand der Wiedergabe als Kopie, für den Rückweg. */
function standDerWiedergabe() {
  return {
    ausgang: wiedergabe.ausgangszustand(),
    zuege: wiedergabe.zuege(),
    schritte: wiedergabe.schritte(),
    stelle: wiedergabe.stelle(),
  };
}

/**
 * Kehrt aus der Lektion in die Lösung zurück.
 *
 * Drei Dinge in einem Zug: die vorher angezeigte Lektion, die Lösung und der
 * Bildausschnitt.
 *
 * **Die Wiedergabe wird nur angefasst, wenn sie die Lösung nicht mehr trägt.**
 * Wer währenddessen selbst weitergegangen ist, behält seine Stelle; ein
 * Rückweg, der sie zurückdrehte, wäre schlimmer als keiner. Angefasst wird sie
 * genau dann, wenn eine Vorführung dazwischengekommen ist, und das ist der
 * häufige Fall: Die Lektion lädt mit ihrer Schaltfläche dazu ein.
 */
function kehreZurLoesungZurueck() {
  const ziel = rueckweg;
  if (ziel === null) return;
  // **Zuerst gefragt und erst am Ende beantwortet**, 4T-0061. Die Schaltfläche,
  // die hierher geführt hat, steht im Aufklapper und verschwindet weiter unten
  // in `waehleLektion`, weil es danach keinen Rückweg mehr gibt; mit ihr fällt
  // der Fokus auf das Dokument. Gemessen am 2026-08-17: Wer erst beim Zuklappen
  // fragt, bekommt in jedem Fall «nein» und lässt den Fokus liegen.
  const fokusImLernpfad = lektionsbereich.enthaeltFokus();
  if (ziel.stand !== null && wiedergabeArt !== WIEDERGABE.LOESUNG) {
    const { ausgang, zuege, schritte, stelle } = ziel.stand;
    wiedergabe.lade({ ausgang, zuege, schritte });
    wiedergabe.springeZu(stelle);
    wiedergabeArt = WIEDERGABE.LOESUNG;
    // Die Lösung ist zurück, die Vorführung, die sie verdrängte, vorbei.
    verdraengteLoesung = null;
    baueZugliste();
    zeigeWiedergabestand();
  }
  // Ohne `abstecherVon`, denn der Abstecher ist hiermit zu Ende. Der Aufruf
  // setzt den Rückweg damit selbst zurück.
  waehleLektion(ziel.lektion, null, true);
  zeigeOberseite();
  // Der Gegenzug zum Aufklappen in `springeZurLektion`, 4T-0061: Wer hier
  // drückt, erklärt, dass er wieder löst. Ziel des Fokus ist «Abspielen», weil
  // es die Haupthandlung dessen ist, wohin der Weg führt.
  lektionsbereich.klappe(false);
  if (fokusImLernpfad) uebergib(knopfAbspielen, {});
  anstehendBereich.scrollIntoView({ block: 'start' });
}

/**
 * Führt Notation vor, gleich ob ein Zug oder eine ganze Folge.
 *
 * Der Anschluss an den Löser sitzt hier und nicht im Lektionsbereich: Die
 * Wiedergabe bekommt eine fertige Zugfolge und weiß nicht, woher sie stammt.
 *
 * **Vorgeführt wird auf der Lage, die gerade auf dem Tisch liegt.** Eine eigene
 * Musterlage wäre die zweite Antwort auf die Frage, wie die Folge wirkt, und
 * der Anwender müsste sie auf seine übertragen.
 *
 * Der Einzelzug der Lektion 1 nimmt bewusst denselben Weg: Ein Zug ist eine
 * Folge der Länge eins, und ein eigener Abspielweg für ihn wäre ein zweiter
 * Ort für dieselbe Sache.
 *
 * **Die Seite rollt zur Steuerung, wenn diese nicht im Bild steht**, seit
 * 4T-0784 und an jeder Fensterbreite: Geladen ist noch nicht abgespielt, und
 * am Laptop lagen Würfel und «Abspielen» über dem Bildrand, als sei nichts
 * geschehen. `bereich` ist die Lektion oder die Stufe, in der gedrückt wurde.
 */
function fuehreNotationVor(notation, bereich, blick = null, lage = null) {
  // **Bei gedrehtem Würfel ruht die Vorführung**, 4T-0258. Sie führte ab dem
  // Zustand des Modells in der Haltung des Anfangs vor, und ihr Beenden setzte
  // den Würfel darauf zurück, sichtbar verdreht. Der Hinweis unter dem
  // Tastenfeld sagt, warum nichts geschieht.
  if (verlauf.gedreht()) return;
  // Vor allem anderen, denn danach wird der Bereich neu gebaut.
  const ort = {
    bereich,
    knopf: [...bereich.querySelectorAll('button')].indexOf(zuletztGedrueckt),
    // Gemerkt wird der Ort des Knopfes und nicht der des Bereichs, seit
    // 4T-0786: Dreht jemand das Gerät, bricht der Text darüber anders um.
    oben: zuletztGedrueckt.getBoundingClientRect().top,
    gezeigt: gezeigteKennung(bereich),
  };
  schliesseOffeneEingabe();
  // **Verdrängt die Vorführung eine Lösung, so wird deren Stand gehalten**, für
  // die Rückkehr bei «Wiedergabe beenden» seit 4T-0553 und für einen offenen
  // Rückweg aus dem Abstecher. Ohne das endete der Abstecher genau dort, wohin
  // die Lektion einlädt: bei der Schaltfläche «Vorführen». Gehalten wird erst
  // hier und nicht schon beim Sprung, damit der Stand der ist, den die
  // Wiedergabe unmittelbar vor dem Verdrängen hatte.
  if (wiedergabeArt === WIEDERGABE.LOESUNG) {
    verdraengteLoesung = { ...standDerWiedergabe(), lage: wiedergabe.zustand() };
    if (rueckweg !== null) rueckweg.stand = standDerWiedergabe();
  }
  // **Auf der Lage, die zu sehen ist**, seit 4T-0553: bei verdrängter Lösung die
  // an ihrer Stelle, auch wenn eine zweite Vorführung die erste ablöst.
  // **Ein geübter Fall beginnt bei seiner eigenen Lage**, seit 4T-0928, auch über einer Lösung.
  const ausgang = lage ?? verdraengteLoesung?.lage ?? verlauf.zustand();
  const folge = parseMovesOrThrow(notation);
  // **Die fehlende Drehung oben geht voran**, seit 4T-0928 auf Befund des Sponsors. Bis dahin sagte
  // ein Satz allein, dass sie fehlt, weil das Ausrichten zu sehen die Übung sei (4T-0861). Wer einen
  // Fall zum ersten Mal ansieht, stand damit vor einer Vorführung, die ihn nicht löst. Geübt wird
  // das Sehen weiterhin im Training, und dort führt nichts vor.
  const drehung = blick === null ? null : topTurnFor(ausgang, blick, folge, pathOf(laufendeStufe));
  const zuege = drehung === null ? folge : [...drehung, ...folge];
  if (bereich === stufeHalter) zeigeOberseite();
  else zeigeBlickDerLektion();
  wiedergabe.lade({ ausgang, zuege });
  wiedergabeArt = WIEDERGABE.VORFUEHRUNG;
  // Der erste Zug steht nicht in der gelernten Folge, und ein Satz sagt, wozu er da ist.
  zeigeHaltungsrat(drehung !== null);
  baueZugliste();
  zeigeWiedergabestand();
  zeigeLektion();
  // Der Fokus wie bei «Lösung erzeugen»: auf das, womit es weitergeht.
  uebergib(knopfAbspielen);
  const steuerung = knopfAbspielen.parentElement.getBoundingClientRect();
  const frei = parseFloat(window.getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
  const imBild = steuerung.top >= frei && steuerung.bottom <= window.innerHeight;
  vorfuehrort = { ...ort, gerollt: !imBild };
  if (!imBild) anstehendBereich.scrollIntoView({ block: 'start' });
}

/**
 * Die Lektion oder Stufe, die ein Bereich zeigt; bei der Stufe samt Umfang, denn
 * ein anderer zeigt an derselben Stelle eine andere Folge. Der Weg steckt in der
 * Stufe, jede gehört zu genau einem.
 */
function gezeigteKennung(bereich) {
  if (bereich === lektionHalter) return laufendeLektion;
  return `${laufendeStufe}/${pfad.editionOf(laufendeStufe)}`;
}

/**
 * Kehrt an die Stelle zurück, an der die Vorführung begonnen hat, 4T-0784.
 *
 * **Nur, wenn es sie noch gibt**, seit 4T-0786: Während der Vorführung lassen
 * sich Lektion, Stufe und Weg wechseln und der Aufklapper schließen. Der
 * gemerkte Knopf wäre dann ein fremder, und der Anwender ist ohnehin woanders.
 */
function kehreZumVorfuehrortZurueck() {
  if (vorfuehrort === null) return;
  const { bereich, oben, knopf, gezeigt, gerollt } = vorfuehrort;
  vorfuehrort = null;
  const da = gezeigteKennung(bereich) === gezeigt;
  const ziel = da ? bereich.querySelectorAll('button')[knopf] : undefined;
  // Nach dem Aufklapper gefragt und nicht nach der Größe, seit 4T-0788: Was er
  // verbirgt, hat je nach Browser trotzdem eine.
  if (!ziel || ziel.closest('details:not([open])')) {
    // Am Telefon steht dann der Bereich im Bild, in dem es jetzt weitergeht, seit
    // 4T-0849; sonst stünde dort, was unter der Steuerung nachrückt. Mit der Tastatur
    // nicht: Der Fokus geht danach auf «Lösung erzeugen» und rollt dorthin.
    zeigeSchmal(bereich.closest('details:not([open])') ? buehneBereich : bereich);
    return;
  }
  if (gerollt) window.scrollBy(0, ziel.getBoundingClientRect().top - oben);
  // Liegt der Knopf trotzdem außerhalb, etwa nach dem Drehen des Geräts, rollt
  // ihn der Fokus herein.
  uebergib(ziel, {});
}

/** Legt die Übungslage der laufenden Lektion auf und beginnt die Übung. */
function beginneUebung() {
  schliesseOffeneEingabe();
  const lage = createSetup(laufendeLektion);
  // Lektion 0 kommt hier nicht an; ihr Bedienelement ist ein anderes. `null`
  // heißt genau das und ist kein Fehler.
  if (lage === null) return;
  // Eine laufende Wiedergabe hielte den Übungswürfel gesperrt und schriebe
  // ihren nächsten Zug über die frische Lage.
  wiedergabe.halteAn();
  wiedergabeArt = null;
  zeigeBlickDerLektion();
  setze(lage.state);
  pfad.begin(laufendeLektion);
  rueckmeldung = zielDerLektion();
  zeigeWiedergabestand();
  zeigeLektion();
}

/** Der Satz, der eine laufende Übung ankündigt und ihr Ziel nennt, 4T-0894. */
function zielDerLektion() {
  return {
    bezeichner: 'pfad.begonnen',
    art: 'hinweis',
    uebung: { stelle: laufendeLektion },
  };
}

/**
 * Wertet eine gezählte Anwendung aus.
 *
 * Drei Meldungen, in dieser Reihenfolge: Eine Freigabe schließt den Abschluss
 * ein, und ein Abschluss schließt die gezählte Anwendung ein. Umgekehrt gelesen
 * bliebe die stärkste Nachricht ungesagt.
 */
function verarbeiteAnwendung(ergebnis) {
  if (!ergebnis.counted) return;
  if (ergebnis.unlocked !== null) {
    rueckmeldung = { bezeichner: 'pfad.freigegeben', art: 'erfolg', stelle: ergebnis.unlocked };
  } else if (ergebnis.completed) {
    // **Der Abschluss des ganzen Weges ist eine eigene Nachricht**, denn er ist
    // das Quality-Gate von Release 1: Wer hier ankommt, kann den Zauberwürfel
    // lösen. Verlangt sind beide Bedingungen, die letzte Lektion und ein
    // lückenlos abgeschlossener Pfad; wer Lektionen übersprungen hat, bekommt
    // die gewöhnliche Meldung, denn an einer übersprungenen ist nichts geprüft.
    const alleFertig = pfad.overview().every((eintrag) => eintrag.completed);
    rueckmeldung = { bezeichner: alleFertig ? 'pfad.wegFertig' : 'pfad.fertig', art: 'erfolg' };
  } else {
    rueckmeldung = {
      bezeichner: 'pfad.geschafft',
      art: 'erfolg',
      werte: { getan: ergebnis.applications, verlangt: lessonFor(laufendeLektion).applications },
    };
  }
  zeigeLektion();
}

/**
 * Nimmt die Selbstauskunft der Lektion 0 entgegen.
 *
 * `begin` und `report` in einem Zug: An ihr gibt es nichts aufzulegen, was ein
 * Beginnen sichtbar machte, und der Pfad verlangt trotzdem eine laufende Übung.
 * Er tut das aus gutem Grund, denn sonst ließe sich die Prüfung am Würfel
 * umgehen.
 */
function meldeAnwendung() {
  // **Bei gedrehtem Würfel zählt auch sie nicht**, seit 4T-0544; der Hinweis
  // unter dem Tastenfeld nennt «Verstanden, weiter» seit 4T-0564 beim Namen.
  if (verlauf.gedreht()) return;
  // **Eine laufende Stufenübung verdrängt `begin`**, und der Übergang zeigte
  // sie bis 4T-0544 weiter als laufend. Gefunden in der zwanzigsten Prüfrunde.
  const verdraengt = stageFor(pfad.running()) !== null;
  pfad.begin(laufendeLektion);
  const ergebnis = pfad.report(laufendeLektion);
  // **«Weiter» geht weiter**, seit 4T-0843. Bis dahin blieb die Lektion stehen, der Knopf
  // verschwand, und die Meldung nannte eine Lektion, zu der kein Weg zu sehen war. Ist mit
  // ihr der ganze Weg geschafft, bleibt sie stehen, denn dann zählt die Meldung.
  const uebersicht = pfad.overview();
  const folgende = uebersicht[uebersicht.findIndex(({ key }) => key === laufendeLektion) + 1];
  const alleFertig = uebersicht.every((eintrag) => eintrag.completed);
  if (ergebnis.counted && folgende && !alleFertig) geheZurLektion(folgende.key);
  else verarbeiteAnwendung(ergebnis);
  if (verdraengt) {
    stufenaufgabe = null;
    stufenRueckmeldung = null;
    zeigeCfop();
  }
}

/** Zeigt die Lektion, an der es weitergeht, und mit ihr ihre Seite des Würfels, 4T-0912. */
function folgeZurLektion() {
  const kennung = pfad.resume().key;
  if (kennung === laufendeLektion) return;
  laufendeLektion = kennung;
  richteBlickAus(kennung);
  // Wie in `waehleLektion`; danach zeichnet `zeigeCfop` und fragt neu, ob der Würfel mitgeht.
  // Hier endet auch die Übung, und ohne die zweite Zeile gälte ihr Ende als eben gezeigt.
  bleibtStehen = false;
  gingMitGrund = false;
}

async function ueberspringeLektion() {
  if (!(await bestaetige(text('pfad.ueberspringenWirklich'), () => laufendeLektion))) return;
  const ergebnis = pfad.skip(laufendeLektion);
  if (!ergebnis.ok) return;
  // **Genannt werden die Lektionen und die Stufen des gewählten Pfades**, seit
  // 4T-0243 und mit der Wahl seit 4T-0244. Auf der letzten Lektion bauen die
  // ersten Stufen beider Pfade auf, und der Pfad nennt beide zu Recht; die
  // Anzeige zeigt allein den gewählten, und ein Name aus einem Bereich, der
  // gerade nicht zu sehen ist, wäre für den Anwender nicht zu finden.
  const betroffen = ergebnis.affects.filter(
    (kennung) => isLesson(kennung) || pathOf(kennung) === pfad.chosenPath(),
  );
  // Der Pfad rückt beim Überspringen selbst auf die folgende Lektion vor; die
  // Anzeige folgt ihm, statt eine zweite Meinung darüber zu haben.
  folgeZurLektion();
  rueckmeldung =
    betroffen.length > 0
      ? { bezeichner: 'pfad.bautAufDiese', art: 'hinweis', stellen: betroffen }
      : null;
  zeigeLektion();
  // **Der Hinweis nennt seit 4T-0121 auch die Stufen**, die auf der
  // übersprungenen Lektion aufbauen, und deren Freigabe ändert sich mit. Die
  // Anzeige des Übergangs muss deshalb mit.
  zeigeCfop();
}

/**
 * Gibt die angezeigte Lektion frei, indem alles davor übersprungen wird.
 *
 * Der freie Einstieg, 4T-0207. **Die Anzeige bleibt bei der gewählten
 * Lektion** und rückt nicht weiter wie beim Überspringen: Der Anwender will
 * hier üben, und genau das ist danach möglich.
 */
async function steigeInLektionEin() {
  if (!(await bestaetige(text('pfad.einsteigenWirklich'), () => laufendeLektion))) return;
  const ergebnis = pfad.skipTo(laufendeLektion);
  if (!ergebnis.ok) return;
  zeigeBlickDerLektion();
  rueckmeldung =
    ergebnis.skipped.length > 0
      ? { bezeichner: 'pfad.eingestiegen', art: 'hinweis', stellen: ergebnis.skipped }
      : null;
  zeigeLektion();
  // Die Freigabe der Stufen hängt an der letzten Lektion, und wer bei ihr
  // einsteigt, hat sie noch nicht erledigt; gezeichnet wird trotzdem beides,
  // damit keine Aufrufstelle von dieser Überlegung abhängt.
  zeigeCfop();
}

// ------------------------- Die Bedienung des Übergangs, 4T-0121

/**
 * Der Fall, den die Blicke dieser Stufe an der vorliegenden Lage finden, und
 * ob dort etwas zu tun ist, wozu der Bestand keinen Fall führt.
 *
 * **Der erste Blick, der etwas zu tun findet, ist der zuständige**, und mit ihm
 * endet die Suche. Findet er einen Fall, den der Bestand nicht führt, so ist
 * die Antwort kein Fall und nicht der nächste Blick: Der Anwender muss diesen
 * Blick zuerst erledigen, und ein Fall aus dem zweiten wiese ihn an die falsche
 * Stelle.
 *
 * **Kein Fall heißt zweierlei, und seit 4T-0196 sagt diese Auskunft, welches
 * von beiden.** Entweder findet kein Blick etwas zu tun, dann ist die Lage für
 * diese Stufe erledigt; oder ein Blick findet etwas und der Bestand führt dazu
 * nichts. Der zweite Fall ist bei den ersten beiden Schichten der Regelfall
 * für siebzehn Lagen, die der Product Owner am 2026-09-06 bewusst nicht
 * hinterlegt hat, und er tritt ebenso im geführten Umfang des Setzens auf.
 * **Ein gemeinsames `null` für beides sagte dem Anwender «hier ist nichts zu
 * tun», wo er gerade etwas zu tun hat.**
 *
 * **Eine Rechnung und zwei Auskünfte**, wie bei `trainingsanzeige` seit
 * 4T-0139: Wer die Lage zweimal läse, könnte zwei verschiedene Antworten
 * bekommen, sobald zwischen den Lesevorgängen ein Zug fällt.
 *
 * Für eine Stufe ohne Fallmenge ist die Liste der Blicke leer, und beide
 * Auskünfte fallen aus. Das ist kein Sonderfall, sondern dieselbe Rechnung.
 */
function fallDerLage(kennung) {
  const ohneFall = { fall: null, nichtHinterlegt: false };
  if (stageFor(kennung) === null) return ohneFall;
  // Die Blicke lesen das Modell in fester Haltung, 4T-0258. **Eigens
  // gekennzeichnet**, seit 4T-0264: Ohne das läse die Anzeige «nichts zu tun»
  // heraus, wo niemand nachgesehen hat.
  if (verlauf.gedreht()) return { ...ohneFall, gedreht: true };
  const zustand = verlauf.zustand();
  // **Bei ZZ setzt jeder Blick gute Kanten voraus**, seit 4T-0277 nach der
  // Gegenprüfung von 3E-0080. Keiner der drei Blicke sieht die Kanten; ohne
  // diese Zeile hieße eine Lage mit gekippten Kanten oben «nichts zu tun» oder
  // bekäme einen Fall, dessen Bild gute Kanten verlangt.
  // Nur bei stehenden ersten Schichten: Dann liegen gekippte Kanten oben, und
  // genau das sagt der Satz.
  if (pathOf(kennung) === PATHS.ZZ && twoLayers(zustand) && !zustand.eo.every((o) => o === 0)) {
    return { ...ohneFall, kantenSchlecht: true };
  }
  // **Erst die Grundlage, dann die Blicke**, seit 4T-0303 nach der
  // Gegenprüfung von 3E-0083: An einem verwürfelten Würfel findet der erste
  // Blick etwas zu tun und keinen Fall, und die Anzeige empfahl dann den vollen
  // Umfang, auch in ihm selbst.
  if (!basisHolds(kennung, zustand)) return { ...ohneFall, ohneGrundlage: true };
  for (const blick of viewsOf(kennung, pfad.editionOf(kennung))) {
    if (caseIdFor(zustand, blick) === solvedIdFor(blick)) continue;
    const fall = caseFor(zustand, blick);
    if (fall === null) return { fall: null, nichtHinterlegt: true };
    return { fall: fallanzeige(kennung, fall, zustand), nichtHinterlegt: false };
  }
  return ohneFall;
}

/** Ein Fall, wie ihn der Stufenbereich zeigt, an der Lage, in der er aufliegt. */
function fallanzeige(kennung, fall, zustand) {
  return {
    kennung: `${fall.view}/${fall.id}`,
    // Die Worte im Pfad dieser Stufe, seit 4T-0270.
    name: textKeyFor(fall, 'name', pathOf(kennung)),
    texte: CASE_TEXTS.filter((teil) => teil !== 'name').map((teil) => ({
      art: teil,
      bezeichner: textKeyFor(fall, teil, pathOf(kennung)),
    })),
    folge: fall.sequence,
    alternativen: fall.alternatives,
    rueckfall: rueckfallBraechteEtwas(kennung, zustand, fall.sequence),
  };
}

/**
 * Der Fall der laufenden Stufenübung, oder `null`, seit 4T-0928.
 *
 * **Er bleibt stehen, bis er gelingt**, und wird nicht nach jedem Zug neu aus der Lage gelesen.
 * Gemessen war er bis dahin in allen 1640 Übungslagen nach dem ersten Zug fort, und mit ihm die
 * Zugfolge, die der Anwender gerade ablas.
 */
function gehaltenerFall() {
  if (stufenaufgabe === null || pfad.running() !== laufendeStufe) return null;
  return fallanzeige(laufendeStufe, FALL_JE_KENNUNG.get(stufenaufgabe.kennung), stufenaufgabe.lage);
}

/**
 * Legt den gehaltenen Fall wieder so auf, wie er zu Beginn lag, wenn er schon verdreht ist.
 *
 * Für die Vorführung: Aus der Mitte der Folge heraus zeigte sie etwas anderes, als auf ihrem Knopf
 * steht. Der gedrückte Knopf entsteht dabei neu, und die Rückkehr aus der Vorführung zählt ihn ab.
 *
 * **Nicht über einer Lösung**: Setzen räumte sie, und «Wiedergabe beenden» führt zu ihr zurück.
 * Und nicht bei gedrehter Mitte, dort ruht jede Vorführung, wie der Hinweis sagt.
 */
function legeFallZurueck() {
  if (gehaltenerFall() === null || verlauf.gedreht()) return;
  if (wiedergabeArt === WIEDERGABE.LOESUNG || verdraengteLoesung !== null) return;
  const { kennung, blick, lage, folgt } = stufenaufgabe;
  if (equals(verlauf.zustand(), lage)) return;
  const uebungslage = letzteUebungslage;
  const stelle = [...stufeHalter.querySelectorAll('button')].indexOf(zuletztGedrueckt);
  schliesseOffeneEingabe();
  wiedergabe.halteAn();
  wiedergabeArt = null;
  setze(lage);
  halteFall(kennung, blick, folgt);
  letzteUebungslage = uebungslage;
  zeigeWiedergabestand();
  zeigeCfop();
  zuletztGedrueckt = stufeHalter.querySelectorAll('button')[stelle] ?? zuletztGedrueckt;
}

/** Meldet den aufliegenden Fall als laufende Übung der angezeigten Stufe an. */
function halteFall(kennung, blick, folgt = false) {
  stufenaufgabe = { kennung, blick, lage: verlauf.zustand(), folgt };
  pfad.begin(laufendeStufe);
  stufenRueckmeldung = zielDerStufe();
}

/**
 * Brächte ein Rückfall auf die andere Fassung für diese Lage etwas, 4T-0172?
 *
 * **Die dritte Bedingung des Hinweises, und sie ist gerechnet und nicht als
 * Liste geschrieben.** Dieselbe Lage wird ein zweites Mal gelesen, mit den
 * Blicken der anderen Fassung, und nur wenn dabei ein Fall mit einer
 * **anderen Folge** herauskommt, ist der Rückfall ein anderer Weg.
 *
 * **Die Folge und nicht die Kennung**, seit 4T-0332 nach der Gegenprüfung von
 * 3E-0074. Gemessen am 2026-11-22: In 30 Fällen des vollen Umfangs wendet der
 * erste Blick der anderen Fassung, der etwas zu tun findet, dieselbe Folge an.
 * Die Kennung erkannte davon nur die 15, bei denen auch sie gleich ist, beim
 * Setzen von CFOP und bei ZZ. Beim Orientieren von CFOP, 9 Fälle, und bei Roux,
 * 6 Fälle, ist der Blick ein anderer und die Folge dieselbe, und der Hinweis
 * versprach dort einen anderen Weg, wo keiner ist.
 *
 * **Der Grund steht im Bestand und ist gemessen:** Vier der einundzwanzig Fälle
 * des Setzens stehen in beiden Fassungen unter derselben Kennung, nämlich die
 * vier Kantentausche. Dort führte der Rückfall auf denselben Fall mit derselben
 * Folge, und ein Satz, der einen einfacheren Weg verspricht, wäre schlicht
 * falsch. Eine geschriebene Ausnahmeliste liefe dem Bestand davon, sobald
 * 3E-0058 die siebenundfünfzig Fälle des Orientierens bringt; wie viele davon
 * beide Fassungen teilen, weiß heute niemand.
 *
 * **Nur aus dem vollen Umfang heraus**, denn in der reduzierten Fassung gibt es
 * nichts, worauf zurückzufallen wäre, und nur, wo überhaupt umgeschaltet werden
 * kann.
 *
 * **Führt die reduzierte Fassung überhaupt keinen Blick, so ist der Rückfall
 * immer ein anderer Weg**, seit 4T-0196. Das trifft allein die dritte Stufe:
 * Ihr geführter Weg ist das eigene Einlegen des Paares und damit
 * notwendigerweise etwas anderes als die hinterlegte Abkürzung. Ein Vergleich
 * zweier Fälle wäre dort nicht bloß überflüssig, sondern unmöglich, denn die
 * eine Seite hat keinen.
 */
function rueckfallBraechteEtwas(kennung, zustand, folgeDesFalls) {
  if (!anyEditionFilled(kennung)) return false;
  if (pfad.editionOf(kennung) !== EDITIONS.FULL) return false;
  if (!masteredByCoverage(kennung)) return true;
  for (const blick of viewsOf(kennung, EDITIONS.REDUCED)) {
    if (caseIdFor(zustand, blick) === solvedIdFor(blick)) continue;
    const anderer = caseFor(zustand, blick);
    // Führt die andere Fassung zu dieser Lage keinen Fall, so ist sie kein
    // gangbarer Weg, und der Hinweis unterbleibt. Dass das eintreten kann, ist
    // der Grund, aus dem hier gerechnet und nicht angenommen wird.
    if (anderer === null) return false;
    return anderer.sequence !== folgeDesFalls;
  }
  return false;
}

/**
 * Schaltet die Fassung dieser Stufe um, 4T-0171.
 *
 * **Die laufende Übung endet mit.** Der Fortschritt räumt beim Wechsel die
 * Übungsaufgabe des Trainings ab; die Übung des Übergangs steht daneben und
 * wird hier beendet. Beide stünden sonst auf einer Lage, deren Fall die neue
 * Fassung womöglich nicht führt.
 *
 * **Ein Wechsel, der keiner ist, zeichnet nicht neu.** Wer die geltende Fassung
 * noch einmal wählt, bekommt `changed: false`, und der Bereich bleibt, wie er
 * ist; ein Neuzeichnen setzte den Aufklapper und die Rückmeldung ohne Anlass
 * zurück.
 */
function waehleStufenfassung(fassung) {
  const ergebnis = pfad.setEdition(laufendeStufe, fassung);
  if (!ergebnis.ok || !ergebnis.changed) return;
  // **Beendet wird allein, was an dieser Stufe läuft**, seit 4T-0544 nach der
  // zwanzigsten Prüfrunde. Bis dahin endete hier jede laufende Übung, auch eine
  // des Lernpfads, und dessen Bereich sagte weiter «Die Übungslage steht». Die
  // Trainingsaufgabe dieser Stufe hat `setEdition` schon abgemeldet; hier geht
  // sie auch aus der Anzeige.
  if (pfad.running() === laufendeStufe) {
    pfad.abort();
    stufenaufgabe = null;
  }
  if (letzteUebungslage?.stelle === laufendeStufe) letzteUebungslage = null;
  // **Auch die Aufgabe zum Wiederholen**, seit 4T-0550: Nach einem Aufgeben ist
  // keine Aufgabe mehr angemeldet, und «Wiederholen» legte danach einen Fall
  // auf, den die neue Fassung womöglich nicht führt.
  if (trainingsaufgabe?.key === laufendeStufe || trainingsWiederholung?.key === laufendeStufe) {
    trainingsaufgabe = null;
    trainingsurteil = null;
    trainingsWiederholung = null;
  }
  stufenRueckmeldung = null;
  zeigeCfop();
}

/** Die Fälle dieser Stufe mit ihren Namensbezeichnern, in der Reihenfolge des Bestands. */
function faelleDerStufe(kennung) {
  return casesForStage(kennung, pfad.editionOf(kennung)).map((fallkennung) => ({
    kennung: fallkennung,
    name: nameDesFalls(fallkennung),
  }));
}

function zeigeStufe() {
  const gehalten = gehaltenerFall();
  const lage =
    gehalten === null ? fallDerLage(laufendeStufe) : { fall: gehalten, nichtHinterlegt: false };
  stufenbereich.zeige({
    stand: stufenstand({
      uebersicht: pfad.stageOverview(pfad.chosenPath()),
      laufend: laufendeStufe,
      fall: lage.fall,
      nichtHinterlegt: lage.nichtHinterlegt,
      gedreht: lage.gedreht === true,
      kantenSchlecht: lage.kantenSchlecht === true,
      ohneGrundlage: lage.ohneGrundlage === true,
      faelle: faelleDerStufe(laufendeStufe),
      deckung: pfad.coverageOf(laufendeStufe),
      angerechnet: pfad.creditedOf(laufendeStufe),
      fassung: pfad.editionOf(laufendeStufe),
      fassungen: editionsOfStage(laufendeStufe),
      // **Welche der beiden Freigaberegeln gilt, rechnet der Bestand**, seit
      // 4T-0196. Die Anzeige kennt den Fallbestand nicht und darf ihn nicht
      // kennen; dieselbe Arbeitsteilung wie bei den Fassungen darüber.
      deckungMisst: masteredByCoverage(laufendeStufe),
      // **Der Bereich benennt jede aufgelegte Lage, und das Training legt
      // seine Aufgaben auf denselben Würfel.** Ohne diese Zeile stünde die
      // Antwort der Erkennungsübung im Bereich darüber, samt Merkmal und
      // Zugfolge. Verdeckt wird ohne Ansehen der hier gewählten Stufe: Die
      // Lage ist dieselbe, gleich welcher Blick sie liest.
      //
      // **Seit 4T-0141 auch ohne Ansehen der Übungsform.** Bei der Ausführung
      // ist der Name kein Geheimnis, die Zugfolge aber sehr wohl, und AK2 von
      // S-0046 verlangt, dass sie vor dem Versuch nicht sichtbar ist. Eine
      // abgestufte Verdeckung, die den Namen stehen ließe, ist verworfen und
      // zwar nicht aus Sparsamkeit: Der Bereich benennt den Fall der
      // **liegenden** Lage, und die ändert sich beim Ausführen mit jedem Zug.
      // Ein stehengelassener Name wäre nach dem ersten Zug nicht hilfreich,
      // sondern falsch. Entschieden vom Product Owner am 2026-09-02.
      verdeckt: trainingsaufgabe !== null,
    }),
    text,
    verfahren: pfad.chosenPath(),
    laeuft: pfad.running() === laufendeStufe,
    wiederholbar: letzteUebungslage?.stelle === laufendeStufe,
    rueckmeldung: rueckmeldungFuerAnzeige(stufenRueckmeldung),
    // Allein bei einem Fall: Ohne ihn steht die Meldung schon neben allem, was dazugehört.
    ziel:
      pfad.running() === laufendeStufe && stufenaufgabe !== null
        ? rueckmeldungFuerAnzeige({ ...zielDerStufe(), bezeichner: 'uebergang.ziel' })
        : null,
  });
}

/**
 * Zeichnet den Trainingsbereich.
 *
 * **Die Fallzahl kommt aus dem Bestand und nicht aus einer Liste**, seit
 * 4T-0138. Welche Stufe zur Wahl steht, entscheidet `trainingsstand` an dieser
 * Zahl; damit erscheint eine Stufe von selbst, sobald der Bestand ihr Fälle
 * gibt, und Punkt 3 des Quality-Gates von 2A-0019 ist ohne eine zweite Pflege
 * eingelöst.
 */
function zeigeTraining() {
  const stand = trainingsanzeige();
  trainingsbereich.zeige({ stand, text, uebung: uebungsstand(stand) });
}

/**
 * Der gerechnete Stand des Trainingsbereichs.
 *
 * **Eine Ausführung und nicht zwei Rechnungen**, seit 4T-0139: Die Anzeige
 * braucht ihn, und das Stellen einer Aufgabe braucht daraus die gewählte
 * Stufe. Wer sie an zwei Stellen ermittelte, könnte eine Aufgabe aus einer
 * anderen Stufe stellen, als die Anzeige hervorhebt.
 */
function trainingsanzeige() {
  return trainingsstand({
    uebersicht: pfad.stageOverview(pfad.chosenPath()).map((eintrag) => ({
      ...eintrag,
      faelle: faelleDerStufe(eintrag.key),
      // Die Messwerte je Übungsform, 4T-0143. **Für jede Stufe und nicht für
      // die gewählte**, denn welche gewählt ist, entscheidet erst
      // `trainingsstand`; diese Stelle kennt die Antwort noch nicht. Dieselbe
      // Lage und derselbe Weg wie bei `faelle` seit 4T-0138.
      messwerte: Object.fromEntries(
        UEBUNGSFORMEN.map((form) => [form, pfad.metricsOf(eintrag.key, form)]),
      ),
    })),
    formen: UEBUNGSFORMEN,
    stufe: trainingsstufe,
    form: trainingsform,
  });
}

/**
 * Was die Übung zu dieser Wahl gerade zeigt, oder `null`.
 *
 * `null` heißt: An dieser Wahl gibt es nichts zu üben, und das ist seit
 * 4T-0141 nur noch ein Fall. Ohne freie Stufe gibt es keinen Fallbestand, aus
 * dem sich eine Aufgabe stellen ließe. **Eine Schaltfläche, die nichts bewirkt,
 * wäre der schlechtere Weg**, denn sie sähe aus wie eine, die etwas bewirkt.
 *
 * **Die zweite Bedingung ist mit der Ausführungsübung weggefallen.** Bis
 * 4T-0140 lieferte diese Stelle für jede Form außer der Erkennung `null`, weil
 * es die andere Übung noch nicht gab.
 *
 * `aufgabe` sagt dem Bereich, ob der Fall **gegeben** ist. Bei der Ausführung
 * ist er das, denn wer eine Zugfolge ausführen soll, muss wissen, welche; bei
 * der Erkennung ist er die gesuchte Antwort und bleibt draußen. **Das ist die
 * einzige Stelle, an der die Übungsform über die Anzeige entscheidet**, und sie
 * steht hier und nicht im Bereich: Nach Grundsatz 3 der Architektur wird in
 * `app` verdrahtet.
 *
 * **`auswahl` trägt seit 4T-0173 die Namen zur Wahl.** Die Kennungen zieht
 * `createExercise` mit der Aufgabe; **diese Stelle setzt allein die Namen
 * dazu**, wie sie es für `aufgabe` schon tut. Sie ist `null`, wo die Aufgabe
 * keine trägt, also bei der Ausführung und ohne laufende Aufgabe; der Bereich
 * leert die Schaltflächen dann.
 */
function uebungsstand(stand) {
  if (stand.gewaehlt === null) return null;
  const gegeben =
    trainingsaufgabe !== null && trainingsaufgabe.mode === EXERCISE_MODES.EXECUTION
      ? { name: nameDesFalls(trainingsaufgabe.kennung) }
      : null;
  const auswahl =
    trainingsaufgabe === null || trainingsaufgabe.choices === null
      ? null
      : trainingsaufgabe.choices.map((fallkennung) => ({
          kennung: fallkennung,
          name: nameDesFalls(fallkennung),
        }));
  return {
    laeuft: trainingsaufgabe !== null,
    urteil: trainingsurteil,
    aufgabe: gegeben,
    auswahl,
  };
}

/**
 * Stellt eine Übungsaufgabe aus der gewählten Stufe und legt ihre Lage auf.
 *
 * **Die Reihenfolge ist bindend:** erst `setze`, dann `beginAttempt`. Jedes
 * Setzen läuft über `uebernimmZustand`, und das ruft `pfad.abort()`, was seit
 * 4T-0134 auch die laufende Übungsaufgabe beendet. Umgekehrt gebaut meldete
 * diese Ausführung eine Aufgabe an und beendete sie in derselben Zeile wieder;
 * das erste Urteil käme dann mit `NOT_RUNNING` zurück. Dieselbe Reihenfolge
 * hält `beginneStufenuebung` mit `pfad.begin`.
 *
 * **Die Messwerte kommen aus dem Pfad und werden nicht dort geholt, wo gezogen
 * wird.** `pickCase` in `lessons/exercise.js` bekommt sie hereingereicht, weil
 * `progress.js` jenes Modul liest und ein Import in die Gegenrichtung ein Kreis
 * wäre; diese Stelle ist die, die beide kennt.
 */
function beginneTrainingsaufgabe() {
  const stand = trainingsanzeige();
  if (uebungsstand(stand) === null) return;
  const aufgabe = createExercise(stand.gewaehlt, {
    mode: stand.form,
    metrics: pfad.metricsOf(stand.gewaehlt, stand.form),
    edition: pfad.editionOf(stand.gewaehlt),
  });
  // Eine Stufe ohne Fallmenge liefert `null`. Sie steht nicht zur Wahl, und
  // deshalb ist das hier kein erwarteter Weg; die Zeile ist der Schutz gegen
  // einen Bestand, der sich unter der Anzeige ändert, und kein zweiter Zweig.
  if (aufgabe === null) return;
  legeTrainingsaufgabeAuf(aufgabe);
  zeigeCfop();
}

/**
 * Legt die Lage einer Übungsaufgabe auf und meldet sie an, 4T-0142.
 *
 * **Eine Stelle für beide Wege**, das erste Stellen und die Wiederholung nach
 * einem Fehlversuch. Der Grund ist die Reihenfolge darin: Sie ist eine Falle,
 * und zwei Fassungen davon wären zwei Gelegenheiten, hineinzutreten.
 *
 * **Die Reihenfolge erst `setze`, dann `beginAttempt` ist bindend.** Jedes
 * Setzen läuft über `uebernimmZustand`, und das ruft `pfad.abort()`, was seit
 * 4T-0134 auch die laufende Übungsaufgabe beendet. Umgekehrt gebaut meldete
 * diese Ausführung eine Aufgabe an und beendete sie in derselben Zeile wieder;
 * das erste Urteil käme dann mit `NOT_RUNNING` zurück. Dieselbe Reihenfolge
 * hält `beginneStufenuebung` mit `pfad.begin`.
 *
 * Eine laufende Wiedergabe hielte den Übungswürfel gesperrt und schriebe ihren
 * nächsten Zug über die frische Lage, wie beim Übergang.
 */
function legeTrainingsaufgabeAuf(aufgabe) {
  schliesseOffeneEingabe();
  wiedergabe.halteAn();
  wiedergabeArt = null;
  zeigeOberseite();
  setze(aufgabe.state);
  // Die beendete Wiedergabe nachzeichnen, seit 4T-0538 nach der achtzehnten
  // Prüfrunde: Sonst blieben Tastenfeld und Verlauf gesperrt und «Zug vor»
  // zeichnete die alte Lösung über die Aufgabe.
  zeigeWiedergabestand();
  // **Angezeigt wird allein, was der Pfad angenommen hat**, seit 4T-0550 nach
  // der einundzwanzigsten Prüfrunde. Eine abgewiesene Anmeldung ließ sonst eine
  // Aufgabe stehen, die sich weder schaffen noch aufgeben ließ, denn jede
  // Buchung darauf kehrt still zurück. **Ein Schutz ohne heutigen Weg**, nach
  // der zweiundzwanzigsten Prüfrunde: Jede Stelle, die die Fassung einer Stufe
  // ändert, räumt eine gehaltene Aufgabe vorher ab. Gesetzt ist der Würfel bei
  // einer Abweisung trotzdem, denn `setze` beendet jede Anmeldung und muss
  // deshalb vorher laufen.
  const angemeldet = pfad.beginAttempt(aufgabe.key, {
    kennung: aufgabe.kennung,
    mode: aufgabe.mode,
  });
  trainingsaufgabe = angemeldet.ok ? aufgabe : null;
}

/**
 * Legt die Lage des letzten Fehlversuchs noch einmal auf, 4T-0142.
 *
 * **Die Lage wird gehalten und nicht neu erzeugt.** `createExercise` hat sie
 * geliefert, und dieselbe Zufallsquelle noch einmal zu befragen brächte
 * dieselbe Lage nur unter einer Zusage, die niemand gegeben hat.
 *
 * **Es ist ein neuer Versuch und keine Wiederholung ohne Folgen**, entschieden
 * vom Product Owner am 2026-09-02. Die Deckung fragt nach Abschnitt 11.7 des
 * Didaktik-Konzepts, ob der Fall am Würfel gelungen ist, und nicht, ob der
 * Anwender ihn auswendig konnte; wer die Folge liest und ausführt, hat sie
 * ausgeführt. Die Quote bleibt dabei ehrlich, denn der Fehlversuch von eben ist
 * längst gebucht: Der Fall steht danach bei zwei Versuchen und einem Fehler und
 * wird von `pickCase` weiterhin oft gezogen.
 *
 * **Der Preis ist benannt und in Kauf genommen:** Wer aufgibt, die Folge liest
 * und sie nachspielt, deckt den Fall. Das ist Absicht des Anwenders und nicht
 * das unabsichtliche Umgehen, gegen das `uebernimmZustand` seine Übung
 * abbricht.
 *
 * **Die gehaltene Aufgabe wird vor dem Setzen gerettet.** `setze` räumt sie
 * eine Zeile später mit, und ohne die Kopie stünde hier `null`.
 */
function wiederholeTrainingsaufgabe() {
  if (trainingsWiederholung === null) return;
  const aufgabe = trainingsWiederholung;
  legeTrainingsaufgabeAuf(aufgabe);
  zeigeCfop();
}

/**
 * Urteilt über die genannte Antwort und bucht den Versuch.
 *
 * **Gebucht wird über `recordAttempt` und nicht über `recordCase`.** Die
 * Deckung wächst nach Abschnitt 11.7 des Didaktik-Konzepts allein aus der am
 * Würfel geprüften Anwendung; eine richtige Benennung ist keine. `progress.js`
 * hält das selbst so und nimmt den Fall nur bei der Ausführung auf.
 *
 * **Der Übergang wird mitgezeichnet**, weil mit dem Urteil die Verdeckung des
 * Falls endet: Sobald die Antwort gesagt ist, darf der Bereich darüber sie
 * wieder nennen.
 */
function beantworteTrainingsaufgabe(genannt) {
  // **Bei gedrehtem Würfel ruht die Antwort**, seit 4T-0544, wie die
  // Vorführung: Der Anwender sieht dann eine andere Seite oben als die, nach
  // der gefragt ist. Der Hinweis unter dem Tastenfeld sagt, warum nichts
  // geschieht.
  if (verlauf.gedreht()) return;
  const urteil = judgeExercise(trainingsaufgabe, genannt);
  if (urteil === null) return;
  zeigeOberseite();
  buchTrainingsurteil({
    richtig: urteil.correct,
    bezeichner: urteil.correct ? 'training.richtig' : 'training.falsch',
    kennung: urteil.kennung,
    merkmale: merkmaleZumUrteil(urteil, genannt),
  });
  zeigeCfop();
}

/**
 * Bucht ein Urteil über die laufende Übungsaufgabe und hält es fest, 4T-0141.
 *
 * **Eine Buchungsstelle für drei Wege**, die richtige Benennung, die gelungene
 * Ausführung und das Aufgeben. Alle drei tun dasselbe: den Versuch buchen, das
 * Urteil halten und die Aufgabe beenden. Drei Fassungen davon liefen einander
 * früher oder später davon, und die Reihenfolge dieser drei Zeilen ist nicht
 * beliebig: Wer die Aufgabe vor der Buchung räumte, bekäme `NOT_RUNNING`.
 *
 * **Der Wortlaut kommt von außen und wird hier nicht gerechnet.** Was ein
 * Urteil sagt, hängt an der Übungsform und am Weg dorthin; ob es ein Erfolg
 * ist, sagt `richtig`.
 *
 * Ohne angemeldete Aufgabe wird nichts gebucht, und dann steht auch kein
 * Urteil an. Der Fall entsteht nicht aus der Bedienung, denn Antworten,
 * Aufgeben und Prüfung setzen alle eine laufende Aufgabe voraus.
 *
 * **Gezeichnet wird hier nicht**, denn die drei Aufrufer stehen verschieden:
 * Zwei kommen aus der Bedienung und zeichnen selbst, der dritte läuft in
 * `pruefeUebung`, die am Ende ohnehin `zeigeCfop` ruft.
 */
function buchTrainingsurteil({ richtig, bezeichner, kennung, merkmale = [], auskunft = null }) {
  const gelaufen = trainingsaufgabe;
  const gebucht = pfad.recordAttempt(richtig);
  if (!gebucht.counted) return;
  trainingsurteil = { richtig, bezeichner, name: nameDesFalls(kennung), merkmale, auskunft };
  // **Die Wiederholung hängt an der Auskunft und nicht an einer zweiten
  // Bedingung**, 4T-0142. Beide gehören demselben Augenblick, dem misslungenen
  // Versuch der Ausführung; zwei Bedingungen dafür könnten auseinanderlaufen,
  // und dann stünde eine Schaltfläche ohne die Auskunft da, für die sie gemacht
  // ist, oder umgekehrt.
  trainingsWiederholung = auskunft === null ? null : gelaufen;
  trainingsaufgabe = null;
}

/**
 * Prüft den Übungswürfel gegen die laufende Ausführungsaufgabe, 4T-0141.
 *
 * **Geurteilt wird nach jedem Zug, und gebucht wird nur der Erfolg.** Ein
 * Misserfolg nach jedem Zug wäre kein Urteil, sondern der Normalzustand: Wer
 * eine zwölfzügige Folge ausführt, ist elfmal nicht fertig. Der Fehlversuch
 * entsteht deshalb allein über das Aufgeben.
 *
 * **Dass ein Zwischenstand das Urteil nicht zu früh auslöst, ist gemessen und
 * nicht angenommen.** Über 3200 korrekte Ausführungen mit allen ihren
 * Zwischenständen, 9600 falsch ausgerichtete Wege und 64000 zufällige
 * Grundzüge hat kein einziger den Blick gelöst, ohne dass die Aufgabe
 * tatsächlich erledigt war. Die Messung steht in 4T-0141; der Verdacht kam aus
 * 3E-0046 und ist damit widerlegt.
 *
 * **Die Erkennung geht hier nicht durch, und dieser Wächter ist heute ohne
 * Ausschlag.** Am 2026-09-02 gemessen: Nimmt man ihn heraus, urteilt
 * `judgeExercise` über eine Erkennungsaufgabe mit einem Zustand als Antwort und
 * liefert `correct: false`, denn ein Zustand ist nie eine Fallkennung. Es fiele
 * also nichts aus, und keine Prüfung sagt es.
 *
 * **Er bleibt trotzdem stehen**, und darin liegt der Unterschied zu dem
 * Wächter, den 4T-0119 aus `createStageSetup` entfernt hat. Jener war
 * überflüssig, weil derselbe Grund beide Wege trug. Dieser wäre überflüssig aus
 * einem Grund, der mit seiner Absicht nichts zu tun hat: dass ein Typvergleich
 * zufällig nie zutrifft. Der Rückfall darunter fängt das Ergebnis, nicht die
 * Frage; diese Zeile sagt, dass hier allein die Ausführung geprüft wird.
 */
function pruefeTrainingsaufgabe() {
  if (trainingsaufgabe === null) return;
  if (trainingsaufgabe.mode !== EXERCISE_MODES.EXECUTION) return;
  const urteil = judgeExercise(trainingsaufgabe, verlauf.zustand());
  if (urteil === null || !urteil.correct) return;
  buchTrainingsurteil({
    richtig: true,
    bezeichner: 'training.geschafft',
    kennung: urteil.kennung,
  });
}

/**
 * Gibt die laufende Ausführungsaufgabe auf, 4T-0141.
 *
 * **Aufgeben ist ein Fehlversuch**, und das ist keine Härte, sondern die
 * Voraussetzung der Übung: Nach der gewichteten Ziehung aus 4T-0135 bekommt ein
 * Fall mit hoher Fehlerquote das zehnfache Gewicht, und genau der gehört als
 * nächstes vorgelegt. Eine geschönte Quote legte ihn seltener vor. Entschieden
 * vom Product Owner am 2026-08-29; der Kopf von `recordAttempt` in
 * `progress.js` nennt diesen Weg seitdem ausdrücklich.
 *
 * **Geurteilt wird nicht.** Wer aufgibt, hat nicht gelöst, gleich wie der
 * Würfel steht; ein gelöster hätte die Aufgabe eine Zeile früher beendet.
 */
function gibTrainingsaufgabeAuf() {
  // Wie die Antwort, seit 4T-0544: Auch ein Aufgeben bucht.
  if (trainingsaufgabe === null || verlauf.gedreht()) return;
  zeigeOberseite();
  buchTrainingsurteil({
    richtig: false,
    bezeichner: 'training.aufgegeben',
    kennung: trainingsaufgabe.kennung,
    auskunft: auskunftZumFall(trainingsaufgabe.kennung),
  });
  zeigeCfop();
}

/**
 * Was nach einem aufgegebenen Versuch zu zeigen ist, 4T-0142.
 *
 * Die Zugfolge als **Wortlaut**, denn Notation ist in beiden Sprachen dieselbe,
 * und den Bezeichner des Erkennungsbildes; dessen zweiten Absatz zeigt der
 * Bereich, und der sagt, wie vor der Folge auszurichten wäre.
 *
 * **Die Alternative bleibt draußen**, entschieden vom Product Owner am
 * 2026-09-02. Wer gerade gescheitert ist, braucht eine Folge zum Nachmachen und
 * nicht die Wahl zwischen zweien; sie steht im Übergang, sobald die Aufgabe
 * vorbei ist.
 */
function auskunftZumFall(fallkennung) {
  return { folge: FALL_JE_KENNUNG.get(fallkennung).sequence, bild: bildDesFalls(fallkennung) };
}

/**
 * Die Merkmale, die nach einem Fehler zu zeigen sind, 4T-0140.
 *
 * **Bei einer richtigen Antwort keines**, entschieden vom Product Owner am
 * 2026-09-02: Wer den Fall erkannt hat, braucht nicht zu lesen, woran er zu
 * erkennen gewesen wäre.
 *
 * **Bei einem Fehler zwei, und die Reihenfolge ist die der Auskunft.** Zuerst
 * der gesuchte Fall, dann der genannte. Die Begründung von S-0045 verlangt
 * genau die Gegenüberstellung: Ein einzelnes Merkmal sagt, was richtig gewesen
 * wäre, und nicht, warum die eigene Lesart danebenlag.
 *
 * `urteil.kennung` ist immer die **richtige** Antwort, `genannt` die des
 * Anwenders. Die beiden auseinanderzuhalten ist der ganze Zweck der zwei
 * Namen; `judgeExercise` sagt es in seinem Kopf ebenso.
 *
 * **Entschieden wird an `correct` und nicht am Vergleich der beiden
 * Kennungen.** Der Vergleich wäre hier zwar dasselbe, aber als zweite Lesart
 * desselben Urteils: `judgeExercise` rechnet ihn bereits, und eine Stelle, die
 * ihn nachrechnet, könnte ihm eines Tages davonlaufen.
 */
function merkmaleZumUrteil(urteil, genannt) {
  if (urteil.correct) return [];
  return [
    { rolle: 'gesucht', name: nameDesFalls(urteil.kennung), bild: bildDesFalls(urteil.kennung) },
    { rolle: 'genannt', name: nameDesFalls(genannt), bild: bildDesFalls(genannt) },
  ];
}

/**
 * Setzt die Messwerte der gewählten Stufe zurück, 4T-0144.
 *
 * **Die Rückfrage folgt dem Muster der fünf anderen Verlustfälle**, über
 * `window.confirm` mit eigenem Textbaustein. Sie nennt die Stufe beim Namen und
 * sagt zu, dass der Lernfortschritt bleibt: Was hier verloren geht, ist
 * gemessene Arbeit, und wer den Griff mit dem Löschen des Fortschritts
 * verwechselte, verlöre etwas, das er nicht wiederbekommt.
 *
 * **Der Wortlaut entsteht hier und nicht im Bereich.** Er nennt den Titel der
 * Stufe, und wie eine Stufe heißt, weiß der Sprachbaum; der Bereich kennt ihn
 * nicht, er bekommt Fertiges.
 *
 * **Der Stand wird neu gerechnet und nicht der alte gelesen.** Zwischen dem
 * Zeichnen und dem Griff kann die Wahl gewechselt haben, und dann träfe das
 * Zurücksetzen eine andere Stufe als die, unter deren Liste gedrückt wurde.
 * Dieselbe Vorsicht übt `beginneTrainingsaufgabe`.
 *
 * **Ohne gewählte Stufe geschieht nichts**, und ohne gebuchten Versuch ebenso
 * wenig: Die Schaltfläche ist dann gesperrt, und diese Zeile ist der Schutz
 * gegen einen Bestand, der sich unter der Anzeige ändert.
 */
async function setzeMesswerteZurueck() {
  const stand = trainingsanzeige();
  if (stand.gewaehlt === null || !stand.messwerteGebucht) return;
  const titel = text(`stufe.${stand.gewaehlt}.titel`);
  // **Teilt die Stufe Fälle mit einem anderen Weg, sagt die Rückfrage das**,
  // seit 4T-0277 nach der Gegenprüfung von 3E-0080: Die Messwerte hängen am
  // Fall, und dort gehen sie mit verloren.
  const teilend = pathsSharingCases(stand.gewaehlt, pfad.editionOf(stand.gewaehlt));
  const frage =
    teilend.length === 0
      ? text('training.zuruecksetzenWirklich', { titel })
      : text('training.zuruecksetzenGeteilt', {
          titel,
          pfade: teilend.map((weg) => text(`bereich.${weg}`)).join(', '),
        });
  // Wechselt drüben derweil der Umfang, galt die Frage anderen Fällen, 4T-0795.
  if (!(await bestaetige(frage, () => pfad.editionOf(stand.gewaehlt)))) return;
  pfad.resetMetrics(stand.gewaehlt);
  zeigeCfop();
}

/**
 * Beendet eine laufende Übungsaufgabe, ohne sie zu buchen.
 *
 * **Ein Abbruch ist kein Fehlversuch**, und `abort` in `progress.js` hält es
 * ebenso: Der Anwender hat den Fall nicht abgelehnt, sondern gar nicht erst
 * beantwortet. Das Urteil geht mit, denn es gehört zur alten Wahl.
 */
function beendeTrainingsaufgabe() {
  const lief = trainingsaufgabe !== null;
  trainingsaufgabe = null;
  trainingsurteil = null;
  trainingsWiederholung = null;
  if (lief) pfad.abort();
}

/**
 * Der Bezeichner, unter dem ein Baustein eines Falls im Sprachbaum steht.
 *
 * **Die Zusammensetzung steht an einer Stelle und nicht an jeder.** `textKeyFor`
 * im Bestand kennt sie, und wer die Worte eines Falls braucht, fragt hier.
 */
function bausteinDesFalls(fallkennung, teil) {
  // Mit dem gewählten Pfad, seit 4T-0270: Ein geteilter Fall kann je Pfad
  // einen eigenen Baustein tragen.
  return textKeyFor(FALL_JE_KENNUNG.get(fallkennung), teil, pfad.chosenPath());
}

/** Der Bezeichner, unter dem der Name eines Falls im Sprachbaum steht. */
function nameDesFalls(fallkennung) {
  return bausteinDesFalls(fallkennung, 'name');
}

/** Der Bezeichner des Erkennungsbildes eines Falls, 4T-0140. */
function bildDesFalls(fallkennung) {
  return bausteinDesFalls(fallkennung, 'bild');
}

/**
 * Zeichnet beide Bereiche des Verfahrens CFOP.
 *
 * **Eine Ausführung und nicht zwei Aufruflisten**, seit 4T-0138. Übergang und
 * Training lesen dieselbe Quelle, `pfad.stageOverview(pfad.chosenPath())`, und jede Änderung,
 * die den einen angeht, geht den anderen an: Eine freigewordene Stufe ist im
 * Übergang eine offene und im Training eine wählbare. Zwei Listen von
 * Aufrufstellen zu pflegen hieße, dieselbe Bedingung an zwei Orten zu führen,
 * und eine vergessene Stelle zeigte im Training eine veraltete Freigabe. Das
 * sähe aus wie Absicht und nicht wie ein Fehler.
 */
function zeigeCfop() {
  // Marke und Wahl zuerst, seit 4T-0244: Beide Bereiche zeigen den gewählten
  // Pfad, und jede Stelle, die sie neu zeichnet, zeichnet auch, welcher es ist.
  zeigePfadwahl();
  zeigeStufe();
  zeigeUebungsfolge();
  zeigeTraining();
  // Die Kantenübung, 4T-0312: Ihre Achse folgt ohne Wahl dem gewählten Weg.
  zeigeKanten();
  // Der Vorschlag der Zeitnahme folgt der zuletzt bearbeiteten Stelle, seit
  // 4T-0311; jede Stelle, die den Fortschritt ändert, führt hierher.
  zeigeZeitnahme();
}

/**
 * Wechselt die angezeigte Stufe.
 *
 * **Der Fortschritt bleibt unberührt**, wie beim Blättern im Lernpfad. Anders
 * als dort gibt es weder Rückweg noch Hilfe. **Der Blick folgt nur zu einer laufenden Übung**,
 * 4T-0912: Beim Blättern liest man, und der Würfel gehört noch der Lektion daneben.
 */
function waehleStufe(kennung) {
  if (kennung === laufendeStufe) {
    // Zurück aus dem Lernpfad: Die Stufe stand die ganze Zeit da, nur der Blick war fort.
    if (pfad.running() === kennung) zeigeOberseite();
    return false;
  }
  laufendeStufe = kennung;
  const laeuft = pfad.running() === kennung;
  stufenRueckmeldung = laeuft ? zielDerStufe() : null;
  if (laeuft) zeigeOberseite();
  const geschafft = zaehleStufe();
  zeigeCfop();
  if (geschafft) zeigeErfolgNach(kennung);
  return geschafft;
}

/** Wie `zielDerLektion`, an einer Stufe; bei einem Fall nennt sein Blick das Ziel. */
function zielDerStufe() {
  return {
    bezeichner: 'uebergang.begonnen',
    art: 'hinweis',
    uebung: { stelle: laufendeStufe, blick: stufenaufgabe?.blick },
  };
}

/**
 * Legt die Übungslage der laufenden Stufe auf und beginnt die Übung.
 *
 * **Woraus die Lage entsteht, sagt der Bestand und nicht die Stufe.**
 * `createStageSetup` liefert für eine Stufe mit Fallmenge eine Lage samt
 * Kennung; wo es `null` liefert, hat die Stufe keine Fallmenge, ihr Ziel ist
 * eine Denkweise, und geübt wird am verwürfelten Würfel wie in Lektion 9.
 * Genau darauf zielt `practice: null` aus `begin`.
 *
 * Die Kennung wird **nach** dem Setzen gehalten: `setze` bricht jede laufende
 * Übung ab und räumt sie dabei mit weg.
 *
 * `gewuenscht` ist der Fall, den der Anwender in der Liste gedrückt hat, seit 4T-0928,
 * `dieselbe` eine Übungslage, die er wiederholt.
 */
function beginneStufenuebung(gewuenscht = null, dieselbe = null) {
  schliesseOffeneEingabe();
  const lage =
    dieselbe !== null
      ? { kennung: dieselbe.kennung, view: dieselbe.blick, state: dieselbe.lage }
      : createStageSetup(laufendeStufe, {
          kennung: gewuenscht ?? naechsterFall(),
          edition: pfad.editionOf(laufendeStufe),
        });
  // **Eine Denkweise mit eigener Lage**, seit 4T-0259: Die letzten sechs
  // Kanten beginnen bei stehenden Blöcken und oft versetzter Scheibe, und die
  // Haltung kommt mit auf den Würfel.
  const eigene = lage === null ? createOwnSetup(laufendeStufe) : null;
  // Eine laufende Wiedergabe hielte den Übungswürfel gesperrt und schriebe
  // ihren nächsten Zug über die frische Lage.
  wiedergabe.halteAn();
  wiedergabeArt = null;
  zeigeOberseite();
  if (lage !== null) setze(lage.state);
  else if (eigene !== null) setze(eigene.state, eigene.orientation);
  else setze(applyMoves(solvedCube(), scramble()));
  if (lage !== null) {
    halteFall(lage.kennung, lage.view);
    letzteUebungslage = { stelle: laufendeStufe, ...stufenaufgabe };
  } else {
    stufenaufgabe = null;
    pfad.begin(laufendeStufe);
    stufenRueckmeldung = zielDerStufe();
  }
  zeigeWiedergabestand();
  zeigeCfop();
}

/**
 * Welchen Fall eine Übung ohne Wunsch auflegt: einen, der noch fehlt, seit 4T-0928, und nicht noch
 * einmal den, der gerade liegt. `null` heißt, dass alles gelungen ist; dann zieht der Bestand.
 *
 * Gleichverteilt gezogen brauchte es im Mittel 264 Übungen, bis jeder der 57 Fälle einmal kam.
 */
function naechsterFall() {
  const fehlend = [...(pfad.coverageOf(laufendeStufe)?.missing ?? [])];
  const andere = fehlend.filter((kennung) => kennung !== letzteUebungslage?.kennung);
  const vorrat = andere.length > 0 ? andere : fehlend;
  return vorrat[Math.floor(Math.random() * vorrat.length)] ?? null;
}

/**
 * Meldet, was eine gelungene Leistung an dieser Stufe bewirkt hat.
 *
 * Dieselbe Ordnung wie im Lernpfad: Eine Freigabe schließt den Abschluss ein,
 * ein Abschluss die gezählte Leistung. **`frisch` unterscheidet den Abschluss
 * von der Wiederholung** — wer eine beherrschte Stufe erneut übt, bekäme sonst
 * bei jedem Fall erneut zu hören, die folgende sei jetzt frei.
 */
function meldeStufenstand(frisch, fortschritt) {
  if (!frisch) {
    stufenRueckmeldung = fortschritt;
    return;
  }
  const naechste = STAGES.find((stufe) => stufe.requires === laufendeStufe);
  // **Der eigene Pfad, seit 4T-0227.** Die Übersicht ohne Angabe fragte CFOP,
  // und eine fertige Stufe von Roux meldete dann den Weg als fertig, wenn CFOP
  // beherrscht ist, oder nie, wenn nicht. Gerechnet wird in `progress.js`.
  const alleFertig = pfad.pathCompleteFor(laufendeStufe);
  stufenRueckmeldung = alleFertig
    ? { bezeichner: 'uebergang.wegFertig', art: 'erfolg' }
    : naechste
      ? { bezeichner: 'uebergang.freigegeben', art: 'erfolg', stelle: naechste.key }
      : { bezeichner: 'uebergang.fertig', art: 'erfolg' };
}

/**
 * Prüft den Übungswürfel gegen das Ziel der laufenden Stufe.
 *
 * **Zwei Wege, weil zwei Maße.** Eine Stufe ohne Fallmenge zählt Anwendungen
 * und geht über `check` wie eine Lektion. Eine Stufe mit Fallmenge zählt die
 * Deckung: Steht ihr Ziel, so ist der aufgelegte Fall gelungen, und `recordCase`
 * nimmt ihn auf. Welcher Fall das war, weiß allein die gehaltene Kennung.
 *
 * **Nach einem aufgenommenen Fall endet dessen Aufgabe.** Ohne das meldete jeder
 * weitere Zug denselben Fall erneut; die Menge nähme ihn zwar nicht zweimal
 * auf, die Meldung stünde aber wieder da.
 *
 * **Liegt danach schon der nächste Fall der Stufe, so ist er die nächste Aufgabe**, seit 4T-0928.
 * Nach dem Kippen der Kanten stehen die Ecken meist noch gedreht, der Bereich zeigte deren Fall mit
 * Folge, und wer ihn löste, bekam ihn nicht gezählt.
 */
function pruefeStufenuebung(kennung) {
  fallEbenGelungen = false;
  const frisch = !pfad.isStageMastered(kennung);
  if (stufenaufgabe === null) {
    // Mit Haltung, seit 4T-0260; ein Ziel am Zustand übergeht sie.
    const ergebnis = pfad.check(kennung, verlauf.zustand(), verlauf.haltung());
    if (!ergebnis.counted) return;
    meldeStufenstand(ergebnis.completed && frisch, {
      bezeichner: 'uebergang.geschafft',
      art: 'erfolg',
      werte: { getan: ergebnis.applications, verlangt: stufenAnwendungen(kennung) },
    });
    return;
  }
  // **Gemessen wird am Blick des Falls und nicht am Ziel der Stufe.** Die erste
  // Stufe trägt zwei Blicke, und nach dem Kippen der Kanten stehen die Ecken
  // weiterhin gedreht; ihr Ziel wäre also erst nach dem zweiten Fall erfüllt,
  // und der erste zählte nie. Am 2026-08-27 in der Prüfung von Hand gefunden.
  //
  // **Der Blick allein genügt nicht, und das ist gemessen.** Hier stand bis
  // 4T-0136 der nackte Vergleich `caseIdFor` gegen `solvedIdFor`. Er sieht den
  // geübten Blick an und nicht, was vor ihm stand: Über alle sechzehn Fälle und
  // je einen Grundzug auf die Übungslage bucht er zwei der 288 Lagen, beide mit
  // zerlegten ersten beiden Schichten. `viewSolved` bucht keine davon. Weil die
  // Deckung nach Abschnitt 11.7 des Didaktik-Konzepts die nächste Stufe
  // freigibt, wäre das keine falsche Meldung, sondern eine falsche Freigabe.
  const blick = stufenaufgabe.blick;
  if (!viewSolved(verlauf.zustand(), blick, pathOf(kennung))) {
    // Vor dem ersten Zug am Folgefall wiederholt «Gleiche Übungslage» noch den gelungenen.
    if (stufenaufgabe.folgt) {
      stufenaufgabe.folgt = false;
      letzteUebungslage = { stelle: kennung, ...stufenaufgabe };
    }
    uebernimmAnderenFall(kennung);
    return;
  }
  const gelungener = stufenaufgabe.kennung;
  const ergebnis = pfad.recordCase(kennung, stufenaufgabe.kennung);
  if (!ergebnis.counted) return;
  stufenaufgabe = null;
  pfad.abort();
  fallEbenGelungen = true;
  const freigabe = ergebnis.mastered && frisch;
  const folgender = freigabe ? null : fallDerLage(kennung).fall;
  if (folgender !== null) halteFall(folgender.kennung, viewOfPlace(folgender.kennung), true);
  meldeStufenstand(freigabe, {
    bezeichner: folgender === null ? 'uebergang.fallGeschafft' : 'uebergang.fallGeschafftWeiter',
    art: 'erfolg',
    werte: { getan: ergebnis.done, verlangt: ergebnis.required },
    faelle: { fall: gelungener, folgender: folgender?.kennung ?? null },
  });
}

/**
 * Nimmt den Fall als Aufgabe, der jetzt wirklich liegt, wenn es nicht mehr der gehaltene ist.
 *
 * Nach einer Zugfolge aus falscher Haltung stehen die ersten Schichten wieder, und oben liegt meist
 * ein anderer Fall der Stufe. Bliebe der alte stehen, zeigte der Bereich die falsche Folge, und wer
 * richtig weitermacht, bekäme den falschen Fall gezählt. Gefunden in der 49. Gegenprüfung.
 *
 * **Nicht mitten in der Folge**: Auch dort geht manche Lage kurz als anderer Fall durch, und die
 * Folge verschwände genau dem, der sie richtig ausführt.
 */
function uebernimmAnderenFall(kennung) {
  const { fall } = fallDerLage(kennung);
  if (fall === null) return;
  const gehaltener = FALL_JE_KENNUNG.get(stufenaufgabe.kennung);
  const folgen = [gehaltener.sequence, ...gehaltener.alternatives].map(parseMovesOrThrow);
  if (liesOnWay(stufenaufgabe.lage, verlauf.zustand(), folgen)) return;
  if (fall.kennung === stufenaufgabe.kennung) {
    // Derselbe Fall in anderer Lage: Ab hier zählt der nächste Anlauf.
    stufenaufgabe.lage = verlauf.zustand();
    return;
  }
  halteFall(fall.kennung, viewOfPlace(fall.kennung));
  stufenRueckmeldung = {
    bezeichner: 'uebergang.andererFall',
    art: 'hinweis',
    faelle: { fall: fall.kennung },
  };
}

/** Der Name eines Falls in der laufenden Sprache. */
function titelDesFalls(fallkennung) {
  return text(nameDesFalls(fallkennung));
}

/** Überspringt die laufende Stufe. */
async function ueberspringeStufe() {
  if (!(await bestaetige(text('uebergang.ueberspringenWirklich'), () => laufendeStufe))) return;
  const ergebnis = pfad.skip(laufendeStufe);
  if (!ergebnis.ok) return;
  // Lief die Übung an dieser Stufe, hat `skip` sie beendet, und ihre Aufgabe
  // geht mit. Eine Übung anderswo läuft weiter, seit 4T-0544.
  if (pfad.running() === null) stufenaufgabe = null;
  const betroffen = ergebnis.affects;
  // Der Pfad rückt beim Überspringen selbst auf die folgende Stufe vor; die
  // Anzeige folgt ihm, statt eine zweite Meinung darüber zu haben.
  laufendeStufe = pfad.stageResume(pfad.chosenPath()).key;
  stufenRueckmeldung =
    betroffen.length > 0
      ? { bezeichner: 'uebergang.bautAufDiese', art: 'hinweis', stellen: betroffen }
      : null;
  zeigeCfop();
}

/**
 * Gibt die angezeigte Stufe frei, indem alles davor übersprungen wird.
 *
 * Der freie Einstieg, 4T-0207, wie `steigeInLektionEin`. **Hier wird auch der
 * Lernpfad neu gezeichnet**, und zwingend: Wer bei einer Stufe einsteigt,
 * überspringt die noch offenen Lektionen mit, und der Lernpfad zeigte sonst
 * einen Stand, den es nicht mehr gibt.
 */
async function steigeInStufeEin() {
  if (!(await bestaetige(text('uebergang.einsteigenWirklich'), () => laufendeStufe))) return;
  const ergebnis = pfad.skipTo(laufendeStufe);
  if (!ergebnis.ok) return;
  stufenRueckmeldung =
    ergebnis.skipped.length > 0
      ? { bezeichner: 'uebergang.eingestiegen', art: 'hinweis', stellen: ergebnis.skipped }
      : null;
  zeigeLektion();
  zeigeCfop();
  // «Hier einsteigen» steht seit 4T-0928 oben im Bereich, die Übung unter dem Text der Stufe.
  zeigeMeldung(stufeHalter);
}

/**
 * Löscht den Fortschritt, 4T-0084.
 *
 * **Die Verdrahtung steht hier und nicht beim Bereich «Sichern»**, obwohl die
 * Schaltfläche dort sitzt. Der Vorgang gehört dem Pfad: Er räumt den
 * Fortschritt, und die Anzeige der Lektion muss ihm folgen. Beides lebt in
 * diesem Abschnitt, die Ablage-Schaltflächen weiter oben kennen weder `pfad`
 * noch `zeigeLektion`.
 *
 * **Die Rückfrage folgt dem Muster der vier anderen Verlustfälle**, über
 * `window.confirm` mit eigenem Textbaustein. Sie ist der gewichtigste von
 * ihnen: Was hier verloren geht, ist nicht in einem Zug wiederherzustellen.
 *
 * **Die Rückmeldung steht in der Hinweiszeile und nicht im Lernpfad.** Der
 * Anwender hat im aufgeklappten Bereich «Bedienung» gedrückt, und dort liegt
 * sein Blick; die Zeile steht ausdrücklich außerhalb des Aufklappers und trägt
 * bereits die Antwort auf «Aus Datei holen». Der Lernpfad kann zudem
 * eingeklappt sein, dann bliebe eine Meldung in ihm ungesehen.
 */
async function loescheFortschritt() {
  if (!(await bestaetige(text('ablage.loeschenWirklich')))) return;
  pfad.clear();
  folgeDemPfad();
  // Ein Stand aus einer neueren Fassung bleibt im Speicher unangetastet, und
  // «gelöscht» wäre dort falsch.
  antworteImHinweis(einstellungen.istZuNeu() ? 'ablage.zuNeu' : 'ablage.geloescht');
}

/**
 * Zieht die Anzeige hinter einen Pfad, dessen Stand von außen ersetzt wurde.
 *
 * **Eine Stelle für das Löschen und das Holen**, seit 4T-0151. Beide ersetzen
 * den Stand ganz, das eine durch den leeren, das andere durch den der Datei,
 * und die Anzeige folgt dem Pfad, statt eine zweite Meinung darüber zu haben.
 * Dieselbe Zeile für die Lektion wie beim Überspringen.
 *
 * **Die alten Meldungen gehen mit dem alten Stand.** Sie sprächen sonst von
 * einem Fortschritt, den es nicht mehr gibt, und das ist schlimmer als keine
 * Meldung.
 */
function folgeDemPfad() {
  folgeZurLektion();
  laufendeStufe = pfad.stageResume(pfad.chosenPath()).key;
  rueckmeldung = null;
  // Seit 4T-0246: Ein neuer Stand kann einen anderen Pfad tragen, und die Auswahl
  // im Training bezöge sich dann auf eine Stufe, die nicht mehr zu sehen ist.
  raeumeUebergangUndTraining();
  // Und die Kantenübung samt gewählter Achse, Befund 2 aus 4T-0314: Ihr Urteil
  // gehört zum alten Stand, und unter ihm stünde sonst die Quote des neuen.
  raeumeKantenuebung();
  kantenAchseGewaehlt = null;
  // Die Auskunft der Hilfe stand unter der Lektion von vorher, 4T-0793.
  verwirfHilfe();
  zeigeLektion();
  zeigeCfop();
}

/**
 * Zieht den laufenden Stand hinter eine zurückgeholte Datei, 4T-0151.
 *
 * **Der Datensatz ist zu diesem Zeitpunkt schon ersetzt**, durch `uebernimm`
 * in den Einstellungen; was hier fehlte, war der Ruf an die beiden Bestände,
 * die ihren Stand selbst halten. Ohne ihn schrieb der Pfad beim nächsten Beginn
 * einer Lektion seinen alten Stand über den geholten, gemessen am 2026-09-03
 * mit einer Datei, die drei abgeschlossene Lektionen trug und danach keine
 * mehr. **Beide Bestände lesen neu, und keiner sichert dabei**; der Stand
 * kommt gerade aus dem Speicher.
 */
function folgeDerDatei() {
  pfad.reload();
  zeitverlauf.reload();
  folgeDemPfad();
  // **Der Verlauf zieht eigens nach**, 4T-0153. `folgeDemPfad` zeichnet die
  // Bereiche des Lernens; die Zeitnahme steht in keinem Verfahren und ist
  // deshalb dort nicht dabei.
  zeigeZeitverlauf();
}

/**
 * Bietet eine Sicherung an, bevor der Stand des anderen Fensters ersetzt, was
 * allein hier liegt, 4T-0798. In einem verdeckten Fenster sähe die Frage niemand;
 * dann wartet der Abgleich, bis es wieder zu sehen ist.
 *
 * **Steht schon eine Frage, wartet er ebenso**, seit 4T-0821 bei dieser und seit
 * 4T-0825 bei jeder, siehe `stelleFrage`. `gleicheAb` liest nach der Antwort ohnehin
 * den neuesten Stand.
 */
function bieteSicherungAn() {
  if (rueckfrageSteht) abgleichWartet = true;
  if (document.hidden || rueckfrageSteht) return false;
  if (stelleFrage(text('ablage.vorUebernahme'))) sichereAlsDatei();
  return true;
}

/**
 * Zieht dieses Fenster hinter ein anderes mit demselben Stand, 4T-0789.
 *
 * **Anders als nach dem Holen einer Datei bleibt stehen, was hier läuft**: die
 * gezeigte Lektion und Stufe, eine begonnene Übung, eine Messung. Nur wenn die
 * gezeigte Stelle danach gesperrt ist, etwa weil drüben der Fortschritt gelöscht
 * wurde, gilt der Weg wie nach einer Datei.
 *
 * Neu gezeichnet wird allein, was sich geändert hat; ein Neuzeichnen ohne Anlass
 * nähme der Tastatur ihren Platz. Mit Anlass bekommt sie ihn wieder.
 */
function folgeDemAnderenFenster() {
  // Auch die Stelle der laufenden Übung, seit 4T-0793, und die der Aufgabe im
  // Training, seit 4T-0795: Beide können anderswo sein als die gezeigte. An einer
  // gesperrten zählte die eine stumm nicht mehr, und die andere buchte in den
  // eben geleerten Stand.
  const stellen = [laufendeLektion, laufendeStufe, pfad.running(), trainingsaufgabe?.key ?? null];
  const warenFrei = stellen.filter((stelle) => stelle !== null && pfad.isUnlocked(stelle));
  const gehalten = trainingsWiederholung?.key ?? null;
  const umfang = gehalten === null ? null : pfad.editionOf(gehalten);
  const neu = einstellungen.gleicheAb(bieteSicherungAn);
  if (neu === null) return;
  if (neu.fortschritt) {
    const aktiv = document.activeElement;
    const halter = [lektionHalter, stufeHalter].find((ort) => ort.contains(aktiv));
    const platz = halter ? [...halter.querySelectorAll('button')].indexOf(aktiv) : -1;
    pfad.adopt();
    // «Wiederholen» legte sonst einen Fall auf, den der neue Umfang womöglich
    // nicht führt, wie in `waehleStufenfassung`.
    if (gehalten !== null && pfad.editionOf(gehalten) !== umfang) {
      trainingsurteil = null;
      trainingsWiederholung = null;
    }
    if (warenFrei.every((stelle) => pfad.isUnlocked(stelle))) {
      zeigeLektion();
      zeigeCfop();
      // Neu gezeichnet, verborgen oder gesperrt: In jedem dieser Fälle ist der
      // Fokus fort. Ohne `offsetParent` steht ein Knopf nicht im Bild.
      if (platz >= 0 && (aktiv.offsetParent === null || aktiv.disabled)) {
        // Gibt es ihn nicht mehr, etwa weil drüben übersprungen wurde, geht der
        // Fokus auf die gewählte Stelle, seit 4T-0795.
        const neuer = halter.querySelectorAll('button')[platz];
        const derselbe =
          neuer?.textContent === aktiv.textContent &&
          neuer.offsetParent !== null &&
          !neuer.disabled;
        const ziel = derselbe ? neuer : halter.querySelector('[aria-current="true"]');
        ziel?.focus({ preventScroll: true });
      }
    } else {
      pfad.abort();
      folgeDemPfad();
    }
  }
  if (neu.zeiten) {
    zeitverlauf.reload();
    zeigeZeitverlauf();
  }
  zeigeSpeicherlage();
}

// **Der Browser meldet, wenn ein anderes Fenster schreibt**, gemessen auch bei
// einer lokal geöffneten Datei. Dazu der Wechsel in dieses Fenster: Ob jeder
// Browser einem schlafenden Fenster die Meldung nachträgt, ist nicht geprüft,
// und vor dem ersten Klick steht immer der Wechsel hierher.
window.addEventListener('storage', (ereignis) => {
  if (ereignis.key === SCHLUESSEL) kehreInsFensterZurueck();
});
window.addEventListener('focus', kehreInsFensterZurueck);
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) kehreInsFensterZurueck();
});

/** Gleicht sofort ab und legt nach, was sich zuletzt nicht ablegen ließ. */
function kehreInsFensterZurueck() {
  folgeDemAnderenFenster();
  legeNach();
}

/**
 * Legt Ungesichertes ab, sobald wieder Platz ist, 4T-0798.
 *
 * **Erst nach dem Abgleich über fünf Takte**, seit 4T-0800: Kehrt jemand aus einer
 * Rückfrage zurück, liest dieses Fenster noch den alten Speicher, siehe
 * `nachRueckfrage`, und schriebe seinen Stand über den, der derweil drüben kam.
 */
async function legeNach() {
  if (!einstellungen.speicherFehlt()) return;
  await nachRueckfrage();
  einstellungen.versucheErneut();
}

document.getElementById('fortschritt-loeschen').addEventListener('click', loescheFortschritt);

/**
 * Prüft nach jedem Zug am Übungswürfel, ob das Ziel der Lektion steht.
 *
 * **Geprüft wird nur, was auch angezeigt wird.** Wer die Lektion wechselt, ohne
 * die begonnene Übung zu beenden, soll nicht in einer Lektion vorankommen, die
 * er gerade nicht vor Augen hat; er sähe die Meldung dazu nie.
 *
 * Nach einer gezählten Anwendung läuft keine Übung mehr, dafür sorgt der Pfad.
 * Ohne das zählte derselbe erfüllte Zustand bei jedem weiteren Zug erneut, und
 * drei verlangte Anwendungen wären mit einer einzigen Lage erfüllt.
 */
function pruefeUebung() {
  // Die Kantenübung zuerst und in jedem Fall, 4T-0312: Jeder Zug beendet ihre
  // Aufgabe, auch bei gedrehtem Würfel, wo die Zeilen darunter früh enden.
  beendeKantenaufgabeNachZug();
  // «Zehn zufällige Züge» kommen in einem Druck, und jeder darf die Marke des vorigen räumen.
  raeumeMarkeAmWuerfel();
  raeumeSchonGeloest();
  fallEbenGelungen = false;
  const uebung = pfad.running();
  // **Bei gedrehtem Würfel zählt keine Übung**, seit 4T-0258 nach Frage 4,
  // Option B. Lektionen, Stufen und Training urteilen am Zustand des Modells
  // in fester Haltung; nach M sähen sie einen anderen Würfel als der Anwender.
  // Die Zeitnahme läuft weiter, denn «gelöst» urteilt am Modell richtig, auch
  // nach M; und der Übergang wird neu gezeichnet, damit er keinen Fall von
  // vorhin stehen lässt.
  //
  // **Eine Stufe, deren Ziel am Bild urteilt, wird auch dann geprüft**, seit
  // 4T-0260; sie bekommt die Haltung mit, und AK6 von S-0056 verlangt genau
  // das Urteil bei versetzter Scheibe.
  if (verlauf.gedreht()) {
    if (uebung !== null && uebung === laufendeStufe && goalSeesOrientation(uebung)) {
      pruefeStufenuebung(uebung);
    }
    pruefeZeitnahme();
    zeigeCfop();
    zeigeErfolgNach(uebung);
    return;
  }
  if (uebung !== null && uebung === laufendeLektion) {
    verarbeiteAnwendung(pfad.check(uebung, verlauf.zustand()));
  } else if (uebung !== null && uebung === laufendeStufe) {
    pruefeStufenuebung(uebung);
  }
  // **Die dritte Prüfung steht neben den beiden anderen und nicht in ihnen**,
  // 4T-0141. Sie hängt an keiner angezeigten Stelle des Pfades, sondern an der
  // angemeldeten Übungsaufgabe, und die führt `progress.js` getrennt von der
  // laufenden Übung. Beide schließen sich ohnehin aus: Wer eine
  // Trainingsaufgabe stellt, setzt den Würfel, und das beendet jede laufende
  // Übung des Pfades.
  const imTraining = trainingsaufgabe !== null;
  pruefeTrainingsaufgabe();
  // **Die vierte Prüfung steht neben den drei anderen**, 4T-0147, und hängt an
  // keiner Übung: Sie meldet die Lage an den Ablauf der Zeitnahme, und der
  // entscheidet, ob sie den Durchgang beendet. Sie steht hier und nicht in
  // `spiele`, weil auch das Zurücknehmen und Wiederherstellen zählt; es
  // entscheidet der Zustand des Würfels und nicht der Weg dorthin.
  pruefeZeitnahme();
  // **Der Übergang wird in jedem Fall neu gezeichnet, auch ohne laufende
  // Übung.** Welcher Fall vorliegt, hängt am Würfel und nicht an der Übung; wer
  // ohne zu üben dreht, soll den Fall wechseln sehen. Dasselbe gilt für den
  // Lernpfad nicht: Dort hängt nichts an der Lage außer der Prüfung selbst.
  if (imTraining) {
    haltePlatz(trainingHalter, zeigeCfop);
    if (trainingsurteil?.richtig) meldeAmWuerfel();
  } else zeigeCfop();
  zeigeErfolgNach(uebung);
}

/**
 * Rollt die Meldung eines Bereichs ins Bild. Beim Beginn einer Übung ist es der Satz mit dem
 * Ziel, seit 4T-0901: Er erscheint unter dem Knopf, und wer den am unteren Rand drückte, sah
 * ihn nicht.
 */
function zeigeMeldung(bereich) {
  meldungIn(bereich)?.scrollIntoView({ block: 'nearest' });
}

/** Die sichtbare Meldung eines Bereichs, oder `null`. */
function meldungIn(bereich) {
  return bereich.querySelector(':is(.lektion-rueckmeldung, .stufe-rueckmeldung):not([hidden])');
}

/**
 * Rollt «Geschafft» ins Bild, wenn die Übung eben zu Ende ging, 4T-0853. Die Meldung steht
 * unter der Erklärung des Falls, und wer mit der Tastatur löste, sah am Laptop nichts davon.
 *
 * **Allein, wenn der Bereich im Fenster steht und nicht an der Bühne gedreht wird**: Wer dort
 * auf die Zugtasten tippt, dem zöge es sie unter dem Finger weg.
 */
function zeigeErfolgNach(uebung) {
  if (uebung === null || (pfad.running() !== null && !fallEbenGelungen)) return;
  meldeAmWuerfel();
  const bereich = isLesson(uebung) ? lektionHalter : stufeHalter;
  const { top, bottom } = bereich.getBoundingClientRect();
  if (bottom <= 0 || top >= window.innerHeight || handAnDerBuehne) return;
  zeigeMeldung(bereich);
}

// Auch beim Start, denn der Pfad nimmt die zuletzt bearbeitete Lektion wieder
// auf. Wer bei Lektion 2 aufgehört hat, sähe sonst beim nächsten Start auf die
// Oberseite, während der Text von der unteren spricht. Dasselbe gilt für die
// Zurücknahme: Wer in Lektion 8 aufgehört hat, findet sie beim nächsten Start
// vor, statt sie erst durch einen Lektionswechsel auszulösen. Sie kommt seit
// 4T-0212 mit `zeigeLektion` in der nächsten Zeile.
//
// **Die Wiedergabe zeichnet sich erst hier**, seit 4T-0839: Sie fragt nach Übung und
// Aufgabe, und weiter oben stehen die noch nicht. In der Auslieferung fiel das nicht auf,
// denn ihr Bündel kennt keine Sperre vor der Vereinbarung; `npm run start` blieb leer.
zeigeWiedergabestand();
richteBlickAus(laufendeLektion);
zeigeLektion();
// Der Übergang wird beim Start mitgezeichnet, 4T-0121. Er ist von Anfang an
// sichtbar, beim ersten Start mit vier gesperrten Stufen; der Blick wird für
// ihn nicht ausgerichtet, denn jede Stufe sieht auf die Oberseite.
zeigeCfop();
// Und die Zeitnahme, 4T-0147. Sie steht beim Start auf «bereit» und zeigt eine
// Uhr auf null; ein leerer Bereich sähe aus, als fehle etwas.
zeigeZeitnahme();
// Der Verlauf ebenso, 4T-0153. Er steht beim ersten Start mit zwei leeren Messarten
// da und sagt das mit eigenem Wortlaut; ein Aufklapper, der erst nach dem
// ersten Versuch etwas enthielte, sähe vorher wie ein Fehler aus.
zeigeZeitverlauf();

// --------------------------------------- Zustandseingabe, aus 4T-0067

// Der Eingang für einen Würfel, den das Programm nicht selbst verwürfelt hat.
// Der Zustand lebt in `input/eingabe.js`, das Netz zeigt ihn und meldet die
// Drücke; hier wird beides zusammengesteckt.
//
// **Der Bereich ist kein zweiter Modus der Anzeige.** Er stellt die Ansicht auf
// das Netz, klappt den Lernpfad ein und sperrt die übrige Bedienung, so wie es
// 4T-0061 für den Lernpfad tut. Entschieden am 2026-08-18, siehe 2A-0012.

const eingabe = erzeugeEingabe();
const eingabeFlaeche = document.getElementById('eingabe-flaeche');
const knopfEingabeAus = document.getElementById('eingabe-abbrechen');
const farbwahlKnoten = document.getElementById('eingabe-farben');
const knopfUebernehmen = document.getElementById('eingabe-uebernehmen');
const befundZeile = document.getElementById('eingabe-befund');

/** Der letzte abgewiesene Befund der Übernahme, oder `null`. */
let eingabeBefund = null;

/** Die Farbe, die ein Druck auf ein Feldchen überträgt. */
let gewaehlteFarbe = FACES[0];

// **Es gibt keine Merkvariable für die vorige Ansicht**, und das ist Absicht.
// Die Einstellung wird während der Eingabe nicht verstellt, sondern in `wirke`
// überstimmt; damit stellt derselbe Aufruf sie hinterher wieder her, und es
// gibt keinen zweiten Zustand, der mit dem ersten auseinanderlaufen könnte.
// Ein Abbruch mitten in der Eingabe, auch durch Neuladen, hinterlässt nichts.

/**
 * Die sechs Farbschaltflächen, je Seite eine.
 *
 * **Aufgereiht nach der Augenzahl und nicht nach der Seitenordnung des Kerns.**
 * Die Stelle in der Reihe ist die Taste, die die Farbe wählt, und die Augen auf
 * dem Feldchen zeigen dieselbe Zahl. Befund des Product Owners vom 2026-08-18:
 * Nach `FACES` aufgereiht lieferte die Taste 2 Orange mit drei Augen.
 */
const farbknoepfe = NACH_AUGENZAHL.map((seite, stelle) => {
  const knopf = document.createElement('button');
  knopf.type = 'button';
  knopf.className = 'farbwahl';
  knopf.dataset.seite = seite;
  const taste = stelle + 1;

  // Die Fläche trägt `data-farbe` und bekommt damit dieselbe Farbe und dasselbe
  // Zeichen wie ein Feldchen am Würfel, ohne dass die Zuordnung hier ein
  // zweites Mal stünde. `--feldmass` ist das Maß, an dem sich die Zeichen der
  // Kennzeichnung bemessen.
  const flaeche = document.createElement('span');
  flaeche.className = 'farbwahl-feld';
  flaeche.dataset.farbe = seite;
  flaeche.style.backgroundColor = `var(--seite-${seite.toLowerCase()})`;

  const marke = document.createElement('span');
  marke.className = 'notation';
  marke.textContent = seite;

  // Die Taste steht am Knopf, wie am Tastenfeld seit 4T-0031 die
  // Tastenkombination an jeder Zugtaste steht. Damit ist die Reihe zugleich
  // die Übersicht der Belegung, und es gibt keine getrennte Legende, die von
  // ihr abweichen könnte.
  const kuerzel = document.createElement('span');
  kuerzel.className = 'farbwahl-kuerzel nur-tastatur';
  kuerzel.textContent = String(taste);

  const zahl = document.createElement('span');
  zahl.className = 'farbwahl-zahl';

  // Die Taste als Angabe und nicht im vorgelesenen Namen, seit 4T-0785: Am
  // Telefon gibt es sie nicht, und eine Vorlesehilfe sagt sie selbst an.
  knopf.setAttribute('aria-keyshortcuts', String(taste));
  knopf.append(flaeche, marke, kuerzel, zahl);
  knopf.addEventListener('click', () => waehleFarbe(seite));
  farbwahlKnoten.append(knopf);
  return { seite, taste, knopf, zahl };
});

/** Wählt die Farbe, die ein Druck überträgt. */
function waehleFarbe(seite) {
  gewaehlteFarbe = seite;
  zeigeEingabe();
}

/**
 * Zeigt den Eingabezustand: Netz, Zählung und gewählte Farbe.
 *
 * Läuft nach jeder Setzung. Das Netz bekommt die 54 Werte fertig übergeben und
 * rechnet nichts nach, genau wie bei einem Zug am Übungswürfel.
 */
function zeigeEingabe() {
  // Das Netz nur, solange die Eingabe läuft. Sonst gehört es dem Übungswürfel,
  // und ein Aufruf beim Aufbau überschriebe ihn mit einer leeren Eingabe.
  if (eingabeOffen) {
    netz.zeige(eingabe.felder());
    beschrifteFelder();
  }
  // **Der vorgelesene Name der Farbwahl steht hier und nicht einmal beim
  // Aufbau**, seit 4T-0212. Dort gesetzt blieb er nach dem Wechsel auf
  // Englisch deutsch, seit Release 1; diese Funktion läuft beim Sprachwechsel
  // ohnehin. Gefunden im Abnahmelauf vom 2026-11-20, B9.
  farbwahlKnoten.setAttribute('aria-label', text('eingabe.farbwahl'));
  // «Zurücknehmen» bleibt stehen und wird untätig, wie im Verlauf und wie jede
  // gesperrte Schaltfläche seit 4T-0063. Das Layout darf beim Bedienen nicht
  // springen.
  // Nicht auf das Feld, das eben geleert wurde: Der nächste Druck setzte es wieder.
  const gibFokusWeiter = merkeFokus(knopfEingabeZurueck);
  knopfEingabeZurueck.disabled = !eingabe.kannZurueck();
  if (eingabeOffen) {
    gibFokusWeiter(farbknoepfe.find(({ seite }) => seite === gewaehlteFarbe)?.knopf);
  }
  const anzahl = eingabe.zaehlung();
  for (const { seite, knopf, zahl } of farbknoepfe) {
    // «4/9» ist sprachneutral und braucht keinen Textbaustein. Der
    // vorgelesene Wortlaut braucht ihn sehr wohl, denn dort steht ein Satz.
    zahl.textContent = `${anzahl[seite]}/9`;
    knopf.setAttribute('aria-pressed', String(seite === gewaehlteFarbe));
    knopf.setAttribute(
      'aria-label',
      text('eingabe.farbstand', {
        farbe: farbname(seite),
        seite: text(`seite.${seite}`),
        ist: anzahl[seite],
        soll: 9,
      }),
    );
  }
  // «Übernehmen» bleibt stehen und wird untätig, solange nicht alle 54 Felder
  // belegt sind. Damit ist der Zeitpunkt der Prüfung entschieden: Die Zählung
  // läuft mit, die Lösbarkeitsprüfung läuft auf Druck.
  knopfUebernehmen.disabled = !eingabe.istVollstaendig();
  zeigeBefundstand();
}

/**
 * Zeigt den letzten Befund der Übernahme, oder verbirgt die Zeile.
 *
 * **Gehalten wird der Befund und nicht der fertige Satz**, wie bei der
 * Rückmeldung des Lernpfads seit 4T-0045. Ein fertiger Satz bliebe beim
 * Sprachwechsel in der alten Sprache stehen, und beim Palettenwechsel nennte
 * er die Farbe, die vorhin eingestellt war.
 */
function zeigeBefundstand() {
  befundZeile.hidden = eingabeBefund === null;
  // Nur bei einer Änderung, wie beim Hinweis der Zeitnahme: Sie wird angesagt.
  const satz = eingabeBefund === null ? '' : befundInWorten(eingabeBefund);
  if (befundZeile.textContent !== satz) befundZeile.textContent = satz;
  netz.hebeBefundHervor(eingabeBefund === null ? null : eingabeBefund.felder);
}

/**
 * Setzt den Befund und zieht die Anzeige nach. `null` nimmt ihn zurück.
 *
 * **Er erlischt mit jeder Änderung der Eingabe**, AK4 von 4T-0069. Ein
 * stehengebliebener Hinweis behauptet einen Zustand, den es nicht mehr gibt,
 * und die hervorgehobenen Feldchen zeigten auf eine Prüfung von vorhin.
 */
function zeigeBefund(neu) {
  eingabeBefund = neu;
  zeigeEingabe();
}

/**
 * Setzt einen Befund der Prüfung in einen Satz um.
 *
 * **Der Bezeichner ist der Grund selbst**, ohne Umsetzungstabelle; die
 * Begründung steht im Sprachbaum. Zwei der acht Fälle haben keinen eigenen
 * Satz und fallen auf `befund.auffang`, und derselbe Rückfall fängt jeden
 * Grund, den der Kern später hinzubekommt: `erzeugeTexte` liefert bei einem
 * fehlenden Baustein den Punktpfad zurück, und der gehört nicht in die
 * Oberfläche.
 */
function befundInWorten(befund) {
  // Die unbekannte Farbe teilt sich den Grund mit der ungleichen Verteilung
  // und ist an dieser Angabe zu unterscheiden. Sie ist über keine Bedienung
  // erreichbar, so wie eine Feldzahl ungleich 54.
  if (befund.grund === 'form' || befund.daten?.unbekannt !== undefined) {
    return text('befund.auffang');
  }
  const bezeichner = `befund.${befund.grund}`;
  const satz = text(bezeichner, werteZumBefund(befund));
  return satz === bezeichner ? text('befund.auffang') : satz;
}

/** Die Angaben, die ein Befund in seinen Satz einsetzt, oder `null`. */
function werteZumBefund(befund) {
  const daten = befund.daten ?? {};
  if (befund.grund === 'farbverteilung') {
    // **Genannt werden alle abweichenden Farben und nicht nur die, bei der die
    // Prüfung anhält.** Die häufigste Ursache ist die Verwechslung zweier
    // Farben, und dann steht die zweite gleich daneben; der Kern zählt sie
    // ohnehin alle. Entschieden am 2026-08-19.
    const liste = FACES.filter((seite) => daten.anzahl?.[seite] !== daten.soll)
      .map((seite) =>
        text('befund.teil.farbanzahl', { name: farbname(seite), ist: daten.anzahl[seite] }),
      )
      .join(', ');
    return { liste };
  }
  if (befund.grund === 'unbekannter-stein') {
    return { art: text(`befund.teil.${daten.art === 'kante' ? 'kante' : 'ecke'}`) };
  }
  return null;
}

/**
 * Der Name einer Farbe in der eingestellten Palette.
 *
 * Zwei der sechs heißen dort anders, und der Befund kann jede treffen. Die
 * zweite Wahrheit über die Zuordnung von Seite zu Farbe ist im Sprachbaum und
 * im Stilblatt kommentiert.
 */
function farbname(seite) {
  return text(`farbe.${einstellungen.wert('palette')}.${seite}`);
}

/**
 * Beschriftet die 54 Feldchen für die Bedienhilfen.
 *
 * **Der Name nennt die gesetzte Farbe**, seit 4T-0769, und läuft deshalb nach
 * jeder Setzung neu. Ohne sie hörte, wer mit den Pfeiltasten wandert, nur die
 * Stelle und nicht, was dort steht oder noch fehlt.
 *
 * **Und ob der Befund es nennt**, seit 4T-0798: Der Satz spricht von den
 * hervorgehobenen Feldern, und die Hervorhebung ist ein Ring fürs Auge.
 */
function beschrifteFelder() {
  const felder = eingabe.felder();
  const betroffen = new Set(eingabeBefund?.felder ?? []);
  for (let nummer = 0; nummer < 54; nummer++) {
    const seite = text(`seite.${FACES[Math.floor(nummer / 9)]}`);
    const innen = nummer % 9;
    const farbe = felder[nummer] === null ? text('eingabe.feldLeer') : farbname(felder[nummer]);
    const name = MITTEN.includes(nummer)
      ? text('eingabe.feldFest', { seite, farbe })
      : text('eingabe.feld', {
          farbe,
          seite,
          zeile: Math.floor(innen / 3) + 1,
          spalte: (innen % 3) + 1,
        });
    netz.beschrifte(nummer, betroffen.has(nummer) ? text('eingabe.feldBefund', { name }) : name);
  }
}

/** Beginnt eine Eingabe und räumt dafür die Bühne frei. */
function beginneEingabe() {
  eingabeOffen = true;
  hebeArbeitsstelleHervor();
  // **Eine noch rechnende kurze Lösung wird abgebrochen**, seit 4T-0212. Sie
  // lud sonst nach ihrem Ende eine Wiedergabe in die offene Eingabe, und die
  // beiden schließen einander aus. Gefunden von der unabhängigen Prüfung am
  // 2026-11-20; die Zeile meldet danach «abgebrochen», was der Wechsel auch ist.
  if (kurzAbbruch !== null) kurzAbbruch();
  // Derselbe Schalter wie für die Einstellung, nur überstimmt er jetzt. Die
  // Halter hier von Hand zu setzen wäre eine zweite Fassung derselben Regel.
  wirke('ansicht');

  eingabeFlaeche.hidden = false;
  buehneBereich.dataset.eingabe = '';
  // Der Lernpfad tritt zurück, wie beim Erzeugen einer Lösung: Wer einen
  // Zustand abtippt, lernt nicht.
  lektionsbereich.klappe(false);

  netz.setzeBedienbar(true, { feste: MITTEN, melde: setzeFeldchen });
  // Ohne Befund beginnen. Ein Satz aus einem früheren Anlauf gälte einer
  // Prüfung, die der Anwender längst vergessen hat.
  zeigeBefund(null);
  zeigeWiedergabestand();
  netz.fasseFokus();
  zeigeSchmal(netzHalter);
  // Am Laptop standen die Farben knapp unter dem Rand, 4T-0845. Am schmalen Fenster ist
  // der Bereich länger als das Fenster, und dort gilt die Zeile darüber. **Gefragt ist die
  // Höhe und nicht der Ort**: WebKit rollt erst nach dieser Stelle zum Netz.
  const breit = !window.matchMedia('(max-width: 59.99rem)').matches;
  const unten = eingabeFlaeche.getBoundingClientRect().bottom + window.scrollY;
  if (breit && unten > window.innerHeight) buehneBereich.scrollIntoView({ block: 'start' });
}

/**
 * Rollt auf schmalen Geräten an den Bereich, an dem es jetzt weitergeht, seit
 * 4T-0779. **Am breiten Fenster nicht**: Dort stehen Knopf und Wirkung
 * nebeneinander, und ein Sprung nähme dem Anwender den Überblick.
 *
 * Gefragt wird bei jedem Aufruf neu, denn ein Telefon lässt sich drehen. Die
 * Schwelle ist die des Stilblatts.
 */
function zeigeSchmal(bereich) {
  if (window.matchMedia?.('(max-width: 59.99rem)').matches) {
    bereich.scrollIntoView({ block: 'start' });
  }
}

/**
 * Beendet die Eingabe und stellt die Bühne zurück.
 *
 * `rolle: false` gibt den Fokus weiter, ohne zu ihm zu rollen; siehe `brichEingabeAb`.
 */
function beendeEingabe({ fokus = true, rolle = true } = {}) {
  eingabeOffen = false;
  hebeArbeitsstelleHervor();
  netz.setzeBedienbar(false);
  eingabeFlaeche.hidden = true;
  delete buehneBereich.dataset.eingabe;
  // Der Befund geht mit der Eingabe. Ohne diese Zeile bliebe die Hervorhebung
  // am Netz stehen, das gleich darauf den Übungswürfel zeigt, und leuchtete
  // dort auf Feldchen einer Prüfung, die diesen Würfel nie betroffen hat.
  zeigeBefund(null);

  // Die eingestellte Ansicht kehrt zurück, samt allem, was an ihr hängt. Sie
  // war nie verstellt, nur überstimmt.
  wirke('ansicht');

  // Das Netz zeigt wieder den Übungswürfel und nicht die Eingabe. Ohne das
  // bliebe eine halbfertige Eingabe stehen, während die Bedienung längst
  // wieder den Würfel meint.
  netz.zeige(verlauf.bild());
  zeigeWiedergabestand();
  // Ein Wechsel der Sprache während der Eingabe hat die Zeile geleert, 4T-0932.
  zeigeUebungsfolge();
  if (fokus) uebergib(knopfEingabe, { preventScroll: !rolle });
}

/**
 * «Eingabe abbrechen», und der Würfel bleibt im Bild, seit 4T-0878.
 *
 * Mit den Zugtasten kehrt am breiten Fenster Höhe zurück, und der Knopf, der den Fokus
 * bekommt, liegt am quer gehaltenen Tablet unter dem Rand. Der Fokus rollte ihn in die
 * Mitte und den Würfel hinaus. **Gerollt wird deshalb allein, wenn danach beide im Bild
 * stehen**, seit 4T-0880, oder zurück zum Würfel. Ohne Zeiger, also nach der Tastatur oder
 * einer Vorlesehilfe, gilt das nicht: Dort muss zu sehen sein, wo der Fokus steht, und
 * Firefox rollt von selbst nicht, solange ein Streifen des Knopfes zu sehen ist.
 *
 * **Am schmalen Fenster kann der Würfel oben haften und den Knopf verdecken**, seit 4T-0882.
 * Safari behält beim Schließen der Eingabe den Rollstand, statt mit dem Inhalt mitzugehen, und
 * hält einen verdeckten Knopf für sichtbar. Gemessen wird die haftende Ansicht: Ihr Halter
 * bleibt an seiner Stelle und rollt mit hinaus.
 */
function brichEingabeAb({ detail }) {
  const ohneZeiger = detail === 0;
  const schmal = window.matchMedia('(max-width: 59.99rem)').matches;
  beendeEingabe({ rolle: ohneZeiger && !schmal });
  const halter = netzHalter.hidden ? wuerfelHalter : netzHalter;
  if (schmal) {
    holeUnterDenWuerfel(knopfEingabe);
    return;
  }
  const knopf = knopfEingabe.getBoundingClientRect();
  if (ohneZeiger) {
    knopfEingabe.scrollIntoView({ block: 'nearest' });
    return;
  }
  const { top } = halter.getBoundingClientRect();
  const fehlt = Math.ceil(knopf.bottom - window.innerHeight);
  if (top < 0) window.scrollBy(0, Math.floor(top));
  else if (fehlt > 0 && fehlt <= top) window.scrollBy(0, fehlt);
}

/**
 * Schließt eine offene Eingabe, bevor eine andere Bedienung den Würfel setzt
 * oder eine Vorführung lädt, seit 4T-0541 nach der neunzehnten Prüfrunde.
 * Lernpfad, Übergang, Training, Kantenübung und Zeitnahme blieben bei offener
 * Eingabe bedienbar: Das Netz zeigte dann mitten in der Eingabe den
 * Übungswürfel, und eine Vorführung zeichnete ihre Züge in das Netz und lief
 * nach «Übernehmen» weiter. **Verloren geht nichts**, die Eingabe behält ihre
 * Feldchen; der Fokus bleibt, wo der Anwender geklickt hat.
 */
function schliesseOffeneEingabe() {
  if (eingabeOffen) beendeEingabe({ fokus: false });
}

/** Überträgt die gewählte Farbe auf ein Feldchen. */
function setzeFeldchen(nummer) {
  if (!eingabe.setze(nummer, gewaehlteFarbe)) return;
  zeigeBefund(null);
}

/**
 * Übernimmt die Eingabe auf den Übungswürfel, 4T-0070.
 *
 * **Der Schritt, für den das ganze Arbeitspaket da ist.** Erst hier wird aus
 * 54 eingegebenen Feldern ein Würfelzustand, an dem der Löser arbeiten kann.
 *
 * **Keine Rückfrage, anders als bei «Gelöster Würfel» und «Verwürfeln».** Jene
 * kosten einen Klick und können aus Versehen geschehen; 54 Feldchen zu
 * übertragen und dann zu übernehmen kann das nicht. Entschieden am 2026-08-19.
 *
 * **Die Eingabe bleibt erhalten**, bindend aus Abschnitt 3 der Architektur:
 * Der Übungswürfel lässt sich aus dem erfassten Zustand setzen, überschreibt
 * ihn aber nie. Wer nach der Übernahme einen Zug übt und die Eingabe wieder
 * öffnet, findet sie vor, wie er sie verlassen hat.
 */
function uebernimmEingabe() {
  const befund = setzeAusFeldern(eingabe.felder());
  if (!befund.ok) {
    // Die Eingabe bleibt offen und unverändert. Der Satz sagt, was nicht
    // stimmt, die hervorgehobenen Feldchen sagen, wo.
    zeigeBefund(befund);
    zeigeSchmal(netzHalter);
    return;
  }
  beendeEingabe();
  // Am breiten Fenster steht der eigene Würfel samt «Lösung erzeugen» im Bild, 4T-0861.
  const ansicht = netzHalter.hidden ? wuerfelHalter : netzHalter;
  const { top } = ansicht.getBoundingClientRect();
  // **Höchstens so weit, dass «Lösung erzeugen» im Bild bleibt**, seit 4T-0862: In einem
  // niedrigen Fenster passt nicht beides ganz, und dann steht der Würfel angeschnitten da.
  const platz = window.innerHeight - knopfLoesen.getBoundingClientRect().bottom;
  if (top < 0 && platz > 0) window.scrollBy(0, -Math.floor(Math.min(Math.ceil(-top), platz)));
  // Mit den Zugtasten rückt der Knopf wieder nach unten, seit 4T-0877 auch aus dem Bild.
  const breit = !window.matchMedia('(max-width: 59.99rem)').matches;
  if (breit && platz < 0) window.scrollBy(0, Math.ceil(-platz));
  // Am Telefon steht danach der Knopf im Bild, und der übernommene Würfel haftet darüber;
  // «Lösung erzeugen» folgt gleich darunter, 4T-0846.
  zeigeLoeser();
}

/** Rollt am schmalen Fenster zu Verwürfeln, Eingabe und Lösen, der Würfel haftet darüber. */
function zeigeLoeser() {
  if (!window.matchMedia('(max-width: 59.99rem)').matches) return;
  const reihe = knopfEingabe.closest('.datei-reihe');
  reihe.scrollIntoView({ block: 'center' });
  holeUnterDenWuerfel(reihe);
}

/**
 * Rollt am schmalen Fenster so weit, dass ein Element ganz zu sehen ist, in der Mitte oder,
 * wenn der haftende Würfel bis dorthin reicht, gleich unter ihm. **Die Mitte allein genügt
 * nicht**, seit 4T-0888: In einem breiten, niedrigen Fenster deckt er sie zur Hälfte zu.
 * Zweimal, denn erst durch das Rollen kann er zu haften beginnen.
 */
function holeUnterDenWuerfel(element) {
  for (let mal = 0; mal < 2; mal++) {
    meldeNachspielen();
    const halter = netzHalter.hidden ? wuerfelHalter : netzHalter;
    const haftet = 'haftet' in document.documentElement.dataset;
    const frei = haftet ? halter.firstElementChild.getBoundingClientRect().bottom : 0;
    const { top, bottom, height } = element.getBoundingClientRect();
    if (top >= frei && bottom <= window.innerHeight) return;
    const ziel = Math.max((window.innerHeight - height) / 2, frei + 8);
    window.scrollBy({ top: top - ziel, behavior: 'instant' });
  }
}

// Die beiden Wege im Kopf, 4T-0846. Nach der Tastatur geht der Fokus mit, sonst begänne sie
// wieder oben; nach dem Finger nicht, wie in `view/fokus.js`.
document.getElementById('weg-lernpfad').addEventListener('click', ({ detail }) => {
  lernpfadKlappe.open = true;
  // Auch die Lektion selbst: Eine Lösung und eine Eingabe klappen sie zu.
  lektionsbereich.klappe(true);
  if (detail === 0) uebergib(lernpfadKlappe.querySelector('summary'));
  lernpfadBereich.scrollIntoView({ block: 'start' });
});
document.getElementById('weg-loeser').addEventListener('click', ({ detail }) => {
  // Läuft eine Eingabe oder eine Zugfolge, sind die Knöpfe gesperrt, und weiter geht es
  // dort, wo sie läuft.
  if (eingabeOffen) {
    if (detail === 0) netz.fasseFokus();
    netzHalter.scrollIntoView({ block: 'start' });
  } else if (wiedergabeLaeuft()) {
    if (detail === 0) uebergib(knopfAbspielen);
    anstehendBereich.scrollIntoView({ block: 'start' });
  } else {
    if (detail === 0) uebergib(document.getElementById('verlauf-verwuerfeln'));
    zeigeLoeser();
  }
});

// --------------------------------- Verwerfen und Vorbelegen, aus 4T-0068

const knopfEingabeZurueck = document.getElementById('eingabe-zurueck');

/** Nimmt die letzte Setzung zurück. Für die Schaltfläche und für Strg+Z. */
function nimmSetzungZurueck() {
  if (eingabe.nimmZurueck()) zeigeBefund(null);
}

/**
 * Fragt vor einem Sprung zurück, wenn dabei etwas verloren geht.
 *
 * **Angekündigt wird ein Verlust und nicht ein Tastendruck.** Ist noch nichts
 * gesetzt, gibt es nichts zu verlieren, und eine Rückfrage darüber erzöge den
 * Anwender dazu, sie ungelesen wegzuklicken. Sinngemäß gelesenes AK4 von
 * S-0019; denselben Weg geht `setzeMitRueckfrage` beim Übungswürfel.
 *
 * Ein Sprung ist nicht umkehrbar, denn er verwirft die Rücknahme. Genau das
 * macht die Rückfrage nötig.
 */
function springeInEingabe(handlung, bezeichner) {
  const gesetzt = Object.values(eingabe.zaehlung()).reduce((a, b) => a + b, 0) > MITTEN.length;
  if (gesetzt && !stelleFrage(text(bezeichner))) return;
  handlung();
  zeigeBefund(null);
}

knopfEingabe.addEventListener('click', beginneEingabe);
knopfEingabeAus.addEventListener('click', brichEingabeAb);
knopfUebernehmen.addEventListener('click', uebernimmEingabe);
knopfEingabeZurueck.addEventListener('click', nimmSetzungZurueck);
document
  .getElementById('eingabe-leeren')
  .addEventListener('click', () =>
    springeInEingabe(() => eingabe.leere(), 'eingabe.leerenWirklich'),
  );
document
  .getElementById('eingabe-geloest')
  .addEventListener('click', () =>
    springeInEingabe(() => eingabe.belegeGeloest(), 'eingabe.geloestWirklich'),
  );

// Die Ziffern wählen die Farbe. Sie stehen hier und nicht im Netz, weil die
// Farbwahl der Verdrahtung gehört: Das Netz kennt keine gewählte Farbe, es
// meldet nur, wo gedrückt wurde.
document.addEventListener('keydown', (ereignis) => {
  if (!eingabeOffen) return;
  if (ereignis.ctrlKey || ereignis.metaKey || ereignis.altKey) return;
  if (ereignis.target?.matches?.('input, select, textarea, [contenteditable]')) return;
  const stelle = Number(ereignis.key);
  if (!Number.isInteger(stelle) || stelle < 1 || stelle > NACH_AUGENZAHL.length) return;
  ereignis.preventDefault();
  waehleFarbe(NACH_AUGENZAHL[stelle - 1]);
});

zeigeEingabe();

// ------------------------------------------------------------- Aufbau

for (const name of felder.keys()) {
  wirke(name);
  zeigeWert(name);
}
wendeTexteAn(document, text);
document.documentElement.lang = einstellungen.wert('sprache');

// Wird nichts gespeichert, steht es seit dem Setzen der Sprache oben schon im
// Kopf der Seite. Ein ergänzter Stand ist eine Auskunft ohne Folgen und steht
// bei «Sichern».
if (einstellungen.wurdeErgaenzt()) zeigeHinweis('ablage.ergaenzt');

// **Scheitert das Ablegen erst während der Sitzung, fragt das Programm**, seit
// 4T-0792: Wer gerade übt, sieht den Kopf der Seite nicht. Gefragt wird einmal,
// bis es wieder gelingt, und erst nach der laufenden Handlung, damit sie zu Ende
// gezeichnet ist. «Alle Einstellungen zurücksetzen» schreibt mehrfach und fragt
// trotzdem einmal, seit 4T-0795.
let speicherfrageSteht = false;

function frageNachSicherung() {
  // In einem verdeckten Fenster sähe die Frage niemand; sie wartet auf ihn.
  // Ist bis dahin wieder Platz, gibt es nichts mehr zu fragen.
  if (document.hidden) {
    const spaeter = () => legeNach().then(frageNachSicherung);
    document.addEventListener('visibilitychange', spaeter, { once: true });
    return;
  }
  speicherfrageSteht = false;
  const lage = speicherlage();
  // Hat der Abgleich beim Wechsel hierher schon gefragt, liegt hier nichts mehr.
  if (lage === null || !einstellungen.hatUngesichertes()) return;
  if (stelleFrage(`${text(lage)} ${text('ablage.jetztSichern')}`)) sichereAlsDatei();
}

einstellungen.aufSpeicherwechsel((fehlt) => {
  zeigeSpeicherlage();
  if (!fehlt || speicherfrageSteht) return;
  speicherfrageSteht = true;
  window.setTimeout(frageNachSicherung, 0);
});
