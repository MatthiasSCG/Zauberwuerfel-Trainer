// Übungslagen der zweiten Stufe von Roux, der letzten sechs Kanten, 4T-0252.
//
// **Die Lage entsteht aus Zügen und nicht aus Streuung.** Sie gehört zu den
// Lagen, die M und U erreichen, und nur zu ihnen: Beide Blöcke und die Ecken
// oben stehen, offen sind die vier Kanten oben, die beiden unten vorn und unten
// hinten und die mittlere Scheibe mit ihren Mitten. Eine Lage aus einer festen
// Zahl zufälliger Züge M und U liegt damit von selbst in dieser Menge; eine
// gestreute müsste das erst beweisen.
//
// **Die mittlere Scheibe steht dabei in drei von vier Lagen nicht gerade**,
// und das ist gewollt: AK6 von S-0055 verlangt das Üben an Lagen mit versetzter
// Scheibe, denn am eigenen Würfel tritt sie ab der dritten Stufe ständig auf.
// Gezählt in der Gegenprüfung von 3E-0076 über 4000 Lagen: 996 gerade, 1999
// um ein Viertel versetzt, 1005 halb gedreht.
//
// **Die Haltung kommt mit.** Das Modell führt keine Mittelsteine und rechnet M
// als Drehung der beiden äußeren Schichten mit einer Ganzdrehung; was der
// Anwender sieht, ist Zustand und Haltung zusammen, `toOrientedFacelets`.
//
// Dieses Modul läuft in jeder Umgebung: kein Browser, kein Node, keine globalen
// Namen. Die ESLint-Konfiguration erzwingt das.

import { solvedCube } from '../core/cube.js';
import { parseMovesOrThrow } from '../core/notation.js';
import { SOLVED_ORIENTATION, applyExtendedMoves, isSolvedInAnyOrientation } from '../core/moves.js';
import { randomInt } from './scatter.js';

/** Die Züge, aus denen die Lage entsteht. */
const ZUEGE = ['M', "M'", 'M2', 'U', "U'", 'U2'].map((text) => parseMovesOrThrow(text));

/**
 * Wie viele Züge die Lage bekommt. **Jede der 184 320 Lagen liegt höchstens
 * zwanzig dieser Züge vom gelösten Würfel**, gemessen am 2026-11-21 in 4T-0252;
 * dreißig können also jede erreichen. Gleich verteilt sind die Lagen damit
 * nicht, und das behauptet hier niemand: Die Prüfung verlangt allein, dass jede
 * Lage der Mitten und jede Zahl schlechter Kanten vorkommt. Eine feste Zahl,
 * damit keine Schleife auf den Zufall wartet; dieselbe Haltung trägt
 * `stageSetup.js`.
 */
const ZUGZAHL = 30;

/** Ein fester Ausweg, falls die Züge zufällig zum gelösten Würfel zurückführen. */
const AUSWEG = parseMovesOrThrow("M U M'");

/**
 * Eine Übungslage der letzten sechs Kanten, als `{ cube, orientation }`.
 *
 * Die Zufallsquelle wird hereingereicht wie in `stageSetup.js`: Zu gleicher
 * Quelle entsteht dieselbe Lage, und ein Fehlschlag ist nachstellbar.
 */
export function createLastSixEdgesSetup({ random = Math.random } = {}) {
  let lage = { cube: solvedCube(), orientation: [...SOLVED_ORIENTATION] };
  for (let n = 0; n < ZUGZAHL; n++) {
    lage = applyExtendedMoves(lage.cube, ZUEGE[randomInt(random, ZUEGE.length)], lage.orientation);
  }
  // Eine gelöste Lage wäre keine Aufgabe. Sie ist selten, und der Ausweg führt
  // sicher aus ihr heraus, denn M U M' bewegt drei Kanten oben.
  if (isSolvedInAnyOrientation(lage.cube, lage.orientation)) {
    lage = applyExtendedMoves(lage.cube, AUSWEG, lage.orientation);
  }
  return lage;
}
