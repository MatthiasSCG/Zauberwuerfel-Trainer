// Der Platz der Tastatur, wenn ein gedrückter Knopf verschwindet, seit 4T-0798.
//
// «Los» weicht «Fertig», eine Antwort weicht der nächsten Aufgabe. Wer mit der
// Tastatur arbeitet, stünde danach nirgends und suchte den nächsten Knopf, bei
// laufender Uhr auf Kosten der gemessenen Zeit.

/**
 * Nimmt der Knoten den Fokus an? **Nicht über `offsetParent`**: Das ist auch bei
 * einem festgestellten Knoten leer, der sehr wohl im Bild steht. Gesperrt zählt
 * wie verschwunden, seit 4T-0800.
 */
const nimmtAn = (knoten) => !knoten.disabled && knoten.getClientRects().length > 0;

/** So lange nimmt ein Knopf, der den Fokus eben bekam, keinen Druck an, in ms. */
const NACHDRUCK = 300;

let empfaenger = null;
let uebergebenUm = -Infinity;

/**
 * Gibt den Fokus an einen Knopf, den niemand angesteuert hat.
 *
 * **Ein Druck gleich danach galt noch dem alten**, seit 4T-0803, und wirkt deshalb
 * nicht, siehe `drueckeEinmal`: Wer zweimal drückt, räumte sonst das Urteil weg, das
 * er noch nicht gelesen hat, oder bräche die Rechnung ab, die er eben begann.
 */
export function uebergib(ziel, wie = { preventScroll: true }) {
  empfaenger = ziel;
  uebergebenUm = performance.now();
  ziel.focus(wie);
}

/** Kommt ein Druck auf diesen Knoten so früh, dass er noch dem alten galt? */
export const giltNochDemAlten = (knoten) =>
  knoten === empfaenger && performance.now() - uebergebenUm < NACHDRUCK;

/**
 * Merkt sich vor dem Zeichnen, ob die Tastatur in diesem Bereich steht.
 *
 * Die gelieferte Funktion gibt den Fokus nach dem Zeichnen weiter, an das erste
 * Ziel, das ihn annimmt, und allein dann, wenn sein Knopf fort oder gesperrt ist.
 * Ist er nur neu gebaut, geht er an denselben zurück.
 *
 * **Ein Ziel ist der nächste Schritt und nie die Umkehr des letzten**, seit 4T-0802:
 * Wer einmal zu viel drückt, spielte sonst die eben zurückgenommenen Züge wieder
 * ab. Es löscht auch nichts. Zwei Ausnahmen, beide gewollt: «verwerfen» in derselben
 * Liste, und «Abbrechen» der kurzen Lösung, wo nichts verloren geht als die Rechnung.
 * Gibt es kein solches Ziel, bleibt der Fokus liegen; die Tabulatortaste geht von
 * derselben Stelle weiter.
 *
 * **Geschützt ist der zweite Druck, nicht jeder spätere**, entschieden mit 4T-0807:
 * Nach «Einsteigen» steht der Fokus auf «Üben», und das ersetzt den Würfel wie mit der
 * Maus. Wer nach der Frist drückt, meint den Knopf, den er markiert sieht.
 *
 * **Allein nach der Tastatur**, wie seit 4T-0788 bei der Wiedergabe; der Browser
 * weiß es, denn nur dann zeigt er den Fokus. Nach der Maus stünde er unsichtbar
 * auf dem nächsten Knopf, und wer mit der Leertaste rollen will, drückte ihn.
 */
export function merkeFokus(bereich) {
  const aktiv = bereich.ownerDocument?.activeElement ?? null;
  if (aktiv === null || !bereich.contains(aktiv) || !aktiv.matches(':focus-visible')) {
    return () => {};
  }
  const reihe = aktiv.parentElement;
  const wortlaut = aktiv.textContent;
  return (...ziele) => {
    if (nimmtAn(aktiv)) return;
    const derselbe =
      !aktiv.isConnected && [...reihe.children].find((knopf) => knopf.textContent === wortlaut);
    if (derselbe && nimmtAn(derselbe)) {
      derselbe.focus({ preventScroll: true });
      return;
    }
    const ziel = ziele.find((knopf) => knopf && nimmtAn(knopf));
    if (ziel) uebergib(ziel);
  };
}

/**
 * Rollt ganz ins Bild, was die Tabulatortaste erreicht, seit 4T-0814.
 *
 * Chromium und WebKit tun es selbst. **Firefox rollt nicht, solange nur ein Streifen
 * des Elements zu sehen ist**: Auf dem Telefon stand eine Zugtaste halb unter der
 * Kante, und die untere Seite ihres Rahmens fehlte. Den Abstand zur Kante gibt
 * `scroll-padding-block` im Stilblatt.
 *
 * **Allein nach der Tabulatortaste.** Gibt das Programm den Fokus weiter, sagt die
 * Stelle selbst, ob gerollt wird, siehe `uebergib`. Der Fokus wandert noch während des
 * Tastendrucks; danach gilt die Taste nicht mehr.
 */
export function rolleInsBild(wurzel, warte = setTimeout) {
  let mitTab = false;
  wurzel.addEventListener('keydown', (ereignis) => {
    if (ereignis.key !== 'Tab') return;
    mitTab = true;
    warte(() => (mitTab = false));
  });
  wurzel.addEventListener('focusin', (ereignis) => {
    if (mitTab) ereignis.target.scrollIntoView?.({ block: 'nearest', inline: 'nearest' });
  });
}

/**
 * Lässt die Tastatur jeden Knopf und jede Klappe nur einmal drücken, gehalten wie
 * kurz nacheinander.
 *
 * Seit der Fokus weiterwandert, drückte sie sonst der Reihe nach «Los»,
 * «Fertig» und die Messart oder stellte nach einer Antwort gleich die nächste
 * Aufgabe, bevor jemand das Urteil liest. `detail` zählt die Klicks eines Zeigers
 * und ist allein nach der Tastatur 0; ein Klick der Maus gilt immer.
 */
export function drueckeEinmal(wurzel) {
  wurzel.addEventListener('keydown', (ereignis) => {
    if (!ereignis.repeat || ereignis.key !== 'Enter') return;
    if (ereignis.target?.matches?.('button, summary')) ereignis.preventDefault();
  });
  wurzel.addEventListener(
    'click',
    (ereignis) => {
      if (ereignis.detail !== 0 || !giltNochDemAlten(ereignis.target)) return;
      ereignis.preventDefault();
      ereignis.stopImmediatePropagation();
    },
    true,
  );
}
