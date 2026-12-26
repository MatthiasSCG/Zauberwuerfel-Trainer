// Die Gegenüberstellung der Verfahren in der Oberfläche, 4T-0334, für S-0064.
//
// Ein eigener Bereich mit Aufklapper über der Wahl des Weges, nach 14.7 des
// Didaktik-Konzepts. Die Rechnung steht in `lessons/comparison.js`, die Zeiten
// im Zeitverlauf; dieses Modul zeigt beides.
//
// ## Was dieses Modul nicht kennt
//
// **Weder `lessons` noch den Zeitverlauf selbst**, nach Grundsatz 3 der
// Architektur. Die Rechnung und die Auskunft des Verlaufs kommen als Werte
// herein, Namen und Sätze über den Sprachbaum.
//
// ## Warum jeder Satz in einer reinen Funktion entsteht
//
// **Seit 4T-0336, nach der Gegenprüfung von 3E-0086**: Bis dahin setzte der
// Baustein die Sätze selbst zusammen, und sechs Fehländerungen daran ließen
// keine Prüfung fallen, etwa vertauschte Fassungen oder ein fehlender Ausbau.
// `vergleichsinhalt` liefert jetzt jeden Satz, den der Anwender liest, und die
// Prüfung liest sie dort; der Baustein setzt sie nur noch in Elemente.
//
// ## Warum kein Satz wertet
//
// **Die Gegenüberstellung nennt Unterschiede und keine Rangfolge**, 14.6 und
// AK6 von S-0064. Ein Wächter in `test/view/vergleich.test.js` meldet wertende
// Wörter in jedem Text unter `vergleich`.

import { alsZeitMitEinheit } from './zeitnahme.js';

/**
 * Die Nachkommastellen einer Zeit, wie im Verlauf der Zeitnahme. **Seit 4T-0371
 * wirklich wie dort**, zwei Stellen und mit Einheit im Satz; bis dahin stand
 * hier eine Stelle, und derselbe Versuch hieß oben «0,3» und im Verlauf
 * «0,34 s».
 */
const STELLEN = 2;

/**
 * Rechnet den Anzeigezustand.
 *
 * `verfahren` ist die Rückgabe von `compareMethods`, `verlauf` die Auskunft des
 * Zeitverlaufs je Messart, wie die Verdrahtung sie der Zeitnahme reicht, und
 * `ausbauZz` die Zählung der letzten Schicht bei ZZ in einem Blick.
 *
 * **Die Zeiten stehen je Verfahren und darin je Messart**, umgekehrt zur
 * Zeitnahme: Dort ist die Messart die Klammer, hier das Verfahren. Eine Messart ohne
 * Versuch mit diesem Verfahren fehlt; fehlen alle, sagt ein Satz es.
 *
 * **Versuche ohne Verfahren zählen zu keinem**, seit 4T-0336: Sie stammen aus
 * der Zeit vor 4T-0300 oder aus einer Datei von damals, und wem sie gehören,
 * weiß niemand. Ihre Zahl steht
 * einmal am Ende, damit wer nur solche hat nicht viermal «keine Zeiten» liest,
 * ohne zu erfahren, wo seine stehen.
 */
export function vergleichsstand({ verfahren, verlauf = [], ausbauZz = null }) {
  return {
    verfahren: verfahren.map((eintrag) => {
      const zeiten = verlauf.flatMap((weg) => {
        const gruppe = weg.jeVerfahren.find((g) => g.verfahren === eintrag.method);
        if (gruppe === undefined || gruppe.bestzeit === null) return [];
        // Der Schnitt über das kleinste Fenster, das schon gerechnet ist; ohne
        // genug Versuche ist auch er `null`, und dann steht allein die
        // Bestzeit. Die Fenster kommen aufsteigend aus dem Zeitverlauf.
        const schnitt = gruppe.schnitte.find((s) => s.ms !== null) ?? null;
        return [{ weg: weg.kennung, bestzeit: gruppe.bestzeit.duration, schnitt }];
      });
      return {
        kennung: eintrag.method,
        schritte: eintrag.steps.map((schritt) => ({
          bezeichner:
            schritt.kind === 'lesson'
              ? `lektion.${schritt.key}.titel`
              : `stufe.${schritt.key}.titel`,
          art: schritt.kind === 'lesson' ? null : schritt.kind,
        })),
        faelle: eintrag.cases,
        ausAnfaenger: eintrag.fromBeginner,
        beiCfop: eintrag.fromCfop,
        zeiten,
        ausbau: eintrag.method === 'zz' ? ausbauZz : null,
      };
    }),
    ohneVerfahren: verlauf.reduce(
      (summe, weg) => summe + (weg.versuche ?? []).filter((v) => v.method === null).length,
      0,
    ),
  };
}

/** Der Name eines Verfahrens, aus denselben Bausteinen wie Marke und Zeitnahme. */
const nameDes = (kennung, text) =>
  text(kennung === 'beginner' ? 'bereich.anfaengerverfahren' : `bereich.${kennung}`);

/**
 * Die Art eines Schritts als Text, oder `null` beim Anfängerverfahren.
 *
 * **Je Fassung, wo sie sich unterscheidet**: Die beiden Schichten auf einmal
 * sind bei CFOP geführt eine Denkweise und im vollen Umfang 24 Fälle.
 */
export function artText(art, text) {
  if (art === null) return null;
  if (art.reduced === art.full) return text(`vergleich.art.${art.full}`);
  return text('vergleich.artGetrennt', {
    gefuehrt: text(`vergleich.art.${art.reduced}`),
    voll: text(`vergleich.art.${art.full}`),
  });
}

/** Die Zeilen der eigenen Zeiten, je Messart ein Satz. */
export function zeitzeilen(zeiten, text) {
  const trenner = text('zeitnahme.trenner');
  const zeit = (ms) => alsZeitMitEinheit(ms, { stellen: STELLEN, trenner });
  return zeiten.map((eintrag) => {
    const werte = { weg: text(`zeitnahme.weg.${eintrag.weg}`), bestzeit: zeit(eintrag.bestzeit) };
    if (eintrag.schnitt === null) return text('vergleich.zeitOhneSchnitt', werte);
    return text('vergleich.zeit', {
      ...werte,
      fenster: eintrag.schnitt.fenster,
      schnitt: zeit(eintrag.schnitt.ms),
    });
  });
}

/**
 * Jeder Satz, den der Anwender liest, in der Reihenfolge der Anzeige.
 *
 * Je Verfahren: Name, Schritte mit ihrer Art, `zeilen` mit Fallzahl, Geteiltem,
 * dem Neuen und bei ZZ dem Ausbau, dann die Zeiten oder der Satz, dass es
 * keine gibt. Dazu Titel, Erklärung, der Satz zu Versuchen ohne Verfahren oder
 * `null`, und was fehlt.
 */
export function vergleichsinhalt(stand, text) {
  return {
    titel: text('vergleich.titel'),
    erklaerung: text('vergleich.erklaerung'),
    schritteMarke: text('vergleich.schritteMarke'),
    zeitenMarke: text('vergleich.zeitenMarke'),
    verfahren: stand.verfahren.map((eintrag) => {
      const zeilen = [
        eintrag.faelle.reduced === eintrag.faelle.full
          ? text('vergleich.faelleEine', { anzahl: eintrag.faelle.full })
          : text('vergleich.faelle', {
              gefuehrt: eintrag.faelle.reduced,
              voll: eintrag.faelle.full,
            }),
      ];
      for (const [art, werte] of [
        ['ausAnfaenger', eintrag.ausAnfaenger],
        ['beiCfop', eintrag.beiCfop],
      ]) {
        if (werte !== null) {
          zeilen.push(text(`vergleich.${art}`, { gefuehrt: werte.reduced, voll: werte.full }));
        }
      }
      zeilen.push(`${text('vergleich.neuMarke')}: ${text(`vergleich.neu.${eintrag.kennung}`)}`);
      if (eintrag.ausbau !== null) {
        zeilen.push(
          text('vergleich.ausbauZz', {
            anzahl: eintrag.ausbau.total,
          }),
        );
      }
      const zeiten = zeitzeilen(eintrag.zeiten, text);
      return {
        kennung: eintrag.kennung,
        name: nameDes(eintrag.kennung, text),
        schritte: eintrag.schritte.map((schritt) => {
          const art = artText(schritt.art, text);
          const name = text(schritt.bezeichner);
          return art === null ? name : `${name} · ${art}`;
        }),
        zeilen,
        zeiten,
        keineZeiten: zeiten.length === 0 ? text('vergleich.keineZeiten') : null,
      };
    }),
    ohneVerfahren:
      stand.ohneVerfahren === 1
        ? text('vergleich.ohneVerfahrenEiner')
        : stand.ohneVerfahren > 1
          ? text('vergleich.ohneVerfahren', { anzahl: stand.ohneVerfahren })
          : null,
    fehlt: text('vergleich.fehlt'),
  };
}

// ------------------------------------------ Die Entscheidungshilfe, 4T-0339

/**
 * Der Anzeigezustand der Entscheidungshilfe, 15.6 des Didaktik-Konzepts.
 *
 * `fragen` sind die Fragen der Rechnung mit ihren Antworten, `antworten` die
 * gegebenen, `vorschlag` die Rückgabe der Rechnung oder `null`. **Die Ansicht
 * kennt die Fragen nur als Kennungen**, wie die Achsen der Kantenübung.
 */
export function hilfestand({ fragen, antworten = {}, vorschlag = null }) {
  return {
    fragen: fragen.map((frage) => ({
      kennung: frage.key,
      antworten: frage.answers.map((antwort) => ({
        kennung: antwort,
        gewaehlt: antworten[frage.key] === antwort,
      })),
    })),
    vorschlag,
  };
}

/** Eine Zeile zu einer Antwort: die Antwort, dann ihr Grund, oder `null`. */
function grundzeile(eintrag, text) {
  if (eintrag.reason === null) return null;
  const antwort = text(`vergleich.hilfe.antwort.${eintrag.answer}`);
  const grund = text(`vergleich.hilfe.grund.${eintrag.reason.key}`, eintrag.reason.values);
  return text('vergleich.hilfe.zeile', { antwort, grund });
}

/**
 * Jeder Satz der Entscheidungshilfe, in der Reihenfolge der Anzeige.
 *
 * `ergebnis` ist ohne vollständige Antworten ein Satz, dass welche fehlen,
 * sonst Kopf und je Weg Name, Gründe und was nicht passt. **Der Kopf sagt, ob
 * mehrere gleich gut passen**, AK3 von S-0065.
 */
export function hilfeinhalt(stand, text) {
  const v = stand.vorschlag;
  return {
    titel: text('vergleich.hilfe.titel'),
    erklaerung: text('vergleich.hilfe.erklaerung'),
    fragen: stand.fragen.map((frage) => ({
      kennung: frage.kennung,
      legende: text(`vergleich.hilfe.frage.${frage.kennung}`),
      antworten: frage.antworten.map((a) => ({
        kennung: a.kennung,
        beschriftung: text(`vergleich.hilfe.antwort.${a.kennung}`),
        gewaehlt: a.gewaehlt,
      })),
    })),
    neuBeginnen: text('vergleich.hilfe.neuBeginnen'),
    ergebnis:
      v === null
        ? { offen: text('vergleich.hilfe.offen') }
        : {
            // Der Kopf nennt, zu wie vielen Antworten der Vorschlag passt, seit
            // 4T-0342; alle vorgeschlagenen Wege passen zu gleich vielen.
            kopf: text(v.tie ? 'vergleich.hilfe.gleichGut' : 'vergleich.hilfe.passt', {
              anzahl: text(`vergleich.hilfe.anzahl.${v.paths[0].fitting.length}`),
            }),
            wege: v.paths.map((weg) => ({
              kennung: weg.method,
              name: nameDes(weg.method, text),
              gruende: weg.fitting.map((e) => grundzeile(e, text)).filter((z) => z !== null),
              nichtPassend: weg.notFitting.map((e) => grundzeile(e, text)),
            })),
            gruendeMarke: text('vergleich.hilfe.gruende'),
            nichtPassendMarke: text('vergleich.hilfe.nichtPassend'),
          },
    hinweis: text('vergleich.hilfe.hinweis'),
  };
}

/**
 * Baut den Aufklapper und liefert seine Bedienung.
 *
 * **Die Überschrift trägt die Kennung, auf die der Bereich im Dokument zeigt**,
 * und steht auf der Ebene der übrigen Bereiche. `kennung` kommt aus dem
 * Dokument, aus `aria-labelledby` des Halters; so steht sie an einer Stelle.
 *
 * `handlungen` trägt `waehleAntwort(frage, antwort)` und `neuBeginnen()` für
 * die Entscheidungshilfe. Keiner liefert etwas zurück; was daraus folgt, kommt
 * beim nächsten `zeige` wieder herein.
 */
export function erzeugeVergleichsbereich(dokument, { kennung, handlungen }) {
  const bau = (art, klasse, elternteil) => {
    const element = dokument.createElement(art);
    if (klasse) element.className = klasse;
    elternteil.append(element);
    return element;
  };

  // **Zugeklappt, und der Zustand bleibt beim Aufklapper**, 14.7 und dieselbe
  // Zusage wie in der Stufe: `zeige` fasst den Zustand nicht an, sonst ginge
  // er bei jedem neuen Versuch wieder zu. Die Prüfung sucht jedes Setzen.
  const knoten = dokument.createElement('details');
  knoten.className = 'klappe';
  const marke = bau('summary', '', knoten);
  const titel = bau('h2', 'marke-bereich', marke);
  titel.id = kennung;
  const erklaerung = bau('p', 'erklaerung', knoten);
  const liste = bau('div', 'vergleich-liste', knoten);
  const ohneVerfahren = bau('p', 'leise', knoten);
  const fehlt = bau('p', 'leise', knoten);

  // Die Entscheidungshilfe unter der Gegenüberstellung, 15.6.
  const hilfe = bau('section', 'vergleich-hilfe', knoten);
  const hilfeTitel = bau('h3', 'vergleich-name', hilfe);
  const hilfeErklaerung = bau('p', 'erklaerung', hilfe);
  const fragenKnoten = bau('div', 'vergleich-fragen', hilfe);
  /** Je Frage ihre Gruppe, einmal gebaut; die Fragen ändern sich nicht. */
  const gruppen = new Map();
  const knopfNeu = bau('button', 'ruhend', hilfe);
  knopfNeu.type = 'button';
  knopfNeu.addEventListener('click', () => handlungen.neuBeginnen());
  // **Der Vorschlag als Statusmeldung**, wie das Urteil der Kantenübung: Eine
  // Vorlesehilfe sagt ihn an, sobald die letzte Antwort gegeben ist.
  const ergebnis = bau('div', 'vergleich-ergebnis', hilfe);
  ergebnis.setAttribute('role', 'status');
  /** Der Inhalt, für den das Ergebnis zuletzt gefüllt wurde. */
  let ergebnisFuer = null;
  const hinweis = bau('p', 'leise', hilfe);

  function baueGruppe(frage) {
    const gruppe = bau('fieldset', 'vergleich-frage', fragenKnoten);
    const legende = bau('legend', '', gruppe);
    const knoepfe = new Map();
    for (const antwort of frage.antworten) {
      const zeile = bau('label', '', gruppe);
      const knopf = dokument.createElement('input');
      knopf.type = 'radio';
      // Der Name der Gruppe ist die Kennung der Frage mit der Vorsilbe
      // `hilfe`, seit 4T-0342, damit ein späterer Auswahlknopf gleichen
      // Namens die Gruppen nicht still koppelt. Ohne Bindestrich; mit einem
      // hielte die Klassenprüfung ihn für eine Klasse.
      knopf.name = `hilfe${frage.kennung}`;
      knopf.value = antwort.kennung;
      knopf.addEventListener('change', () =>
        handlungen.waehleAntwort(frage.kennung, antwort.kennung),
      );
      const beschriftung = dokument.createElement('span');
      zeile.append(knopf, beschriftung);
      knoepfe.set(antwort.kennung, { knopf, beschriftung });
    }
    return { legende, knoepfe };
  }

  function zeigeHilfe(inhalt) {
    hilfeTitel.textContent = inhalt.titel;
    hilfeErklaerung.textContent = inhalt.erklaerung;
    for (const frage of inhalt.fragen) {
      if (!gruppen.has(frage.kennung)) gruppen.set(frage.kennung, baueGruppe(frage));
      const gruppe = gruppen.get(frage.kennung);
      gruppe.legende.textContent = frage.legende;
      for (const antwort of frage.antworten) {
        const { knopf, beschriftung } = gruppe.knoepfe.get(antwort.kennung);
        knopf.checked = antwort.gewaehlt;
        beschriftung.textContent = antwort.beschriftung;
      }
    }
    knopfNeu.textContent = inhalt.neuBeginnen;
    hinweis.textContent = inhalt.hinweis;

    // **Neu gefüllt nur, wenn sich der Vorschlag ändert**, seit 4T-0342: Der
    // Bereich zeichnet bei jedem neuen Versuch der Zeitnahme neu, und eine
    // Statusmeldung, die sich dabei neu füllt, sagte die Vorlesehilfe jedes
    // Mal wieder an.
    const schluessel = JSON.stringify(inhalt.ergebnis);
    if (schluessel === ergebnisFuer) return;
    ergebnisFuer = schluessel;
    ergebnis.textContent = '';
    if (inhalt.ergebnis.offen !== undefined) {
      bau('p', 'leise', ergebnis).textContent = inhalt.ergebnis.offen;
      return;
    }
    bau('p', '', ergebnis).textContent = inhalt.ergebnis.kopf;
    for (const weg of inhalt.ergebnis.wege) {
      const block = bau('div', 'vergleich-verfahren', ergebnis);
      block.dataset.verfahren = weg.kennung;
      bau('h4', 'vergleich-name', block).textContent = weg.name;
      for (const [marke, zeilen] of [
        [inhalt.ergebnis.gruendeMarke, weg.gruende],
        [inhalt.ergebnis.nichtPassendMarke, weg.nichtPassend],
      ]) {
        if (zeilen.length === 0) continue;
        bau('p', 'training-marke leise', block).textContent = marke;
        const zeilenliste = bau('ul', 'vergleich-zeiten', block);
        for (const zeile of zeilen) bau('li', '', zeilenliste).textContent = zeile;
      }
    }
  }

  return {
    knoten,

    /**
     * Zeigt einen Stand; `text` kommt bei jedem Aufruf mit, wie überall.
     * `hilfe` ist der Stand der Entscheidungshilfe aus `hilfestand`.
     */
    zeige({ stand, hilfe: hilfeStand, text }) {
      zeigeHilfe(hilfeinhalt(hilfeStand, text));
      const inhalt = vergleichsinhalt(stand, text);
      titel.textContent = inhalt.titel;
      erklaerung.textContent = inhalt.erklaerung;
      ohneVerfahren.hidden = inhalt.ohneVerfahren === null;
      ohneVerfahren.textContent = inhalt.ohneVerfahren ?? '';
      fehlt.textContent = inhalt.fehlt;

      // **Neu gebaut bei jedem Zeichnen**: Der Inhalt ändert sich nur mit der
      // Sprache und mit einem neuen Versuch, und der Aufklapper selbst bleibt.
      liste.textContent = '';
      for (const eintrag of inhalt.verfahren) {
        const block = bau('section', 'vergleich-verfahren', liste);
        block.dataset.verfahren = eintrag.kennung;
        bau('h3', 'vergleich-name', block).textContent = eintrag.name;
        bau('p', 'training-marke leise', block).textContent = inhalt.schritteMarke;
        const schritte = bau('ol', 'vergleich-schritte', block);
        for (const schritt of eintrag.schritte) bau('li', '', schritte).textContent = schritt;
        for (const zeile of eintrag.zeilen) bau('p', '', block).textContent = zeile;
        bau('p', 'training-marke leise', block).textContent = inhalt.zeitenMarke;
        if (eintrag.keineZeiten !== null) {
          bau('p', 'leise', block).textContent = eintrag.keineZeiten;
        } else {
          const zeitliste = bau('ul', 'vergleich-zeiten', block);
          for (const zeile of eintrag.zeiten) bau('li', '', zeitliste).textContent = zeile;
        }
      }
    },
  };
}
