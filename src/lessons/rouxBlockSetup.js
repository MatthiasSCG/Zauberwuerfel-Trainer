// Übungslagen der dritten Stufe von Roux, des zweiten Blocks, 4T-0261.
//
// **Die Lage entsteht aus den Zügen der Stufe und nicht aus Streuung**, wie bei
// den letzten sechs Kanten in `rouxSetup.js`. S-0056 erlaubt R, r, M und U, und
// keiner davon bewegt einen Stein des linken Blocks: Der linke Block bleibt stehen, so
// wie der Anwender den Würfel sieht, und alles andere kommt durcheinander, der
// rechte Block, die obere Schicht und die mittlere Scheibe mit ihren Mitten.
// **Jede Lage ist damit mit den Zügen der Stufe lösbar**, denn sie entsteht aus
// ihnen.
//
// **Die Haltung kommt mit**, denn M und r drehen im Modell den ganzen Würfel
// mit; was der Anwender sieht, ist Zustand und Haltung zusammen.
//
// Dieses Modul läuft in jeder Umgebung: kein Browser, kein Node, keine globalen
// Namen. Die ESLint-Konfiguration erzwingt das.

import { solvedCube } from '../core/cube.js';
import { parseMovesOrThrow } from '../core/notation.js';
import { SOLVED_ORIENTATION, applyExtendedMoves } from '../core/moves.js';
import { twoBlocksInView } from '../core/goals.js';
import { randomInt } from './scatter.js';

/** Die Züge der Stufe nach S-0056, je in ihren drei Ausprägungen. */
const ZUEGE = ['R', "R'", 'R2', 'r', "r'", 'r2', 'M', "M'", 'M2', 'U', "U'", 'U2'].map((text) =>
  parseMovesOrThrow(text),
);

/**
 * Wie viele Züge die Lage bekommt. Eine feste Zahl, damit keine Schleife auf
 * den Zufall wartet, wie in `rouxSetup.js`; **über die Verteilung der Lagen
 * sagt sie nichts**, und die Prüfung verlangt allein, dass der rechte Block in
 * jeder Lage offen ist.
 */
const ZUGZAHL = 30;

/**
 * Ein fester Ausweg, falls die Züge zufällig zu zwei stehenden Blöcken
 * zurückführen. **Drei Züge und nicht einer**, seit 4T-0269: Bis dahin stand
 * hier R allein, und die Lage danach löste ein einziges R' wieder. R U R'
 * hebt ein Paar des rechten Blocks nach oben und lässt es dort; die Prüfung
 * rechnet nach, dass danach keine zwei Blöcke stehen.
 */
const AUSWEG = parseMovesOrThrow("R U R'");

/**
 * Eine Übungslage des zweiten Blocks, als `{ cube, orientation }`.
 *
 * Die Zufallsquelle wird hereingereicht: Zu gleicher Quelle entsteht dieselbe
 * Lage, und ein Fehlschlag ist nachstellbar.
 */
export function createSecondBlockSetup({ random = Math.random } = {}) {
  let lage = { cube: solvedCube(), orientation: [...SOLVED_ORIENTATION] };
  for (let n = 0; n < ZUGZAHL; n++) {
    lage = applyExtendedMoves(lage.cube, ZUEGE[randomInt(random, ZUEGE.length)], lage.orientation);
  }
  if (twoBlocksInView(lage.cube, lage.orientation)) {
    lage = applyExtendedMoves(lage.cube, AUSWEG, lage.orientation);
  }
  return lage;
}
