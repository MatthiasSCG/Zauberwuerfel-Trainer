// Die gute Kante bei Roux, für die zweite Stufe des Weges, 4T-0248.
//
// **Der Begriff**, Didaktik-Konzept 12.1: Eine Kante der letzten sechs ist gut,
// wenn U und halbe Drehungen der mittleren Scheibe allein sie an ihren Platz
// bringen können, und schlecht, wenn es dazu eine Vierteldrehung M braucht.
//
// **Das Erkennungsmerkmal, am Modell bestimmt und nicht übernommen.** Am
// 2026-11-21 über alle 184 320 Lagen, die M und U erreichen, gegen den Begriff
// gerechnet, ohne eine Abweichung bei einer der sechs Kanten:
//
// - **Oben links und oben rechts** ist eine Kante gut, wenn ihr weißes oder
//   gelbes Feld, die Farbe von oben oder unten, nach oben oder unten zeigt.
// - **In der mittleren Scheibe** ist sie gut, wenn dieses Feld zur selben Achse
//   zeigt wie die weiße und die gelbe Mitte: nach oben oder unten, solange die
//   Scheibe nicht um ein Viertel versetzt ist, sonst nach vorn oder hinten.
//
// **Die naheliegende Fassung mit einer einzigen Regel ist falsch, und das ist
// gemessen**: «zur Achse der Mitten» auch oben links und oben rechts verfehlte
// bei versetzter Scheibe jede zweite dieser beiden Kanten, 92 160 Mal. Sie
// liegen nicht in der mittleren Scheibe, und ein M kippt sie nicht.
//
// Dieses Modul läuft in jeder Umgebung: kein Browser, kein Node, keine globalen
// Namen. Die ESLint-Konfiguration erzwingt das.

import { EDGES, EDGE_FACELETS, FACES } from '../core/cube.js';
import { SOLVED_ORIENTATION, toOrientedFacelets } from '../core/moves.js';

/** Die Stücke der letzten sechs Kanten, nach ihren beiden Farben. */
const LAST_SIX = new Set(
  ['UR', 'UF', 'UL', 'UB', 'DF', 'DB'].map((name) => [...name].sort().join('')),
);

/** Die Fläche eines Feldes, als Index in `FACES`. */
const faceOf = (facelet) => Math.floor(facelet / 9);

/** Die Achse einer Fläche: 0 oben–unten, 1 rechts–links, 2 vorn–hinten. */
const axisOf = (face) => face % 3;

const UP_DOWN = new Set([FACES.indexOf('U'), FACES.indexOf('D')]);
const isUpDownColour = (colour) => UP_DOWN.has(FACES.indexOf(colour));

/**
 * Die Stellen, an denen eine schlechte Kante der letzten sechs liegt, als Namen
 * aus `EDGES` und so, wie der Anwender den Würfel hält.
 *
 * Ohne Wurf bei einer Lage, die nicht aus M und U entstanden ist: Gezählt wird
 * jedes Stück der letzten sechs, wo immer es liegt, und die Achse der Mitten
 * ist die, auf der die weiße und die gelbe Mitte stehen.
 */
export function badEdges(cube, orientation = SOLVED_ORIENTATION) {
  const facelets = toOrientedFacelets(cube, orientation);
  const centreAxis = axisOf(FACES.findIndex((_, face) => isUpDownColour(facelets[face * 9 + 4])));
  const bad = [];
  EDGE_FACELETS.forEach(([a, b], position) => {
    const piece = [facelets[a], facelets[b]].sort().join('');
    if (!LAST_SIX.has(piece)) return;
    const marked = isUpDownColour(facelets[a]) ? a : b;
    // In der mittleren Scheibe liegt eine Stelle, die weder rechts noch links
    // ein Feld hat.
    const inSlice = axisOf(faceOf(a)) !== 1 && axisOf(faceOf(b)) !== 1;
    const reference = inSlice ? centreAxis : axisOf(FACES.indexOf('U'));
    if (axisOf(faceOf(marked)) !== reference) bad.push(EDGES[position]);
  });
  return bad;
}
