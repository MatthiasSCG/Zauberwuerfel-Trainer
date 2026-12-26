// Die Beschriftung eines Knopfes, der neu gezeichnet wird, während ihn jemand drückt,
// seit 4T-0814.

/**
 * Schreibt den Text eines Knotens, aber allein, wenn er sich ändert.
 *
 * **Safari verwirft sonst den Klick.** `textContent` ersetzt den Textknoten auch
 * durch denselben Wortlaut, und liegt das zwischen Drücken und Loslassen der Maus,
 * kommt dort kein `click` an. Die laufende Uhr zeichnet in jedem Bild neu: «Fertig»
 * beendete die Messung in Safari mit der Maus nie, gemessen am 2026-12-23 in WebKit
 * mit 40 und 120 ms gedrückter Taste. Chromium und Firefox melden den Klick trotzdem.
 *
 * Nötig ist es, wo **von selbst** neu gezeichnet wird, im Takt der Uhr oder beim
 * Abspielen, und auch für angesagte Sätze: Eine Vorlesehilfe finge sie womöglich
 * jedes Mal von vorn an.
 */
export function beschrifte(knoten, wort) {
  if (knoten.textContent !== wort) knoten.textContent = wort;
}
