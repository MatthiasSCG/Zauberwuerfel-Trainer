// Übungslagen der dritten Stufe von ZZ, der beiden Blöcke, 4T-0283.
//
// **Die Lage entsteht aus den Zügen der Stufe und nicht aus Streuung**, wie
// beim zweiten Block von Roux in `rouxBlockSetup.js`. S-0063 erlaubt R, L und
// U. Keiner davon kippt eine Kante, und keiner bewegt die Kanten unten vorn und
// unten hinten: **Gute Kanten und Linie bleiben stehen**, alles andere kommt
// durcheinander. **Jede Lage ist damit mit R, L und U lösbar**, denn sie
// entsteht aus ihnen.
//
// **Ohne Haltung**: R, L und U sind Drehungen der Seiten und ändern im Modell
// den Bezugsrahmen nicht.
//
// Dieses Modul läuft in jeder Umgebung: kein Browser, kein Node, keine globalen
// Namen. Die ESLint-Konfiguration erzwingt das.

import { applyMoves, solvedCube } from '../core/cube.js';
import { parseMovesOrThrow } from '../core/notation.js';
import { SOLVED_ORIENTATION } from '../core/moves.js';
import { twoLayersAndEdgesGoodInView } from '../core/goals.js';
import { randomInt } from './scatter.js';

/** Die Züge der Stufe nach S-0063, je in ihren drei Ausprägungen. */
export const ZZ_BLOCK_MOVES = ['R', "R'", 'R2', 'L', "L'", 'L2', 'U', "U'", 'U2'];

const ZUEGE = ZZ_BLOCK_MOVES.map((text) => parseMovesOrThrow(text));

/**
 * Wie viele Züge die Lage bekommt. Eine feste Zahl, damit keine Schleife auf
 * den Zufall wartet; **über die Verteilung der Lagen sagt sie nichts**, und die
 * Prüfung verlangt allein, dass die ersten beiden Schichten in jeder Lage offen
 * sind.
 */
const ZUGZAHL = 30;

/**
 * Ein fester Ausweg, falls die Züge zufällig zu stehenden Schichten
 * zurückführen. R U R' hebt das Paar vorn rechts nach oben und lässt es dort,
 * wie beim zweiten Block von Roux; die Prüfung rechnet nach, dass danach die
 * Schichten offen sind.
 */
const AUSWEG = parseMovesOrThrow("R U R'");

/**
 * Eine Übungslage der beiden Blöcke, als `{ cube, orientation }`.
 *
 * Die Zufallsquelle wird hereingereicht: Zu gleicher Quelle entsteht dieselbe
 * Lage, und ein Fehlschlag ist nachstellbar.
 */
export function createZzBlocksSetup({ random = Math.random } = {}) {
  let cube = solvedCube();
  for (let n = 0; n < ZUGZAHL; n++) cube = applyMoves(cube, ZUEGE[randomInt(random, ZUEGE.length)]);
  if (twoLayersAndEdgesGoodInView(cube)) cube = applyMoves(cube, AUSWEG);
  return { cube, orientation: [...SOLVED_ORIENTATION] };
}
