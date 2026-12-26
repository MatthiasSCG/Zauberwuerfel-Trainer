// Die Entscheidungshilfe als Rechnung, 4T-0338, für S-0065.
//
// **Nach Abschnitt 15 des Didaktik-Konzepts**: Die Hilfe fragt nach dem
// Anwender und schließt aus seinen Antworten und den Angaben der
// Gegenüberstellung, sonst aus nichts. Jede passende Menge ist aus
// `compareMethods` und den Stufen der Wege gerechnet; kein Weg steht hier mit
// Namen in einer Regel, außer CFOP in der Frage, die nach CFOP fragt.
//
// **Keine Rangfolge**, AK1 von S-0065: Gezählt wird je Weg, wie viele Antworten
// zu ihm passen, und gleich passende werden alle vorgeschlagen, in der
// Reihenfolge der Wahl des Weges. Die Prüfung hält, dass kein Weg bei jeder
// Antwort passt und jeder in einer Kombination allein steht.
//
// **Die Fragen seit 4T-0342**, nach der Gegenprüfung von 3E-0087: Die dritte
// fragte nach «Schicht für Schicht» gegen «Blöcke», und beides traf nicht,
// denn CFOP baut die ersten beiden Schichten auf einmal und ZZ baut sie als
// Blöcke. Gefragt wird jetzt nach dem Ablauf, und die Antwort hängt an der
// Grundlage der Stufen und nicht an einem Namen.
//
// **Nichts wird abgelegt**, 15.5: Das Modul rechnet aus den Antworten, die
// hereinkommen, und hält keinen Zustand.

import { twoLayers } from '../core/goals.js';
import { compareMethods } from './comparison.js';
import { PATHS, stagesOfPath } from './stages.js';

/** Die drei Fragen und ihre Antworten, in der Reihenfolge der Anzeige, 15.2. */
export const QUESTIONS = Object.freeze([
  Object.freeze({ key: 'cfopFull', answers: Object.freeze(['notYet', 'yes']) }),
  Object.freeze({
    key: 'memorize',
    answers: Object.freeze(['fewestFirst', 'fewestLongTerm', 'many', 'either']),
  }),
  Object.freeze({ key: 'order', answers: Object.freeze(['layersFirst', 'blocks', 'either']) }),
]);

/**
 * Ob ein Weg über die fertigen ersten beiden Schichten führt, wie das
 * Anfängerverfahren: Eine seiner Stufen baut auf ihnen auf. **Eine Eigenschaft
 * des Bestands und kein Name**, seit 4T-0342.
 */
const throughTwoLayers = (method) => stagesOfPath(method).some((s) => s.basis === twoLayers);

/**
 * Ob eine Antwort zu einem Weg passt, mit dem Grund.
 *
 * Rückgabe `{ fits, reason }`; `reason` ist `null`, wenn die Antwort nichts
 * unterscheidet, sonst `{ key, values }` mit dem Bezeichner des Satzes und
 * seinen Zahlen. **Der Grund gilt auch, wenn die Antwort nicht passt**: Dann
 * sagt er, was nicht passt, wieder mit der Zahl.
 */
function judge(question, answer, entry, paths) {
  if (question === 'cfopFull') {
    if (answer === 'notYet') return { fits: true, reason: { key: 'beginnerOnly', values: {} } };
    if (entry.method === PATHS.CFOP) {
      return { fits: true, reason: { key: 'cfopItself', values: { full: entry.cases.full } } };
    }
    // **Gegen den vollen Umfang von CFOP**, denn danach fragt die Frage. Gegen
    // die geführte Fassung allein passten alle drei Wege, gemessen in 4T-0342.
    const values = { full: entry.cases.full, sharedFull: entry.fromCfop.full };
    const all = values.sharedFull === values.full;
    return { fits: all, reason: { key: all ? 'cfopAll' : 'cfopPart', values } };
  }
  if (question === 'memorize') {
    if (answer === 'either') return { fits: true, reason: null };
    const of = (edition) => paths.map((p) => p.cases[edition]);
    if (answer === 'fewestFirst') {
      const fewest = Math.min(...of('reduced'));
      const fits = entry.cases.reduced === fewest;
      const values = { reduced: entry.cases.reduced, fewest };
      return { fits, reason: { key: fits ? 'fewestFirst' : 'moreFirst', values } };
    }
    if (answer === 'fewestLongTerm') {
      const fewest = Math.min(...of('full'));
      const fits = entry.cases.full === fewest;
      const values = { full: entry.cases.full, fewest };
      return { fits, reason: { key: fits ? 'fewestLongTerm' : 'moreLongTerm', values } };
    }
    // many
    const most = Math.max(...of('full'));
    const fits = entry.cases.full === most;
    return {
      fits,
      reason: { key: fits ? 'most' : 'notMost', values: { full: entry.cases.full, most } },
    };
  }
  // order
  if (answer === 'either') return { fits: true, reason: null };
  const layers = throughTwoLayers(entry.method);
  const fits = answer === 'layersFirst' ? layers : !layers;
  return { fits, reason: { key: layers ? 'layers' : 'blocks', values: {} } };
}

/**
 * Der Vorschlag zu drei Antworten, 15.4, oder `null`, solange eine fehlt.
 *
 * `answers` ist `{ cfopFull, memorize, order }`, je eine Antwort aus
 * `QUESTIONS`. Rückgabe `{ paths, tie, all }`: `paths` die vorgeschlagenen Wege
 * in der Reihenfolge von `PATHS`, je Weg `{ method, fitting, notFitting }`,
 * beide Listen aus `{ question, answer, reason }`; `tie` sagt, dass mehrere
 * gleich gut passen. `all` trägt dasselbe Urteil für jeden der drei Wege, auch
 * die nicht vorgeschlagenen, damit die Prüfung jede Antwort an jedem Weg sieht.
 *
 * **Eine unbekannte Antwort ist ein Befund**, wie eine unbekannte Achse.
 */
export function suggestPaths(answers, comparison = compareMethods()) {
  for (const { key, answers: allowed } of QUESTIONS) {
    const answer = answers?.[key] ?? null;
    if (answer === null) return null;
    if (!allowed.includes(answer)) throw new RangeError(`Unbekannte Antwort: ${key}=${answer}`);
  }
  const order = Object.values(PATHS);
  const paths = comparison
    .filter((entry) => order.includes(entry.method))
    .sort((a, b) => order.indexOf(a.method) - order.indexOf(b.method));
  const judged = paths.map((entry) => {
    const results = QUESTIONS.map(({ key }) => {
      const { fits, reason } = judge(key, answers[key], entry, paths);
      return { fits, item: { question: key, answer: answers[key], reason } };
    });
    return {
      method: entry.method,
      fitting: results.filter((r) => r.fits).map((r) => r.item),
      notFitting: results.filter((r) => !r.fits).map((r) => r.item),
    };
  });
  const best = Math.max(...judged.map((j) => j.fitting.length));
  const suggested = judged.filter((j) => j.fitting.length === best);
  return { paths: suggested, tie: suggested.length > 1, all: judged };
}
