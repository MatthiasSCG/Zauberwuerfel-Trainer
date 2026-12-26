// Der Bereich der Zeitnahme in der Oberfläche.
//
// Er trägt die Wahl der Messart, die laufende Uhr und das Ergebnis eines
// Durchgangs. Die Messung selbst rechnet `timing/stopwatch.js`; dieser Bereich
// zeigt sie an und nimmt die Griffe entgegen.
//
// ## Warum die Rechnung von der Darstellung getrennt ist
//
// Derselbe Grund wie bei `trainingsstand` in `view/training.js` und
// `stufenstand` in `view/stufe.js`: **Am Bild fällt es nicht auf.** Eine
// Schaltfläche «Fertig», die am Bildschirm danebensteht, sieht aus wie eine
// richtige. Wer sie drückte, hielte die Uhr an, ohne gelöst zu haben, und der
// Ablauf wiese ihn stumm ab; am Bildschirm wäre das eine Zeit, die niemand
// erreicht hat. `zeitnahmestand` ist deshalb eine reine Funktion und ohne
// Browser vollständig durchzurechnen.
//
// ## Warum der Schritt «vorbereitet» hier steht und nicht im Ablauf
//
// Der Ablauf kennt `READY` als «kein Versuch». Zwischen der Wahl der Messart
// und dem Start liegt aber ein Zustand, in dem die Messart feststeht und die
// Verwürfelung liegt: **Am eigenen Würfel muss der Anwender sie erst
// nachstellen, und die Uhr darf dabei nicht laufen.** Entschieden vom Product
// Owner am 2026-09-03, und zwar für beide Messarten gleich.
//
// Ihn in den Ablauf zu ziehen hieße, dessen Phasen um eine zu erweitern, die
// von der **Bedienung** handelt und nicht von der Messung. Der Ablauf misst
// dann eine Wartezeit mit, die keine Messung ist.
//
// ## Wie der Bereich die beiden Messarten auseinanderhält
//
// **Gar nicht, und das ist dieselbe Zusage, die der Ablauf gibt.** Er weiß
// nicht, dass es einen Bildschirm und ein eigenes Stück gibt; er weiß, ob der
// Anwender den Versuch **selbst beendet**. Das entscheidet das Feld
// `beendetSelbst` der hereingereichten Messart, und daran allein hängt, ob
// «Fertig» dasteht.
//
// Das ist genau die eine Frage, die `TIMING_MODES` trennt, und sie steht
// deshalb auch hier nur einmal. Wie eine Messart im Modell heißt, weiß
// `timing/stopwatch.js` und nicht dieser Bereich.
//
// ## Was dieses Modul nicht kennt
//
// **Weder `timing` noch `settings`** und kein anderes Modul der Oberfläche, wie
// `view/stufe.js` und `view/training.js`. Nach Grundsatz 3 der Architektur wird
// in `app` verdrahtet. Die Messarten kommen mit ihren Kennungen herein, die Zeiten
// in Millisekunden, und das Zeichen zwischen Sekunde und Bruchteil als Wert;
// eine Sprachfrage gehört nicht in eine Rechnung, die keine Sprache kennt.
//
// ## Der Bezeichner `weg` meint die Messart
//
// Ebenso `wege`, die zusammengesetzten Namen `gewaehlterWeg`, `verlaufWege`,
// `baueWege` und `baueVerlaufWeg`, die Schlüssel `zeitnahme.weg.*`, der
// Platzhalter `{weg}`, die Klassen `zeitnahme-weg` und `zeitnahme-wege` und
// `data-weg`. Die Oberfläche
// nannte die Messart bis 4T-0627 wie den Bezeichner. **Seit 4T-0636 sagen
// Kommentare, Meldungen und Prüfungsnamen «Messart», die Bezeichner bleiben**:
// An ihnen hängen beide Sprachbäume, das Stilblatt und die Läufe im Container,
// und eine Umbenennung änderte für den Anwender nichts.

import { beschrifte } from './beschriftung.js';
import { merkeFokus, uebergib } from './fokus.js';

/**
 * So lange nach dem Beginn der Messung wirken «Fertig» und «Abbrechen» nicht, in
 * Millisekunden, seit 4T-0800.
 *
 * Sie rücken an die Stelle von «Los» und «Jetzt starten». Nach der Inspektion
 * beginnt die Uhr von selbst, und wer gerade «Jetzt starten» drücken will, träfe
 * den anderen Knopf: Am eigenen Würfel stünde eine Bestzeit von Bruchteilen einer
 * Sekunde im Verlauf. Gelöst hat in einer Sekunde niemand.
 */
const SCHONFRIST = 1000;

/** Binnen dieser Zeit ist ein zweiter Druck derselbe, in Millisekunden. */
const DOPPELKLICK = 500;

/**
 * Die vier Schritte, die der Bereich durchläuft.
 *
 * In der Bauart von `ZUSTAND` in `view/stufe.js`: ein Wert mit sprechendem
 * Namen statt einer Zeichenkette an jeder Aufrufstelle.
 */
export const ZEITSCHRITTE = {
  BEREIT: 'bereit',
  VORBEREITET: 'vorbereitet',
  INSPEKTION: 'inspektion',
  LAEUFT: 'laeuft',
  FERTIG: 'fertig',
};

/**
 * Was das große Zahlenfeld gerade zeigt.
 *
 * **Ein Feld und nicht zwei.** Die verbleibende Frist und die verstrichene Zeit
 * stehen nie zugleich an; zwei große Zahlen übereinander hießen, dass eine von
 * beiden immer nichts sagt. Welche von beiden gilt, entscheidet die Rechnung
 * und nicht die Erzeugung, denn es ist dieselbe Frage wie die nach der
 * Stellenzahl.
 */
export const ZEITANZEIGE = { VERSTRICHEN: 'verstrichen', VERBLEIBEND: 'verbleibend' };

/**
 * Eine Dauer in Millisekunden als Text.
 *
 * `stellen` ist die Zahl der Nachkommastellen, `trenner` das Zeichen davor.
 * Unter einer Minute steht die Sekunde allein, darüber die Minute davor und
 * die Sekunde zweistellig.
 *
 * **Ohne Nachkommastelle bleibt auch der Trenner weg.** Das ist der Fall der
 * Inspektionszeit seit 4T-0148: Sie ist eine Frist und keine Messung, und die
 * Einheit einer Frist ist die Sekunde. Ein stehen gebliebener Trenner zeigte
 * «15,» und sähe nach einer abgeschnittenen Zahl aus.
 *
 * **Abgeschnitten und nicht gerundet.** Eine Uhr, die 12,996 als 13,00 zeigt,
 * nennt eine Zeit, die der Anwender nicht erreicht hat. Aus demselben Grund
 * rechnet `alsDauer` im Ablauf mit `Math.trunc`.
 *
 * **Die Minute erscheint erst, wenn es eine gibt.** Ein Einsteiger braucht für
 * einen Durchgang zwei bis fünf Minuten, ein Geübter zwanzig Sekunden; «0:19,4»
 * wäre für den einen umständlich und «187,4» für den anderen unlesbar.
 */
export function alsZeit(ms, { stellen = 1, trenner = ',' } = {}) {
  const gesamt = Math.max(0, Math.trunc(ms) || 0);
  const faktor = 10 ** stellen;
  const bruch =
    stellen === 0
      ? ''
      : `${trenner}${String(Math.floor(gesamt / (1000 / faktor)) % faktor).padStart(stellen, '0')}`;
  const sekundenGesamt = Math.floor(gesamt / 1000);
  const minuten = Math.floor(sekundenGesamt / 60);
  const sekunden = sekundenGesamt % 60;
  if (minuten === 0) return `${sekunden}${bruch}`;
  return `${minuten}:${String(sekunden).padStart(2, '0')}${bruch}`;
}

/**
 * Eine Zeit mit ihrer Einheit, wie sie in Ergebnis, Verlauf und Vergleich
 * steht: «12,34 s» unter einer Minute, «2:13,45» ab einer Minute.
 *
 * **Die Einheit kommt aus der Rechnung und nicht aus dem Satz**, seit 4T-0530.
 * Bis dahin hängten die Bausteine « s» an jede Zeit, und ab einer Minute stand
 * «2:13,45 s» da, eine Minutenangabe mit der Einheit Sekunde; für Einsteiger
 * mit zwei bis fünf Minuten je Durchgang der Regelfall. Die Form mit
 * Doppelpunkt trägt ihre Einheit in sich.
 */
export function alsZeitMitEinheit(ms, optionen = {}) {
  const zeit = alsZeit(ms, optionen);
  return zeit.includes(':') ? zeit : `${zeit} s`;
}

/** Genauigkeit der laufenden Uhr, der Inspektionszeit und des Ergebnisses. */
const STELLEN_LAUFEND = 1;
const STELLEN_INSPEKTION = 0;
const STELLEN_ERGEBNIS = 2;

/**
 * Eine abgelegte Dauer als Text, mit dem Trenner der Sprache.
 *
 * **Dieselbe Genauigkeit wie beim Ergebnis**, seit 4T-0153, denn es ist
 * dieselbe Größe: eine gemessene Zeit, die stillsteht. Eine zweite Konstante
 * dafür wäre eine zweite Wahrheit über die Genauigkeit einer Messung. **Der
 * Durchschnitt wird ebenso behandelt**, obwohl er eine Bruchzahl ist; `alsZeit`
 * schneidet ab, und eine vorher gerundete Zahl wäre danach zweimal gerundet.
 */
const zeitText = (ms, text) =>
  alsZeitMitEinheit(ms, { stellen: STELLEN_ERGEBNIS, trenner: text('zeitnahme.trenner') });

/**
 * Die verbleibende Frist, auf ganze Sekunden aufgerundet.
 *
 * **Aufgerundet und nicht abgeschnitten**, und das ist die eine Stelle, an der
 * die Zeitnahme rundet. Eine Frist von 15 Sekunden stünde abgeschnitten schon
 * in ihrer ersten Millisekunde auf «14», und der Anwender läse eine Zahl, die
 * er nicht eingestellt hat. Aufgerundet beginnt sie bei 15 und endet bei 1; die
 * Null erscheint nie, denn dann läuft bereits die Messung.
 */
const alsFrist = (ms) => Math.ceil(Math.max(0, ms) / 1000) * 1000;

/**
 * Rechnet den Stand des Bereichs.
 *
 * `wege` ist die vollständige Liste der Messarten, jede mit `kennung` und
 * `beendetSelbst`. `weg` ist die geltende Messart oder `null`, `dauer` die
 * verstrichene Messzeit in Millisekunden, `ergebnis` das abgeschlossene
 * Ergebnis oder `null`.
 *
 * `vorbereitet`, `inspiziert` und `laeuft` sagen, wo der Durchgang steht. Alle
 * drei kommen von außen und werden nicht aus den Zeiten erraten: Eine Dauer von
 * null steht am Anfang jeder Messung und unterschiede sie nicht, und eine
 * verbleibende Frist von null heißt sowohl «keine Inspektion» als auch «die
 * letzte Millisekunde».
 *
 * **Ein Widerspruch ist ein Befund und kein stiller Rückfall**, wie bei
 * `trainingsstand` die unbekannte Stufe. Er kann nur aus einem Fehler der
 * Verdrahtung stammen, und ein Rückfall sähe aus wie ein richtiger Schritt.
 */
export function zeitnahmestand({
  wege,
  weg = null,
  vorbereitet = false,
  inspiziert = false,
  laeuft = false,
  dauer = 0,
  verbleibend = 0,
  ergebnis = null,
  verfahren = [],
  gewaehltesVerfahren = null,
} = {}) {
  if (!Array.isArray(wege) || wege.length === 0) {
    throw new RangeError('Ohne Messart gibt es keine Zeitnahme');
  }
  // Das Verfahren, seit 4T-0307. **Eine Wahl, die nicht in der Liste steht, ist
  // ein Befund**, wie eine unbekannte Messart; ohne Liste gibt es keine Wahl.
  if (verfahren.length > 0 && !verfahren.includes(gewaehltesVerfahren)) {
    throw new RangeError(`Unbekanntes Verfahren: ${gewaehltesVerfahren}`);
  }
  if (weg !== null && !wege.some((eintrag) => eintrag.kennung === weg)) {
    throw new RangeError(`Unbekannte Messart: ${weg}`);
  }
  // **Die drei Flaggen werden gezählt und nicht paarweise verglichen.** Drei
  // Paare wären drei Stellen für eine Aussage, und ein Bruch an einer von ihnen
  // sagte nicht, welche die Aussage hält.
  const offen = [vorbereitet, inspiziert, laeuft].filter(Boolean);
  if (offen.length > 1) {
    throw new RangeError('Ein Durchgang steht in genau einem Schritt');
  }
  // Ein Durchgang ohne Messart kann es nicht geben: `begin` weist eine
  // unbekannte ab, und die Wahl der Messart ist es, die den Durchgang eröffnet.
  if (offen.length > 0 && weg === null) {
    throw new RangeError('Ein Durchgang ohne Messart');
  }

  const schritt = laeuft
    ? ZEITSCHRITTE.LAEUFT
    : inspiziert
      ? ZEITSCHRITTE.INSPEKTION
      : vorbereitet
        ? ZEITSCHRITTE.VORBEREITET
        : ergebnis !== null
          ? ZEITSCHRITTE.FERTIG
          : ZEITSCHRITTE.BEREIT;

  // **Die Messart als Eintrag und nicht als Kennung**, denn gebraucht wird ihr
  // Feld `beendetSelbst`. Sie steht hier einmal; zweimal gesucht liefen die
  // beiden Stellen früher oder später auseinander.
  const gewaehlterWeg = wege.find((eintrag) => eintrag.kennung === weg) ?? null;
  const inRuhe = schritt === ZEITSCHRITTE.BEREIT || schritt === ZEITSCHRITTE.FERTIG;

  return {
    schritt,
    // Die Messarten stehen immer im Stand, auch wenn die Wahl gerade nicht greift:
    // Wer sie beim Wechsel des Schrittes aus dem Baum nähme, baute sie danach
    // neu auf und setzte dabei den Bildlauf zurück.
    wege: wege.map((eintrag) => ({
      kennung: eintrag.kennung,
      gewaehlt: eintrag.kennung === weg,
    })),
    weg,
    wahlOffen: inRuhe,
    // **Die Wahl des Verfahrens steht, wo die Messarten stehen**, seit 4T-0307: Die
    // Messarten eröffnen den Durchgang, und eine Wahl danach käme zu spät. Während
    // des Durchgangs nennt der Stand das festgehaltene Verfahren weiter, damit
    // die Marke es zeigen kann.
    verfahren: verfahren.map((kennung) => ({
      kennung,
      gewaehlt: kennung === gewaehltesVerfahren,
    })),
    gewaehltesVerfahren: verfahren.length > 0 ? gewaehltesVerfahren : null,
    losOffen: schritt === ZEITSCHRITTE.VORBEREITET,
    // **Der Griff für das vorzeitige Ende der Inspektion**, seit 4T-0148. Er
    // steht allein dort: `start` weist ihn in jeder anderen Phase ab, und eine
    // Schaltfläche, die nichts tut, sieht aus wie eine, die etwas tut.
    jetztOffen: schritt === ZEITSCHRITTE.INSPEKTION,
    abbruchOffen: !inRuhe,
    // **Am eigenen Würfel beendet allein der Anwender**, und das ist die eine
    // Frage, die die Messart trennt. Am Bildschirm hält der gelöste Zustand die Uhr
    // an; ein Griff daneben hielte sie an, ohne dass gelöst wäre.
    //
    // **In der Inspektion steht er in keiner der beiden Messarten**, denn `finish`
    // greift allein in der Messung: Wer ihn dort drückte, hielte eine Uhr an,
    // die noch nicht läuft.
    fertigOffen: schritt === ZEITSCHRITTE.LAEUFT && gewaehlterWeg?.beendetSelbst === true,
    // **Die Uhr steht im Ergebnisschritt still und nicht auf der Ergebniszahl.**
    // Beide zeigten dieselbe Zeit, und zwei Knoten mit einer Zahl sind zwei
    // Wahrheiten über sie. Die genaue Zahl steht im Ergebnis, das seine Messart
    // mitnennt; die laufende Uhr nennt sie nicht, denn dort steht sie darüber.
    //
    // **In der Inspektion zeigt dasselbe Feld die verbleibende Frist**, seit
    // 4T-0148 und mit eigener Art: Die Zahl steht dort für etwas anderes, und
    // die Anzeige benennt sie danach.
    uhr:
      schritt === ZEITSCHRITTE.FERTIG
        ? null
        : schritt === ZEITSCHRITTE.INSPEKTION
          ? {
              ms: alsFrist(verbleibend),
              stellen: STELLEN_INSPEKTION,
              art: ZEITANZEIGE.VERBLEIBEND,
            }
          : {
              ms: schritt === ZEITSCHRITTE.LAEUFT ? dauer : 0,
              stellen: STELLEN_LAUFEND,
              art: ZEITANZEIGE.VERSTRICHEN,
            },
    ergebnis:
      schritt === ZEITSCHRITTE.FERTIG
        ? { weg: ergebnis.weg, ms: ergebnis.dauer, stellen: STELLEN_ERGEBNIS }
        : null,
    // Der Schlüssel des Hinweises und nicht sein Wortlaut. Die beiden Messarten
    // verlangen Verschiedenes: Am Bildschirm hält die Uhr von selbst an, am
    // eigenen Würfel drückt der Anwender. Ein Hinweis für beide träfe keinen.
    hinweis: inRuhe ? schritt : `${schritt}.${weg}`,
  };
}

/**
 * Ein Kalenderzeitpunkt als Text, in Ortszeit und im Format der Sprache.
 *
 * `iso` ist der abgelegte Zeitpunkt, also UTC nach ISO 8601; `gebiet` das
 * Gebietskennzeichen aus dem Sprachbaum, etwa `de-DE`.
 *
 * **Die Ortszeit gehört in die Anzeige und nicht in die Ablage**, nach
 * Abschnitt H der globalen Projektstandards. Abgelegt wird in UTC, damit die
 * Reihenfolge über Zeitumstellungen hinweg stimmt; gelesen wird, was der
 * Anwender auf seiner Uhr gesehen hat. **Das Gebietskennzeichen steht im
 * Sprachbaum**, wie der Dezimaltrenner und aus demselben Grund: Die
 * Schreibweise eines Datums ist eine Sprachfrage, und diese Rechnung kennt
 * keine Sprache.
 *
 * **Ohne Sekunden**, seit 4T-0153. Sie sagen an einem Kalenderzeitpunkt nichts
 * aus; die Dauer misst die andere Spalte.
 *
 * **Ein unbrauchbarer Zeitpunkt gibt die leere Zeichenkette und wirft nicht.**
 * Er kommt aus einer Datei, die ein Anwender bearbeitet haben kann, und
 * `readHistory` lässt einen solchen Eintrag gar nicht erst herein; eine
 * Abweisung an dieser Stelle kostete die ganze Liste.
 */
export function alsZeitpunkt(iso, gebiet) {
  const zeit = new Date(iso);
  if (Number.isNaN(zeit.getTime())) return '';
  return zeit.toLocaleString(gebiet, {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

/**
 * Wie viele Versuche die Liste je Messart zeigt.
 *
 * **Zwölf, und die Zahl ist begründet:** Es ist das größere der beiden Fenster
 * aus `AVERAGE_WINDOWS`, und damit sieht der Anwender genau die Versuche, aus
 * denen die angezeigten Zahlen entstehen, und keinen mehr. Entschieden vom
 * Product Owner am 2026-09-03.
 *
 * **Alle zu zeigen ist nicht darstellbar.** Der Verlauf hält bis zu
 * `HISTORY_LIMIT` Versuche je Messart, und tausend Zeilen wären gemessen über
 * 21 000 px; mit zwölf Zeilen je Messart steht der Bereich bei 1125 px. **Fünf
 * wäre die halbe Auskunft**, denn der Durchschnitt über zwölf stünde dann über
 * einer Liste, die ihn nicht belegt.
 *
 * **Die Zahl steht hier und nicht in `AVERAGE_WINDOWS`.** Jene Liste sagt,
 * welche Durchschnitte gerechnet werden; diese Zahl, wie viel Platz die Anzeige
 * hat. Dass beide heute übereinstimmen, ist eine Entscheidung und keine
 * Ableitung, und `src/timing` kennt keine Höhe.
 */
export const VERLAUF_ZEILEN = 12;

/** Ein abgelegter Versuch, wie die Anzeige ihn liest. */
const alsVersuch = ({ index, duration, at, method = null }) => ({
  // **Die laufende Nummer und die Stelle sind zwei Dinge und nicht eines.** Der
  // Anwender zählt seine Durchgänge von eins an, und das ist die Auskunft; die
  // Stelle im Bestand beginnt bei null und ist der Griff, mit dem `discard` in
  // `timing/history.js` den Versuch verwirft. Sie steht seit 4T-0154 dabei.
  // **Die Anzeige rechnet damit nicht**: Eine Anzeige, die aus der Nummer die
  // Stelle errechnet, wäre eine zweite Wahrheit über die Zählweise.
  nummer: index + 1,
  stelle: index,
  ms: duration,
  zeitpunkt: at,
  // Das Verfahren seit 4T-0307, `null` für einen Versuch ohne Angabe.
  verfahren: method,
});

/**
 * Rechnet den Stand des Zeitverlaufs.
 *
 * `wege` ist die vollständige Liste der Messarten wie bei `zeitnahmestand`,
 * `verlauf` die Auskunft je Messart, wie die Verdrahtung sie aus `timing/history.js`
 * holt: `{ kennung, versuche, bestzeit, schnitte }` mit den Versuchen als
 * `{ index, duration, at }` in der Reihenfolge des Entstehens, der Bestzeit in
 * derselben Gestalt oder `null` und den Schnitten als `{ fenster, ms }`, wobei
 * `ms` auch `null` sein darf.
 *
 * **Sie rechnet und reicht nicht durch:** die laufende Nummer je Versuch, die
 * Reihenfolge der Anzeige, die Grenze der gezeigten Zeilen, wie viele darüber
 * hinaus abgelegt sind, ob eine Messart leer ist und ob es überhaupt einen Versuch
 * gibt.
 *
 * **Der jüngste Versuch steht oben.** Abgelegt wird in der Reihenfolge des
 * Entstehens, weil die Durchschnitte über die letzten laufen; gelesen wird von
 * hinten, denn wer gerade gemessen hat, sucht seine eigene Zeit und nicht die
 * vom vorigen Monat.
 *
 * **Eine fehlende Auskunft ist ein Befund und keine leere Liste**, wie die
 * fehlenden Messwerte in `trainingsstand`. Sie kann nur aus einem Fehler der
 * Verdrahtung stammen, und ein stiller Rückfall sähe aus wie eine Messart, in
 * der noch nie gemessen wurde.
 */
export function zeitverlaufstand({ wege, verlauf = [], zeilen = VERLAUF_ZEILEN } = {}) {
  if (!Array.isArray(wege) || wege.length === 0) {
    throw new RangeError('Ohne Messart gibt es keinen Verlauf');
  }
  if (!Number.isInteger(zeilen) || zeilen < 1) {
    throw new RangeError(`Keine Zahl gezeigter Versuche: ${zeilen}`);
  }
  const auskunftVon = new Map(verlauf.map((eintrag) => [eintrag.kennung, eintrag]));
  const gerechnet = wege.map(({ kennung }) => {
    const auskunft = auskunftVon.get(kennung);
    if (auskunft === undefined) {
      throw new RangeError(`Ohne Auskunft für die Messart: ${kennung}`);
    }
    const versuche = auskunft.versuche ?? [];
    const gezeigt = versuche.slice(-zeilen).reverse().map(alsVersuch);
    return {
      kennung,
      leer: versuche.length === 0,
      // **Die Bestzeit trägt Nummer und Zeitpunkt mit.** Sie wird über alle
      // gehaltenen Versuche gerechnet und kann damit älter sein als die
      // gezeigte Liste; ohne ihre Nummer wäre nicht zu sagen, welcher Durchgang
      // sie war.
      bestzeit: auskunft.bestzeit ? alsVersuch(auskunft.bestzeit) : null,
      schnitte: (auskunft.schnitte ?? []).map(({ fenster, ms }) => ({
        fenster,
        ms: ms ?? null,
      })),
      // **Bestzeit und Durchschnitte je Verfahren**, seit 4T-0307, in der
      // Reihenfolge, in der die Verdrahtung sie bringt. Die Anzeige liest
      // allein diese; die beiden Felder darüber bleiben für eine Auskunft ohne
      // Verfahren und sind dann die der Versuche ohne Angabe.
      jeVerfahren: (auskunft.jeVerfahren ?? []).map((eintrag) => ({
        verfahren: eintrag.verfahren,
        bestzeit: eintrag.bestzeit ? alsVersuch(eintrag.bestzeit) : null,
        schnitte: (eintrag.schnitte ?? []).map(({ fenster, ms }) => ({ fenster, ms: ms ?? null })),
      })),
      zeilen: gezeigt,
      // Wie viele Versuche abgelegt sind, wenn die Liste nicht alle zeigt.
      // **Die Gesamtzahl und nicht die Differenz**, denn genau die will der
      // Anwender wissen: wie viele er insgesamt gemessen hat.
      gesamt: versuche.length,
      mehr: versuche.length > gezeigt.length,
    };
  });
  return { gebucht: gerechnet.some((weg) => !weg.leer), wege: gerechnet };
}

/**
 * Die beiden Signale des Tons, aus 4T-0149.
 *
 * Abschnitt 4 des Einstellungs-Katalogs nennt zwei und keines mehr: das Ende
 * der Inspektionszeit und den gelösten Würfel. Ein Klickgeräusch je Zug wird
 * dort ausdrücklich verworfen, weil es bei hundertdreißig Zügen zur Qual wird.
 */
export const ZEITSIGNALE = { START: 'start', GELOEST: 'geloest' };

/**
 * Welches Signal ein Wechsel des Schrittes auslöst, oder `null`.
 *
 * **Die Deutung steht hier und nicht im Ton**, denn wer einen Wechsel deutet,
 * muss die Schritte kennen. Ein zweites Modul mit denselben Kennungen wäre eine
 * zweite Wahrheit über sie; `view/ton.js` bekommt deshalb einen Bezeichner und
 * keine Lage.
 *
 * **Der Beginn der Messung klingt, gleich wodurch er kommt.** Entschieden vom
 * Product Owner am 2026-09-03: Das Signal sagt «die Uhr läuft jetzt» und nicht
 * «deine Frist ist um». Wer vorzeitig startet, hat danach die Hände am Würfel
 * und sieht nicht mehr auf den Bildschirm; und eine Regel ist leichter zu
 * lernen als zwei. Damit klingt es auch bei abgeschalteter Inspektionszeit.
 *
 * **Das Ende klingt allein dort, wo das Programm es selbst bemerkt hat**, also
 * am Bildschirm. Am eigenen Würfel drückt der Anwender; ein Signal wäre die
 * Antwort auf seinen eigenen Griff. Das ist dieselbe Trennung, die der ganze
 * Ablauf führt, und sie kommt aus derselben Quelle: `beendetSelbst`.
 */
export function zeitsignal({ vorher = null, jetzt = null, weg = null, wege = [] } = {}) {
  if (vorher === jetzt) return null;
  if (jetzt === ZEITSCHRITTE.LAEUFT) return ZEITSIGNALE.START;
  if (jetzt !== ZEITSCHRITTE.FERTIG || vorher !== ZEITSCHRITTE.LAEUFT) return null;
  const gewaehlterWeg = wege.find((eintrag) => eintrag.kennung === weg) ?? null;
  return gewaehlterWeg?.beendetSelbst === true ? null : ZEITSIGNALE.GELOEST;
}

/**
 * Baut den Bereich der Zeitnahme und liefert seine Bedienung.
 *
 * `handlungen` trägt sieben Rückrufe: `waehle(kennung)`, `starte()`, `jetzt()`,
 * `beende()` und `brich()` für den Durchgang, dazu seit 4T-0154
 * `verwirf(weg, stelle)` und `loesche()` für den Verlauf. Keiner liefert etwas
 * zurück; was daraus folgt, kommt beim nächsten `zeige` oder `zeigeVerlauf`
 * wieder herein.
 *
 * **Die Rückfrage vor dem Löschen gehört nicht hierher.** `loesche` meldet
 * allein den Griff; dass danach gefragt wird und was eine abgelehnte Antwort
 * bedeutet, entscheidet die Verdrahtung. Dieselbe Trennung wie bei `waehle`
 * und der Verwürfelung.
 *
 * **Die Verwürfelung gehört nicht hierher.** `waehle` meldet allein die Wahl;
 * dass daraufhin verwürfelt wird, entscheidet die Verdrahtung, und sie
 * entscheidet auch, was mit einer abgelehnten Rückfrage geschieht.
 */
/**
 * Der Name eines Verfahrens, seit 4T-0307.
 *
 * **Aus den Namen der Bereiche und nicht aus eigenen Bausteinen**: `bereich.cfop`,
 * `bereich.roux` und `bereich.zz` benennen die Verfahren in Marke und Wahl, und
 * `bereich.anfaengerverfahren` den Bereich des Anfängerverfahrens. Ein zweiter
 * Satz Namen liefe ihnen davon. `null` ist ein Versuch ohne Angabe.
 */
export function verfahrensname(verfahren, text) {
  if (verfahren === null) return text('zeitnahme.verfahrenOhne');
  return text(verfahren === 'beginner' ? 'bereich.anfaengerverfahren' : `bereich.${verfahren}`);
}

export function erzeugeZeitnahmeBereich(dokument, handlungen) {
  const knoten = dokument.createElement('div');
  knoten.className = 'zeitnahme';

  const bau = (art, klasse, elternteil) => {
    const element = dokument.createElement(art);
    element.className = klasse;
    elternteil.append(element);
    return element;
  };

  /** Legt eine Schaltfläche an und hängt ihren Rückruf ein. */
  const knopf = (elternteil, handlung) => {
    const element = dokument.createElement('button');
    element.type = 'button';
    element.addEventListener('click', handlung);
    elternteil.append(element);
    return element;
  };

  // **Eine Reihe von Schaltflächen und keine Segmente.** Der Segmentschalter
  // des Trainings hält einen Zustand, der zwischen den Aufgaben stehen bleibt;
  // diese beiden eröffnen einen Durchgang und sind damit Griffe wie
  // «Verwürfeln». Die Messart gehört zum Versuch und nicht zur Person, entschieden
  // vom Product Owner am 2026-09-02.
  // Die Wahl des Verfahrens, 4T-0307. **Ein Segmentschalter und keine
  // Schaltflächen**, anders als die Messarten darunter: Sie eröffnet keinen
  // Durchgang, sondern bleibt zwischen den Durchgängen stehen, und genau das
  // ist die Bauart des Segmentschalters im Training. **Sie steht über den
  // Messarten**, denn die Messarten eröffnen den Durchgang, und das Verfahren gehört zu
  // ihm.
  const verfahrenMarke = bau('p', 'zeitnahme-verfahren-marke', knoten);
  const verfahrenKnoten = bau('div', 'segmente zeitnahme-verfahren', knoten);
  verfahrenKnoten.role = 'group';
  /** Die Segmente der Verfahren, nach Kennung. Sie entstehen einmal. */
  const verfahrenSegmente = new Map();

  const wegeKnoten = bau('div', 'datei-reihe zeitnahme-wege', knoten);
  /** Die Schaltflächen der Messarten, nach Kennung. Sie entstehen einmal. */
  const wegSchaltflaechen = new Map();

  const wegMarke = bau('p', 'zeitnahme-weg leise', knoten);

  // **Die laufende Uhr bekommt keine Ansage.** Sie ändert sich zehnmal in der
  // Sekunde, und eine Vorlesehilfe, die das mitspricht, ist unbenutzbar. Ihren
  // Namen trägt sie über `aria-label`, damit sie beim Anspringen benannt ist,
  // und seit 4T-0148 wechselt er mit der Art: Dieselbe Stelle zeigt in der
  // Inspektion die verbleibende Frist, und «Verstrichene Zeit» wäre dort das
  // Gegenteil dessen, was dasteht.
  //
  // **`timer` ist die Rolle dafür**, seit 4T-0767: Sie trägt einen Namen, den
  // ein Absatz nicht tragen darf, und ist von sich aus stumm.
  const uhrKnoten = bau('p', 'zeitnahme-uhr', knoten);
  uhrKnoten.setAttribute('role', 'timer');

  // **Das Ergebnis dagegen wird angesagt**, wie die Rückmeldung im
  // Stufenbereich: Es erscheint einmal, und wer beim Lösen den Blick am Würfel
  // hatte, bekäme es sonst gar nicht mit.
  const ergebnisKnoten = bau('p', 'zeitnahme-ergebnis', knoten);
  ergebnisKnoten.setAttribute('role', 'status');

  // **Die Verwürfelung steht bei dem Knopf, vor dem sie gebraucht wird**, seit 4T-0850:
  // Am eigenen Würfel dreht der Anwender sie nach. Bis dahin stand sie allein unter den
  // Zugtasten, am Telefon mehrere Bildschirme entfernt.
  const folgeKnoten = bau('p', 'verwuerfelung', knoten);
  const folgeMarke = bau('span', '', folgeKnoten);
  folgeKnoten.append(' ');
  const folgeZuege = bau('span', 'notation', folgeKnoten);

  const steuerung = bau('div', 'datei-reihe zeitnahme-steuerung', knoten);
  const knopfLos = knopf(steuerung, () => handlungen.starte());
  const knopfJetzt = knopf(steuerung, () => handlungen.jetzt());
  let beginn = null;
  let gemessenerWeg = null;
  const nachDerSchonfrist = (handlung) => () => {
    if (beginn === null || performance.now() - beginn >= SCHONFRIST) handlung();
  };
  const knopfFertig = knopf(
    steuerung,
    nachDerSchonfrist(() => handlungen.beende()),
  );
  const knopfAbbruch = knopf(
    steuerung,
    nachDerSchonfrist(() => handlungen.brich()),
  );
  knopfAbbruch.className = 'ruhend';

  // **Angesagt**, seit 4T-0798: Nach der Inspektionszeit beginnt die Messung von
  // selbst, und der Ton dazu ist ab Werk aus.
  const hinweisKnoten = bau('p', 'erklaerung', knoten);
  hinweisKnoten.setAttribute('role', 'status');

  // Der Verlauf, aus 4T-0153. **Er steht unter dem Hinweis und nicht über der
  // Steuerung.** Sonst schöbe er die Griffe «Jetzt starten», «Fertig» und
  // «Abbrechen» von gemessenen 331 px auf über 1200 px, und der Anwender müsste
  // mitten in einer Messung rollen, um sie zu beenden.
  //
  // **Ein Aufklapper, zugeklappt als Vorgabe**, entschieden vom Product Owner
  // am 2026-09-03 auf eine Messung hin: Zugeklappt kostet der Verlauf 49 px und
  // der Bereich steht in Ruhe bei 263 px statt 214; offen kostet er bei zwölf
  // Zeilen je Messart 911 px und bringt den Bereich auf 1125 px, mehr als eine
  // Bildschirmhöhe des Messfalls. Dieselbe Lage und dieselbe Entscheidung wie
  // bei der Messwerte-Tabelle des Trainings seit 4T-0143.
  //
  // **Der Zustand wird hier nicht gesetzt und in `zeigeVerlauf` nicht
  // angefasst**, wie dort: Ein Aufklapper, den das Zeichnen mitsetzte, ginge
  // wieder zu, sobald der Anwender ihn geöffnet hat. Deshalb steht hier auch
  // kein `open = false`; die Vorgabe eines `details` ist zu.
  const verlaufKlappe = bau('details', 'klappe zeitnahme-verlauf', knoten);
  const verlaufMarke = dokument.createElement('summary');
  verlaufKlappe.append(verlaufMarke);
  const verlaufTitel = bau('h3', 'zeitnahme-verlauf-marke', verlaufMarke);
  const verlaufErklaerung = bau('p', 'erklaerung', verlaufKlappe);

  /**
   * Die Stücke je Messart, nach Kennung.
   *
   * **Sie entstehen einmal**, wie die Schaltflächen der Messarten: Es gibt genau
   * zwei Messarten, und sie wechseln nicht. Was je Zeichnung wechselt, sind die
   * Texte und die Zeilen der Tabelle.
   */
  const verlaufWege = new Map();

  /**
   * Verwirft den Versuch eines Griffs, aber keinen zweiten gleich danach.
   *
   * **Derselbe Griff steht danach am nächsten Versuch**, und ohne Rückfrage nahm
   * ein Doppelklick deshalb zwei Zeiten, seit Release 2, behoben mit 4T-0802.
   */
  let verworfenUm = -Infinity;
  function verwirfEinen(kennung, griff) {
    const stelle = Number(griff.dataset.stelle);
    if (!Number.isInteger(stelle) || performance.now() - verworfenUm < DOPPELKLICK) return false;
    verworfenUm = performance.now();
    handlungen.verwirf(kennung, stelle);
    return true;
  }

  // Das Löschen des ganzen Verlaufs, 4T-0154. **Es steht unter den beiden Messarten
  // und in derselben Klappe**, denn was es löscht, ist das, was darüber steht;
  // im Bereich «Bedienung» stünde es zwei Bereiche entfernt von den Zeiten, die
  // es trifft. Dieselbe Lage und dieselbe Begründung wie beim Zurücksetzen der
  // Messwerte seit 4T-0144.
  //
  // **In einer Reihe wie die Griffe der Zeitnahme**, obwohl es nur einer ist:
  // `.datei-reihe` trägt im Bestand den Abstand nach oben und die Ausrichtung,
  // und eine zweite Bauform für dieselbe Lage müsste der Anwender lernen.
  const loeschenReihe = bau('div', 'datei-reihe zeitnahme-verlauf-loeschen', verlaufKlappe);
  const knopfLoeschen = knopf(loeschenReihe, () => handlungen.loesche());
  knopfLoeschen.className = 'ruhend';

  /** Baut die Stücke einer Messart und hängt sie vor die Reihe zum Löschen. */
  function baueVerlaufWeg() {
    // **Eingefügt und nicht angehängt**, denn die Reihe zum Löschen steht
    // bereits da und gehört unter die Messarten. Ein Anhängen schöbe sie über sie.
    const block = dokument.createElement('div');
    block.className = 'zeitnahme-verlauf-weg';
    verlaufKlappe.insertBefore(block, loeschenReihe);
    const marke = bau('h4', 'zeitnahme-verlauf-wegmarke', block);
    // **Der eigene Wortlaut für die leere Messart**, entschieden vom Product Owner
    // am 2026-09-03 in derselben Haltung wie bei `averageOf`: Kein Versuch ist
    // nicht dasselbe wie eine Zeit von null.
    const leer = bau('p', 'zeitnahme-verlauf-leer', block);
    // **Eine Beschreibungsliste und keine Textzeile.** Bestzeit und die beiden
    // Durchschnitte sind je ein Name und ein Wert, und genau dafür gibt es
    // `dl`; die Vorlesehilfe bekommt die Zuordnung damit von selbst, wie die
    // Tabelle sie über `scope` bekommt. Eine Zeile aus Fließtext müsste sie in
    // jedem Wert wiederholen.
    const kennzahlen = bau('dl', 'zeitnahme-verlauf-kennzahlen', block);
    // **Ein Rahmen um die Tabelle**, seit 4T-0371: Er rollt waagerecht, wo fünf
    // Spalten nicht nebeneinander passen, etwa bei 390 px. Die Tabelle bleibt
    // dabei eine Tabelle, für die Vorlesehilfe wie für das Auge.
    const rahmen = bau('div', 'zeitnahme-verlauf-rahmen', block);
    const tabelle = bau('table', 'zeitnahme-verlauf-tabelle', rahmen);
    const kopfteil = dokument.createElement('thead');
    const kopf = dokument.createElement('tr');
    kopfteil.append(kopf);
    // **Vier Spalten seit 4T-0154**, die vierte für den Griff zum Verwerfen.
    // Ihre Kopfzelle bleibt leer: Sie benennt keine Auskunft, sondern trägt
    // eine Handlung, und ein Wort darüber stünde einmal für zwölf gleiche
    // Griffe. **Sie ist deshalb auch kein `th`**, seit 4T-0767: Ein leerer Kopf
    // kündigt der Vorlesehilfe eine Auskunft an, die es nicht gibt.
    // **Fünf seit 4T-0307**, das Verfahren zwischen Zeit und Zeitpunkt.
    const spalten = ['nummer', 'zeit', 'verfahren', 'zeitpunkt', 'griff'].map((art) => {
      const zelle = dokument.createElement(art === 'griff' ? 'td' : 'th');
      if (art !== 'griff') zelle.scope = 'col';
      kopf.append(zelle);
      return zelle;
    });
    const rumpf = dokument.createElement('tbody');
    tabelle.append(kopfteil, rumpf);
    const mehr = bau('p', 'erklaerung zeitnahme-verlauf-mehr', block);
    return { marke, leer, kennzahlen, paare: [], tabelle, spalten, rumpf, zeilen: [], mehr };
  }

  /** Eine Zeile der Tabelle, mit ihren vier Zellen. */
  function baueVerlaufZeile(rumpf, kennung) {
    const zeile = dokument.createElement('tr');
    const nummer = dokument.createElement('th');
    nummer.scope = 'row';
    nummer.className = 'zeitnahme-verlauf-nummer';
    const zeit = dokument.createElement('td');
    zeit.className = 'zeitnahme-verlauf-zeit';
    const verfahren = dokument.createElement('td');
    verfahren.className = 'zeitnahme-verlauf-verfahren';
    const zeitpunkt = dokument.createElement('td');
    zeitpunkt.className = 'zeitnahme-verlauf-zeitpunkt';
    const griffZelle = dokument.createElement('td');
    griffZelle.className = 'zeitnahme-verlauf-griff';
    // **Die Stelle sitzt am Knoten und nicht in einer geschlossenen Größe**,
    // damit sich von Hand prüfen lässt, welcher Griff welchen Versuch verwirft,
    // ohne den Wortlaut der Sprache zu kennen. Dieselbe Bauform wie `data-fall`
    // an den Zeilen der Messwerte-Tabelle und `data-weg` an der Wahl darüber.
    const griff = knopf(griffZelle, () => verwirfEinen(kennung, griff));
    griff.className = 'zeitnahme-verlauf-verwerfen';
    zeile.append(nummer, zeit, verfahren, zeitpunkt, griffZelle);
    rumpf.append(zeile);
    return { zeile, nummer, zeit, verfahren, zeitpunkt, griff };
  }

  /** Ein Paar aus Name und Wert in der Kennzahlenliste. */
  function baueVerlaufPaar(liste, kennung) {
    // **Der Umschlag um Name und Wert ist erlaubt und nötig**: Er hält das Paar
    // zusammen, damit der Abstand innerhalb eines Paares kleiner ist als der
    // zwischen zwei Paaren. Ohne ihn wäre «Bestzeit» von seiner Zahl so weit
    // entfernt wie von der nächsten Kennzahl.
    const paar = bau('div', 'zeitnahme-verlauf-kennzahl', liste);
    const marke = dokument.createElement('dt');
    const wert = dokument.createElement('dd');
    paar.append(marke, wert);
    // **Die Zahl bekommt einen eigenen Knoten**, weil der Griff daneben in
    // dieselbe Zelle gehört: Ein `button` als Geschwister des `dd` wäre in
    // einer Beschreibungsliste kein zulässiger Inhalt.
    const zahl = bau('span', 'zeitnahme-verlauf-wert', wert);
    // Was die Vorlesehilfe statt der Zahl sagt, seit 4T-0767 als Text daneben.
    // **Nicht als Name an der Zahl**: Ein `span` hat keine Rolle, darf keinen
    // Namen tragen, und eine Vorlesehilfe darf ihn übergehen.
    const gelesen = bau('span', 'nur-gelesen', wert);
    // **Auch die Bestzeit lässt sich verwerfen**, entschieden vom Product Owner
    // am 2026-09-03. Sie wird über alle gehaltenen Versuche gerechnet und kann
    // älter sein als die gezeigte Liste; ein versehentlich beendeter Versuch
    // von einer Sekunde wäre sonst nach zwölf weiteren Durchgängen dauerhaft
    // Bestzeit und nicht mehr zu löschen. **Nur die Bestzeit trägt einen
    // Griff**, denn ein Durchschnitt ist kein Versuch und hat keine Stelle.
    //
    // Danach auf den Kopf der Klappe, seit 4T-0803: Derselbe Griff steht womöglich
    // an der Bestzeit eines anderen Verfahrens.
    const griff = knopf(wert, () => {
      if (verwirfEinen(kennung, griff) && griff.matches(':focus-visible')) uebergib(verlaufMarke);
    });
    griff.className = 'zeitnahme-verlauf-verwerfen';
    return { marke, zahl, gelesen, griff };
  }

  function baueVerfahren(stand, text) {
    if (verfahrenSegmente.size !== stand.verfahren.length) {
      verfahrenKnoten.textContent = '';
      verfahrenSegmente.clear();
      for (const eintrag of stand.verfahren) {
        const element = knopf(verfahrenKnoten, () => handlungen.waehleVerfahren(eintrag.kennung));
        // Die Kennung am Knoten, wie bei den Messarten, damit sich von Hand prüfen
        // lässt, welches Verfahren gewählt ist.
        element.dataset.verfahren = eintrag.kennung;
        verfahrenSegmente.set(eintrag.kennung, element);
      }
    }
    for (const eintrag of stand.verfahren) {
      const element = verfahrenSegmente.get(eintrag.kennung);
      beschrifte(element, verfahrensname(eintrag.kennung, text));
      element.setAttribute('aria-pressed', String(eintrag.gewaehlt));
    }
    verfahrenKnoten.setAttribute('aria-label', text('zeitnahme.verfahrenMarke'));
  }

  function baueWege(stand, text) {
    if (wegSchaltflaechen.size !== stand.wege.length) {
      wegeKnoten.textContent = '';
      wegSchaltflaechen.clear();
      for (const eintrag of stand.wege) {
        const element = knopf(wegeKnoten, () => handlungen.waehle(eintrag.kennung));
        // Die Kennung am Knoten, damit sich von Hand prüfen lässt, welche Messart
        // gewählt wurde, ohne den Wortlaut der Sprache zu kennen.
        element.dataset.weg = eintrag.kennung;
        wegSchaltflaechen.set(eintrag.kennung, element);
      }
    }
    for (const eintrag of stand.wege) {
      beschrifte(wegSchaltflaechen.get(eintrag.kennung), text(`zeitnahme.weg.${eintrag.kennung}`));
    }
  }

  return {
    knoten,

    /**
     * Zeigt einen Stand.
     *
     * `text` wird bei jedem Aufruf mitgegeben und nicht beim Erzeugen
     * festgehalten, wie bei den Schwesterbereichen: Die Sprache lässt sich
     * umschalten, und ein festgehaltener Verweis zeigte danach auf die alte.
     */
    zeige({ stand, text, folge = null }) {
      const gibFokusWeiter = merkeFokus(knoten);
      folgeKnoten.hidden = folge === null;
      beschrifte(folgeMarke, folge === null ? '' : text('verlauf.verwuerfelungMarke'));
      beschrifte(folgeZuege, folge ?? '');
      const misst = stand.abbruchOffen && !stand.losOffen && !stand.jetztOffen;
      if (!misst) beginn = null;
      else beginn ??= performance.now();
      baueVerfahren(stand, text);
      const verfahrenOffen = stand.wahlOffen && stand.verfahren.length > 0;
      verfahrenKnoten.hidden = !verfahrenOffen;
      verfahrenMarke.hidden = !verfahrenOffen;
      verfahrenMarke.textContent = verfahrenOffen ? text('zeitnahme.verfahrenMarke') : '';
      baueWege(stand, text);
      wegeKnoten.hidden = !stand.wahlOffen;

      // **Der verborgene Knoten wird geleert und nicht nur verborgen**, Lehre
      // 16 in Abschnitt 14.5 der Konventionen: `hidden` nimmt ihn aus der
      // Darstellung und nicht aus dem Dokument. Eine stehen gebliebene Messart
      // benennte nach dem Abbruch einen Durchgang, den es nicht mehr gibt.
      // **Mit dem Verfahren**, seit 4T-0307: Die Wahl ist während des
      // Durchgangs verborgen, und die Marke sagt, unter welchem er abgelegt wird.
      const wegSteht = !stand.wahlOffen && stand.weg !== null;
      wegMarke.hidden = !wegSteht;
      wegMarke.textContent = !wegSteht
        ? ''
        : stand.gewaehltesVerfahren === null
          ? text(`zeitnahme.weg.${stand.weg}`)
          : `${text(`zeitnahme.weg.${stand.weg}`)} · ${verfahrensname(stand.gewaehltesVerfahren, text)}`;

      uhrKnoten.hidden = stand.uhr === null;
      uhrKnoten.textContent =
        stand.uhr === null
          ? ''
          : text(`zeitnahme.uhrWert.${stand.uhr.art}`, {
              zeit: alsZeit(stand.uhr.ms, {
                stellen: stand.uhr.stellen,
                trenner: text('zeitnahme.trenner'),
              }),
            });
      // **Der Name steht auch dann fest, wenn die Zahl fort ist.** Ohne Uhr
      // bleibt der letzte stehen; der Knoten ist dann verborgen und leer, und
      // ein Name ohne Inhalt sagt nichts Falsches.
      if (stand.uhr !== null) {
        uhrKnoten.setAttribute('aria-label', text(`zeitnahme.uhrMarke.${stand.uhr.art}`));
      }

      ergebnisKnoten.hidden = stand.ergebnis === null;
      // **Das Ergebnis nennt seine Messart**, und das ist AK6 von S-0029: Zeiten
      // am Bildschirm und am eigenen Würfel werden getrennt ausgewiesen. Eine
      // nackte Zahl ließe die beiden nebeneinander stehen, als wären sie
      // dasselbe.
      const ergebnis =
        stand.ergebnis === null
          ? ''
          : text('zeitnahme.ergebnis', {
              weg: text(`zeitnahme.weg.${stand.ergebnis.weg}`),
              zeit: alsZeitMitEinheit(stand.ergebnis.ms, {
                stellen: stand.ergebnis.stellen,
                trenner: text('zeitnahme.trenner'),
              }),
            });
      beschrifte(ergebnisKnoten, ergebnis);

      // Nur bei einer Änderung, denn das hier läuft im Takt des Zeichnens und nähme
      // Safari sonst jeden Klick, siehe `beschrifte`.
      knopfLos.hidden = !stand.losOffen;
      beschrifte(knopfLos, text('zeitnahme.los'));
      knopfJetzt.hidden = !stand.jetztOffen;
      beschrifte(knopfJetzt, text('zeitnahme.jetzt'));
      knopfFertig.hidden = !stand.fertigOffen;
      beschrifte(knopfFertig, text('zeitnahme.fertig'));
      knopfAbbruch.hidden = !stand.abbruchOffen;
      beschrifte(knopfAbbruch, text('zeitnahme.abbrechen'));
      // Die Reihe trägt einen Abstand nach oben; ohne eine sichtbare
      // Schaltfläche stünde er als Lücke da.
      steuerung.hidden =
        !stand.losOffen && !stand.jetztOffen && !stand.fertigOffen && !stand.abbruchOffen;

      // Nur bei einer Änderung, auch wegen der Vorlesehilfe: Chromium überspringt
      // denselben Satz von selbst, gemessen; für andere Browser ist es nicht geprüft.
      beschrifte(hinweisKnoten, text(`zeitnahme.hinweis.${stand.hinweis}`));

      // Nach dem Ende auf die Messart, in der gemessen wurde. «Abbrechen» ist nie ein
      // Ziel, seit 4T-0803: Am Bildschirm ist es während der Messung das einzige, und
      // ein Druck darauf verwürfe den Versuch.
      if (!stand.wahlOffen && stand.weg !== null) gemessenerWeg = stand.weg;
      gibFokusWeiter(knopfJetzt, knopfFertig, knopfLos, wegSchaltflaechen.get(gemessenerWeg));
    },

    /**
     * Zeigt den Verlauf, aus 4T-0153.
     *
     * **Ein eigener Eingang neben `zeige` und nicht ein Feld darin.** `zeige`
     * läuft während einer Messung im Takt des Zeichnens, also etwa sechzigmal
     * in der Sekunde; der Verlauf ändert sich dagegen nur, wenn ein Versuch
     * dazukommt, wegfällt oder der ganze Bestand ersetzt wird. Ihn mitzuziehen
     * wäre sechzigmal in der Sekunde dieselbe Liste.
     *
     * **Jeder verborgene Knoten wird geleert**, Lehre 16 in Abschnitt 14.5 der
     * Konventionen: `hidden` nimmt einen Knoten aus der Darstellung und nicht
     * aus dem Dokument. Eine stehen gebliebene Liste läge sonst unter dem
     * Satz, dass noch nichts gemessen wurde, und die Vorlesehilfe fände sie.
     */
    zeigeVerlauf({ verlauf, text }) {
      const aktiv = dokument.activeElement;
      const gibFokusWeiter = merkeFokus(verlaufKlappe);
      verlaufTitel.textContent = text('zeitnahme.verlaufMarke');
      verlaufErklaerung.textContent = text('zeitnahme.verlaufErklaerung');
      const gebiet = text('zeitnahme.gebiet');

      for (const weg of verlauf.wege) {
        if (!verlaufWege.has(weg.kennung)) verlaufWege.set(weg.kennung, baueVerlaufWeg());
        const stuecke = verlaufWege.get(weg.kennung);
        stuecke.marke.textContent = text(`zeitnahme.weg.${weg.kennung}`);

        stuecke.leer.hidden = !weg.leer;
        stuecke.leer.textContent = weg.leer ? text('zeitnahme.verlaufLeer') : '';

        // Die Kennzahlen: **je Verfahren** die Bestzeit und je Fenster ein
        // Durchschnitt, seit 4T-0307, damit keine Zahl zwei Verfahren mischt,
        // AK3 von S-0067. Ein Verfahren ohne Versuch in dieser Messart fehlt.
        // **Der Name vor dem vorhandenen Baustein, mit Mittelpunkt**, und kein
        // eigener Baustein je Kennzahl: Die Bausteine für Bestzeit und Schnitt
        // stehen seit 4T-0153, und der Mittelpunkt trennt in beiden Sprachen
        // dasselbe, wie in der Marke des Durchgangs.
        const nameVon = (verfahren) => verfahrensname(verfahren, text);
        const werte = weg.jeVerfahren.flatMap((gruppe) => [
          {
            marke: `${nameVon(gruppe.verfahren)} · ${text('zeitnahme.verlaufBestzeit')}`,
            ms: gruppe.bestzeit?.ms ?? null,
            versuch: gruppe.bestzeit,
          },
          ...gruppe.schnitte.map((schnitt) => ({
            marke: `${nameVon(gruppe.verfahren)} · ${text('zeitnahme.verlaufSchnitt', { fenster: schnitt.fenster })}`,
            ms: schnitt.ms,
            versuch: null,
          })),
        ]);
        while (stuecke.paare.length < werte.length) {
          stuecke.paare.push(baueVerlaufPaar(stuecke.kennzahlen, weg.kennung));
        }
        stuecke.kennzahlen.hidden = weg.leer;
        for (const [stelle, paar] of stuecke.paare.entries()) {
          // **Ein Paar über die Zahl der Werte hinaus wird geleert und
          // verborgen**, seit 4T-0307: Die Zahl der Verfahren sinkt, wenn ein
          // Versuch verworfen wird, und ein stehen gebliebenes Paar nennte eine
          // Bestzeit, die es nicht mehr gibt. Lehre 16 in 14.5.
          const wert = werte[stelle] ?? null;
          paar.marke.parentElement.hidden = wert === null;
          if (wert === null) {
            paar.marke.textContent = '';
            paar.zahl.textContent = '';
            paar.zahl.removeAttribute('aria-hidden');
            paar.zahl.removeAttribute('title');
            paar.gelesen.textContent = '';
            paar.griff.hidden = true;
            paar.griff.textContent = '';
            delete paar.griff.dataset.stelle;
            continue;
          }
          paar.marke.textContent = weg.leer ? '' : wert.marke;
          paar.zahl.textContent = weg.leer
            ? ''
            : wert.ms === null
              ? text('zeitnahme.verlaufKeinWert')
              : text('zeitnahme.verlaufZeit', { zeit: zeitText(wert.ms, text) });
          if (wert.ms === null) paar.zahl.dataset.ohneZeit = '';
          else delete paar.zahl.dataset.ohneZeit;
          // Der Griff zum Verwerfen, 4T-0154. **Nur die Bestzeit trägt einen**,
          // denn ein Durchschnitt ist kein Versuch und hat keine Stelle.
          const griffOffen = !weg.leer && wert.versuch !== null;
          paar.griff.hidden = !griffOffen;
          paar.griff.textContent = griffOffen ? text('zeitnahme.verlaufVerwerfen') : '';
          if (griffOffen) {
            paar.griff.dataset.stelle = String(wert.versuch.stelle);
            const marke = text('zeitnahme.verlaufVerwerfenGelesen', {
              nummer: wert.versuch.nummer,
            });
            paar.griff.setAttribute('aria-label', marke);
            paar.griff.title = marke;
          } else {
            delete paar.griff.dataset.stelle;
            paar.griff.removeAttribute('aria-label');
            paar.griff.removeAttribute('title');
          }
          // **Die Bestzeit sagt auch, welcher Durchgang sie war**, und zwar im
          // vorgelesenen Namen und im Titel und nicht im Bild. Sie wird über
          // alle gehaltenen Versuche gerechnet und kann älter sein als die
          // Liste; im Bild stünde die Auskunft als zweite Zahl neben der
          // ersten. Bei den Durchschnitten stellt sich die Frage nicht: Sie
          // tragen ihr Fenster im Namen, und die Zuordnung gibt die
          // Beschreibungsliste her.
          const gelesen =
            weg.leer || wert.versuch === null
              ? null
              : text('zeitnahme.verlaufBestzeitGelesen', {
                  zeit: zeitText(wert.versuch.ms, text),
                  nummer: wert.versuch.nummer,
                  zeitpunkt: alsZeitpunkt(wert.versuch.zeitpunkt, gebiet),
                });
          paar.gelesen.textContent = gelesen ?? '';
          if (gelesen === null) {
            paar.zahl.removeAttribute('aria-hidden');
            paar.zahl.removeAttribute('title');
          } else {
            paar.zahl.setAttribute('aria-hidden', 'true');
            paar.zahl.title = gelesen;
          }
        }

        stuecke.tabelle.hidden = weg.leer;
        for (const [stelle, spalte] of stuecke.spalten.entries()) {
          // **Die vierte Kopfzelle bleibt leer**, seit 4T-0154: Sie steht über
          // dem Griff zum Verwerfen, und der benennt sich selbst.
          const bezeichner = ['nummer', 'zeit', 'verfahren', 'zeitpunkt'][stelle];
          spalte.textContent =
            weg.leer || bezeichner === undefined
              ? ''
              : text(`zeitnahme.verlaufSpalte.${bezeichner}`);
        }
        // **Die Zeilen entstehen je Zahl und nicht je Zeichnung.** Sie wächst
        // mit jedem Versuch, und ihre Texte wechseln ohnehin alle, denn die
        // laufende Nummer verschiebt sich mit jedem neuen Eintrag.
        while (stuecke.zeilen.length < weg.zeilen.length) {
          stuecke.zeilen.push(baueVerlaufZeile(stuecke.rumpf, weg.kennung));
        }
        for (const [stelle, zeile] of stuecke.zeilen.entries()) {
          const versuch = weg.zeilen[stelle] ?? null;
          zeile.zeile.hidden = versuch === null;
          zeile.nummer.textContent = versuch === null ? '' : String(versuch.nummer);
          zeile.zeit.textContent =
            versuch === null
              ? ''
              : text('zeitnahme.verlaufZeit', { zeit: zeitText(versuch.ms, text) });
          zeile.verfahren.textContent = versuch === null ? '' : nameVon(versuch.verfahren);
          zeile.zeitpunkt.textContent =
            versuch === null ? '' : alsZeitpunkt(versuch.zeitpunkt, gebiet);
          // **Der ganze Eintrag steht im vorgelesenen Namen einer Zelle**, wie
          // bei der Messwerte-Tabelle: Eine Reihe aus «7», «1:34,27» und
          // «03.09.2026, 14:32» liest die Vorlesehilfe als drei Zahlenkolonnen.
          const gelesen =
            versuch === null
              ? null
              : text('zeitnahme.verlaufGelesen', {
                  nummer: versuch.nummer,
                  zeit: zeitText(versuch.ms, text),
                  zeitpunkt: alsZeitpunkt(versuch.zeitpunkt, gebiet),
                });
          if (gelesen === null) {
            zeile.zeit.removeAttribute('aria-label');
            zeile.zeit.removeAttribute('title');
          } else {
            zeile.zeit.setAttribute('aria-label', gelesen);
            zeile.zeit.title = gelesen;
          }
          // Der Griff zum Verwerfen, 4T-0154. **Die Stelle steht am Knoten und
          // wird bei jeder Zeichnung neu gesetzt**, denn sie verschiebt sich,
          // sobald ein Versuch gefallen ist; ein stehen gebliebener Wert
          // verwürfe beim nächsten Griff den falschen.
          zeile.griff.textContent = versuch === null ? '' : text('zeitnahme.verlaufVerwerfen');
          if (versuch === null) {
            delete zeile.griff.dataset.stelle;
            zeile.griff.removeAttribute('aria-label');
            zeile.griff.removeAttribute('title');
          } else {
            zeile.griff.dataset.stelle = String(versuch.stelle);
            const marke = text('zeitnahme.verlaufVerwerfenGelesen', { nummer: versuch.nummer });
            zeile.griff.setAttribute('aria-label', marke);
            zeile.griff.title = marke;
          }
        }

        stuecke.mehr.hidden = !weg.mehr;
        stuecke.mehr.textContent = weg.mehr
          ? text('zeitnahme.verlaufMehr', { gesamt: weg.gesamt, gezeigt: weg.zeilen.length })
          : '';
      }

      // Das Löschen, 4T-0154. **Es ist gesperrt, solange kein Versuch abgelegt
      // ist.** Ohne Sperre führte der Griff zu einer Rückfrage über nichts, und
      // wer sie bestätigte, bekäme keine Veränderung zu sehen; dieselbe Haltung
      // trägt das Zurücksetzen der Messwerte seit 4T-0144.
      //
      // **Der Grund steht im vorgelesenen Namen und im Titel**, denn eine
      // Schaltfläche, die sich nicht drücken lässt, sagt für sich genommen
      // nicht, warum.
      knopfLoeschen.textContent = text('zeitnahme.verlaufLoeschen');
      knopfLoeschen.disabled = !verlauf.gebucht;
      const zustand = text(
        verlauf.gebucht ? 'zeitnahme.verlaufLoeschenBereit' : 'zeitnahme.verlaufLoeschenLeer',
      );
      knopfLoeschen.setAttribute('aria-label', `${knopfLoeschen.textContent}, ${zustand}`);
      knopfLoeschen.title = knopfLoeschen.getAttribute('aria-label');
      // Nach dem Verwerfen der untersten Zeile auf die, die jetzt in **derselben**
      // Tabelle unten steht, und ohne Versuche auf den Kopf der Klappe.
      const reihen = [...verlaufWege.values()].map(({ zeilen }) => zeilen.map((z) => z.griff));
      const eigene = reihen.find((griffe) => griffe.includes(aktiv)) ?? [];
      gibFokusWeiter(...eigene.reverse(), verlaufMarke);
    },
  };
}
