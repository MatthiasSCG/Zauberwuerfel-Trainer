// Die Übung zum Erkennen schlechter Kanten in der Oberfläche, 4T-0312.
//
// Ein Block im Bereich Training, unter der Übung der Fälle. Die Rechnung steht
// in `lessons/kantenUebung.js`, die Quote im Fortschritt; dieses Modul zeigt.
//
// ## Warum die Antwort nicht im Stand steht
//
// **Was im Stand steht, steht im Dokument**, dieselbe Regel wie beim Training
// seit 4T-0139: Ein Wert, den niemand zeichnet, wäre über die Werkzeuge des
// Browsers trotzdem zu lesen. `kantenstand` bekommt die Aufgabe deshalb nur mit
// ihren Plätzen; welche schlecht sind, kommt erst mit dem Urteil herein, und
// auch dann nur für die falsch eingestuften.
//
// ## Was dieses Modul nicht kennt
//
// **Weder `lessons` noch einen anderen Bereich**, nach Grundsatz 3 der
// Architektur. Die Achsen kommen als Kennungen herein, ihre Namen und die der
// Plätze über den Sprachbaum.

import { merkeFokus } from './fokus.js';

/**
 * Rechnet den Anzeigezustand.
 *
 * `achsen` sind die Kennungen der Achsen, `achse` die gewählte. `plaetze` sind
 * die Plätze der laufenden Aufgabe oder `null` ohne Aufgabe, `genannt` die
 * Menge der angetippten. `urteil` ist `null` oder `{ richtig, merkmale }`,
 * `quote` je Achse `{ versuche, fehler }`, `hinweis` `null` oder ein Bezeichner.
 *
 * **Eine unbekannte Achse ist ein Befund**, wie eine unbekannte Stufe im
 * Training.
 */
export function kantenstand({
  achsen,
  achse,
  plaetze = null,
  genannt = new Set(),
  urteil = null,
  quote = {},
  hinweis = null,
}) {
  if (!Array.isArray(achsen) || !achsen.includes(achse)) {
    throw new RangeError(`Unbekannte Achse: ${achse}`);
  }
  const laeuft = plaetze !== null && urteil === null;
  return {
    achsen: achsen.map((kennung) => ({ kennung, gewaehlt: kennung === achse })),
    achse,
    laeuft,
    // Die Umschalter stehen allein während der Aufgabe; nach dem Urteil sagt
    // das Urteil, was richtig war.
    plaetze: laeuft ? plaetze.map((platz) => ({ platz, genannt: genannt.has(platz) })) : [],
    urteil:
      urteil === null
        ? null
        : {
            // Die Achse der geprüften Aufgabe, Befund 1 aus 4T-0314: Nach
            // ihr werden die Regeln gewählt, denn die geltende Achse kann
            // inzwischen eine andere sein.
            achse: urteil.achse ?? achse,
            richtig: urteil.richtig,
            merkmale: urteil.merkmale.map(({ platz, schlecht, regel, lage = null }) => ({
              platz,
              schlecht,
              regel,
              lage,
            })),
            // Jede beteiligte Regel einmal, in der Reihenfolge ihres ersten
            // Auftretens, 4T-0315.
            regeln: [...new Set(urteil.merkmale.map((m) => m.regel))],
          },
    quote: achsen.map((kennung) => ({
      kennung,
      versuche: quote[kennung]?.versuche ?? 0,
      fehler: quote[kennung]?.fehler ?? 0,
    })),
    hinweis,
  };
}

/**
 * Der Satz zu einer falsch eingestuften Kante, 4T-0315: das Urteil und, wo die
 * Lage bekannt ist, ihr Merkmal.
 *
 * **Rein und deshalb ohne Browser prüfbar**, wie `verfahrensname` in der
 * Zeitnahme. Bei ZZ zeigt das Merkmal ein oder zwei Felder, bei Roux das Feld
 * in der Farbe der Ober- oder Unterseite.
 */
export function merkmalsatz(achse, merkmal, text) {
  const urteil = text(merkmal.schlecht ? 'kantenuebung.warSchlecht' : 'kantenuebung.warGut', {
    platz: text(`kantenuebung.platz.${merkmal.platz}`),
  });
  const lage = merkmal.lage;
  if (lage === null || lage === undefined) return urteil;
  if (achse === 'zz') {
    const [erstes, zweites] = lage.felder;
    const werte = {
      ort: text(`kantenuebung.ort.${erstes.ort}`),
      mitte: text(`kantenuebung.mitte.${erstes.mitte}`),
    };
    if (zweites === undefined) return `${urteil} ${text('kantenuebung.lage.zz.ein', werte)}`;
    return `${urteil} ${text('kantenuebung.lage.zz.zwei', {
      ...werte,
      ort2: text(`kantenuebung.ort.${zweites.ort}`),
      mitte2: text(`kantenuebung.mitte.${zweites.mitte}`),
    })}`;
  }
  return `${urteil} ${text(`kantenuebung.lage.roux.${merkmal.regel}`, {
    farbe: text(`kantenuebung.farbe.${lage.farbe}`),
    richtung: text(`kantenuebung.richtung.${lage.richtung}`),
    achse: lage.achse === null ? '' : text(`kantenuebung.mittenAchse.${lage.achse}`),
  })}`;
}

/**
 * Baut den Block und liefert seine Bedienung.
 *
 * `handlungen` trägt `waehleAchse(kennung)`, `stelleAufgabe()`,
 * `tippe(platz)` und `pruefe()`. Keiner liefert etwas zurück; was daraus folgt,
 * kommt beim nächsten `zeige` wieder herein.
 */
export function erzeugeKantenbereich(dokument, handlungen) {
  const knoten = dokument.createElement('div');
  knoten.className = 'kantenuebung';

  const bau = (art, klasse, elternteil) => {
    const element = dokument.createElement(art);
    element.className = klasse;
    elternteil.append(element);
    return element;
  };
  const knopf = (elternteil, handlung) => {
    const element = dokument.createElement('button');
    element.type = 'button';
    element.addEventListener('click', handlung);
    elternteil.append(element);
    return element;
  };

  const titel = bau('h3', 'kantenuebung-titel', knoten);
  const erklaerung = bau('p', 'erklaerung', knoten);
  const achsenMarke = bau('p', 'training-marke leise', knoten);
  const achsenKnoten = bau('div', 'segmente', knoten);
  achsenKnoten.role = 'group';
  const achsenSegmente = new Map();
  // Unter der Wahl der Achse, denn mit ihr wechselt, was «schlecht» heißt, 4T-0844.
  const schlecht = bau('p', 'erklaerung', knoten);

  const steuerung = bau('div', 'datei-reihe', knoten);
  const knopfAufgabe = knopf(steuerung, () => handlungen.stelleAufgabe());
  const knopfPruefen = knopf(steuerung, () => handlungen.pruefe());

  const frage = bau('p', 'kantenuebung-frage', knoten);
  const plaetzeKnoten = bau('div', 'kantenuebung-plaetze', knoten);
  plaetzeKnoten.role = 'group';
  /** Die Umschalter, nach Platz, und für welche Plätze sie angelegt sind. */
  const platzSchaltflaechen = new Map();
  let plaetzeFuer = null;

  // **Urteil, Merkmale und Hinweis in einer Statusmeldung**, Befund 6 aus
  // 4T-0314: Eine Vorlesehilfe sagt sonst allein die Kurzzeile an, und gerade
  // die Merkmale sind bei einem Fehler die Auskunft, die zählt.
  const rueckmeldung = bau('div', 'kantenuebung-rueckmeldung', knoten);
  rueckmeldung.setAttribute('role', 'status');
  const urteilKnoten = bau('p', 'kantenuebung-urteil', rueckmeldung);
  const merkmalListe = bau('ul', 'kantenuebung-merkmale', rueckmeldung);
  const regelnKnoten = bau('div', 'kantenuebung-regeln', rueckmeldung);
  const hinweisKnoten = bau('p', 'erklaerung', rueckmeldung);
  const quoteKnoten = bau('p', 'leise', knoten);

  function bauePlaetze(stand, text) {
    const kennungen = stand.plaetze.map((eintrag) => eintrag.platz).join('|');
    if (kennungen !== plaetzeFuer) {
      // **Geleert und neu gebaut, wenn die Plätze wechseln**: Roux fragt nach
      // sechs, ZZ nach zwölf, und ohne Aufgabe steht keiner da.
      plaetzeKnoten.textContent = '';
      platzSchaltflaechen.clear();
      for (const eintrag of stand.plaetze) {
        const element = knopf(plaetzeKnoten, () => handlungen.tippe(eintrag.platz));
        element.dataset.platz = eintrag.platz;
        platzSchaltflaechen.set(eintrag.platz, element);
      }
      plaetzeFuer = kennungen;
    }
    for (const eintrag of stand.plaetze) {
      const element = platzSchaltflaechen.get(eintrag.platz);
      element.textContent = text(`kantenuebung.platz.${eintrag.platz}`);
      element.setAttribute('aria-pressed', String(eintrag.genannt));
    }
  }

  return {
    knoten,

    /** Zeigt einen Stand; `text` kommt bei jedem Aufruf mit, wie überall. */
    zeige({ stand, text }) {
      const gibFokusWeiter = merkeFokus(knoten);
      titel.textContent = text('kantenuebung.titel');
      erklaerung.textContent = text('kantenuebung.erklaerung');
      achsenMarke.textContent = text('kantenuebung.achseMarke');
      if (achsenSegmente.size !== stand.achsen.length) {
        achsenKnoten.textContent = '';
        achsenSegmente.clear();
        for (const eintrag of stand.achsen) {
          achsenSegmente.set(
            eintrag.kennung,
            knopf(achsenKnoten, () => handlungen.waehleAchse(eintrag.kennung)),
          );
        }
      }
      for (const eintrag of stand.achsen) {
        const element = achsenSegmente.get(eintrag.kennung);
        element.textContent = text(`bereich.${eintrag.kennung}`);
        element.setAttribute('aria-pressed', String(eintrag.gewaehlt));
      }
      achsenKnoten.setAttribute('aria-label', text('kantenuebung.achseMarke'));
      const achse = stand.achsen.find((eintrag) => eintrag.gewaehlt);
      schlecht.textContent = achse ? text(`kantenuebung.schlecht.${achse.kennung}`) : '';

      knopfAufgabe.textContent = text(
        stand.laeuft ? 'kantenuebung.andereAufgabe' : 'kantenuebung.aufgabeStellen',
      );
      knopfPruefen.hidden = !stand.laeuft;
      knopfPruefen.textContent = text('kantenuebung.pruefen');

      // **Geleert und nicht bloß verborgen**, Lehre 16 in 14.5: Eine stehen
      // gebliebene Frage spräche von einer Aufgabe, die vorbei ist.
      frage.hidden = !stand.laeuft;
      frage.textContent = stand.laeuft ? text('kantenuebung.frage') : '';
      bauePlaetze(stand, text);
      plaetzeKnoten.hidden = !stand.laeuft;
      plaetzeKnoten.setAttribute('aria-label', text('kantenuebung.frage'));

      urteilKnoten.hidden = stand.urteil === null;
      if (stand.urteil === null) {
        urteilKnoten.textContent = '';
        urteilKnoten.removeAttribute('data-art');
      } else {
        urteilKnoten.textContent = text(
          stand.urteil.richtig ? 'kantenuebung.richtig' : 'kantenuebung.falsch',
        );
        urteilKnoten.dataset.art = stand.urteil.richtig ? 'erfolg' : 'hinweis';
      }

      // Die Merkmale je falsch eingestufter Kante: ob sie schlecht oder gut war
      // und was an dieser Lage daran zu sehen war, seit 4T-0315.
      const merkmale = stand.urteil?.merkmale ?? [];
      merkmalListe.textContent = '';
      merkmalListe.hidden = merkmale.length === 0;
      for (const merkmal of merkmale) {
        const zeile = dokument.createElement('li');
        zeile.textContent = merkmalsatz(stand.urteil.achse, merkmal, text);
        merkmalListe.append(zeile);
      }

      // Darunter jede beteiligte Regel einmal, damit drei Fehler nicht drei
      // gleiche Absätze bringen.
      const regeln = stand.urteil?.regeln ?? [];
      regelnKnoten.textContent = '';
      regelnKnoten.hidden = regeln.length === 0;
      if (regeln.length > 0) {
        const marke = dokument.createElement('p');
        marke.className = 'training-merkmal-marke';
        marke.textContent = text('kantenuebung.regelMarke');
        regelnKnoten.append(marke);
        for (const regel of regeln) {
          const absatz = dokument.createElement('p');
          absatz.className = 'training-merkmal-text';
          absatz.textContent = text(`kantenuebung.regel.${stand.urteil.achse}.${regel}`);
          regelnKnoten.append(absatz);
        }
      }

      hinweisKnoten.hidden = stand.hinweis === null;
      hinweisKnoten.textContent =
        stand.hinweis === null ? '' : text(`kantenuebung.hinweis.${stand.hinweis}`);

      quoteKnoten.textContent = stand.quote
        .map((eintrag) =>
          eintrag.versuche === 0
            ? text('kantenuebung.quoteLeer', { achse: text(`bereich.${eintrag.kennung}`) })
            : text('kantenuebung.quote', {
                achse: text(`bereich.${eintrag.kennung}`),
                richtig: eintrag.versuche - eintrag.fehler,
                versuche: eintrag.versuche,
              }),
        )
        .join(' · ');
      gibFokusWeiter(knopfAufgabe);
    },
  };
}
