// 4T-0766: Bereiche, die in sich selbst rollen, mit der Tastatur erreichbar.
//
// **Ein Halt der Tabulatortaste genau dann, wenn etwas zu rollen ist.** Ein
// fester Halt an einem Text, der ganz dasteht, kostete jeden Tastaturanwender
// einen Druck ohne Nutzen; kein Halt an einem, der weitergeht, versteckte den
// Rest. Manche Browser springen von selbst ein und andere nicht, und wo sie es
// tun, hat der Halt keinen Namen. Hier steht deshalb beides zusammen.

/**
 * Setzt unter einen Textbereich «Mehr» mit einem Pfeil: Es geht darunter weiter, 4T-0890.
 *
 * **Das Auslaufen am Rand genügt nicht**: Endet dort gerade ein Absatz, läuft nichts aus, und
 * der Text sah zu Ende aus, bei der ersten Stufe von CFOP nach einem Fünftel. **Mit Wort**,
 * denn der Pfeil allein war im Bild zu übersehen. Den Wortlaut setzt die Hülle nach der
 * Sprache ein, über `data-text`.
 *
 * Beides steht im Abstand unter dem Bereich und nicht darin, denn dort verdeckte es Text. Ob
 * es zu sehen ist, sagt das Stilblatt nach `data-mehr`. Ein Druck rollt weiter; für die
 * Tastatur ist der Bereich selbst ein Halt, und einer Vorlesehilfe sagte es nichts Neues.
 *
 * @param {HTMLElement} bereich das Element mit dem eigenen Rollbalken
 */
export function setzeRollpfeil(bereich) {
  const platz = bereich.ownerDocument.createElement('div');
  platz.className = 'rollpfeil';
  platz.setAttribute('aria-hidden', 'true');
  const zeichen = bereich.ownerDocument.createElement('span');
  zeichen.className = 'rollpfeil-zeichen';
  zeichen.dataset.text = 'bereich.mehr';
  // Nicht eine ganze Höhe, damit die letzten Zeilen oben noch stehen.
  zeichen.addEventListener('click', () => (bereich.scrollTop += bereich.clientHeight * 0.8));
  platz.append(zeichen);
  bereich.after(platz);
}

/**
 * Hält Halt und Namen eines Rollbereichs am Stand seines Inhalts.
 *
 * @param {HTMLElement} bereich das Element mit dem eigenen Rollbalken
 * @param {HTMLElement} namensgeber die sichtbare Überschrift, die ihn benennt.
 *   **Ein Verweis und kein eigener Wortlaut**: Damit folgt der Name dem Wechsel
 *   der Lektion und der Sprache, ohne dass jemand daran denken muss.
 * @param {{ ResizeObserver: any, MutationObserver: any }} [fenster]
 * @returns {() => void} prüft sofort, für die Prüfstrecke
 */
export function haltRollbereich(bereich, namensgeber, fenster = globalThis) {
  if (namensgeber.id === '') {
    namensgeber.id = `${bereich.id || bereich.className.split(' ')[0]}-name`;
  }
  // Eine Liste behält ihre Rolle: Als Region verlöre sie die Zahl ihrer
  // Einträge, und die sagt die Vorlesehilfe beim Betreten an.
  const istListe = bereich.localName === 'ul';

  // **Geht es unter dem Rand weiter, sagt es das Stilblatt**, seit 4T-0848: Ein Absatz, der
  // am Rand endet, sah aus wie das Ende des Textes. Viele Geräte zeigen den Rollbalken erst
  // beim Rollen.
  function zeigeRest() {
    const rest = bereich.scrollHeight - bereich.scrollTop - bereich.clientHeight;
    if (rest > 2) bereich.setAttribute('data-mehr', '');
    else bereich.removeAttribute('data-mehr');
  }

  function pruefe() {
    zeigeRest();
    const rollt =
      bereich.scrollHeight > bereich.clientHeight + 1 ||
      bereich.scrollWidth > bereich.clientWidth + 1;
    if (rollt) {
      bereich.tabIndex = 0;
      if (!istListe) bereich.setAttribute('role', 'region');
      bereich.setAttribute('aria-labelledby', namensgeber.id);
      return;
    }
    // Wer gerade darin steht, verlöre mit dem Halt seine Stelle auf der Seite
    // und begänne von vorn. Genommen wird er erst beim Verlassen.
    if (bereich.ownerDocument.activeElement === bereich) return;
    bereich.removeAttribute('tabindex');
    if (!istListe) bereich.removeAttribute('role');
    bereich.removeAttribute('aria-labelledby');
  }

  // **Zwei Beobachter, weil jeder einen Fall nicht sieht**: Wächst der Inhalt
  // in einem Bereich, der seine größte Höhe schon hat, ändert sich sein Maß
  // nicht; und klappt die Hülle auf oder wechselt die Schriftgröße, ändert sich
  // der Inhalt nicht.
  new fenster.ResizeObserver(pruefe).observe(bereich);
  new fenster.MutationObserver(pruefe).observe(bereich, {
    childList: true,
    subtree: true,
    characterData: true,
    attributes: true,
    attributeFilter: ['hidden'],
  });
  bereich.addEventListener('blur', () => bereich.ownerDocument.defaultView?.setTimeout(pruefe));
  bereich.addEventListener('scroll', zeigeRest, { passive: true });
  pruefe();
  return pruefe;
}
