// Die Gegenüberstellung der Verfahren als Rechnung, 4T-0331, für S-0064.
//
// **Jede Angabe ist aus dem Bestand gerechnet**, nach Abschnitt 14 des
// Didaktik-Konzepts: Stufen, Art, Fallzahlen und die Folgen, die ein Verfahren
// mit einem anderen teilt, aus `stages.js`, `cases.js`, `catalog.js` und dem
// Löser des Anfängerverfahrens. Keine Zahl steht hier geschrieben, außer in den
// Prüfungen, die sie gegen das Konzept halten.
//
// **Keine Zeiten**: Sie kommen aus dem Zeitverlauf, und die Verdrahtung reicht
// sie der Darstellung. Der Lektionsbestand kennt keine Zeitnahme.
//
// Dieses Modul läuft in jeder Umgebung: kein Browser, kein Node, keine globalen
// Namen.

import { applyMoves, composeStates, solvedCube } from '../core/cube.js';
import { parseMovesOrThrow } from '../core/notation.js';
import { SEQUENCES } from '../solver/beginner.js';
import { CASES, EDITIONS } from './cases.js';
import { PATHS, casesOf, stagesOfPath } from './stages.js';

/** Die verglichenen Verfahren, in der Reihenfolge der Anzeige. */
export const COMPARED_METHODS = Object.freeze(['beginner', PATHS.CFOP, PATHS.ROUX, PATHS.ZZ]);

/**
 * Die Lektionen des Anfängerverfahrens, an denen gelöst wird, in der
 * Reihenfolge des Lösens. **Ohne die Einführung in Steine und Notation und
 * ohne das Lösen am Stück**, denn sie sind kein Schritt der Lösung.
 */
export const BEGINNER_STEPS = Object.freeze([
  'cross',
  'firstLayerCorners',
  'secondLayer',
  'topCross',
  'topEdges',
  'topCorners',
  'cornerTwist',
]);

/**
 * Die Stufen jedes Weges in der Reihenfolge des Lösens, 14.2. **Eine eigene
 * Angabe und keine Ableitung**: Die Stufen sind in der Reihenfolge des Lernens
 * nummeriert, und bei CFOP ist Stufe 1 die letzte Schicht. Die Prüfung hält
 * fest, dass jede Liste genau die Stufen ihres Weges enthält.
 */
export const SOLVE_ORDER = Object.freeze({
  [PATHS.CFOP]: Object.freeze([
    'plannedCross',
    'firstTwoLayers',
    'orientLastLayer',
    'permuteLastLayer',
  ]),
  [PATHS.ROUX]: Object.freeze([
    'rouxPlannedBlock',
    'rouxSecondBlock',
    'rouxTopCorners',
    'rouxLastSixEdges',
  ]),
  [PATHS.ZZ]: Object.freeze(['zzEdgesAndLine', 'zzBlocks', 'zzLastLayer']),
});

/** Alle Folgen eines Falls, Hauptfolge und Alternativen, als Zeichenfolgen. */
const folgenDes = (fall) =>
  [fall.sequence, ...(fall.alternatives ?? [])]
    .map((a) => (typeof a === 'string' ? a : a?.sequence))
    .filter((a) => typeof a === 'string');

/** Die Kennung eines Falls, wie `casesOf` sie führt. */
const kennungDes = (fall) => `${fall.view}/${fall.id}`;

/** Die Fälle eines Weges in einer Fassung, als Fallobjekte. */
function faelleDes(pfad, edition) {
  const kennungen = new Set(stagesOfPath(pfad).flatMap((s) => [...casesOf(s.key, edition)]));
  return CASES.filter((fall) => kennungen.has(kennungDes(fall)));
}

/** Die Folgen der Fälle von CFOP in beiden Fassungen. */
function folgenVonCfop() {
  const folgen = new Set();
  for (const edition of Object.values(EDITIONS)) {
    for (const fall of faelleDes(PATHS.CFOP, edition))
      folgenDes(fall).forEach((f) => folgen.add(f));
  }
  return folgen;
}

/**
 * Wie viele Fälle eine Folge haben, die in dieser Menge steht, 14.3: **dieselbe
 * Folge, nicht dieselbe Kennung**, denn bei Roux sagt die Kennung nichts darüber,
 * was der Anwender schon kann.
 */
const mitFolgeAus = (faelle, folgen) =>
  faelle.filter((fall) => folgenDes(fall).some((f) => folgen.has(f))).length;

/**
 * Die Gegenüberstellung: je Verfahren seine Schritte, die Zahl der Fälle je
 * Fassung und wie viele davon eine Folge teilen.
 *
 * Rückgabe je Verfahren `{ method, steps, cases, fromBeginner, fromCfop }`:
 * `steps` ist eine Liste `{ key, kind }`; `kind` ist beim Anfängerverfahren
 * `lesson`, sonst je Fassung `learned` oder `explained`. `cases` hat `reduced`
 * und `full`; `fromBeginner` und `fromCfop` zählen je Fassung die Fälle mit
 * einer Folge aus dem Anfängerverfahren beziehungsweise von CFOP, oder sind
 * `null`, wo der Vergleich nichts sagt.
 *
 * **Die Art hängt an der Fassung**: Die beiden Schichten auf einmal sind bei
 * CFOP geführt eine Denkweise und im vollen Umfang 24 Fälle. Gelernt heißt:
 * die Stufe trägt in dieser Fassung Fälle.
 */
export function compareMethods() {
  const anfaenger = new Set(Object.values(SEQUENCES));
  const cfop = folgenVonCfop();
  // **Sechs gelernte Zugfolgen, nicht sieben Einträge**, seit 4T-0441:
  // `firstLayerCorner` ist die umgeklappte Form von `cornerTwist`, so im Kopf
  // von `SEQUENCES` und in der Lektion «Der ganze Weg»; bis dahin stand hier 7.
  const zahl = Object.keys(SEQUENCES).filter((key) => key !== 'firstLayerCorner').length;
  const ergebnis = [
    {
      method: 'beginner',
      steps: BEGINNER_STEPS.map((key) => ({ key, kind: 'lesson' })),
      cases: { reduced: zahl, full: zahl },
      fromBeginner: null,
      fromCfop: null,
    },
  ];
  for (const pfad of [PATHS.CFOP, PATHS.ROUX, PATHS.ZZ]) {
    const zaehle = (folgen) =>
      Object.fromEntries(
        Object.values(EDITIONS).map((ed) => [ed, mitFolgeAus(faelleDes(pfad, ed), folgen)]),
      );
    ergebnis.push({
      method: pfad,
      steps: SOLVE_ORDER[pfad].map((key) => ({
        key,
        kind: Object.fromEntries(
          Object.values(EDITIONS).map((ed) => [
            ed,
            casesOf(key, ed).size > 0 ? 'learned' : 'explained',
          ]),
        ),
      })),
      cases: Object.fromEntries(
        Object.values(EDITIONS).map((ed) => [ed, faelleDes(pfad, ed).length]),
      ),
      fromBeginner: zaehle(anfaenger),
      fromCfop: pfad === PATHS.CFOP ? null : zaehle(cfop),
    });
  }
  return ergebnis;
}

// ------------------------- Die letzte Schicht bei ZZ in einem Blick, 13.6

const OBEN = [0, 1, 2, 3];

function anordnungen(liste) {
  if (liste.length <= 1) return [liste];
  return liste.flatMap((x, i) =>
    anordnungen([...liste.slice(0, i), ...liste.slice(i + 1)]).map((rest) => [x, ...rest]),
  );
}

function drehmuster() {
  const ergebnis = [];
  const lauf = (bisher) => {
    if (bisher.length === 4) {
      if (bisher.reduce((a, b) => a + b, 0) % 3 === 0) ergebnis.push(bisher);
      return;
    }
    for (let w = 0; w < 3; w++) lauf([...bisher, w]);
  };
  lauf([]);
  return ergebnis;
}

function paritaet(p) {
  let wechsel = 0;
  for (let i = 0; i < p.length; i++)
    for (let j = i + 1; j < p.length; j++) if (p[i] > p[j]) wechsel++;
  return wechsel % 2;
}

let einBlickZz = null;

/**
 * Die Fälle der letzten Schicht bei guten Kanten in einem Blick, 13.6: wie
 * viele es sind, wie viele davon allein das Setzen sind, und wie viele neu.
 *
 * **Mit der Zählweise von 12.6**: ein Fall ist die Menge der Lagen, die
 * dieselbe Folge löst, mit freier Drehung oben davor und danach. **Allein
 * Setzen** sind die Fälle, deren Ecken schon alle nach oben zeigen; sie trägt
 * der Bestand mit dem Setzen von CFOP. **Neu heißt hier nur: kein Fall des
 * Setzens**, bei ihnen sind zugleich Ecken zu drehen. Eine Folge im Bestand
 * kann trotzdem einen davon lösen; die Gegenprüfung von 3E-0086 hat 21 solche
 * gemessen, 4T-0336. Einmal gerechnet und dann gehalten, ein Bruchteil einer
 * Sekunde.
 */
export function oneLookLastLayerZz() {
  if (einBlickZz !== null) return einBlickZz;
  const U = applyMoves(solvedCube(), parseMovesOrThrow('U'));
  const drehungen = [solvedCube()];
  for (let i = 1; i < 4; i++) drehungen.push(composeStates(drehungen[i - 1], U));
  const merkmal = (l) => OBEN.map((s) => `${l.cp[s]}${l.co[s]}${l.ep[s]}${l.eo[s]}`).join('');
  const faelle = new Map();
  const p4 = anordnungen([0, 1, 2, 3]);
  for (const cp of p4) {
    for (const co of drehmuster()) {
      for (const ep of p4) {
        if (paritaet(ep) !== paritaet(cp)) continue;
        const lage = solvedCube();
        OBEN.forEach((s, i) => {
          lage.cp[s] = cp[i];
          lage.co[s] = co[i];
          lage.ep[s] = ep[i];
        });
        let kleinster = null;
        for (const a of drehungen) {
          for (const b of drehungen) {
            const text = merkmal(composeStates(composeStates(a, lage), b));
            if (kleinster === null || text < kleinster) kleinster = text;
          }
        }
        faelle.set(
          kleinster,
          co.every((d) => d === 0),
        );
      }
    }
  }
  const geloest = merkmal(solvedCube());
  faelle.delete(geloest);
  const total = faelle.size;
  const placingOnly = [...faelle.values()].filter(Boolean).length;
  einBlickZz = Object.freeze({ total, placingOnly, new: total - placingOnly });
  return einBlickZz;
}
