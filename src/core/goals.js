// Die sieben Zwischenziele des Anfängerverfahrens als Prädikate.
//
// Sie beantworten die meistgestellte Frage des ganzen Programms: «steht das
// Kreuz?», «stehen zwei Schichten?». Der Lernpfad gibt daran die nächste
// Lektion frei, und der Löser prüft daran seine eigenen Schritte.
//
// **Warum sie im Kern stehen und nicht im Löser.** Sie beschreiben Zustände
// des Würfels und nicht Schritte eines Verfahrens. Nach dem Modulschnitt der
// Architektur hängt `lessons` von `core` ab und kennt den `solver` nicht; eine
// dritte, eigene Formulierung im Lernpfad wäre dessen wahrscheinlichste
// Fehlerquelle, weil ein Prädikat, das minimal anders rechnet als der Löser,
// eine Lektion freigibt, deren Ziel nicht steht, und sich dabei nicht meldet.
//
// **Jedes Prädikat schließt das vorige ein.** Das ist Bauart und nicht Befund:
// Prädikat n prüft seine eigene Bedingung und ruft Prädikat n-1 auf. Ohne diese
// Staffelung wäre «das Kreuz der letzten Farbe ist sichtbar» eine Aussage über
// vier Kanten und träfe auf zahllose Würfel zu, bei denen keine einzige Schicht
// steht. Der Lernpfad gäbe dann eine Lektion frei, obwohl der Anwender beim
// Üben seine erste Schicht zerlegt hat. Auf der Staffelung beruht überdies die
// lineare Freigabe des Pfades.
//
// **Sie gelten für den liegenden Würfel**, erste Schicht unten, letzte oben.
// Das ist die Haltung des gesamten Lernpfads und in 2A-0007 entschieden.
//
// Dieses Modul läuft in jeder Umgebung: kein Browser, kein Node, keine
// globalen Namen. Die ESLint-Konfiguration erzwingt das.

import { CORNERS, CORNER_FACELETS, EDGES, EDGE_FACELETS, FACES } from './cube.js';
import { SOLVED_ORIENTATION, toOrientedFacelets } from './moves.js';

// Stellen, auf die sich die Ziele beziehen. Aus den Namen gelesen und nicht
// als Zahl geschrieben, damit eine Änderung der Reihenfolge in `cube.js` hier
// nicht stillschweigend etwas anderes bedeutet.
const corner = (name) => CORNERS.indexOf(name);
const edge = (name) => EDGES.indexOf(name);
const UPPER_CORNERS = ['URF', 'UFL', 'ULB', 'UBR'].map(corner);
const LOWER_CORNERS = ['DFR', 'DLF', 'DBL', 'DRB'].map(corner);
const UPPER_EDGES = ['UR', 'UF', 'UL', 'UB'].map(edge);
const LOWER_EDGES = ['DR', 'DF', 'DL', 'DB'].map(edge);
const MIDDLE_SLOTS = ['FR', 'FL', 'BL', 'BR'].map(edge);

/** Liegt jede dieser Kanten an ihrer Stelle und richtig herum? */
const edgesHome = (state, positions) =>
  positions.every((index) => state.ep[index] === index && state.eo[index] === 0);

/** Liegt jede dieser Ecken an ihrer Stelle und ungedreht? */
const cornersHome = (state, positions) =>
  positions.every((index) => state.cp[index] === index && state.co[index] === 0);

/** Zwischenziel 1, Lektion 2: das Kreuz der unteren Schicht steht. */
export function bottomCross(state) {
  return edgesHome(state, LOWER_EDGES);
}

/** Zwischenziel 2, Lektion 3: die erste Schicht ist vollständig. */
export function firstLayer(state) {
  return bottomCross(state) && cornersHome(state, LOWER_CORNERS);
}

/** Zwischenziel 3, Lektion 4: zwei Schichten sind vollständig. */
export function twoLayers(state) {
  return firstLayer(state) && edgesHome(state, MIDDLE_SLOTS);
}

/**
 * Zwischenziel 4, Lektion 5: das Kreuz der letzten Farbe ist sichtbar.
 *
 * Gefragt ist allein die Kippung der vier Kanten oben, nicht ihre Stelle. Wo
 * eine Kante liegt, entscheidet erst das nächste Ziel; hier zeigt sie nur ihre
 * Farbe nach oben.
 */
export function topCrossVisible(state) {
  return twoLayers(state) && UPPER_EDGES.every((index) => state.eo[index] === 0);
}

/** Zwischenziel 5, Lektion 6: alle vier Kanten oben passen zu ihren Seitenmitten. */
export function topEdgesMatched(state) {
  return topCrossVisible(state) && edgesHome(state, UPPER_EDGES);
}

/**
 * Zwischenziel 6, Lektion 7: jede Ecke oben steht an ihrer Stelle.
 *
 * Ihre Drehung bleibt hier offen, und genau darauf beruht die Trennung von
 * Setzen und Drehen, die den Übergang zu den schnellen Methoden trägt.
 */
export function topCornersPlaced(state) {
  return topEdgesMatched(state) && UPPER_CORNERS.every((index) => state.cp[index] === index);
}

/**
 * Zwischenziel 7, Lektion 8: der Würfel ist gelöst.
 *
 * Bewusst als letzte Stufe der Kette formuliert und nicht über `isSolved`.
 * Beide Wege sind gleichwertig, und dass sie es sind, ist die schärfste
 * Prüfung der ganzen Kette: Fehlte in einer Stufe eine Stelle, dann wäre
 * dieses Prädikat auf einem ungelösten Würfel wahr. Die Prüfstrecke rechnet
 * die Gleichwertigkeit über den vollständigen Störungsraum nach.
 */
export function cubeSolved(state) {
  return topCornersPlaced(state) && UPPER_CORNERS.every((index) => state.co[index] === 0);
}

/**
 * Die sieben Ziele in ihrer Reihenfolge.
 *
 * Der Bezeichner ist der Name des Zustands und kein Satz. Die Worte für den
 * Anwender stehen in `i18n`, die Zuordnung zu den Lektionen im Lernpfad; der
 * Kern kennt weder das eine noch das andere.
 */
export const GOALS = [
  { key: 'bottomCross', holds: bottomCross },
  { key: 'firstLayer', holds: firstLayer },
  { key: 'twoLayers', holds: twoLayers },
  { key: 'topCrossVisible', holds: topCrossVisible },
  { key: 'topEdgesMatched', holds: topEdgesMatched },
  { key: 'topCornersPlaced', holds: topCornersPlaced },
  { key: 'cubeSolved', holds: cubeSolved },
];

// ---------------------------------------------------------------------------
// Ein Ziel außerhalb der Kette
// ---------------------------------------------------------------------------

/**
 * Die letzte Schicht ist orientiert, aber noch nicht gesetzt.
 *
 * Das Ziel der ersten Stufe des Verfahrens CFOP: Oben zeigt eine einzige Farbe,
 * die Steine stehen aber noch nicht an ihrem Platz. Es schließt das vierte Ziel
 * ein und wird vom siebten eingeschlossen, ohne zwischen ihnen zu liegen.
 *
 * **Es steht mit Absicht nicht in `GOALS`, und das ist gemessen.** Die Liste ist
 * keine Sammlung von Zustandsaussagen, sondern die Gliederung des
 * Anfängerverfahrens: `solver/beginner.js` vergleicht ihre Länge mit der Zahl
 * seiner Schritte und wirft bei Ungleichheit, und er greift über den Index auf
 * ihre Einträge. Ein achter Eintrag am Ende ließ am 2026-08-26 sieben
 * Prüfdateien schon beim Laden abreißen, 187 Aussagen liefen gar nicht mehr; an
 * fünfter Stelle eingeschoben fielen 57 Prüfungen. Einzelheiten in 4T-0116.
 *
 * **Es ist die erste Verzweigung der Kette und keine Fortsetzung.** Zwischen dem
 * vierten und dem fünften Ziel ist kein Platz für es: Eine Lage kann dieses Ziel
 * halten, ohne dass die Kanten oben an ihrem Platz liegen, und eine andere kann
 * die Kanten oben an ihrem Platz haben und dieses Ziel verfehlen. Genau daran
 * hängt die Trennung von Orientieren und Setzen, die den Übergang zu den
 * schnellen Methoden trägt.
 */
export function topLayerOriented(state) {
  return topCrossVisible(state) && UPPER_CORNERS.every((index) => state.co[index] === 0);
}

// ------------------------------------------------ Die Ziele von Roux, 4T-0241

/** Die Kanten, die zu den beiden Blöcken von Roux gehören. */
const BLOCK_EDGES = ['DR', 'DL', 'FR', 'FL', 'BL', 'BR'].map(edge);

/**
 * Beide Blöcke von Roux stehen: unten links und unten rechts je eine Schicht
 * aus einer Kante unten, zwei Ecken unten und den beiden Kanten der mittleren
 * Schicht darüber.
 *
 * **Weniger als zwei Schichten, und genau um zwei Kanten.** Unten vorn und
 * unten hinten gehören zur mittleren Scheibe und liegen bei Roux bis zur
 * letzten Stufe frei. Die Würfellage ist dabei fest, wie bei jedem Ziel hier;
 * ein Block, den die mittlere Scheibe um die Achse links–rechts mitgenommen
 * hätte, ist im Modell kein stehender Block.
 */
export function twoBlocks(state) {
  return cornersHome(state, LOWER_CORNERS) && edgesHome(state, BLOCK_EDGES);
}

/**
 * Das Ziel der ersten Stufe von Roux: beide Blöcke stehen, und die vier Ecken
 * oben sind gelöst bis auf eine Drehung der oberen Ebene.
 *
 * **Bis auf eine Drehung**, denn nach der Folge der Ecken richtet der Anwender
 * die obere Ebene noch aus, und S-0054 verlangt das Urteil vor diesem Griff.
 * Die Kanten oben und die mittlere Scheibe sieht es nicht an; sie liegen bei
 * Roux an dieser Stelle beliebig.
 */
export function twoBlocksAndTopCorners(state) {
  if (!twoBlocks(state) || !UPPER_CORNERS.every((index) => state.co[index] === 0)) return false;
  const oben = UPPER_CORNERS.map((index) => state.cp[index]);
  // Gelöst bis auf eine Drehung heißt: Die vier Steine stehen in der Reihenfolge
  // des Rings, nur um dieselbe Zahl von Plätzen verschoben.
  return [0, 1, 2, 3].some((verschiebung) =>
    oben.every((stein, i) => stein === UPPER_CORNERS[(i + verschiebung) % 4]),
  );
}

// ------------------------------------------------ Die Blöcke am Bild, 4T-0256

/** Die Steine der beiden Blöcke von Roux und die Fläche, an der jeder steht. */
const BLOCK_PIECES = [
  { side: FACES.indexOf('L'), corners: ['DLF', 'DBL'], edges: ['DL', 'FL', 'BL'] },
  { side: FACES.indexOf('R'), corners: ['DFR', 'DRB'], edges: ['DR', 'FR', 'BR'] },
];

/**
 * Die Felder je Block, nach der Fläche geordnet, auf der sie liegen.
 *
 * **Aus den Feldtabellen des Kerns gelesen** und nicht als Nummern
 * hingeschrieben: Eine zweite Liste von Feldnummern liefe der ersten beim
 * ersten Vertauschen still davon.
 */
const BLOCK_FIELDS = BLOCK_PIECES.map(({ side, corners, edges }) => {
  const felder = [
    ...corners.flatMap((name) => CORNER_FACELETS[corner(name)]),
    ...edges.flatMap((name) => EDGE_FACELETS[edge(name)]),
  ];
  const jeFlaeche = new Map();
  for (const feld of felder) {
    const flaeche = Math.floor(feld / 9);
    jeFlaeche.set(flaeche, [...(jeFlaeche.get(flaeche) ?? []), feld]);
  }
  return { side, jeFlaeche };
});

/**
 * Stehen beide Blöcke von Roux, so wie der Anwender den Würfel sieht?
 *
 * **Gefragt wird das Bild und nicht der Zustand**, seit 4T-0256 für die
 * Stufen von Roux, die M verlangen. Nach M rechnet das Modell die beiden
 * äußeren Schichten mit einer Ganzdrehung, und `twoBlocks` sähe dann keinen
 * Block mehr, obwohl am Würfel beide stehen. Didaktik-Konzept 12.3 lässt das
 * Bild als eine der beiden Formen zu.
 *
 * **Ein Block steht**, wenn seine Felder an der Seite die Farbe der Mitte
 * dort zeigen und seine Felder unten, vorn und hinten je eine einzige Farbe.
 * **Beide stehen**, wenn sie dabei unten, vorn und hinten dieselben drei
 * Farben zeigen, also in derselben der vier Lagen um die Achse links–rechts.
 * Die Mitte unten zählt dabei nicht, denn sie gehört zur mittleren Scheibe und
 * darf versetzt sein.
 *
 * **Warum gleichfarbige Flächen genügen**: Jeder Stein trägt seine Farben in
 * fester Reihenfolge. Zeigt die Ecke vorn links unten links die Farbe links,
 * unten eine Farbe X und vorn eine Farbe Y, kann es nur der eine Stein mit
 * diesen drei Farben sein, richtig gedreht; dasselbe für jede Kante. Die
 * Prüfstrecke rechnet das gegen das Modell nach.
 */
export function twoBlocksInView(cube, orientation = SOLVED_ORIENTATION) {
  const bild = toOrientedFacelets(cube, orientation);
  const gemeinsam = new Map();
  for (const { side, jeFlaeche } of BLOCK_FIELDS) {
    for (const [flaeche, felder] of jeFlaeche) {
      const soll =
        flaeche === side ? bild[flaeche * 9 + 4] : (gemeinsam.get(flaeche) ?? bild[felder[0]]);
      if (!felder.every((feld) => bild[feld] === soll)) return false;
      if (flaeche !== side) gemeinsam.set(flaeche, soll);
    }
  }
  return true;
}

/**
 * Steht der linke Block von Roux, so wie der Anwender den Würfel sieht?
 *
 * **Das Ziel der vierten Stufe**, seit 4T-0265, AK6 von S-0057. Dieselbe
 * Regel wie bei `twoBlocksInView`, für den einen Block allein: Seine Felder
 * links zeigen die Farbe der Mitte dort, unten, vorn und hinten je eine einzige
 * Farbe. Die Farbe unten ist frei; was rechts und oben liegt, spielt keine
 * Rolle.
 */
export function leftBlockInView(cube, orientation = SOLVED_ORIENTATION) {
  const bild = toOrientedFacelets(cube, orientation);
  const [{ side, jeFlaeche }] = BLOCK_FIELDS;
  for (const [flaeche, felder] of jeFlaeche) {
    const soll = flaeche === side ? bild[flaeche * 9 + 4] : bild[felder[0]];
    if (!felder.every((feld) => bild[feld] === soll)) return false;
  }
  return true;
}

// ------------------------------------- Gute Kanten und Linie am Bild, 4T-0275

/**
 * Welche Kanten sind gut, so wie der Anwender den Würfel hält?
 *
 * **Gut ist eine Kante bei ZZ, wenn sie ohne Vierteldrehung vorn oder hinten an
 * ihren Platz kommt**, S-0062. Geliefert wird je Platz in der Reihenfolge von
 * `EDGES`, ob die Kante dort gut ist.
 *
 * **Die Regel ist die, die die Stufe lehrt**, und sie liest allein das Bild:
 * Jede Kante hat ein Bezugsfeld, oben oder unten bei den Kanten der oberen und
 * unteren Schicht, vorn oder hinten bei denen der Mittelschicht; das ist das
 * erste Feld in `EDGE_FACELETS`. Schlecht ist die Kante, wenn ihr Bezugsfeld die
 * Farbe der Mitte links oder rechts zeigt, oder die Farbe der Mitte vorn oder
 * hinten, während ihr anderes Feld die Farbe der Mitte oben oder unten zeigt.
 *
 * **Warum das Bild und nicht `eo`**: Das Modell führt die Orientierung bezogen
 * auf seine eigene Achse vorn–hinten. Nach einer Ganzdrehung oder einem M dreht
 * es den Bezugsrahmen und nicht die Steine, und seine Achse ist dann nicht mehr
 * die, die der Anwender vor sich hat. Die Prüfstrecke rechnet die Regel gegen
 * eine Bestimmung nach, die sie nicht kennt: das Bild nach seinen Mitten in einen
 * Zustand zurückgelesen und dessen `eo` gefragt.
 */
export function goodEdgesInView(cube, orientation = SOLVED_ORIENTATION) {
  const bild = toOrientedFacelets(cube, orientation);
  const mitte = (name) => bild[FACES.indexOf(name) * 9 + 4];
  const obenUnten = new Set([mitte('U'), mitte('D')]);
  const vornHinten = new Set([mitte('F'), mitte('B')]);
  const linksRechts = new Set([mitte('L'), mitte('R')]);
  return EDGE_FACELETS.map(([bezug, anderes]) => {
    const farbe = bild[bezug];
    if (linksRechts.has(farbe)) return false;
    return !(vornHinten.has(farbe) && obenUnten.has(bild[anderes]));
  });
}

/** Sind alle zwölf Kanten gut, so wie der Anwender den Würfel hält? */
export function allEdgesGoodInView(cube, orientation = SOLVED_ORIENTATION) {
  return goodEdgesInView(cube, orientation).every(Boolean);
}

/** Die beiden Kanten der Linie: unten vorn und unten hinten. */
const LINE_EDGES = ['DF', 'DB'].map(edge);

/**
 * Sind alle Kanten gut und liegt die Linie, so wie der Anwender den Würfel hält?
 *
 * **Das Ziel der zweiten Stufe von ZZ**, S-0062 AK6. Die Linie liegt, wenn die
 * Kanten unten vorn und unten hinten mit beiden Feldern die Farben der Mitten
 * zeigen, an denen sie liegen. Die übrigen Steine spielen keine Rolle.
 */
export function edgesGoodAndLineInView(cube, orientation = SOLVED_ORIENTATION) {
  const bild = toOrientedFacelets(cube, orientation);
  const liegt = LINE_EDGES.every((stelle) =>
    EDGE_FACELETS[stelle].every((feld) => bild[feld] === bild[Math.floor(feld / 9) * 9 + 4]),
  );
  return liegt && allEdgesGoodInView(cube, orientation);
}

// ------------------------- Erste Schichten und gute Kanten am Bild, 4T-0282

/** Die Seiten, deren untere zwei Reihen zu den ersten beiden Schichten gehören. */
const SEITEN_DER_SCHICHTEN = ['R', 'F', 'L', 'B'].map((name) => FACES.indexOf(name));
const UNTEN = FACES.indexOf('D');

/**
 * Stehen die ersten beiden Schichten und sind alle Kanten gut, so wie der
 * Anwender den Würfel hält?
 *
 * **Das Ziel der dritten Stufe von ZZ**, S-0063 AK6. Die ersten beiden
 * Schichten stehen im Bild, wenn die Seite unten neunmal die Farbe ihrer Mitte
 * zeigt und jede der vier Seiten ringsum in ihren beiden unteren Reihen
 * ebenso; die Felder 3 bis 8 einer Seite sind diese Reihen, wie die Tabellen
 * in `cube.js` sie zählen. **Warum am Bild**: aus demselben Grund wie
 * `goodEdgesInView`; die Prüfstrecke rechnet es gegen das nach den Mitten
 * zurückgelesene Bild nach.
 */
export function twoLayersAndEdgesGoodInView(cube, orientation = SOLVED_ORIENTATION) {
  const bild = toOrientedFacelets(cube, orientation);
  const mitte = (flaeche) => bild[flaeche * 9 + 4];
  const untenSteht = bild.slice(UNTEN * 9, UNTEN * 9 + 9).every((farbe) => farbe === mitte(UNTEN));
  if (!untenSteht) return false;
  const ringsumSteht = SEITEN_DER_SCHICHTEN.every((flaeche) =>
    bild.slice(flaeche * 9 + 3, flaeche * 9 + 9).every((farbe) => farbe === mitte(flaeche)),
  );
  return ringsumSteht && allEdgesGoodInView(cube, orientation);
}
