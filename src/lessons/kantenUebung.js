// Die Übung zum Erkennen schlechter Kanten, 4T-0308, für S-0069.
//
// **Eine Erkennungsübung und keine Lösungsübung.** Das Programm legt eine Lage
// auf, der Anwender benennt die schlechten Kanten, ohne einen Zug zu drehen,
// und das Urteil vergleicht die genannte Menge mit der gerechneten. Wie die
// Kanten in Ordnung kommen, lehrt der Lernpfad; hier wird allein erkannt.
//
// **Die Regeln sind die des Bestands und keine zweiten.** Bei Roux urteilt
// `badEdges` aus `rouxEdges.js`, bei ZZ `goodEdgesInView` aus `core/goals.js`;
// beide sind am Modell gegen den Begriff gerechnet und lesen den Würfel so, wie
// der Anwender ihn hält. Eine eigene Fassung hier liefe ihnen davon, und das
// Urteil der Übung widerspräche dann dem Text der Stufe.
//
// **Die Achse heißt nach dem Verfahren**, denn so wählt sie der Anwender: die
// mittlere Scheibe bei Roux, vorn und hinten bei ZZ.
//
// Dieses Modul läuft in jeder Umgebung: kein Browser, kein Node, keine globalen
// Namen.

import { EDGES, EDGE_FACELETS, FACES, applyMoves, solvedCube } from '../core/cube.js';
import { goodEdgesInView } from '../core/goals.js';
import { SOLVED_ORIENTATION, toOrientedFacelets } from '../core/moves.js';
import { scramble } from '../core/scramble.js';
import { badEdges } from './rouxEdges.js';
import { createLastSixEdgesSetup } from './rouxSetup.js';

/** Die beiden Achsen, nach dem Verfahren, das sie lehrt. */
export const EDGE_AXES = Object.freeze({ ROUX: 'roux', ZZ: 'zz' });

/**
 * Die Plätze, nach denen gefragt wird, je Achse, als Namen aus `EDGES`.
 *
 * **Bei Roux die sechs der letzten Kanten**, denn nur dort liegen sie in dieser
 * Stufe, und `badEdges` sieht nur sie an; die Kanten der Blöcke stehen und sind
 * keine Frage. **Bei ZZ alle zwölf**, AK4 von S-0069: Dort geschieht das
 * Erkennen am ganzen Würfel und vor dem ersten Zug.
 */
const PLAETZE = {
  [EDGE_AXES.ROUX]: ['UR', 'UF', 'UL', 'UB', 'DF', 'DB'],
  [EDGE_AXES.ZZ]: [...EDGES],
};

/** Die Zahl der Zufallszüge für eine Lage bei ZZ, wie eine Verwürfelung. */
const ZZ_ZUEGE = 25;

/**
 * Stellt eine Aufgabe zu einer Achse.
 *
 * Rückgabe `{ achse, cube, orientation, plaetze, schlecht }`, oder `null` bei
 * einer unbekannten Achse. `schlecht` ist die Menge der schlechten Kanten als
 * Liste von Platznamen in der Reihenfolge von `plaetze`.
 *
 * **Bei Roux mit der Haltung der Lage**: Die letzten sechs Kanten entstehen aus
 * M und U, die mittlere Scheibe kann versetzt stehen, und das ist AK4. Die
 * Haltung gehört zur Aufgabe, denn ohne sie läse der Würfel eine andere Lage
 * als die, die der Anwender sieht.
 */
export function createEdgeTask({ achse, random = Math.random } = {}) {
  if (achse === EDGE_AXES.ROUX) {
    const { cube, orientation } = createLastSixEdgesSetup({ random });
    const schlecht = new Set(badEdges(cube, orientation));
    const plaetze = PLAETZE[achse];
    return { achse, cube, orientation, plaetze, schlecht: plaetze.filter((p) => schlecht.has(p)) };
  }
  if (achse === EDGE_AXES.ZZ) {
    const cube = applyMoves(solvedCube(), scramble({ random, length: ZZ_ZUEGE }));
    const orientation = [...SOLVED_ORIENTATION];
    const gut = goodEdgesInView(cube, orientation);
    const schlecht = EDGES.filter((_, stelle) => !gut[stelle]);
    return { achse, cube, orientation, plaetze: PLAETZE[achse], schlecht };
  }
  return null;
}

/**
 * Die Regel, an der eine Kante an diesem Platz zu erkennen ist, als Bezeichner.
 *
 * **Zwei je Achse, wie die Stufentexte sie lehren**: bei Roux oben links und
 * rechts eine andere als in der mittleren Scheibe, gemessen in 4T-0248; bei ZZ
 * das Bezugsfeld oben oder unten bei den acht Kanten dort, vorn oder hinten bei
 * den vier der Mittelschicht, S-0062.
 */
export function ruleForPlace(achse, platz) {
  if (achse === EDGE_AXES.ROUX) return platz === 'UR' || platz === 'UL' ? 'seitlich' : 'scheibe';
  return platz.startsWith('U') || platz.startsWith('D') ? 'obenUnten' : 'mitte';
}

/** Die Seite eines Feldes im Bild, als Name aus `FACES`. */
const seiteDes = (feld) => FACES[Math.floor(feld / 9)];

/** Die Achse einer Seite, benannt nach ihrer ersten Seite: U, R oder F. */
const achseDer = (seite) =>
  ['U', 'D'].includes(seite) ? 'U' : ['F', 'B'].includes(seite) ? 'F' : 'R';

/**
 * Das Merkmal einer Kante in dieser Lage, 4T-0315, oder `null` für einen
 * Platz, nach dem die Aufgabe nicht fragt.
 *
 * **Gelesen wie das Urteil**: das Bild in der Haltung des Anwenders, wie es
 * `badEdges` und `goodEdgesInView` lesen. Seiten und Mitten heißen nach
 * `FACES`, so wie der Anwender sie vor sich hat.
 *
 * - **Bei ZZ** `{ felder }`: das Bezugsfeld mit der Seite, an der es liegt, und
 *   der Mitte, deren Farbe es zeigt. Zeigt es die Farbe der Mitte vorn oder
 *   hinten, entscheidet auch das andere Feld, und es steht als zweites dabei.
 * - **Bei Roux** `{ farbe, richtung, achse }`: das Feld in der Farbe der Ober-
 *   oder Unterseite, `farbe` ist `U` oder `D`, und wohin es zeigt. In der
 *   mittleren Scheibe dazu die Achse der Mitten in diesen Farben, `U` für oben
 *   und unten, `F` für vorn und hinten; oben links und rechts `null`.
 *
 * **Die Farben sind die des Modells und keine Palette**: `U` heißt die Farbe
 * der Oberseite des gelösten Würfels, gleich wie sie gezeichnet wird.
 */
export function edgeFeature(aufgabe, platz) {
  const stelle = EDGES.indexOf(platz);
  if (stelle < 0 || !aufgabe?.plaetze?.includes(platz) || !aufgabe.cube) return null;
  const bild = toOrientedFacelets(aufgabe.cube, aufgabe.orientation);
  const mitteMit = (farbe) => FACES.find((_, seite) => bild[seite * 9 + 4] === farbe);
  const [bezug, anderes] = EDGE_FACELETS[stelle];
  if (aufgabe.achse === EDGE_AXES.ZZ) {
    const feld = (f) => ({ ort: seiteDes(f), mitte: mitteMit(bild[f]) });
    const erstes = feld(bezug);
    const entscheidetAllein = !['F', 'B'].includes(erstes.mitte);
    return { felder: entscheidetAllein ? [erstes] : [erstes, feld(anderes)] };
  }
  const markiert = ['U', 'D'].includes(bild[bezug]) ? bezug : anderes;
  return {
    farbe: bild[markiert],
    richtung: seiteDes(markiert),
    achse: ruleForPlace(aufgabe.achse, platz) === 'scheibe' ? achseDer(mitteMit('U')) : null,
  };
}

/**
 * Das Urteil, das aus einem Merkmal nach der Regel des Stufentextes folgt:
 * `true` für schlecht. **Die Gegenrechnung zu `edgeFeature`**, 4T-0315: Sie
 * muss über alle Lagen dasselbe sagen wie `badEdges` und `goodEdgesInView`,
 * sonst sagte die Rückmeldung etwas anderes als das Urteil.
 */
export function badByFeature(achse, merkmal) {
  if (achse === EDGE_AXES.ZZ) {
    const [erstes, zweites] = merkmal.felder;
    if (['L', 'R'].includes(erstes.mitte)) return true;
    return ['F', 'B'].includes(erstes.mitte) && ['U', 'D'].includes(zweites.mitte);
  }
  // Oben links und rechts zählt die Achse oben–unten, in der Scheibe die der
  // Mitten in den Farben von Ober- und Unterseite.
  return achseDer(merkmal.richtung) !== (merkmal.achse ?? 'U');
}

/**
 * Urteilt über die genannten Kanten.
 *
 * `genannt` ist eine Liste von Platznamen. Rückgabe `{ richtig, verkannt,
 * faelschlich, merkmale }`, oder `null` zu einer Aufgabe, die keine ist.
 *
 * **Richtig heißt: genau die schlechten genannt**, keine mehr und keine
 * weniger. Wer eine schlechte übersieht, hat das Erkennen nicht gekonnt, und
 * wer eine gute als schlecht nennt, ebenso wenig; beides kostet am Würfel eine
 * Drehung, die nicht nötig war oder fehlt.
 *
 * **Die Merkmale nennen jede falsch eingestufte Kante mit ihrer Regel**, AK2
 * von S-0069: woran die verkannte zu erkennen gewesen wäre, und ebenso die
 * fälschlich genannte. Ein Name, der kein Platz dieser Aufgabe ist, zählt als
 * fälschlich genannt und trägt keine Regel; er kann nur aus einem Fehler der
 * Bedienung stammen.
 */
export function judgeEdgeTask(aufgabe, genannt) {
  if (aufgabe === null || typeof aufgabe !== 'object' || !Array.isArray(aufgabe.schlecht)) {
    return null;
  }
  const gesagt = new Set(Array.isArray(genannt) ? genannt : []);
  const schlecht = new Set(aufgabe.schlecht);
  const verkannt = aufgabe.schlecht.filter((platz) => !gesagt.has(platz));
  const faelschlich = [...gesagt].filter((platz) => !schlecht.has(platz));
  const merkmale = [
    ...verkannt.map((platz) => ({
      platz,
      schlecht: true,
      regel: ruleForPlace(aufgabe.achse, platz),
      lage: edgeFeature(aufgabe, platz),
    })),
    ...faelschlich
      .filter((platz) => aufgabe.plaetze.includes(platz))
      .map((platz) => ({
        platz,
        schlecht: false,
        regel: ruleForPlace(aufgabe.achse, platz),
        lage: edgeFeature(aufgabe, platz),
      })),
  ];
  return {
    richtig: verkannt.length === 0 && faelschlich.length === 0,
    verkannt,
    faelschlich,
    merkmale,
  };
}
