// Die Stufen der Wege nach dem Anfängerverfahren als Daten: die vier des
// Übergangs zu CFOP und seit 4T-0241 die erste von Roux.
//
// Sie stehen neben den zehn Lektionen und nicht unter ihnen. **Der Grund ist
// gemessen und nicht erwogen:** Eine Stufe als elfte Lektion in `LESSONS`
// eingehängt, und 19 der 629 Prüfungen fallen, darunter «die prüfbaren
// Lektionen tragen die sieben Zwischenziele in ihrer Reihenfolge». Diese
// Aussagen gelten dem Anfängerverfahren, sie sind wahr und sollen wahr bleiben;
// sie so zu weiten, dass eine Stufe hindurchpasst, machte sie stumpfer.
// Einzelheiten in 4T-0117.
//
// **Eine Stufe ist auch inhaltlich kein Sonderfall einer Lektion.** Sie hat eine
// Fallmenge statt einer Zugfolge, eine Deckung statt eines Zählers und später
// zwei Fassungen statt einer.
//
// **Der Fortschritt bleibt trotzdem einer.** `requires` nennt einen Bezeichner
// und keine Nummer, und die erste Stufe knüpft damit unmittelbar an die letzte
// Lektion an. Genau darauf hat `catalog.js` diese Verzweigung seit 4T-0043
// vorbereitet.
//
// **Dieses Modul liest `cases.js` unmittelbar.** Der Modulschnitt der
// Architektur regelt Abhängigkeiten zwischen Modulen; beide gehören zu
// `lessons`, und `setup.js` hängt dort seit 4T-0044 ebenso von `catalog.js` ab.
// Die Bauart ist die von `goal` in `catalog.js`: Der Bezeichner steht in den
// Daten, das Modul löst ihn auf.
//
// **Die Ziele werden einzeln geholt und nicht über `GOALS`.** Die Liste führt
// die sieben Zwischenziele des Anfängerverfahrens, und `topLayerOriented` steht
// mit Absicht nicht darin; die Begründung ist in 4T-0116 gemessen.
//
// Dieses Modul läuft in jeder Umgebung: kein Browser, kein Node, keine globalen
// Namen. Die ESLint-Konfiguration erzwingt das.

import {
  bottomCross,
  cubeSolved,
  edgesGoodAndLineInView,
  twoLayersAndEdgesGoodInView,
  leftBlockInView,
  topLayerOriented,
  twoBlocksAndTopCorners,
  twoBlocks,
  twoBlocksInView,
  twoLayers,
} from '../core/goals.js';
import { EDITIONS, VIEWS, casesForView } from './cases.js';

/** Wie viele gelungene Anwendungen eine Stufe ohne Fallmenge verlangt. */
const APPLICATIONS = 3;

/**
 * Die Fassungen, über die dieses Modul rechnet.
 *
 * **Aus `EDITIONS` abgeleitet und nicht daneben geschrieben.** Eine dritte
 * Fassung wäre sonst an zwei Orten anzumelden, und die zweite ginge vergessen;
 * `cases.js` bildet seine eigene Menge auf demselben Weg.
 */
const BEKANNTE_FASSUNGEN = Object.values(EDITIONS);

/**
 * Die Verfahren, zu denen eine Stufe gehören kann, seit 4T-0226.
 *
 * In der Bauart von `EDITIONS`: ein Wert mit sprechendem Namen statt einer
 * Zeichenkette an jeder Aufrufstelle. **CFOP, seit 4T-0241 Roux und seit
 * 4T-0271 ZZ**, jeder mit seiner ersten Stufe und nicht vorher, denn ein Pfad
 * ohne Stufe wäre ein Gefäß, das jede Auskunft eigens auszunehmen hätte.
 */
export const PATHS = {
  CFOP: 'cfop',
  // Seit 4T-0241, mit seiner ersten Stufe und nicht vorher.
  ROUX: 'roux',
  // Seit 4T-0271, ebenso.
  ZZ: 'zz',
};

const BEKANNTE_PFADE = new Set(Object.values(PATHS));

/**
 * Die Stufen aller Pfade, je Pfad zusammenhängend und in seiner Reihenfolge.
 *
 * Sie läuft dem Lösungsweg entgegen und beginnt bei der letzten Schicht;
 * Abschnitt 11.2 des Didaktik-Konzepts begründet das und nennt als schwersten
 * Grund, dass jede Stufe für sich benutzbar bleibt.
 *
 * **`views` führt seine Blicke je Fassung, seit 4T-0170.** Bis dahin stand dort
 * eine einzige Liste und daneben ein Feld `edition` mit dem festen Wert
 * `reduced`. Beides zusammen sagte, welche Fassung gilt, und genau das ist seit
 * diesem Task eine Wahl des Anwenders und keine Eigenschaft des Bestands. Was
 * hier bleibt, ist die Angabe, welche Blicke eine Fassung ansieht.
 *
 * **Die Liste der reduzierten Fassung ist leer, wo die Stufe eine Denkweise ist
 * und keine Fallsammlung.** Daran und an nichts anderem hängt, welche der
 * beiden Freigaberegeln aus Abschnitt 11.7 gilt; `masteredByCoverage` rechnet
 * es. Ein eigenes Feld dafür wäre ein zweiter Ausdruck derselben Sache und
 * könnte ihm davonlaufen.
 *
 * **Bis 4T-0196 stand hier «beide Listen», und das war richtig, solange keine
 * Stufe eine Fallsammlung allein im vollen Umfang trug.** Die dritte tut es
 * seitdem: Sie bleibt eine Denkweise, deren Freigabe drei gelungene Anwendungen
 * misst, und trägt daneben vierundzwanzig Fälle als Abkürzung. Der Ausbau ist
 * ein Deckungsstand und kein Freigabetor, und genau deshalb sieht die Weiche
 * die reduzierte Fassung an und nicht beide.
 *
 * **Beim Setzen führt der volle Umfang denselben Blick wie die reduzierte
 * Fassung**, und das ist gemessen und kein Versehen: `edgePermutation` liest
 * die Anordnung der Ecken **und** der Kanten und ist damit schon das Merkmal
 * des vollen Umfangs. Dass die reduzierte Fassung dort vier Fälle sieht und der
 * volle Umfang einundzwanzig, trennt `casesForView` über `editions` am Fall.
 * Die Rechnung dazu steht in `cases.js` und in `test/lessons/cases.test.js`.
 *
 * **`lastLayerOrientation` trägt heute keinen Fall.** Der Blick ist mit
 * 4T-0155 als Gefäß entstanden, seine siebenundfünfzig Fälle kommen mit
 * 3E-0058. Er steht hier trotzdem, denn `anyEditionFilled` rechnet die Frage,
 * ob eine Fassung etwas zu üben gibt, am Bestand und nicht an dieser Liste;
 * sobald die Fälle da sind, ist hier nichts nachzuziehen.
 */
export const STAGES = [
  {
    number: 1,
    key: 'orientLastLayer',
    basis: twoLayers,
    path: PATHS.CFOP,
    requires: 'solveAlone',
    goal: topLayerOriented,
    views: {
      [EDITIONS.REDUCED]: [VIEWS.EDGE_ORIENTATION, VIEWS.CORNER_ORIENTATION],
      [EDITIONS.FULL]: [VIEWS.LAST_LAYER_ORIENTATION],
    },
  },
  {
    number: 2,
    key: 'permuteLastLayer',
    basis: (state) => twoLayers(state) && topLayerOriented(state),
    path: PATHS.CFOP,
    requires: 'orientLastLayer',
    goal: cubeSolved,
    views: {
      [EDITIONS.REDUCED]: [VIEWS.CORNER_PERMUTATION, VIEWS.EDGE_PERMUTATION],
      [EDITIONS.FULL]: [VIEWS.EDGE_PERMUTATION],
    },
  },
  {
    number: 3,
    key: 'firstTwoLayers',
    basis: bottomCross,
    path: PATHS.CFOP,
    requires: 'permuteLastLayer',
    goal: twoLayers,
    // **Die einzige Stufe, deren Fassungen sich in der Art unterscheiden und
    // nicht in der Zahl**, seit 4T-0196. Der geführte Weg ist hier kein
    // kleinerer Fallbestand, sondern gar keiner: Der Anwender legt das Paar
    // nach dem Handgriff ein, den Abschnitt 11.6 des Didaktik-Konzepts
    // beschreibt. Der volle Umfang stellt vierundzwanzig Abkürzungen daneben.
    views: { [EDITIONS.REDUCED]: [], [EDITIONS.FULL]: [VIEWS.PAIR_PLACEMENT] },
  },
  {
    number: 4,
    key: 'plannedCross',
    path: PATHS.CFOP,
    requires: 'firstTwoLayers',
    goal: bottomCross,
    views: { [EDITIONS.REDUCED]: [], [EDITIONS.FULL]: [] },
  },
  // **Die erste Stufe von Roux, seit 4T-0241.** Sie setzt wie die erste von
  // CFOP das Anfängerverfahren voraus und nicht CFOP: Der Weg zu Roux beginnt
  // nach Abschnitt 12.2 des Didaktik-Konzepts beim Anfängerverfahren, und wer
  // CFOP kann, kennt ihre Fälle schon. Die Nummer zählt im eigenen Pfad.
  //
  // **Der volle Umfang ist leer**, bis 3E-0074 die zweiundvierzig Fälle bringt.
  // Die Weiche der Freigabe sieht die reduzierte Fassung an, und dort stehen die
  // neun Fälle; die Stufe ist damit eine Fallsammlung wie die ersten beiden von
  // CFOP.
  {
    number: 1,
    key: 'rouxTopCorners',
    basis: twoBlocks,
    path: PATHS.ROUX,
    requires: 'solveAlone',
    goal: twoBlocksAndTopCorners,
    views: {
      [EDITIONS.REDUCED]: [VIEWS.ROUX_CORNER_ORIENTATION, VIEWS.ROUX_CORNER_PERMUTATION],
      // Seit 4T-0328 der volle Umfang, ein Blick mit allen 42 Fällen aus 3E-0074.
      [EDITIONS.FULL]: [VIEWS.ROUX_CORNERS],
    },
  },
  // **Die zweite Stufe von Roux, die letzten sechs Kanten, seit 4T-0259.** Eine
  // Denkweise ohne Fallmenge, nach 12.4 des Didaktik-Konzepts erklärt und nicht
  // gelernt; frei wird die nächste nach drei gelungenen Anwendungen, 12.5.
  //
  // **Das Ziel ist der gelöste Würfel am Zustand des Modells**, und das genügt
  // auch nach M: Bild und Zustand urteilen über «gelöst» gleich, gemessen in
  // 4T-0258. Die Übungslage dagegen trägt eine Haltung, `rouxSetup.js`.
  {
    number: 2,
    key: 'rouxLastSixEdges',
    path: PATHS.ROUX,
    requires: 'rouxTopCorners',
    goal: cubeSolved,
    // **Auch dieses Ziel gilt in jeder Haltung**, seit 4T-0264 nach der
    // Gegenprüfung von 3E-0076: Ein gelöster Würfel ist im Modell gelöst,
    // gleich wie er gehalten wird, und AK8 von S-0055 verlangt das Urteil
    // auch dann. Ohne das Feld zählte ein gelöster Würfel nach «R L' M'» nie.
    seesOrientation: true,
    views: { [EDITIONS.REDUCED]: [], [EDITIONS.FULL]: [] },
  },
  // **Die dritte Stufe von Roux, der zweite Block, seit 4T-0262.** Eine
  // Denkweise wie die zweite. **Ihr Ziel urteilt am Bild**, `seesOrientation`:
  // Beide Blöcke stehen, gleich wie die mittlere Scheibe steht, und das kann
  // der Zustand des Modells allein nicht sagen, gemessen in 4T-0256.
  {
    number: 3,
    key: 'rouxSecondBlock',
    path: PATHS.ROUX,
    requires: 'rouxLastSixEdges',
    goal: twoBlocksInView,
    seesOrientation: true,
    views: { [EDITIONS.REDUCED]: [], [EDITIONS.FULL]: [] },
  },
  // **Die vierte Stufe von Roux, der erste Block geplant, seit 4T-0266.** Eine
  // Denkweise wie das geplante Kreuz bei CFOP; geübt am verwürfelten Würfel,
  // gezählt, sobald der linke Block steht, in jeder Haltung. Ob geplant wurde,
  // prüft das Programm nicht, S-0057.
  {
    number: 4,
    key: 'rouxPlannedBlock',
    path: PATHS.ROUX,
    requires: 'rouxSecondBlock',
    goal: leftBlockInView,
    seesOrientation: true,
    views: { [EDITIONS.REDUCED]: [], [EDITIONS.FULL]: [] },
  },
  // **Die erste Stufe von ZZ, seit 4T-0271.** Die letzte Schicht bei guten
  // Kanten in drei Blicken, mit den Fällen, Folgen und Bildern von CFOP
  // unverändert, nach 13.4 des Didaktik-Konzepts; die Fälle zählen in beiden
  // Pfaden, 4T-0228.
  //
  // **Der volle Umfang seit 4T-0298**, achtundzwanzig Fälle in zwei Blicken
  // nach 13.6: erst die sieben zum Drehen der Ecken, dieselben wie im geführten
  // Weg, dann die einundzwanzig zum Setzen der ganzen Schicht aus dem vollen
  // Umfang von CFOP. **Die Ecken zu drehen bleibt ein eigener Blick**, anders
  // als bei CFOP, dessen voller Umfang das Orientieren in einem Blick fasst:
  // Bei guten Kanten sind es sieben Fälle und nicht siebenundfünfzig, und ein
  // Blick über beides wäre hier derselbe wie der über die Ecken allein.
  {
    number: 1,
    key: 'zzLastLayer',
    basis: twoLayers,
    path: PATHS.ZZ,
    requires: 'solveAlone',
    goal: cubeSolved,
    views: {
      [EDITIONS.REDUCED]: [
        VIEWS.CORNER_ORIENTATION,
        VIEWS.CORNER_PERMUTATION,
        VIEWS.EDGE_PERMUTATION,
      ],
      [EDITIONS.FULL]: [VIEWS.CORNER_ORIENTATION, VIEWS.EDGE_PERMUTATION],
    },
  },
  // **Die zweite Stufe von ZZ, seit 4T-0280**: alle zwölf Kanten gut und die
  // Linie, S-0062. Eine Denkweise ohne Fallsammlung, geübt am verwürfelten
  // Würfel. **Ihr Ziel urteilt am Bild**, `seesOrientation`, denn gut heißt
  // eine Kante bezogen auf die Achse vorn–hinten des Anwenders und nicht des
  // Modells; gemessen in 4T-0275.
  {
    number: 2,
    key: 'zzEdgesAndLine',
    path: PATHS.ZZ,
    requires: 'zzLastLayer',
    goal: edgesGoodAndLineInView,
    seesOrientation: true,
    views: { [EDITIONS.REDUCED]: [], [EDITIONS.FULL]: [] },
  },
  // **Die dritte und letzte Stufe von ZZ, seit 4T-0286**: über der Linie beide
  // Blöcke allein mit R, L und U, S-0063. Eine Denkweise, geübt an Lagen aus
  // `zzBlockSetup.js`; ihr Ziel urteilt am Bild, wie das der zweiten.
  {
    number: 3,
    key: 'zzBlocks',
    path: PATHS.ZZ,
    requires: 'zzEdgesAndLine',
    goal: twoLayersAndEdgesGoodInView,
    seesOrientation: true,
    views: { [EDITIONS.REDUCED]: [], [EDITIONS.FULL]: [] },
  },
];

const STAGE_BY_KEY = new Map(STAGES.map((stage) => [stage.key, stage]));

/** Die Stufe zu einem Bezeichner, oder `null` bei einem unbekannten. */
export function stageFor(key) {
  return STAGE_BY_KEY.get(key) ?? null;
}

/**
 * Steht an dieser Lage, worauf die Stufe aufbaut, 4T-0303?
 *
 * **`basis` steht allein bei den Stufen mit Fallmenge**, denn nur dort lesen
 * Blicke die Lage: bei den beiden Stufen der letzten Schicht die ersten
 * Schichten, beim Setzen dazu die orientierte letzte Schicht, beim Einlegen der
 * Paare das Kreuz und bei Roux die Blöcke. Ohne diese Frage meldete die Anzeige
 * an einem verwürfelten Würfel «der volle Umfang deckt sie ab», denn der erste
 * Blick findet dort etwas zu tun und keinen Fall; gefunden in der Gegenprüfung
 * von 3E-0083, 1366-mal in 2000 Würfeln.
 *
 * **Nicht die Grundlage des Pfades aus `exercise.js`.** Jene gilt für das
 * Urteil über einen Blick und ist bei CFOP für alle Stufen dieselbe, die ersten
 * beiden Schichten; beim Einlegen der Paare wäre sie das Ziel der Stufe und
 * nicht ihr Anfang. Eine Stufe ohne Eintrag baut auf nichts auf.
 */
export function basisHolds(key, state) {
  const stage = stageFor(key);
  if (stage === null || typeof stage.basis !== 'function') return true;
  return stage.basis(state);
}

/** Gehört dieser Bezeichner zu einer Stufe? */
export function isStage(key) {
  return STAGE_BY_KEY.has(key);
}

/** Der Pfad einer Stufe, oder `null` bei einem unbekannten Bezeichner. */
export function pathOf(key) {
  return stageFor(key)?.path ?? null;
}

/**
 * Die Stufen eines Pfades in ihrer Reihenfolge, oder eine leere Liste.
 *
 * **Die Reihenfolge ist die von `STAGES`**, und `pathProblems` stellt sicher,
 * dass sie die der Kette über `requires` ist. Kein Wurf bei einem unbekannten
 * Pfad, aus demselben Grund wie bei `viewsOf`.
 */
export function stagesOfPath(path) {
  return STAGES.filter((stage) => stage.path === path);
}

/**
 * Was an einem Stufenbestand nicht zur Bauart der Pfade passt, als Liste von
 * Sätzen; leer, wenn alles passt. Seit 4T-0226.
 *
 * Drei Regeln, und jede trägt eine Rechnung, die sonst still falsch würde:
 *
 * 1. **Jede Stufe trägt einen bekannten Pfad.** Ohne ihn fiele sie aus jeder
 *    Auskunft je Pfad heraus und stünde trotzdem im Bestand.
 * 2. **Die erste Stufe eines Pfades setzt eine Lektion voraus, jede weitere die
 *    vorige Stufe desselben Pfades.** Die Freigabe läuft über `requires`; eine
 *    Kette, die in einen fremden Pfad springt, gäbe eine Stufe von Roux erst
 *    nach CFOP frei.
 * 3. **Ein Pfad steht zusammenhängend.** `stagesOfPath` filtert und sortiert
 *    nicht; die Reihenfolge des Bestands ist die Reihenfolge des Pfades.
 *
 * **Eine reine Funktion über eine hereingereichte Liste und kein Wurf im
 * Modulrumpf.** So lässt sie sich gegen einen Prüfpfad laufen, den es im
 * ausgelieferten Bestand nicht gibt, und ein Fehler am Bestand reißt nicht jede
 * Prüfdatei mit, die dieses Modul lädt; Lehre 1 in Abschnitt 14.5 der
 * Konventionen. `isLesson` wird hereingereicht, weil dieses Modul `catalog.js`
 * sonst allein für diese Prüfung lesen müsste.
 */
export function pathProblems(stages, { isLesson, paths = BEKANNTE_PFADE } = {}) {
  // **Ein Satz und kein Wurf**, seit 4T-0232, wie bei jeder Auskunft dieses
  // Moduls über einen Bestand, den es nicht kennt.
  if (typeof isLesson !== 'function')
    return ['isLesson fehlt; ohne sie ist die Kette nicht zu prüfen'];
  const probleme = [];
  const vorige = new Map();
  const abgeschlossen = new Set();
  // Stufen mit unbekanntem Pfad. **Wer eine von ihnen voraussetzt, wird nicht
  // ein zweites Mal gemeldet**, seit 4T-0232: Der Bruch ist einer, und ein
  // Folgesatz über die Kette verdeckte, wo er sitzt.
  const unbekannt = new Set();
  for (const stage of stages) {
    if (!paths.has(stage.path)) {
      probleme.push(`${stage.key}: unbekannter Pfad «${stage.path}»`);
      unbekannt.add(stage.key);
      continue;
    }
    if (abgeschlossen.has(stage.path)) {
      probleme.push(`${stage.key}: Pfad «${stage.path}» steht nicht zusammenhängend`);
    }
    const davor = vorige.get(stage.path) ?? null;
    if (unbekannt.has(stage.requires)) {
      // Der Folgefehler des gemeldeten Bruchs, siehe oben.
    } else if (davor === null) {
      if (!isLesson(stage.requires)) {
        probleme.push(`${stage.key}: erste Stufe von «${stage.path}» setzt keine Lektion voraus`);
      }
    } else if (stage.requires !== davor) {
      probleme.push(`${stage.key}: setzt «${stage.requires}» voraus statt «${davor}»`);
    }
    for (const pfad of vorige.keys()) if (pfad !== stage.path) abgeschlossen.add(pfad);
    vorige.set(stage.path, stage.key);
  }
  return probleme;
}

/**
 * Die Blicke, die diese Stufe in dieser Fassung ansieht.
 *
 * Eine leere Liste für eine unbekannte Stufe, eine unbekannte Fassung und für
 * eine Stufe ohne Fallmenge. **Kein Wurf:** Wer nach den Blicken einer Stufe
 * fragt, die es nicht gibt, hat ein Anzeigeproblem und kein Rechenproblem, und
 * dieselbe Haltung tragen `stageMastered` und `createStageSetup` seit 4T-0117.
 *
 * **Diese Auskunft steht hier, damit niemand `stage.views` unmittelbar liest.**
 * Bis 4T-0170 tat das die Verdrahtung an zwei Stellen, und beide nahmen damit
 * in jedem Fall die Blicke der reduzierten Fassung. Ein Feld, das seine Gestalt
 * ändert, fällt so an einer Stelle auf statt an allen.
 */
export function viewsOf(key, edition = EDITIONS.REDUCED) {
  const stage = stageFor(key);
  if (stage === null) return [];
  // **Allein eigene Einträge**, seit 4T-0797: Die Fassung kann aus einer
  // bearbeiteten Datei kommen, und `__proto__` kennt jedes Objekt. Das Programm
  // öffnete sich mit einem solchen Stand nie wieder.
  return Object.hasOwn(stage.views, edition) ? stage.views[edition] : [];
}

/**
 * Die Kennungen aller Fälle dieser Stufe in dieser Fassung, oder eine leere
 * Menge.
 *
 * **Gerechnet und nicht geschrieben**, denn eine zweite Fassung der Zahl liefe
 * dem Bestand davon, sobald ein Fall hinzukommt. Eine Kennung trägt den Blick
 * mit, weil zwei Blicke dieselbe Fallkennung führen dürfen; ohne den Blick
 * fielen sie in der Menge zusammen und die Deckung zählte zu wenig.
 *
 * **Auf Abruf gerechnet und nicht im Modulrumpf.** `casesForView` wirft bei
 * einem unbekannten Blick, und ein Wurf im Modulrumpf risse jede Prüfdatei mit,
 * die dieses Modul lädt, ohne zu sagen, welche Aussage gefallen ist. Dass ein
 * genannter Blick im Bestand steht, sagt deshalb eine Prüfung und kein Wurf.
 *
 * **Die Fassung kommt seit 4T-0170 von außen und nicht mehr aus der Stufe.**
 * Sie zu brauchen ist älter: Beim Setzen führen beide Fassungen denselben
 * Blick, und ohne die Angabe zöge die reduzierte Fassung die Fälle des vollen
 * Umfangs mit. Ihre Fallmenge wüchse, und mit ihr die Zahl, die ihre Freigabe
 * verlangt; Abschnitt 11.7 des Didaktik-Konzepts legt für sie sechs fest.
 *
 * **Die Vorgabe ist die reduzierte Fassung**, wie bei `casesForView` seit
 * 4T-0159 und aus demselben Grund: Ein Aufrufer, der die Fassung vergisst,
 * bekommt die, die das Programm bis zu diesem Task ausgeliefert hat, und
 * richtet nichts an.
 */
export function casesOf(key, edition = EDITIONS.REDUCED) {
  const kennungen = viewsOf(key, edition).flatMap((view) =>
    casesForView(view, edition).map((fall) => `${view}/${fall.id}`),
  );
  return new Set(kennungen);
}

/**
 * Die anderen Pfade, die einen Fall dieser Stufe in dieser Fassung führen.
 *
 * Seit 4T-0277, für die Rückfrage beim Zurücksetzen der Messwerte: Die
 * Messwerte hängen an der Kennung des Falls, und ein geteilter Fall hat in
 * jedem Pfad dieselben Zahlen. Wer sie bei ZZ zurücksetzt, setzt sie bei CFOP
 * mit zurück, und die Rückfrage soll das sagen. In der Reihenfolge von `PATHS`;
 * leer bei einer unbekannten Stufe.
 */
export function pathsSharingCases(key, edition = EDITIONS.REDUCED) {
  const eigenerPfad = pathOf(key);
  if (eigenerPfad === null) return [];
  const eigene = casesOf(key, edition);
  const teilend = new Set();
  for (const stufe of STAGES) {
    if (stufe.path === eigenerPfad) continue;
    for (const fassung of Object.values(EDITIONS)) {
      if ([...casesOf(stufe.key, fassung)].some((kennung) => eigene.has(kennung))) {
        teilend.add(stufe.path);
      }
    }
  }
  return Object.values(PATHS).filter((weg) => teilend.has(weg));
}

/**
 * Hat diese Stufe überhaupt eine Fallmenge, gleich in welcher Fassung?
 *
 * **Ohne Fassung, und das ist keine Lücke.** Ob eine Stufe irgendwo Fälle führt,
 * ist eine Frage des Zuschnitts und keine der Fassung. Daran hängt, was das
 * Training zur Wahl stellt, ob eine Fallliste erscheint und ob der Fortschritt
 * einen gelungenen Fall entgegennimmt.
 *
 * Gerechnet wird deshalb über beide Blicklisten zusammen.
 *
 * **Bis 4T-0196 hing hier zusätzlich die Freigaberegel**, mit der Begründung,
 * eine Stufe dürfe nicht mit der Fassung ihr Maß wechseln. Die Begründung gilt
 * unverändert; sie wird von `masteredByCoverage` gerade eingelöst, das an der
 * reduzierten Fassung hängt und damit an keiner Wahl des Anwenders. Beide
 * Auskünfte fallen bei jeder Stufe zusammen außer bei der dritten von CFOP,
 * seit sie eine Fallsammlung allein im vollen Umfang trägt.
 */
export function hasCases(key) {
  return BEKANNTE_FASSUNGEN.some((edition) => viewsOf(key, edition).length > 0);
}

/**
 * Misst die Freigabe dieser Stufe die Deckung ihrer Fallmenge?
 *
 * Die Weiche aus Abschnitt 11.7 des Didaktik-Konzepts, seit 4T-0196 als eigene
 * Auskunft. **Sie sieht allein die reduzierte Fassung an**, und das ist der
 * Wortlaut des Konzepts und keine Auslegung: «Die Stufen 3 und 4 haben in der
 * reduzierten Fassung keine Fallmenge, und für sie bleibt die Regel aus
 * Abschnitt 7 unverändert.»
 *
 * **Der Ausbau ist ein Deckungsstand und kein Freigabetor.** Wer im vollen
 * Umfang übt, ändert damit nicht, woran seine Stufe freigegeben wird; sonst
 * hinge die Freigabe an einer Wahl, die der Anwender jederzeit umstellen kann.
 *
 * **Nach Blicken gefragt und nicht nach Fällen**, anders als
 * `anyEditionFilled`. Eine Fassung ohne Blicke ist eine Denkweise; eine Fassung
 * mit Blicken, aber noch ohne Fälle, ist ein Gefäß, das gefüllt wird. Am
 * Bestand vom 2026-09-07 fällt beides zusammen, doch das war schon einmal
 * anders: Zwischen 4T-0155 und 3E-0058 trug `lastLayerOrientation` einen Blick
 * ohne einen einzigen Fall.
 */
export function masteredByCoverage(key) {
  return viewsOf(key, EDITIONS.REDUCED).length > 0;
}

/**
 * Trägt mindestens eine Fassung dieser Stufe einen Fall?
 *
 * Die Bedingung, unter der 4T-0171 die Umschaltung anbietet, **am 2026-09-07
 * mit 4T-0196 von «beide» auf «mindestens eine» geweitet**, entschieden vom
 * Product Owner. Sie fragt nach Fällen und nicht nach Blicken, und darin liegt
 * ihr ganzer Zweck: Eine Umschaltung in eine Fassung, deren Gefäß leer steht,
 * zeigte eine leere Fallliste, und das ist derselbe Fall wie die Einstellung
 * ohne Wirkung, die das Projekt am 2026-08-13 aus dem Einstellungs-Katalog
 * gestrichen hat.
 *
 * **Die Weitung unterscheidet zwei Arten von leerer Fassung, und der
 * Unterschied ist gerechnet.** Bis 4T-0175 war der volle Umfang der ersten
 * Stufe leer, **weil ihn niemand gefüllt hatte**; die reduzierte Fassung der
 * dritten ist leer, **weil sie eine Denkweise ist**. Jene war kein Angebot,
 * diese ist eines. Welche von beiden vorliegt, sagt die Blickliste, und
 * `setEdition` in `progress.js` weist danach ab oder lässt zu.
 *
 * **Gerechnet und nicht geschrieben**, aus demselben Grund wie die Fallzahl
 * selbst: Eine Liste der umschaltbaren Stufen liefe dem Bestand davon.
 */
export function anyEditionFilled(key) {
  return BEKANNTE_FASSUNGEN.some((edition) => casesOf(key, edition).size > 0);
}

/**
 * Die Fassungen, zwischen denen diese Stufe zu wählen erlaubt, je mit ihrer
 * Fallzahl. Eine leere Liste, wo es nichts zu wählen gibt.
 *
 * **Diese Rechnung stand bis zur Bruchmessung von 4T-0171 in der Verdrahtung**,
 * und dort war sie nur als Text zu prüfen: Ein Bruch, der die Bedingung
 * entfernte, ließ keine einzige Prüfung fallen, obwohl die erste Stufe damit
 * eine Umschaltung in einen leeren Umfang bekommen hätte. Nach Lehre 15 in
 * Abschnitt 14.5 ist ein Bruch ohne Ausschlag selbst der Befund; hier war er
 * eine Rechnung am falschen Ort. Sie gehört zum Fallbestand, wie
 * `anyEditionFilled` darüber, und ist hier vollständig durchzurechnen.
 *
 * **Die Reihenfolge ist die von `EDITIONS`**, also die reduzierte zuerst. Sie
 * ist die des Lernwegs, und die Anzeige übernimmt sie, ohne sie zu kennen.
 */
export function editionsOfStage(key) {
  if (!anyEditionFilled(key)) return [];
  // **Eine Fassung ohne Fall wird nur angeboten, wo die Stufe eine Denkweise
  // ist**, seit 4T-0241. Bei der dritten Stufe von CFOP ist der geführte Weg ein
  // Handgriff ohne Fallliste und eine echte Wahl. Bei der ersten von Roux gibt
  // es den vollen Umfang noch nicht; eine Umschaltung dorthin zeigte eine leere
  // Liste, genau das, was die Bruchmessung von 4T-0171 hier ausschließen ließ.
  const angeboten = BEKANNTE_FASSUNGEN.filter(
    (edition) => casesOf(key, edition).size > 0 || !masteredByCoverage(key),
  );
  // Mit einer einzigen Fassung gibt es nichts zu wählen, und die Antwort ist
  // dieselbe wie bei keiner.
  if (angeboten.length < 2) return [];
  return angeboten.map((edition) => ({
    name: edition,
    anzahl: casesOf(key, edition).size,
  }));
}

/**
 * Wie viele gelungene Anwendungen diese Stufe verlangt, oder `0`.
 *
 * `0` heißt hier nicht «keine», sondern «die Zahl ist nicht das Maß»: Wo die
 * Deckung misst, zählt keine Anwendung. Beides in einem Feld zu führen war beim
 * Zuschnitt erwogen und verworfen, weil jede Lesestelle daraus eine
 * Fallunterscheidung machte.
 *
 * **Gefragt wird `masteredByCoverage` und nicht `hasCases`**, seit 4T-0196. Die
 * dritte Stufe trägt Fälle und wird trotzdem über drei Anwendungen freigegeben;
 * wer hier nach der bloßen Fallmenge fragte, gäbe ihr die Null und damit ein
 * Maß, das sie nie erreicht.
 */
export function requiredApplications(key) {
  if (stageFor(key) === null || masteredByCoverage(key)) return 0;
  return APPLICATIONS;
}

/**
 * Erreicht dieser Zustand das Ziel der Stufe?
 *
 * **Mit Haltung seit 4T-0260.** Ein Ziel, das am Bild urteilt, bekommt sie als
 * zweites Argument; ohne Angabe setzt es selbst die Haltung des Anfangs, wie
 * `twoBlocksInView`, und die Ziele am Zustand übergehen sie. Eine eigene
 * Vorgabe hier bräuchte eine Einbindung aus `moves.js`, die dieses Modul
 * sonst nicht hat.
 */
export function reachesGoal(key, state, orientation) {
  const stage = stageFor(key);
  return stage !== null && stage.goal(state, orientation);
}

/**
 * Urteilt das Ziel dieser Stufe am Bild, so dass es auch bei gedrehtem Würfel
 * gefragt werden darf?
 *
 * Bei allen anderen ruht die Prüfung, solange der Würfel nach M anders steht
 * als zu Beginn, seit 4T-0258.
 */
export function goalSeesOrientation(key) {
  return stageFor(key)?.seesOrientation === true;
}

/**
 * Ist diese Stufe beherrscht?
 *
 * Die Regel aus Abschnitt 11.7 des Didaktik-Konzepts, als Rechnung und nicht als
 * Anzeige: **Wo eine Stufe eine Fallmenge hat, misst die Freigabe deren Deckung;
 * wo sie eine Denkweise ist, misst sie die Zahl gelungener Anwendungen.**
 * Welches von beidem gilt, sagt `masteredByCoverage` und seit 4T-0196 nicht
 * mehr `hasCases`; die dritte Stufe ist beides zugleich, eine Denkweise mit
 * einer Fallsammlung daneben.
 *
 * **Der Stand wird hereingereicht und nicht geholt.** `progress.js` bekommt sein
 * zweites Feld erst in 4T-0118; bis dahin bliebe dieses Modul sonst
 * unvollständig prüfbar. Dieselbe Haltung wie dort beim Speicher, der von `app`
 * verdrahtet wird.
 *
 * Ein unbekannter Bezeichner ist nicht beherrscht und wirft nicht. Wer eine
 * Stufe freigibt, die es nicht gibt, hat ein Anzeigeproblem und kein
 * Rechenproblem; ein Wurf machte daraus eines.
 *
 * **Die Fassung gehört seit 4T-0170 zum hereingereichten Stand** und steht
 * damit neben den gelungenen Fällen und dem Zähler. Sie gehört dorthin und
 * nicht zur Stufe, denn sie ist wie jene beiden eine Größe des Anwenders und
 * keine des Bestands.
 *
 * **Beherrscht ist die Stufe, sobald die reduzierte oder die gewählte Fassung
 * gedeckt ist**, seit 4T-0302. Bis dahin verlangte diese Stelle allein die
 * gewählte, und der Kommentar nannte das «nicht leichter, sondern schwerer».
 * Das widersprach Abschnitt 11.7 des Didaktik-Konzepts, auf den er sich berief:
 * Dort gibt die reduzierte Fassung frei, und der Ausbau ist «ein Deckungsstand
 * und kein Freigabetor». **Die Folge war sichtbar**, gefunden in der
 * Gegenprüfung von 3E-0083: Wer auf den vollen Umfang wechselte, verlor eine
 * schon freie nächste Stufe, obwohl der Text zur Wahl zusagt, dass der Wechsel
 * keinen Fortschritt kostet.
 *
 * **Die gewählte Fassung bleibt als zweiter Weg**, denn wer allein im vollen
 * Umfang übt, bekommt die Fälle der reduzierten nie aufgelegt, das Kippen der
 * Kanten bei CFOP etwa; ohne ihn käme er nie weiter, obwohl er mehr kann, als die
 * Freigabe verlangt. Eine Fassung ohne Fall deckt nichts.
 */
export function stageMastered(
  key,
  { cases = null, applications = 0, edition = EDITIONS.REDUCED } = {},
) {
  const stage = stageFor(key);
  if (stage === null) return false;
  if (!masteredByCoverage(key)) return applications >= APPLICATIONS;
  const gelungen = cases ?? new Set();
  const gedeckt = (fassung) => {
    const verlangt = casesOf(key, fassung);
    if (verlangt.size === 0) return false;
    for (const kennung of verlangt) {
      if (!gelungen.has(kennung)) return false;
    }
    return true;
  };
  return gedeckt(EDITIONS.REDUCED) || gedeckt(edition);
}
