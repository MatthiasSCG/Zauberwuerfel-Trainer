// Der Zeitverlauf: die abgelegten Versuche je Messart, mit ihrer Grenze.
//
// ## Der Ablauf liefert ab, dieser Bestand behält
//
// `stopwatch.js` liefert das Ergebnis eines Versuchs ab und hält es nicht; das
// war seit 4T-0146 die Zusage an dieses Modul. Hier landet es, in der Gestalt,
// in der es ankommt: `{ mode, duration, at }`. Ein zweites Gefäß für dieselbe
// Auskunft gibt es nicht, und der Zeitpunkt entsteht beim Beginn des Versuchs
// und nicht beim Ablegen.
//
// ## Beide Messarten getrennt, vom Schlüssel an
//
// Eine Zeit am Bildschirm und eine am eigenen Würfel sind nicht vergleichbar,
// und F-0011 wie F-0015 verlangen die Trennung übereinstimmend. Sie ist hier
// keine Regel über die Rechnung, sondern die Form des Bestands: Je Messart eine
// Liste, und keine Auskunft dieses Moduls sieht über zwei Listen zugleich. Ein
// gemeinsamer Durchschnitt ist damit nicht einmal versehentlich zu rechnen.
//
// ## Die Grenze gehört zur Ablage und nicht zur Anzeige
//
// Der Verlauf ist der einzige Inhalt des Datensatzes, der mit dem Gebrauch
// wächst; alles andere ist durch den Bestand begrenzt. Eine Liste ohne Grenze
// wüchse im Browserspeicher, bis nichts mehr abgelegt werden kann, und das
// fiele dem Anwender als Verlust seines ganzen Fortschritts auf und nicht als
// volle Liste. Die Grenze wirkt beim Ablegen und beim Lesen, denn eine von Hand
// bearbeitete Datei kann eine längere Liste mitbringen.
//
// ## Die Bauform ist die des Fortschritts
//
// `createHistory` bekommt `load` und `save` hereingereicht wie `createPath`,
// kennt keinen Speicher und keine Einstellung, und `readHistory` wirft nie:
// Der Wert kommt aus einer Datei, die ein Anwender bearbeitet haben kann, und
// eine Abweisung kostete den ganzen übrigen Verlauf.
//
// Dieses Modul läuft in jeder Umgebung: kein Browser, kein Node, keine globalen
// Namen. Es liest auch keine Uhr; der Zeitpunkt kommt mit dem Ergebnis herein.

import { TIMING_MODES } from './stopwatch.js';

/**
 * Wie viele Versuche je Messart gehalten werden.
 *
 * **Gerechnet und nicht geschätzt**, entschieden vom Product Owner am
 * 2026-09-03 aus einer Vorlage mit drei Werten. Ein Eintrag kostet im
 * eingerückt abgelegten Datensatz 86 Zeichen; beide Messarten voll belegen damit
 * 172 000 Zeichen, gut drei Prozent der 5 MiB, die ein Browser einer Herkunft
 * üblicherweise gewährt. Tausend Versuche je Messart sind bei zehn Durchgängen am
 * Tag hundert Tage. **Verworfen sind 100**, weil die Bestzeit dann nach zehn
 * Tagen regelmäßigen Übens zu rollen beginnt, und **5000**, weil ein Sechstel
 * des Speichers für einen Fall stünde, den niemand erreicht.
 *
 * **Der Preis ist benannt:** Die Bestzeit wird über die gehaltenen Versuche
 * gerechnet und nicht als eigenes Feld geführt; fällt der älteste heraus und
 * war er der beste, gilt von da an die beste der gehaltenen.
 */
export const HISTORY_LIMIT = 1000;

/**
 * Die Fenster der Durchschnitte, seit 4T-0152: die letzten fünf und die
 * letzten zwölf Versuche, wie S-0049 sie nennt.
 *
 * **Als Daten und nicht als zwei Funktionen**, in der Bauart von `KATALOG` und
 * `ZEITSCHRITTE`: `averageOf` nimmt die Zahl, die Anzeige läuft über diese
 * Liste, und ein drittes Fenster wäre eine Zahl in einer Liste.
 */
export const AVERAGE_WINDOWS = [5, 12];

const MODE_VALUES = Object.values(TIMING_MODES);

/**
 * Die Verfahren, mit denen ein Versuch gelöst sein kann, seit 4T-0300.
 *
 * **Hier und nicht aus dem Lernstoff.** Dieses Modul bindet allein den Ablauf
 * ein, und das hält seine Prüfung buchstabengetreu fest; die Verfahren des Lernstoffs
 * stehen in `lessons/stages.js`, und dass jedes von ihnen hier einen Namen hat,
 * prüft `test/timing/history.test.js`. **Das Anfängerverfahren ist eines davon
 * und keines des Lernstoffs**: Wer nach ihm löst, hat keines gewählt, und seine Zeiten
 * sind die, an denen er den Übergang später misst.
 *
 * **In der Reihenfolge der Anzeige**, wie `TIMING_MODES`: zuerst das
 * Anfängerverfahren, dann die übrigen in der Reihenfolge des Lernstoffs.
 *
 * **Ein neuer Wert verlangt eine neue Fassung des Datensatzes**, seit 4T-0311
 * nach der Gegenprüfung von 3E-0084. Dieses Programm verwirft einen Eintrag
 * mit unbekanntem Verfahren beim Lesen und schriebe ihn beim nächsten Sichern
 * nicht mehr; nur die höhere Fassung schützt ihn davor, über die Schreibsperre
 * in `settings/einstellungen.js`.
 */
export const METHODS = Object.freeze({
  BEGINNER: 'beginner',
  CFOP: 'cfop',
  ROUX: 'roux',
  ZZ: 'zz',
});

const METHOD_VALUES = Object.values(METHODS);

/**
 * Das Verfahren eines Eintrags: ein Wert aus `METHODS`, `null` für «ohne
 * Angabe», oder `undefined` für einen Wert, den dieses Programm nicht kennt.
 *
 * **Drei Ausgänge und nicht zwei.** Fehlt die Angabe, ist der Versuch einer aus
 * der Zeit vor 4T-0300 oder einer, bei dem niemand ein Verfahren genannt hat;
 * er bleibt, ohne Angabe. Steht dort etwas Unbekanntes, ist der Eintrag
 * unbrauchbar: Ihn als «ohne Angabe» zu behalten, mischte ihn in die
 * Durchschnitte der Versuche aus Release 2, und genau diese Mischung schließt
 * AK3 von S-0067 aus.
 */
function alsVerfahren(wert) {
  if (wert === undefined || wert === null) return null;
  return METHOD_VALUES.includes(wert) ? wert : undefined;
}

/** Ein leerer Verlauf: je Messart eine leere Liste. */
const leererVerlauf = () => {
  const stand = new Map();
  for (const mode of MODE_VALUES) stand.set(mode, []);
  return stand;
};

/**
 * Eine Dauer, wie sie abgelegt wird: ganzzahlig in Millisekunden, oder `null`.
 *
 * Die monotone Uhr liefert Bruchteile von Millisekunden, und die sagen an einer
 * Zeit nichts aus. Alles, was keine endliche Zahl von null aufwärts ist, ist
 * keine Dauer; eine negative wäre keine Messung, sondern ein Fehler.
 */
function alsDauer(wert) {
  if (typeof wert !== 'number' || !Number.isFinite(wert) || wert < 0) return null;
  return Math.trunc(wert);
}

/** Ein Zeitpunkt, wie er abgelegt wird, oder `null`. */
const alsZeitpunkt = (wert) => (typeof wert === 'string' && wert !== '' ? wert : null);

/**
 * Ein Eintrag aus einem abgelegten Wert, oder `null`.
 *
 * **Ein Eintrag ohne Zeitpunkt wird nicht behalten.** Er ist der Bestandteil,
 * der einen Versuch von einer bloßen Zahl unterscheidet, und eine Liste, in der
 * manche Zeiten ein Datum tragen und manche nicht, ließe sich nicht mehr
 * ordnen.
 */
function liesEintrag(wert) {
  if (wert === null || typeof wert !== 'object') return null;
  const duration = alsDauer(wert.dauer);
  const at = alsZeitpunkt(wert.zeitpunkt);
  const method = alsVerfahren(wert.verfahren);
  if (duration === null || at === null || method === undefined) return null;
  return { duration, at, method };
}

/** Die jüngsten Einträge einer Liste, höchstens `HISTORY_LIMIT`. */
const gekuerzt = (liste) => (liste.length > HISTORY_LIMIT ? liste.slice(-HISTORY_LIMIT) : liste);

/**
 * Liest einen abgelegten Verlauf.
 *
 * **Nichts hieran darf werfen**, wie bei `readProgress`. Ein unbrauchbarer
 * Eintrag fällt einzeln weg und kostet die übrigen nicht, eine unbekannte Messart
 * wird übergangen, und alles, was kein Verlauf ist, ergibt den leeren.
 *
 * **Die Messart wird geprüft, der Zeitpunkt nicht gedeutet.** Es gibt genau zwei
 * Messarten, und eine dritte wäre ein Fehler des Programms, wie bei den Übungsformen
 * der Messwerte. Der Zeitpunkt dagegen wird durchgereicht, wie er kam: Er ist
 * eine Auskunft für den Anwender, und dieses Modul rechnet nicht mit ihm.
 */
export function readHistory(roh) {
  const stand = leererVerlauf();
  if (roh === null || typeof roh !== 'object') return stand;
  for (const mode of MODE_VALUES) {
    const liste = roh[mode];
    if (!Array.isArray(liste)) continue;
    const gelesen = liste.map(liesEintrag).filter((eintrag) => eintrag !== null);
    stand.set(mode, gekuerzt(gelesen));
  }
  return stand;
}

/**
 * Schreibt den Verlauf in die Form, die abgelegt wird.
 *
 * Eine Messart ohne Versuch wird weggelassen, wie eine leere Fallmenge im
 * Fortschritt. Abgelegt wird, was der Anwender gemessen hat, und nicht ein
 * Gerüst aus Leerstellen.
 */
export function writeHistory(stand) {
  const zeiten = {};
  for (const mode of MODE_VALUES) {
    const liste = stand.get(mode) ?? [];
    if (liste.length > 0) {
      // **Das Verfahren nur, wo es eines gibt**, seit 4T-0300. Ein Versuch ohne
      // Angabe wird abgelegt wie vor 4T-0300, und ein Stand aus Release 2 liest
      // sich damit unverändert wieder ein.
      zeiten[mode] = liste.map(({ duration, at, method }) =>
        method === null
          ? { dauer: duration, zeitpunkt: at }
          : { dauer: duration, zeitpunkt: at, verfahren: method },
      );
    }
  }
  return zeiten;
}

/**
 * Erzeugt die Verwaltung des Zeitverlaufs.
 *
 * `load()` liefert den abgelegten Verlauf, `save(wert)` nimmt ihn entgegen.
 * Fehlt eines von beiden, läuft der Verlauf im Gedächtnis und vergisst beim
 * Schließen; das ist die Haltung von `createPath`, und der Grund ist derselbe:
 * Das Gefäß aus 4T-0026 fängt einen Wurf der Ablage bereits und meldet ihn.
 */
export function createHistory({ load = null, save = null } = {}) {
  // Veränderlich seit 4T-0151, wie der Stand des Pfades: `reload` liest neu,
  // wenn eine Datei zurückgeholt worden ist.
  let stand = readHistory(load ? load() : null);

  const sichere = () => {
    if (save) save(writeHistory(stand));
  };

  const listeVon = (mode) => stand.get(mode) ?? null;

  return {
    /**
     * Legt das Ergebnis eines Versuchs ab, in der Gestalt, die der Ablauf
     * abliefert.
     *
     * Eine unbekannte Messart, eine Dauer, die keine ist, oder ein fehlender
     * Zeitpunkt werden mit `false` abgewiesen, und es wird nichts abgelegt;
     * das ist die Haltung von `begin` im Ablauf. **Ist die Messart voll, fällt der
     * älteste Versuch**, denn die Grenze schützt den ganzen Datensatz und nicht
     * den einzelnen Eintrag.
     */
    record(result) {
      if (result === null || typeof result !== 'object') return false;
      const liste = listeVon(result.mode);
      const duration = alsDauer(result.duration);
      const at = alsZeitpunkt(result.at);
      // Das Verfahren seit 4T-0300. **Ohne Angabe wird der Versuch ohne Angabe
      // abgelegt** und nicht abgewiesen: Der Ablauf kennt kein Verfahren, und
      // wer es nicht nennt, hat keines genannt. Ein unbekanntes wird abgewiesen.
      const method = alsVerfahren(result.method);
      if (liste === null || duration === null || at === null || method === undefined) {
        return false;
      }
      liste.push({ duration, at, method });
      if (liste.length > HISTORY_LIMIT) liste.shift();
      sichere();
      return true;
    },

    /**
     * Die Versuche einer Messart, in der Reihenfolge des Entstehens.
     *
     * **Jeder trägt seine Stelle als `index`**, und über sie wird er verworfen.
     * Der Zeitpunkt taugte dafür nicht: Er ist sekundengenau, und am eigenen
     * Würfel greift «Fertig» unmittelbar nach «Los». Geliefert werden Kopien;
     * wer sie ändert, ändert den Bestand nicht.
     *
     * Für eine unbekannte Messart ist die Liste leer.
     */
    entries(mode) {
      return (listeVon(mode) ?? []).map((eintrag, index) => ({ index, ...eintrag }));
    },

    /** Wie viele Versuche eine Messart hält. */
    count: (mode) => listeVon(mode)?.length ?? 0,

    /**
     * Der schnellste Versuch einer Messart, oder `null`.
     *
     * **Der Versuch und nicht nur die Zahl**, denn die Anzeige will sagen,
     * wann die Bestzeit war, und mit dem `index` lässt sie sich verwerfen wie
     * jeder andere. **Bei gleicher Dauer gilt der frühere**: Er hat die Zeit
     * zuerst erreicht, der spätere hat sie nur wiederholt; deshalb `<` und
     * nicht `<=`.
     *
     * **Gerechnet über die gehaltenen Versuche und nicht als eigenes Feld
     * geführt.** Abgeleitetes gehört nicht in die Ablage; der Preis steht bei
     * `HISTORY_LIMIT`.
     */
    best(mode, method = null) {
      const liste = listeVon(mode);
      if (liste === null) return null;
      // **Über ein Verfahren und nie über mehrere**, seit 4T-0300. Ohne Angabe
      // heißt «ohne Angabe» und nicht «alle»; der Grund steht bei `averageOf`.
      // Die Stelle bleibt die in der ganzen Messart, denn über sie wird verworfen.
      let bester = -1;
      for (let i = 0; i < liste.length; i += 1) {
        if (liste[i].method !== method) continue;
        if (bester < 0 || liste[i].duration < liste[bester].duration) bester = i;
      }
      return bester < 0 ? null : { index: bester, ...liste[bester] };
    },

    /**
     * Das arithmetische Mittel der Dauer über die letzten `n` Versuche einer
     * Messart, oder `null`.
     *
     * **`null`, solange weniger als `n` Versuche da sind**, entschieden vom
     * Product Owner am 2026-09-03: Ein Durchschnitt über zwölf bei vier
     * abgelegten Zeiten ist keine Zahl, die man kleiner rechnen darf. Die
     * Anzeige bekommt dafür einen eigenen Wortlaut, wie «noch nicht geübt» im
     * Training. **Verworfen ist der Durchschnitt über die vorhandenen mit
     * Kennzeichnung**, weil eine Zahl, die «Durchschnitt über zwölf» heißt und
     * etwas anderes ist, den Anwender belügt.
     *
     * **Das gewöhnliche Mittel und nicht die Wettkampfregel**, nach der bester
     * und schlechtester Versuch wegfallen; am selben Tag entschieden. S-0049
     * sagt «Durchschnitt», grenzt den Wettkampfablauf aus und begründet das
     * Verwerfen genau damit, dass ein verdorbener Versuch sonst jeden
     * Durchschnitt zieht.
     *
     * **Ungerundet.** Die Anzeige schneidet ab, wie sie es mit jeder Dauer tut,
     * und eine hier gerundete Zahl wäre danach zweimal gerundet. Ein `n`, das
     * keine ganze Zahl von eins aufwärts ist, ergibt `null`: Ein Mittel über
     * null Versuche ist keines.
     *
     * **Über die letzten `n` Versuche eines Verfahrens**, seit 4T-0300, und
     * nicht über die letzten `n` der Messart: Wer abwechselnd nach CFOP und Roux
     * löst, hat über zwölf Versuche je sechs von beiden, und der Durchschnitt
     * über zwölf eines Verfahrens braucht zwölf davon. **Ohne Angabe heißt
     * «ohne Angabe» und nicht «alle»**, und darin liegt die Zusage von AK3 aus
     * S-0067: Kein Aufruf mischt zwei Verfahren. Die Aufrufe vor 4T-0300 behalten
     * ihre Bedeutung, denn ihre Versuche tragen keines.
     */
    averageOf(mode, n, method = null) {
      const liste = listeVon(mode);
      if (liste === null || !Number.isInteger(n) || n < 1) return null;
      const eigene = liste.filter((eintrag) => eintrag.method === method);
      if (eigene.length < n) return null;
      let summe = 0;
      for (const { duration } of eigene.slice(-n)) summe += duration;
      return summe / n;
    },

    /**
     * Die Verfahren, für die eine Messart Versuche hält, seit 4T-0300.
     *
     * In der Reihenfolge von `METHODS`, **«ohne Angabe» als `null` zuletzt**:
     * Die Versuche aus Release 2 sind die ältesten und für den Anwender die
     * unwichtigsten. Ein Verfahren ohne Versuch fehlt, denn eine Zeile ohne
     * Zahl wäre eine Auskunft über nichts.
     */
    methodsOf(mode) {
      const liste = listeVon(mode) ?? [];
      const vorhanden = new Set(liste.map((eintrag) => eintrag.method));
      return [...METHOD_VALUES, null].filter((method) => vorhanden.has(method));
    },

    /**
     * Verwirft genau einen Versuch, ohne die übrigen anzutasten.
     *
     * Die Ankündigung davor ist Sache der Oberfläche; hier steht allein die
     * Ausführung. Eine Stelle, die es nicht gibt, ändert nichts und fasst den
     * Speicher nicht an. Liefert `true`, wenn ein Versuch gefallen ist.
     */
    discard(mode, index) {
      const liste = listeVon(mode);
      if (liste === null || !Number.isInteger(index) || index < 0 || index >= liste.length) {
        return false;
      }
      liste.splice(index, 1);
      sichere();
      return true;
    },

    /**
     * Löscht den ganzen Verlauf, beide Messarten.
     *
     * Wie `discard` ohne Rückfrage, und wie dort wird der Speicher nur
     * angefasst, wenn es etwas zu löschen gab. Liefert die Zahl der gelöschten
     * Versuche.
     */
    clear() {
      let geloescht = 0;
      for (const liste of stand.values()) {
        geloescht += liste.length;
        liste.length = 0;
      }
      if (geloescht > 0) sichere();
      return geloescht;
    },

    /**
     * Liest den Verlauf aus der Ablage neu, 4T-0151.
     *
     * Dieselbe Lücke wie beim Pfad und derselbe Griff: Nach «Aus Datei holen»
     * hielte dieser Verlauf sonst seinen alten Stand und schriebe ihn beim
     * nächsten Versuch über den geholten. Gesichert wird nicht; der Stand kommt
     * gerade aus dem Speicher.
     */
    reload: () => {
      stand = readHistory(load ? load() : null);
    },

    /** Der Verlauf in der Form, die abgelegt wird. Für Sicherung und Prüfung. */
    snapshot: () => writeHistory(stand),
  };
}
