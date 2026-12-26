// Texte der Oberfläche, Englisch.
//
// Derselbe Baum wie in `de.js`. Für den Gegenstand gilt die gattungsübliche
// Bezeichnung «cube», niemals der geschützte Markenbegriff, bindend aus
// E-0002.

export default {
  kopf: {
    titel: 'Zauberwuerfel-Trainer',
    unterzeile: 'Learning path and solver',
    zumLernpfad: 'To the learning path',
    zumLoeser: 'To the solver',
  },

  bereich: {
    wuerfel: 'Cube',
    loesungsweg: 'Solution path',
    lernpfad: 'Learning path',
    anfaengerverfahren: 'Beginner method',
    cfop: 'CFOP',
    roux: 'Roux',
    zz: 'ZZ',
    training: 'Training',
    zeitnahme: 'Timing',
    bedienung: 'Controls',
    mehr: 'More',
  },

  ansicht: {
    zurueck: 'Reset view',
    hinweis: 'Dragging only rotates the view. Each button still turns the same face as before.',
    hinweisTastatur: 'With the keyboard: Shift and an arrow key.',
  },

  zeichen: {
    wuerfel: 'Markings on the cube',
    saum: 'A border around the stickers shows which layer turns.',
    lauf: 'A brighter mark along one border shows which way.',
    kreuz:
      'Two crosses in the corners name the faces: on the left the ones you see, on the right the hidden ones.',
    halb: 'For a half turn the mark appears on both sides, because then the direction does not matter.',
    zugfolge: 'Markings in the move sequence',
    folge: 'A line beneath a group marks a sequence you have learned. Its name appears before it.',
    griff:
      'A bracket above joins moves of the same face into a single turn. What follows it shows how far you turn.',
    hebtAuf: 'A dash means the moves cancel out and you turn nothing at all.',
    jetzt: 'The golden highlight marks the current point in playback.',
  },

  verlauf: {
    zurueck: 'Undo',
    zurueckTaste: '· Ctrl+Z',
    wieder: 'Redo',
    wiederTaste: '· Ctrl+Y',
    geloest: 'Solved cube',
    verwuerfeln: 'Scramble',
    wirklich: 'The moves you have made will be lost. Continue?',
    verwuerfelungMarke: 'Scramble:',
  },

  bewegung: {
    folge: 'Ten random moves',
    geschafft: 'Well done',
    auszufuehren: 'Carry out: {folge}',
    auszufuehrenFall: 'Once lined up: {folge}',
    hinweis:
      'On the keyboard, U, D, R, L, F, B and M turn the layers. Shift reverses the direction, Alt makes it a half turn.',
    gedreht:
      'The top centre is not yellow. Turn M until it is again, at most three times. Until then there is no solution, hint or demonstration, and no exercise counts; “Enter a state”, “Understood, carry on” and, in training, the answers and “Give up” do nothing.',
    gedrehtKanten:
      'The top centre is not yellow. That is part of this task: judge the edges as they lie, and do not turn. Until then, solutions, demonstrations, entering a state and “Understood, carry on” do nothing.',
    gedrehtStufe:
      'The top centre is not yellow. That does not matter in this exercise; it counts as soon as its goal is reached. Only for a solution, a demonstration, entering a state or “Understood, carry on”, first turn M until it is yellow again.',
  },

  eingabe: {
    marke: 'Enter a state',
    grund:
      'This lets the program solve your own cube: copy its colours onto the net, one sticker at a time.',
    beginnen: 'Enter a state',
    abbrechen: 'Cancel entry',
    zurueck: 'Undo',
    zurueckTaste: '· Ctrl+Z',
    leeren: 'Clear all',
    geloest: 'Solved cube',
    leerenWirklich: 'The stickers you have entered will be lost. Continue?',
    geloestWirklich: 'The stickers you have entered will be overwritten. Continue?',
    hinweis:
      'The net is your cube, unfolded like a box. Hold it with yellow on top and orange on the right. Read the four side faces with yellow on top. For the top face, tip the cube towards you from this position, for the bottom face away from you; orange stays on the right. Choose a colour, then tap the stickers.',
    hinweisTastatur:
      'With the keyboard: the arrow keys move between stickers, the digits 1 to 6 choose the colour, the space bar sets it.',
    farbwahl: 'Choose a colour',
    farbstand: '{farbe}, {seite}, {ist} of {soll} set',
    feld: '{seite}, row {zeile}, column {spalte}, {farbe}',
    feldFest: '{seite}, centre, {farbe}, fixed',
    feldLeer: 'empty',
    feldBefund: '{name}, affected by the finding',
    uebernehmen: 'Apply',
  },

  // Die Begründung des Aufbaus steht in `de.js` und wird hier nicht wiederholt.
  befund: {
    farbverteilung:
      'The colours are unevenly distributed: {liste}. Each of the six colours must appear exactly nine times. The highlighted squares are of a colour that appears too often; at least one of them is wrong.',
    'unbekannter-stein':
      'The colours at this {art} do not meet in this order at any piece of the cube. Two stickers were probably mixed up, at least one of them among the highlighted ones; if it is a corner, both may also be among its own stickers.',
    'stein-doppelt':
      'One piece appears twice. Every piece exists only once on the cube. At one of the two highlighted places a colour is wrong.',
    'ecken-drehung':
      'One corner is twisted without a second one balancing it. That cannot happen on a real cube. A corner was probably entered twisted, its three colours shifted round. There is no way to tell which from the net, as any of the eight could be it; that is why none is highlighted.',
    'kanten-kippung':
      'One edge is flipped without a second one balancing it. That cannot happen on a real cube. The two colours at one edge are probably swapped. There is no way to tell which from the net, as any of the twelve could be it; that is why none is highlighted.',
    vertauschung:
      'Two pieces are swapped with each other. That cannot be produced on a real cube without taking it apart. Two stickers have been mixed up somewhere.',
    auffang: 'The state you entered cannot be applied.',
    teil: {
      farbanzahl: '{name} ({ist})',
      ecke: 'corner',
      kante: 'edge',
    },
  },

  pfad: {
    zaehlung: 'Lesson {nummer}',
    stand: '{abgeschlossen} of {gesamt} completed',
    vorige: 'Previous lesson',
    naechste: 'Next lesson',
    vorfuehren: 'Demonstrate: {name}',
    vorfuehrenZug: '{zug} — {seite}, {richtung}',
    ohneFolge: 'This lesson needs no learned sequence.',
    ueben: 'Start practising',
    uebenNeu: 'New practice position',
    verstanden: 'Understood, carry on',
    weiter: 'Continue with lesson {nummer}',
    ueberspringen: 'Skip',
    ueberspringenWirklich:
      'The lesson will not count as completed, but it does unlock the next one. Continue?',
    einsteigen: 'Start here',
    einsteigenWirklich:
      'The lessons before this one that are still open will count as skipped, not as completed. What is already completed stays completed. Start here?',
    eingestiegen: 'Skipped what this lesson builds on: {liste}. Practice is now unlocked.',
    anwendungen: '{getan} of {verlangt} exercises solved',
    abgeschlossen: 'This lesson is completed.',
    uebersprungen: 'This lesson was skipped. You can come back to it at any time.',
    bisher: 'So far {stand}.',
    gesperrt: 'This lesson unlocks once the previous one is done, or right away with “Start here”.',
    zustand: {
      abgeschlossen: 'completed',
      uebersprungen: 'skipped',
      offen: 'open',
      gesperrt: 'locked',
    },
    begonnen: 'The practice position is set. Turn the layers until {ziel}.',
    geschafft: 'Well done. {getan} of {verlangt} exercises solved.',
    fertig: 'Well done. This lesson is completed.',
    wegFertig: 'Well done. The whole path is complete. You can now solve the cube.',
    freigegeben: 'Well done. Lesson {nummer}, {name}, is now unlocked.',
    bautAufDiese: 'Needed for: {liste}.',
    hilfe: 'What comes next?',
    hilfeSchritt: 'Step {nummer} of {von}: {name}. Look it up in lesson {lektion}.',
    hilfeGeloest: 'The cube is solved. There is nothing left to do.',
    hilfeMisslungen: 'The answer could not be worked out.',
    hilfeGedreht: 'The hint is paused while the top centre is not yellow.',
    zurLoesung: 'Back to the solution',
  },

  // The flashcard training, 4T-0138. See the German file for why this is its
  // own branch and not an extension of `uebergang`.
  training: {
    stufeMarke: 'Which stage',
    formMarke: 'What to practise',
    form: {
      recognition: 'Recognise',
      execution: 'Execute',
    },
    frei: 'available',
    nochGesperrt: 'still locked',
    umfang: '{titel} · {faelle} cases',
    aufgabeStellen: 'Set a task',
    andereAufgabe: 'Another task',
    naechsteAufgabe: 'Next task',
    frage: 'Which case is this?',
    auftrag: 'On the cube, execute the sequence for: {name}',
    aufgeben: 'Give up',
    richtig: 'Correct: {name}',
    falsch: 'Not this one. The answer was: {name}',
    geschafft: 'Solved: {name}',
    aufgegeben: 'Given up. The attempt counts as a miss: {name}',
    erkennungMarke: 'How to recognise the case',
    ausrichtungMarke: 'How to line up the cube before the sequence',
    folgeMarke: 'The sequence',
    wiederholen: 'Try again',
    merkmal: {
      gesucht: 'The case in question: {name}',
      genannt: 'The answer given: {name}',
    },
    messwerteMarke: 'How well you know each case',
    messwerteErklaerung:
      'The first number gives the attempts, the second how many of them were missed. Giving up counts as a miss.',
    messwerteFall: 'Case',
    messwertGelesen: 'Attempts: {versuche}, missed: {fehler}',
    messwertLeer: 'not practised yet',
    zuruecksetzen: 'Reset statistics',
    zuruecksetzenBereit: 'resets the statistics for this stage',
    zuruecksetzenLeer: 'nothing to reset, nothing has been practised here yet',
    zuruecksetzenWirklich:
      'The statistics for stage “{titel}” will be deleted for both kinds of practice. Your learning progress, meaning which cases you have already solved, is kept. Continue?',
    zuruecksetzenGeteilt:
      'The statistics for stage “{titel}” will be deleted for both kinds of practice, including the cases it shares with {pfade}; the same statistics apply there. Your learning progress, meaning which cases you have already solved, is kept. Continue?',
    gesperrt:
      'No stage is available for practice yet. The first one unlocks once the learning path is completed or skipped, or right away with “Start here” further up.',
    nurFaelle:
      'Here you practise the stages made up of individual cases. Whatever you solve under “Execute” is also marked as solved in the list of the stage; “Recognise” trains the eye alone. You practise the other stages further up, with “Start practising”.',
  },

  // Die Übung schlechter Kanten, 4T-0312.
  kantenuebung: {
    titel: 'Recognising bad edges',
    erklaerung:
      'This exercise belongs to Roux and ZZ; you do not need it for CFOP. The program sets up a position. Select every edge below that is bad, then press “Check”. You may turn the view, but not the layers. The places are named the way the cube is being held right now.',
    schlecht: {
      roux: 'Here an edge is bad if it takes a quarter turn of the middle slice to bring it to its place the right way round. If the slice is a quarter turn off, picture it straight first.',
      zz: 'Here an edge is bad if it takes a quarter turn of the front or back to bring it to its place the right way round.',
    },
    achseMarke: 'Good and bad edges as in',
    aufgabeStellen: 'Set a task',
    andereAufgabe: 'Another task',
    pruefen: 'Check',
    frage: 'Which edges are bad? There may be none.',
    richtig: 'Recognised correctly.',
    falsch: 'Not quite. You got these edges wrong:',
    warSchlecht: 'The {platz} edge was bad.',
    warGut: 'The {platz} edge was good.',
    lage: {
      zz: {
        ein: 'Its sticker {ort} shows the colour of the {mitte} centre.',
        zwei: 'Its sticker {ort} shows the colour of the {mitte} centre, its sticker {ort2} that of the {mitte2} centre.',
      },
      roux: {
        seitlich: 'Its sticker in the colour of the {farbe} points {richtung}.',
        scheibe:
          'Its sticker in the colour of the {farbe} points {richtung}; the centres in the top and bottom face colours sit {achse}.',
      },
    },
    ort: {
      U: 'on top',
      D: 'at the bottom',
      F: 'at the front',
      B: 'at the back',
      L: 'on the left',
      R: 'on the right',
    },
    mitte: { U: 'top', D: 'bottom', F: 'front', B: 'back', L: 'left', R: 'right' },
    richtung: {
      U: 'up',
      D: 'down',
      F: 'to the front',
      B: 'to the back',
      L: 'to the left',
      R: 'to the right',
    },
    farbe: { U: 'top face', D: 'bottom face' },
    mittenAchse: { U: 'at the top and bottom', F: 'at the front and back' },
    regelMarke: 'How to tell',
    regel: {
      roux: {
        seitlich:
          'At the top left and top right an edge is good if its sticker in the colour of the top or bottom face points up or down. The top corners show these colours upwards and the blocks downwards; the top centre does not carry them when the slice is offset by a quarter turn.',
        scheibe:
          'In the middle slice an edge is good if its sticker in the colour of the top or bottom face points along the same axis as the two centres in those colours: up or down while the slice is straight or upside down, front or back when it is offset by a quarter turn.',
      },
      zz: {
        obenUnten:
          'For the eight edges on top and bottom, whose place starts with “top” or “bottom”, the reference sticker is their sticker on top or bottom. The edge is bad if its reference sticker shows the colour of the left or right centre, or the colour of the front or back centre while the other sticker shows the colour of the top or bottom centre.',
        mitte:
          'For the four edges of the middle layer, front right, front left, back left and back right, the reference sticker is their sticker on the front or back. The edge is bad if its reference sticker shows the colour of the left or right centre, or the colour of the front or back centre while the other sticker shows the colour of the top or bottom centre.',
      },
    },
    quote: '{achse}: {richtig} of {versuche} correct',
    quoteLeer: '{achse}: not practised yet',
    hinweis: {
      gedreht:
        'The task has ended because the cube was turned. The question is about the position as it was set up; the task does not count.',
    },
    platz: {
      UR: 'top right',
      UF: 'top front',
      UL: 'top left',
      UB: 'top back',
      DR: 'bottom right',
      DF: 'bottom front',
      DL: 'bottom left',
      DB: 'bottom back',
      FR: 'front right',
      FL: 'front left',
      BL: 'back left',
      BR: 'back right',
    },
  },

  // Der Bereich der Zeitnahme, 4T-0147.
  zeitnahme: {
    // Der Punkt und nicht das Komma; das ist der Grund, aus dem das Zeichen im
    // Sprachbaum steht und nicht in der Rechnung.
    trenner: '.',
    weg: {
      screen: 'On screen',
      ownCube: 'On your own cube',
    },
    los: 'Go',
    jetzt: 'Start now',
    fertig: 'Done',
    abbrechen: 'Cancel',
    uhrWert: {
      verstrichen: '{zeit}',
      verbleibend: '{zeit} s',
    },
    uhrMarke: {
      verstrichen: 'Elapsed time',
      verbleibend: 'Remaining inspection time',
    },
    ergebnis: '{weg}: {zeit}',
    // Britisches Englisch, wie die Oberfläche im Übrigen: Tag vor Monat.
    gebiet: 'en-GB',
    verlaufMarke: 'My times',
    verlaufErklaerung:
      'The two timing modes are kept apart, and within each every method on its own. A time on screen and one on your own cube are not comparable, nor is a time by one method with one by another.',
    verlaufLeer: 'No attempt has been timed in this mode yet.',
    verlaufBestzeit: 'Best time',
    verlaufSchnitt: 'Average of {fenster}',
    verlaufKeinWert: 'too few attempts yet',
    verfahrenMarke: 'Solved with',
    verfahrenOhne: 'Not stated',
    verlaufZeit: '{zeit}',
    verlaufSpalte: {
      nummer: 'Attempt',
      verfahren: 'Method',
      zeit: 'Time',
      zeitpunkt: 'When',
    },
    verlaufGelesen: 'Attempt {nummer}: {zeit}, timed on {zeitpunkt}',
    verlaufBestzeitGelesen: 'Best time {zeit}, attempt {nummer}, timed on {zeitpunkt}',
    verlaufMehr: 'Showing the last {gezeigt} of {gesamt} timed attempts.',
    verlaufVerwerfen: 'discard',
    verlaufVerwerfenGelesen: 'Discard attempt {nummer}',
    verlaufLoeschen: 'Delete all times',
    verlaufLoeschenWirklich:
      'Delete all timed attempts, in both modes? Best time and averages will be gone. Your learning progress is kept.',
    verlaufLoeschenBereit: 'deletes the timed attempts of both modes',
    verlaufLoeschenLeer: 'disabled because no time is recorded',
    hinweis: {
      bereit:
        'With “On screen” the program scrambles the cube; with “On your own cube” it gives you the moves to do it yourself.',
      fertig: 'For another attempt, choose “On screen” or “On your own cube”.',
      vorbereitet: {
        screen:
          'The position is set. “Go” begins the attempt, with the inspection time if one is set.',
        ownCube:
          'The scramble is written out above “Go”. Hold your solved cube with yellow on top and orange on the right, turn the scramble, then “Go”.',
      },
      inspektion: {
        screen: 'Look at the position. The clock starts by itself, or right away with “Start now”.',
        ownCube:
          'Pick up your cube and look at the position. The clock starts by itself, or right away with “Start now”.',
      },
      laeuft: {
        screen: 'The clock stops by itself once the cube is solved.',
        ownCube: '“Done” stops the clock.',
      },
    },
  },

  // Die Gegenüberstellung der Verfahren, 4T-0334; Begründung im deutschen Baum.
  vergleich: {
    titel: 'The methods compared',
    erklaerung:
      'Four methods, each with its steps in solving order. “learned” means you learn a sequence for every case. “explained” means you learn a way of thinking, without a list of cases.',
    schritteMarke: 'Steps',
    art: {
      learned: 'learned',
      explained: 'explained',
    },
    artGetrennt: '{gefuehrt} when guided, {voll} in the full scope',
    faelleEine: 'Move sequences: {anzahl}.',
    faelle: 'Cases: {gefuehrt} guided, {voll} in the full scope, each with a sequence of its own.',
    ausAnfaenger:
      'Of these, with a sequence from the beginner method: {gefuehrt} guided, {voll} in the full scope.',
    beiCfop:
      'Of these, with a sequence that is also in CFOP: {gefuehrt} guided, {voll} in the full scope.',
    neuMarke: 'New compared with the beginner method',
    neu: {
      beginner:
        'nothing, it is the starting point. The other three methods require it and nothing else.',
      cfop: 'the cross planned in advance, the first two layers pair by pair instead of piece by piece, and the last layer in two steps, orienting and placing, each in one look in the full scope.',
      roux: 'two blocks on the left and right instead of whole layers, the top corners before the top edges, the move M for the middle slice, and the last six edges as a way of thinking instead of a list of cases.',
      zz: 'all edges are made good in advance and a line is laid at the bottom; after that the blocks are built without quarter turns at the front and back, and the last layer needs no edge orientation.',
    },
    ausbauZz:
      'There is an extension for advanced solvers: solving the whole last layer with a single sequence. This means telling {anzahl} cases apart. The program does not teach it.',
    zeitenMarke: 'Your own times',
    zeit: '{weg}: best {bestzeit}, average of {fenster}: {schnitt}',
    zeitOhneSchnitt: '{weg}: best {bestzeit}',
    keineZeiten: 'No times with this method yet.',
    ohneVerfahren:
      'In addition, {anzahl} attempts without a recorded method, from before the program kept track of it. They are listed in the timer history.',
    ohneVerfahrenEiner:
      'In addition, one attempt without a recorded method, from before the program kept track of it. It is listed in the timer history.',
    fehlt:
      'Not listed: how many moves a whole solve takes and how long other people need for it. The program has not counted the moves for every method, and it does not know other people’s times. Your own times are shown with each method.',
    // Die Entscheidungshilfe, 4T-0339, Fragen seit 4T-0342; Begründung im
    // deutschen Baum.
    hilfe: {
      titel: 'Which path suits you?',
      erklaerung:
        'Three questions about you. The suggestion names the paths that match most of your answers, and why, with the numbers from above. It chooses nothing and remembers nothing.',
      frage: {
        cfopFull: 'Do you know CFOP in its full scope?',
        memorize: 'How many sequences are you willing to learn?',
        order: 'How should the solve go?',
      },
      antwort: {
        notYet: 'No, not yet',
        yes: 'Yes',
        fewestFirst: 'As few as possible to begin with',
        fewestLongTerm: 'As few as possible in the long run',
        many: 'Many, no problem',
        either: 'No preference',
        layersFirst: 'As in the beginner method: first the first two layers, then the last one',
        blocks: 'Something different: two blocks, last six edges with the middle slice',
      },
      neuBeginnen: 'Start again',
      offen: 'Once all three questions are answered, a suggestion appears here.',
      passt: 'Matching {anzahl}:',
      gleichGut: 'Matching {anzahl} equally well:',
      anzahl: {
        1: 'one of the three answers',
        2: 'two of the three answers',
        3: 'all three answers',
      },
      gruende: 'What matches',
      nichtPassend: 'What does not match',
      grund: {
        beginnerOnly: 'the path requires the beginner method and nothing else.',
        cfopItself: 'you already know its {full} cases in the full scope.',
        cfopAll: 'all {full} cases in the full scope have a sequence that is also in CFOP.',
        cfopPart:
          'of {full} cases in the full scope, {sharedFull} have a sequence that is also in CFOP.',
        fewestFirst: '{reduced} cases in the guided scope, the smallest number of the three paths.',
        moreFirst:
          '{reduced} cases in the guided scope; the smallest number of the three paths is {fewest}.',
        fewestLongTerm: '{full} cases in the full scope, the smallest number of the three paths.',
        moreLongTerm:
          '{full} cases in the full scope; the smallest number of the three paths is {fewest}.',
        most: '{full} cases in the full scope, the largest number of the three paths.',
        notMost: '{full} cases in the full scope; the largest number of the three paths is {most}.',
        layers: 'a whole layer is left for the end, the same as with the beginner method.',
        blocks: 'no layer is complete before the last step.',
      },
      zeile: '“{antwort}”: {grund}',
      hinweis: 'You choose below under “Choose a path”; this guide changes nothing there.',
    },
  },

  uebergang: {
    titel: { cfop: 'Learn CFOP', roux: 'Learn Roux', zz: 'Learn ZZ' },
    einleitung: {
      offen:
        'This is how you learn {verfahren}: stage by stage. Read the text of the stage and press “Start practising”. A position is then on the cube, and below you can read what to achieve. If the stage has cases, they are listed further down: press a case to put exactly that one on the cube, with its sequence.',
      lernpfad:
        'Here you learn {verfahren}, stage by stage and with exercises on the cube. You should already be able to solve the cube the way the learning path shows. If you can, press “Start here”.',
      stufe:
        'Here you learn {verfahren}, stage by stage. This stage builds on the previous one. If you already know that one, press “Start here”.',
    },
    zaehlung: 'Stage {nummer}',
    stand: '{abgeschlossen} of {gesamt} completed',
    vorige: 'Previous stage',
    naechste: 'Next stage',
    ueben: 'Start practising',
    uebenNeu: 'New practice position',
    uebenGleich: 'Same practice position',
    ueberspringen: 'Skip',
    einsteigen: 'Start here',
    abgeschlossen: 'This stage is completed.',
    uebersprungen: 'This stage was skipped. You can come back to it at any time.',
    bisher: 'So far {stand}.',
    gesperrt: {
      lernpfad:
        'This stage unlocks once the learning path is completed or skipped, or right away with “Start here”.',
      stufe: 'This stage unlocks once the previous one is done, or right away with “Start here”.',
    },
    zustand: {
      abgeschlossen: 'completed',
      uebersprungen: 'skipped',
      offen: 'open',
      gesperrt: 'locked',
    },
    deckung: '{getan} of {verlangt} cases solved',
    anwendungen: '{getan} of {verlangt} exercises solved',
    deckungMarke:
      'The cases of this stage in the chosen scope. Press a case to put it on the cube for practice, with explanation and sequence.',
    fallGelungen: 'solved',
    fallFehlt: 'still missing',
    fallAngerechnet: 'solved in {pfad}',
    vorfuehren: 'Demonstrate: {folge}',
    vorfuehrenAlternative: 'Alternative: {folge}',
    kantenSchlecht:
      'Top edges are flipped in this position. The cases of this stage assume good edges; first flip the top edges up with lesson 5.',
    ohneFall: 'The cube is not showing a case of this stage right now.',
    uebungLegtAuf: 'The exercise sets one up.',
    ohneGrundlage:
      'What this stage builds on is not in place in this position yet. Its cases only start from there.',
    fassungMarke: 'The scope of this stage',
    pfadWahl: 'Choose a path',
    verdeckt: 'While a practice task is running, the case stays hidden here.',
    ueberspringenWirklich:
      'The stage will not count as completed, but it does unlock the next one. Continue?',
    einsteigenWirklich:
      'Whatever is still open before this stage will count as skipped, not as completed, including lessons of the learning path. What is already completed stays completed. Start here?',
    eingestiegen: 'Skipped what this stage builds on: {liste}. Practice is now unlocked.',
    begonnen: 'The practice position is set. Turn the layers until {ziel}.',
    ziel: 'Turn the layers until {ziel}.',
    geschafft: 'Well done. {getan} of {verlangt} exercises solved.',
    fallGeschafft: 'Well done: {fall}. {getan} of {verlangt} cases solved.',
    fallGeschafftWeiter:
      'Well done: {fall}. {getan} of {verlangt} cases solved. The next one is already on the cube: {folgender}.',
    andererFall:
      'There is a different case on the cube now: {fall}. Solve it, or start over with “Same practice position”.',
    fertig: 'Well done. This stage is completed.',
    wegFertig: 'Well done. Every stage of this path is complete.',
    freigegeben: 'Well done. Stage {nummer}, {name}, is now unlocked.',
    bautAufDiese: 'Needed for: {liste}.',
    weiter: 'Continue with stage {nummer}',
  },

  uebungsziel: {
    notation: 'the sequence {folge} is carried out',
    bottomCross:
      'the white cross is complete at the bottom and each of its edges matches the centre of its side',
    firstLayer: 'the first layer is complete',
    twoLayers: 'the first two layers are complete',
    topCrossVisible: 'the first two layers are complete and all four top edges show yellow on top',
    topEdgesMatched:
      'the first two layers are complete and every top edge matches the centre of its side',
    topCornersPlaced: 'every piece is in its place; top corners may still be twisted',
    cubeSolved: 'the cube is solved',
    topLayerOriented: 'the first two layers are complete and the top face is all yellow',
    topCornersUpToTurn:
      'the first two layers and the four top corners are in place and the top face is all yellow; a turn of the top layer may still be missing',
    cubeUpToTurn: 'the cube is solved; a turn of the top layer may still be missing',
    blocksAndCornersOriented:
      'both blocks are complete and all four top corners show yellow on top',
    blocksAndCornersUpToTurn:
      'both blocks are complete and the four top corners in place; a turn of the top layer may still be missing',
    rouxSecondBlock: 'both blocks are complete',
    rouxPlannedBlock: 'the left block is complete',
    zzEdgesAndLine: 'all twelve edges are good and the line is in place at the bottom',
    zzBlocks: 'the first two layers are complete and all edges are good',
  },

  wiedergabe: {
    marke: 'Solution',
    erzeugen: 'Find solution',
    schonGeloest: 'The cube is already solved. Scramble it first or enter your own.',
    beenden: 'End playback',
    ausrichten:
      'The first move turns the top layer the way the case needs it. Then comes the sequence.',
    anfang: 'Go to start',
    schrittZurueck: 'Previous step',
    zugZurueck: 'Previous turn',
    abspielen: 'Play',
    anhalten: 'Pause',
    zugVor: 'Next turn',
    schrittVor: 'Next step',
    ende: 'Go to end',
    stand: 'Move {stelle} of {anzahl}',
    hinweis:
      'Space plays and pauses, the arrow keys go one turn back or forward, Page Up and Page Down jump to the step boundaries, Home and End to the ends.',
    grund:
      'The practice cube is locked during playback. A move of your own would invalidate the sequence.',
    kurz: 'Short solution',
    abbrechen: 'Cancel',
    rechnetVorbereitung: 'Preparing the solver, step {nummer} …',
    rechnetSuche: 'Searching for the solution …',
    rechnetMisslungen: 'The short solution could not be created.',
    rechnetAbgebrochen: 'The computation was cancelled.',
    rechnetVeraltet:
      'The cube has been turned in the meantime; the solution for the earlier position has been discarded.',
    ohneSystematik:
      'This is the shortest solution the program can find. It follows no human system, is therefore not divided into steps, and is not explained.',
  },

  anstehend: {
    marke: 'Upcoming turn',
    keiner: 'The sequence has been played to the end.',
    vorgefuehrt: 'The sequence has been played to the end. “End playback” takes you back.',
    erledigt: '{stelle} of {anzahl} moves done',
    klartext: '{seite}, {richtung}, looking at that face',
    klartextHalb: '{seite}, {richtung}',
    klartextErweitert: '{art}, {richtung}, seen from {bezug}',
    schritt: 'Step {nummer} of {von}: {name}',
    fortschritt: 'Move {getan} of {anzahl} in this step',
    lektion: 'Look it up in lesson {nummer}',
    liste: 'Move sequence',
    griff: 'Combines {anzahl} moves of the sequence: {zuege}',
    hebtAuf: 'These {anzahl} moves cancel each other out. Nothing to turn.',
  },

  zugliste: {
    schritt: '{nummer}. {name} · Lesson {lektion}',
  },

  folge: {
    firstLayerCorner: 'Insert corner',
    secondLayerRight: 'Edge to the right',
    secondLayerLeft: 'Edge to the left',
    topCross: 'Top cross',
    topEdges: 'Cycle edges',
    topCorners: 'Cycle corners',
    cornerTwist: 'Twist corner',
  },

  seite: {
    U: 'top face',
    R: 'right face',
    F: 'front face',
    D: 'bottom face',
    L: 'left face',
    B: 'back face',
  },

  // Die drei neuen Zugarten und die sechs Blicke auf sie, siehe `de.js`.
  zugart: {
    mittel: 'middle slice',
    doppel: 'double layer',
    ganz: 'whole cube',
  },

  seiteAus: {
    U: 'the top',
    R: 'the right',
    F: 'the front',
    D: 'the bottom',
    L: 'the left',
    B: 'the back',
  },

  // Zweite Wahrheit über die Zuordnung von Seite zu Farbe, siehe `de.js`.
  farbe: {
    kanonisch: { U: 'yellow', R: 'orange', F: 'green', D: 'white', L: 'red', B: 'blue' },
    alternativ: { U: 'yellow', R: 'orange', F: 'turquoise', D: 'white', L: 'magenta', B: 'blue' },
  },

  richtung: {
    uhr: 'clockwise',
    gegen: 'anticlockwise',
    halb: 'a half turn',
  },

  einstellung: {
    sprache: 'Language',
    palette: 'Cube colours',
    kennzeichnung: 'Marking without colour',
    bewegung: 'Animation',
    ansicht: 'View',
    schriftgroesse: 'Text size',
    inspektion: 'Inspection time',
    ton: 'Sound',
    vorgabe: 'Default: {wert}',
    zuruecksetzen: 'Reset',
    allesZuruecksetzen: 'Reset all settings',
    allesWirklich: 'Reset all settings to their defaults?',
    zurueckgesetzt: 'All settings are back to their defaults. Progress and times have been kept.',
    spaeter: 'Takes effect once the cube has loaded.',
  },

  grund: {
    sprache: 'Applies to all texts. Your progress is kept when you switch.',
    palette:
      '“For colour deficiency” shows turquoise instead of green and magenta instead of red. This helps with red-green colour deficiency.',
    kennzeichnung:
      'Each sticker also carries one to six dots, as on dice, with a different number for each colour. This helps if you cannot reliably tell the colours apart.',
    bewegung:
      'How fast the cube turns. With “Off”, it jumps to the new position without moving, in case animations make you feel unwell.',
    ansicht:
      'The flat net shows all six faces at once. It also helps if the three-dimensional cube stutters on your device.',
    schriftgroesse: 'Applies to all texts. Spacing and buttons grow with them.',
    inspektion: 'For timing: time to look at the cube before the clock starts, as in competition.',
    ton: 'Two signals during timing: when the clock starts and, on screen, when the cube is solved.',
  },

  wert: {
    palette: { kanonisch: 'Standard', alternativ: 'For colour deficiency' },
    kennzeichnung: { aus: 'Off', an: 'On' },
    bewegung: { aus: 'Off', langsam: 'Slow', mittel: 'Medium', schnell: 'Fast' },
    ansicht: { raeumlich: 'Three-dimensional', netz: 'Flat net' },
    schriftgroesse: { klein: 'Small', normal: 'Normal', gross: 'Large', sehrGross: 'Very large' },
    sprache: { de: 'Deutsch', en: 'English' },
    inspektion: { aus: 'Off', s15: '15 s', s30: '30 s' },
    ton: { aus: 'Off', an: 'On' },
  },

  ablage: {
    marke: 'Backup',
    sichern: 'Save to file',
    holen: 'Load from file',
    grund:
      'Browser storage is tied to where the file lives. Move it or open it on another device and progress, settings and times do not show up there; “Save to file” takes them along.',
    kein: 'This browser grants no storage. The program keeps running but forgets the settings, progress and recorded times when it closes. Save the state to a file.',
    stockt:
      'The browser is not accepting anything new into its storage right now, it is probably full. The last stored state remains, everything new is lost when the program closes. Save the state to a file.',
    jetztSichern: 'Save now?',
    vorUebernahme:
      'Another window of this program has saved, and this one now takes over its state. What was added here most recently could not be stored and will be lost. Save it to a file first? If you decline, it is taken over without saving.',
    ergaenzt: 'A state from an older version was loaded and brought up to date; nothing was lost.',
    geholt: 'The saved state has been loaded.',
    abgewiesen:
      'This file does not belong to this program or is damaged. The existing state is unchanged.',
    zuNeu:
      'The stored state comes from a newer version of this program. It is left untouched, and nothing will be saved during this session. Open the newer version, or load a saved state from a file.',
    dateiZuNeu:
      'This file comes from a newer version of this program and was not loaded. The existing state is unchanged.',
    ueberschreiben: 'The existing state will be replaced by the file. Continue?',
    loeschen: 'Delete progress',
    loeschenWirklich:
      'All progress will be lost, on every path, CFOP, Roux and ZZ: completed and skipped lessons and stages, the solved cases, the chosen scope of each stage, the training statistics including the hit rate in “Recognising bad edges”, and the exercises solved so far. Afterwards, CFOP is the selected path again. The settings and the recorded times remain. Continue?',
    geloescht: 'The progress has been deleted. The learning path starts from the beginning again.',
  },

  lektion: {
    pieces: {
      titel: 'The cube',
      einstieg:
        'This lesson shows what the cube is made of and why its centres cannot be shifted relative to one another. Without that insight every solving step remains a rule without a reason.',
      erklaerung:
        'Twenty-six pieces are visible, and they come in three kinds. Six centres carry a single colour and sit in the middle of a face. Twelve edges carry two colours and sit between two centres. Eight corners carry three colours and sit at the corners of the cube. Six, twelve and eight make twenty-six; there is no twenty-seventh piece in the middle, that is where the mechanism sits.\n\n' +
        'The colours of a piece cannot be separated. An edge with white and blue remains an edge with white and blue wherever it travels, and it exists exactly once. Looking for a white sticker therefore always means looking for one particular piece and not for any white one.\n\n' +
        'The six centres never move relative to one another. Every turn of a face rotates a layer around its centre, and the centre itself stays where it is. The colour of each side is therefore settled from the outset: white is where the white centre sits, and nowhere else. This can be verified on the model. Any turn of a face on the keypad, then a look at the six centres, and they face one another just as before.\n\n' +
        'From this follows the way the whole path works. Colours are not sorted; pieces are brought to their place, and where that place lies is what the centres say.',
      vorstellung:
        'The cube is not a heap of coloured squares but a frame of six fixed centres, around which twenty movable pieces turn.',
      aufgabe:
        'Every piece on the display belongs to one of the three kinds: centre, edge or corner. Naming them confidently on a few examples is enough to report the lesson as understood. The program checks nothing here, as an insight is not something it can see.',
    },
    notation: {
      titel: 'Notation',
      einstieg:
        'This lesson introduces the way moves are written down and read. It is the only technical term of the path and stays international: every further guide uses the same six letters.',
      erklaerung:
        'Each letter stands for a face of the cube, as seen by someone sitting in front of the cube. U is up, D is down, R is right, L is left, F is front, B is back. They are the initials of the English words, and that is precisely why they are the same in every language.\n\n' +
        'A letter on its own means a quarter turn of that face clockwise, as you look straight at that face from outside. That “from outside” is where beginners go wrong: for D you look at the cube from below, and the very same turn looks anticlockwise from above.\n\n' +
        "A prime after the letter reverses the direction. R' is the quarter turn of the right face anticlockwise. A two after the letter means a half turn, that is two quarter turns; for a half turn the direction makes no difference, because both directions lead to the same position.\n\n" +
        // «and this path needs no others» statt «and the cube knows no
        // others», siehe `de.js` und 4T-0101.
        'Six faces with three possibilities each make eighteen moves, and this path needs no others. All of them are on the keys next to the cube. The three keys marked M there turn the middle slice; this path does not need them.\n\n' +
        'The buttons below this text demonstrate each sign on its own. Pressing them one after another while watching the cube shows the notation, so there is nothing to memorise.',
      vorstellung:
        'A letter names the face, a prime the opposite direction, a two the half turn. The direction is always judged as if you were sitting facing that very face.',
      aufgabe:
        'The exercise starts from the solved cube. The sequence to carry out is {folge}, move by move on the keypad or the keyboard. What is checked is the position reached and not the keys pressed: a slip can be taken back or undone with the reverse move, and the task still counts as solved.',
    },
    cross: {
      titel: 'White cross',
      einstieg:
        'This lesson builds the white cross on the bottom face. It is the only one on the whole path that needs no learned sequence: four edges are found, turned above their place and pulled down.',
      erklaerung:
        'The white centre sits at the bottom, so that is where the cross grows. The cube is never turned over on this path; instead the view tilts onto the bottom face as soon as this lesson is opened. Front stays front and right stays right, and every letter of the notation keeps its meaning.\n\n' +
        'You are looking for the four edges with a white sticker. Each of them carries a second colour, and that second colour settles where it belongs: the edge with white and blue goes between the white centre at the bottom and the blue centre at the back, and nowhere else. Watching only the white stickers builds a cross that looks like one from below and from nowhere else. Seen from the side the second colours would not line up with their centres, and the first layer could not be built on top of that.\n\n' +
        'The route of a single edge has three steps. First it is brought into the top layer, with its white sticker pointing up. Then the top layer turns it above its place, that is above the centre of its second colour. Finally a half turn of that side face pulls it down; with the blue centre at the back that turn is B2.\n\n' +
        "Three cases need a detour. An edge that already sat correctly at the bottom may move during the detour; after each detour it is back in its place. If the white sticker points sideways instead of up, the top layer turns the edge not above its place but one spot further, and three moves lay it in the right way round. If its place is at the front, it goes to the top right, then R' F R; if it is on the right, to the top back, then B' R B; if it is at the back, to the top left, then L' B L; if it is on the left, to the top front, then F' L F. If an edge is stuck in the middle layer, three moves lift it up: turn the face up, turn the top layer out of the way and turn the face back, for the front right spot for instance R U R'. If an edge already sits at the bottom but belongs elsewhere or lies the wrong way round, a half turn of its side face lifts it up. After that the route of this edge starts again, and it is finished before the next one is due. Trying costs nothing here: every move is allowed in this lesson, and every move can be taken back.",
      vorstellung:
        'Find the edge, turn it above its place, pull it down. The cross is nothing more than that.',
      aufgabe:
        'The exercise sets up a position in which one to four of the white edges are out of place or flipped. It is solved once all four are at the bottom and their second colours match the centres of their sides. The program recognises both on the cube and unlocks the next lesson.',
    },
    firstLayerCorners: {
      titel: 'White corners',
      einstieg:
        'The first layer is now missing only its four corners. Here comes the first sequence the path teaches, and it is also the most used one: not a single solution manages without it.',
      erklaerung:
        'A corner carries three colours, and that settles its place: the corner with white, blue and orange belongs where the white, the blue and the orange centre meet. You are looking for the four corners with a white sticker; the other four belong on top and are no bother here.\n\n' +
        'The work happens at a single spot, the slot at the bottom front right. The corner that belongs there is first brought into the top layer and placed exactly above that slot with turns of the top layer, that is to the top front right.\n\n' +
        'From there the sequence {firstLayerCorner} puts it in. The first move folds the front face up and thereby opens the slot, the second turns the top layer and lays the corner in, the third closes the slot again, and the fourth puts the top layer back. After four moves the cross and the other corners at the bottom are as they were before, and one more corner is in its place, depending on its twist already the right way round or still twisted. Pieces of the top layer and the front-right edge of the middle layer have moved in doing so. If a white corner is still waiting on top, it may have changed places too; it is then placed above its slot as usual.\n\n' +
        'The same sequence settles two further cases with nothing new to learn. If the corner already sits in its slot but twisted, two or four applications twist it where it is, depending on which way it is twisted. If a wrong corner sits in the slot, a single application lifts it out to the top; after that the right corner is placed above the slot and inserted as usual. There is no need to count, either when inserting or when straightening: the sequence is repeated until the corner sits. A wrong corner, by contrast, is lifted out only once; if the right corner itself is stuck in another slot at the bottom, one application there brings it up first.\n\n' +
        'The sequence is written down for the slot at the front right, and there are four slots. Anyone holding a cube of their own turns the whole cube until the right slot lies at the front right. On screen the cube stays put, and the letters move along by that same quarter turn instead: F becomes R, R becomes B, B becomes L, L becomes F. Up and down stay where they are, because the turn goes around the vertical axis.',
      vorstellung:
        'The slot is opened, the corner drops in, the slot closes again. The top layer is merely the shelf the corner comes from.',
      aufgabe:
        'The exercise sets up a position with the cross complete and the white corners missing or twisted. It is solved once the first layer is complete, that is all four corners in place and untwisted. The button above demonstrates the sequence on the cube as it currently lies.',
    },
    secondLayer: {
      titel: 'Second layer',
      einstieg:
        'With the first layer the floor is done, and the four edges of the middle layer are missing. This lesson is the only one on the path that carries two sequences. They are mirror images of each other, and choosing between them is nothing to memorise: it follows from which side the slot lies on.',
      erklaerung:
        'Every edge of the middle layer sits next to a corner of the first layer, and the two share two colours. The edge with blue and orange belongs between the blue centre at the back and the orange centre on the right; below it sits the corner with white, blue and orange that was placed in the previous lesson. Corner and edge form a pair, and that is not a manner of speaking: the sequence takes the corner up for a moment and puts both back in together. Faster methods place this pair as one from the outset instead of setting the corner on its own first. Thinking in pairs here means not having to learn it again there.\n\n' +
        'You are looking for the four edges without yellow. Yellow is on top, so every edge with a yellow sticker belongs to the last layer and is no bother here. The other four belong in the middle layer, and where exactly is settled by their two colours, as it was with the cross.\n\n' +
        'The work is done on an edge lying on top. The top layer is turned until the sideways sticker of the edge matches the centre below it; the edge then sits above its own face, and while the sequence runs that face is the front one. Its second colour now points up, and it settles everything else: if it carries the colour of the right-hand centre, the edge belongs in the slot at the front right; if it carries the colour of the left-hand one, in the slot at the front left.\n\n' +
        'For the right slot there is the sequence {secondLayerRight}, for the left one {secondLayerLeft}. Both work the same way. The first move parks the edge aside so that it is out of the way. The next three lift the corner of the first layer up and thereby open the slot; afterwards edge and corner lie side by side on top as a pair, and the cross at the bottom is whole again. Moves five to seven push the pair aside, fold the front face up and bring the pair back over the slot; the eighth inserts both together and folds the front face back. After that the first layer and the other edges of the middle layer are as they were before, and one more pair is in its place. Pieces of the top layer and the piece that was in the slot before have moved in doing so; that piece lies on top afterwards. If a middle-layer edge is still waiting there, it too lies somewhere else afterwards and is placed above its own face as usual.\n\n' +
        'Often the wanted edge is not on top at all but already stuck in a slot of the middle layer, in the wrong place or the wrong way round. Nothing new is needed for it: a single application of the sequence belonging to that slot lifts the edge out to the top, and an edge from the top layer slides into its place. The route then starts again from the top layer. It looks as if the method were working against itself, yet it is the shortest way: with the two learned sequences none leads straight from one slot into the other.\n\n' +
        'Both sequences are written down for the slots at the front right and the front left, and there are four slots. As with the corners of the first layer the cube stays put on screen, and the letters move along instead: F becomes R, R becomes B, B becomes L, L becomes F. Two sequences in four holds make eight cases, and exactly two of them fit each slot, one for each of the two ways the edge can lie on top.',
      vorstellung:
        'The edge is parked, the slot is opened, the edge is laid in together with its corner. The top layer is the workbench on which corner and edge come together.',
      aufgabe:
        'The exercise sets up a position with the first layer complete and the edges of the middle layer still missing. It is solved once both layers are complete; the program recognises it on the cube and unlocks the next lesson. The two buttons above demonstrate one sequence each, on the cube as it currently lies.',
    },
    topCross: {
      titel: 'Top cross',
      einstieg:
        'Two layers are complete, and the last one is done in four lessons. This is the first of them and also the first to be learned rather than explained: its sequence can no longer be traced back to a single technique. A picture takes the place of the explanation, and there are exactly three of them.',
      erklaerung:
        'You are looking for the yellow cross on the top face, that is, the four edges on top with their yellow sticker pointing up. Where those edges point sideways does not matter in this lesson; bringing them to their place is the task of the next one. This step only orients, it does not place. That very distinction is what the faster methods carry on later, and learning it here means not having to grasp it again there.\n\n' +
        'How many of the four edges already show yellow on top is not arbitrary: it is none, two or four, never one and never three. The reason lies in the cube itself, as every turn changes the number of flipped edges by an even number. Four is the goal, and for the remaining possibilities three pictures are left. With the dot no edge points up, and the yellow centre is all that shows. With the line there are two opposite ones, with the angle two adjacent ones.\n\n' +
        'The sequence {topCross} leads one picture into the next: the dot becomes an angle, the angle becomes a line, the line becomes the cross. From the dot that makes three applications, from the angle two, from the line one. That the same sequence is needed several times in a row belongs to the matter and is no sign of a mistake.\n\n' +
        'What decides is how the picture lies while it runs. The line has to lie across in front of you, that is from left to right; if the line runs from front to back, the same sequence leads back to the dot. With the angle, the two edges whose yellow sticker points up have to lie at the back and on the left. From that hold the line comes out lying across, and the second application follows with no further turning. With the dot the hold makes no difference, as it looks the same from all four sides.\n\n' +
        "The picture is lined up by turning the top layer, with U, U2 or U'. That is what makes this lesson easier than the two before it: because the place of the edges means nothing yet, a turn on top costs nothing, and the letters of the sequence stay as they are written down. Lining it up wrongly spoils nothing; the picture then stays as it was or changes into another one, and the way gets longer.",
      vorstellung:
        'Three pictures, and each becomes the next: dot, angle, line, cross. The sequence is always the same, and how the picture lies is the only thing that decides which step it takes.',
      aufgabe:
        'The exercise sets up a position with two layers complete and one of the three pictures on top. It is solved once all four edges on top show yellow; the program recognises it on the cube. Several exercises from different starting positions have to be solved, as a single exercise shows only one of the three pictures; the count is shown below the text.',
    },
    topEdges: {
      titel: 'Placing the edges',
      einstieg:
        'The yellow cross is complete, so the four edges on top show what they ought to show. Usually, though, they are in the wrong spot. This lesson brings them to their place without flipping any of them again. That is the second of the two terms which divide the last layer: after orienting comes placing.',
      erklaerung:
        'An edge is in its place once its second colour matches the centre below it. The edge with yellow and blue belongs between the yellow centre on top and the blue centre at the back; lying there it is finished, and lying anywhere else on top it has to travel. Because the cross is complete, the question of the flip is settled, and only the question of the place is left.\n\n' +
        'The sequence {topEdges} swaps three of the four edges on top in a ring, and the fourth, the one at the back, ends up back in the same spot. On the way it also moves corners and pieces of the lower layers; as the model confirms, at the end all corners and both lower layers are as they were before, and no edge is flipped, so the yellow cross is complete. That fourth edge is the anchor of the whole lesson.\n\n' +
        'The technique therefore consists in finding that anchor. The top layer is turned until exactly one edge matches its centre. If all four match at once, then only the top layer had been turned, and the step is done without a single application. Otherwise the matching edge is the anchor, and the sequence is applied in the hold that puts this edge at the back. Anyone holding a cube of their own turns the whole cube for that; on screen it stays put, and the letters move along by that same quarter turn instead: F becomes R, R becomes B, B becomes L, L becomes F.\n\n' +
        'If the goal is not reached after one application, a second one is enough. The reason is how the sequence is built: applied three times it restores the starting position, so applied twice it yields the same ring swap in the opposite direction. Both directions are thus within reach of one single learned sequence, and the second sequence that other guides carry at this point is not needed.\n\n' +
        'Rarely, no turn of the top layer leaves exactly one edge matching. Two pairs waiting to be swapped then face each other, and there is no anchor. Nothing new is needed for that either: the sequence is applied once in any hold, and afterwards there is a turn with exactly one matching edge. From there the technique works as it otherwise does.',
      vorstellung:
        'Three edges travel in a ring, and the fourth ends up back in the same spot. So look first for the edge that is already in its place; the sequence does the rest.',
      aufgabe:
        'The exercise sets up a position with the yellow cross complete and the edges on top swapped. It is solved once all four edges on top match the centres of their sides; the program recognises it on the cube. Several exercises from different starting positions have to be solved, as the arrangement is a different one each time; the count is shown below the text.',
    },
    topCorners: {
      titel: 'Placing the corners',
      einstieg:
        'The edges on top are solved, and so are both lower layers; the four corners are missing. This lesson brings them to their place and does not twist them. Some will be twisted afterwards, and that is no mistake but exactly the position the next lesson builds on.',
      erklaerung:
        'A corner is in its place once its three colours match the three centres that meet there. The corner with yellow, blue and orange belongs to the top back right, where the yellow, the blue and the orange centre come together. How it is twisted plays no part here: whether yellow points up, backwards or to the right, it is in its place. That distinction is the whole point of the lesson, and overlooking it is the commonest reason for hunting at this stage for something that is not missing at all.\n\n' +
        'The sequence {topCorners} swaps three of the four corners on top in a ring, and the fourth, the one at the back left, ends up back in the same spot. On the way it also moves edges and the bottom corners; as the model confirms, at the end each of the three is twisted exactly as before, and all other pieces are as they were. As with the edges, this fourth corner is the anchor, and just as there, a second application gives the opposite direction, because applying the sequence three times restores the starting position.\n\n' +
        'What is wanted is therefore the corner that is already in its place, however it may be twisted. The sequence is applied in the hold in which that corner lies at the back left; on screen the letters move along again for that, F becomes R, R becomes B, B becomes L, L becomes F. Unlike with the edges there is no turning on top here, and not out of caution but because it would gain nothing: the edges are already solved, and every turn of the top layer would take them off their place.\n\n' +
        'If not a single corner is in its place, then two pairs are to be swapped, and there is no anchor. The sequence is then applied once in any hold; afterwards exactly one corner is in its place, and the technique works as it otherwise does. Because all twelve edges are solved at this point, those are the only two cases there are at all: three corners in a ring, or two pairs that each swap their places.\n\n' +
        'For the same ring swap there is a shorter and more widespread sequence of eight moves. It is not the one chosen here, handier though it is, because it twists the three corners by a third of a turn each as well. That would make the point of this step wrong, that it places and does not twist, and the separation between placing and twisting would be lost. The form learned here costs one move more and keeps the point. In the faster methods, which orient first and place afterwards, the short sequence is even less suitable, as it would spoil the orienting; there too a sequence that does not twist does the placing. Which one fits is decided by the order of the steps and not by their length.',
      vorstellung:
        'Three corners travel in a ring, and the fourth ends up back in the same spot. What is wanted is the corner that is already in its place, even if it is still twisted.',
      aufgabe:
        'The exercise sets up a position with the edges on top solved and the corners swapped. It is solved once every corner is in its place; twisted corners are allowed there, and the program knows the difference. Several exercises from different starting positions have to be solved; the count is shown below the text.',
    },
    cornerTwist: {
      titel: 'Twisting the corners',
      einstieg:
        'The last step of the path, and the shortest one to describe. Every piece is in its place, some corners on top are merely twisted, and a single sequence twists them straight. One sentence has to come first, one that no other lesson needs: the cube looks wrecked along the way.\n\n' +
        'That is not a mistake, it is the method. Of the twenty movable pieces only two are in place at times in the middle of the sequence, and everything comes back once the last corner sits straight and the top layer has been turned back. This is exactly where most people give up, just before they are done. So that the eye does not get caught on the mess, the display shows only the working spot during this lesson; everything else steps back.',
      erklaerung:
        'What to look for are the corners on top whose yellow sticker does not yet point up. How many there are is not arbitrary: two, three or four, never a single one. Behind that lies the same conservation law from which the mess later dissolves again, as the twists of all eight corners always add up to a multiple of a full turn. On a randomly scrambled cube it is rare for everything to be in order at this point already, measured in about four cases in a hundred when the steps before are taken as in the lessons; in the exercise there is always something to do.\n\n' +
        'The work happens at a single spot, the corner at the top front right. That is the one the display keeps in view. The sequence {cornerTwist} twists whichever corner lies there; afterwards the other pieces of the top layer are as they were before. Two applications twist it by a third, four by two thirds; it is applied until the yellow sticker points up. After an odd number of applications the corner sits at the bottom, which is why only even numbers come into question.\n\n' +
        'Anyone who has built the first layer already knows these four moves. It is the same sequence as in lesson 3, only flipped over: imagine the cube given a half turn about its front right edge, and the front face becomes the right one and the top face the bottom one. There the front face opens the slot below, the top layer lays the corner in, and both close again. Here the right face opens, and the bottom layer takes over the role the top layer played there. Unlike the top layer in lesson 3, though, it is not a place where pieces wait but the workbench itself, and a workbench gets untidy: between applications the lower layers look scrambled, and only once the last corner has been twisted are they right again.\n\n' +
        'Once the corner sits right, the top layer is turned until the next twisted corner lies at the front right, and the sequence starts again. Nothing else is turned. That one rule is the whole technique, and whoever follows it cannot get hopelessly lost with this sequence.\n\n' +
        'At the end the top layer is turned back as far as it was moved along the way. Only that one move brings the cube back: before it twelve of the twenty pieces are in place, after it all twenty. Losing count costs nothing, as six applications in a row lead exactly back to the starting position.\n\n' +
        'Other guides carry a shorter sequence of seven moves at this point, one that needs only the top and the right face and leaves the lower layers as they were. Here it would be wrong all the same, and the reason is not its length: checked against the model, it moves three edges round in a ring and swaps all four corners of the top layer in pairs. On this path both are already in place, and it would thus destroy the work of the two previous lessons. The faster methods twist first and place afterwards; there nothing is in place yet for it to destroy, and there it is the right choice. Which sequence fits is therefore decided by the order of the steps and not by their length.',
      vorstellung:
        'The top layer is never turned except to bring the next corner to the working spot and, at the end, to turn the layer back. Everything else heals itself.',
      aufgabe:
        'The exercise sets up a position with every piece in its place and two to four corners on top twisted. It is solved once the cube is solved. For the first time on this path the goal of the lesson is also the goal of the whole. Several exercises from different starting positions have to be solved; the count is shown below the text.',
    },
    solveAlone: {
      titel: 'The whole path',
      einstieg:
        'The last lesson brings nothing new. All six sequences have been learned, all seven steps have been explained, and what is added here is only the task of applying them without guidance: three scrambled cubes one after another.\n\n' +
        'The difficulty now lies elsewhere than in the lessons before. There the step was given and the starting position set up for it; here the cube is scrambled at random, and the only question is which step is due. The program no longer answers it by itself. There is help, but on request only, and it names the step and not the moves.',
      erklaerung:
        'The path consists of seven steps in a fixed order: the white cross at the bottom from lesson 2, the four white corners from lesson 3, the four edges of the middle layer from lesson 4, the yellow cross on top from lesson 5, the edges of the last layer into their places from lesson 6, the corners into their places from lesson 7, and finally the corners twisted straight from lesson 8.\n\n' +
        'That order is not a habit but a condition. Every step presupposes what the previous one has built, and at its end that work is whole again: the sequence of the middle layer works above the finished first one, the sequences of the last layer work above both. Bringing a step forward takes apart the one that comes before it.\n\n' +
        'Working out how far you have got therefore goes from the bottom upwards, with six questions. Is the white cross at the bottom complete? Is the first layer complete, its four corners included? Do the four edges of the middle layer sit in their places, the right way round? Do all four edges on top show their yellow sticker upwards? Do their second colours match the centres below them? Is every corner on top in its place, however it may be twisted? The first question whose answer is no names the step that is due; if every answer is yes, all that is left is twisting the corners.\n\n' +
        'That very question is what the help below the text answers as well. It names the number of the step, its name and the lesson that teaches it. The sequence itself it does not show, for the lesson gives it along with its explanation, and anyone handed it here would have forgotten it again by the next cube. Its answer holds for the position on the table at that moment, and it therefore disappears with the next move.\n\n' +
        'Nothing can be lost along the way. Every move can be taken back, and even a thoroughly dismantled cube only means that an earlier step is due again; from every position the same path leads to the goal. Anyone who has got stuck asks for a new position and starts that one run afresh.\n\n' +
        'A word on the extent, so that the number of moves comes as no shock. A complete solution by this method takes 107 moves on average, 63 in the best measured case and 139 in the worst. Whoever solves alone for the first time needs more, because of looking things up and taking the odd move back. What is counted here is not the number of moves but the solved cube.',
      vorstellung:
        'Do not look for a solution, ask which step is due. The path always runs from the bottom upwards, and the cube is solved not by one idea but by seven answers to the same question.',
      aufgabe:
        'The exercise scrambles the cube and steps back. It is solved once the cube is solved; the program recognises it itself and counts the run. Three solved cubes in a row are required, and with them the learning path is at an end. An abandoned run does not count, but it costs nothing either: the ones already solved stay counted.\n\n' +
        'Anyone who owns a cube should reach for it now at the latest. On screen the cube stays put and the letters move along with the hold; in the hand the whole cube is turned instead, until the spot being worked on lies where the lesson shows it. In the hand that is the easier way. One exception holds for twisting the corners from lesson 8: there the whole cube is never turned between the applications, only the top layer, as the lesson says, for otherwise the way does not end at the solved cube. Everything else is the same.',
    },
  },

  // Die Worte zu den Fällen von CFOP, angesprochen über `textKeyFor` in
  // `lessons/cases.js`. Der Baum ist derselbe wie auf Deutsch; die Begründung
  // der drei Bausteine steht dort.
  stufe: {
    orientLastLayer: {
      titel: 'Orienting in one look',
      einstieg:
        'The transition to CFOP requires the beginner method and nothing else; whoever already knows the first stage of Roux knows the sequences for the corners in the first two stages here. The first stage reorganises how the last layer is solved. The beginner method solves it in four steps: first the cross on top, then placing the edges, then placing the corners, and finally twisting the corners. CFOP turns that into two passes, first orienting and then placing, and this stage is the first of them.\n\n' +
        // Die einzige Auflösung des Namens im ganzen Programm, entschieden am
        // 2026-08-28 in 4T-0122. Sie nennt die englischen Wörter, weil die vier
        // Buchstaben sonst dunkel blieben, und von den Kurzbezeichnungen der
        // Wettkampfszene allein die eigene. Die der Stufen 2 und 3 stehen dort,
        // wo sie hingehören; eine zweite Nennung hier nähme sie ihnen weg.
        'The name CFOP names the four stages of the method by their initials: cross is the cross at the bottom, first two layers are the first two layers, orientation is the orienting of the last layer and permutation its placing. This stage is the third of them and still comes first here: for now you solve the cross and the first two layers as in the learning path, and only what happens on top is new at first. Competition slang shortens it to OLL; here it is called orienting the last layer, and that is the name used here throughout.',
      erklaerung:
        'Orienting means that every piece of the last layer shows its top colour upwards. Where it ends up does not matter; the second pass sorts that out. In the beginner method this single task is spread over two lessons that lie far apart: lesson 5 flips the edges up, lesson 8 twists the corners straight, and between them come the two lessons that place. Here they move together and become one pass.\n\n' +
        'The first look is at the edges, and it is familiar. They are the same three pictures that lesson 5 shows: the dot, the line and the angle. The only new thing is that each of them has its own sequence here and leads to the cross in a single run, instead of first producing the next picture. In the guided scope the line uses the same sequence as there; for the dot and the angle one new sequence each is added.\n\n' +
        // Die Einstufung «gelernt» aus Abschnitt 11.4 wird hier ausgesprochen
        // und nicht umschrieben. Ein Text, der mehr behauptet, wäre eine
        // unwahre Aussage über das Verfahren.
        'The second look is at the corners, and it is learned rather than explained. What can be read off is which of them already show their top colour upwards and where the others point; the picture says no more, and no more is needed. Each picture has a sequence, and which one fits the position at hand is named by the display. Why this sequence twists these corners cannot be said in one sentence; anyone looking for the reason will not find it, and that is not a gap in this guide.\n\n' +
        'At one point a statement of the beginner method is taken back, and with reason. Lesson 8 explicitly rejects a short and widely used sequence of seven moves: it moves three edges round in a ring and swaps all four corners of the top layer in pairs and thereby destroys the work of lessons 6 and 7. Here nothing has been placed on top yet for it to destroy, because placing comes afterwards. The same intervention is damage there and the task here, and two sequences of that kind therefore solve one case each of this stage. The older statement remains correct, as it applies to a different order of the steps.\n\n' +
        'Anyone who knows this stage and nothing else of the transition still reaches the end. After this stage, every piece of the last layer has its top colour facing up. The sequences of lessons 6 and 7 then put the pieces in their places, and as the model confirms, neither leaves an edge flipped or a corner twisted. The transition can therefore be walked stage by stage and need not be learned in one piece.\n\n' +
        'So it takes two sequences, first the one for the edges and then the one for the corners, and each is applied exactly once. In the beginner method the same two tasks demand several applications of the same sequence: three from the dot and two from the angle, and two or four per corner when twisting. Therein lies what makes lesson 8 unpleasant: between its applications the cube looks wrecked, and one has to carry on regardless. Here every case is settled with a single application, and afterwards the first two layers are complete again.',
      vorstellung:
        'First the edges, then the corners, and both times the picture on top alone says which sequence is due. The three pictures of the edges are those from lesson 5. With the corners what counts is which already show their top colour upwards and where the others point.',
      aufgabe:
        'The exercise sets up a position with the first two layers complete and the last layer not yet oriented. It is solved once a single colour is visible on top; where the pieces end up does not matter, and the program knows the difference.\n\n' +
        // **Keine Zahl im Wortlaut.** Wie viele Fälle die Stufe hat, rechnet
        // `casesOf` aus dem Bestand, und die Anzeige zeigt es. Eine geschriebene
        // Zahl liefe der gerechneten davon, sobald der Bestand wächst.
        'What counts is not how often you have practised, but which cases you have solved. The next stage is released once every case of this one has been solved once; which are still missing is shown by the list below the text. The buttons next to the case demonstrate its sequence and first turn the top layer the way the case needs it.',
      // Die Wahl des Umfangs, seit 4T-0196 je Stufe. **Keine Fallzahl im
      // Wortlaut**, sondern ein Platzhalter, aus demselben Grund wie oben.
      fassung: {
        reduced: 'Guided: {anzahl} cases',
        full: 'Full scope: {anzahl} cases',
      },
      fassungGewinn:
        'In the full scope a single sequence solves what the guided scope needs two for. In exchange there are more cases to learn. Both scopes stay available, and switching costs no progress.',
      rueckfall:
        'You have not practised this case yet. The guided scope solves the same position in two steps with its own few cases; you can switch below under “The scope of this stage”.',
      // Der Satz an einer Lage, zu der der geltende Umfang nichts führt,
      // 4T-0196. Er steht auch dort, wo er heute nicht auszulösen ist; die
      // Begründung steht bei der deutschen Fassung.
      ohneHinterlegtenFall:
        'The current scope has no sequence for this position. The full scope covers it; you can switch below under “The scope of this stage”.',
    },
    permuteLastLayer: {
      titel: 'Placing in one look',
      einstieg:
        'The second stage brings the pieces of the last layer to their places. What the previous one oriented is placed here, and afterwards the cube is solved. The beginner method needs two lessons for this, first the edges and then the corners; here both belong to one pass.\n\n' +
        // Die Kurzbezeichnung dieser Stufe, einmal und mit Erklärung, nach der
        // Entscheidung vom 2026-08-28 in 4T-0122. Den Namen CFOP löst Stufe 1
        // auf; hier steht er nicht noch einmal.
        'The term is already familiar. Lessons 6 and 7 are called placing, and the same word now carries the second of the two stages. Competition slang shortens it to PLL; here it is called placing the last layer, and that is the name used here throughout.',
      erklaerung:
        'After the first stage a single colour shows on top, and with that the question of orientation is settled. What remains is the question of place: every piece of the last layer belongs between the centres whose colours it carries. That is the same task the beginner method spreads over lessons 6 and 7, only without the step that would still have to twist something afterwards.\n\n' +
        'The work happens in two looks, first the corners and then the edges. This order is not habit but calculation: after each of the four edge sequences the corners on top are as they were before, while after one of the two corner sequences the four top edges have changed places. Whoever placed the edges first could undo that work with the next sequence.\n\n' +
        'The first look is at the corners, and there are two pictures. Either one of the four side faces shows the same colour at both of its top corners, or none does. In the first case the two corners of that pair already sit correctly relative to each other, and the sequence arranges the rest to match them; in the second no pair does, and it is the rarer of the two.\n\n' +
        // Die Zahlen sind gemessen, nicht abgeschrieben: 9 gegen 19 Züge, und
        // die Suche bis elf Züge steht in 4T-0112.
        "For the second corner case there is no sequence of its own. It is solved by applying the sequence of the first one twice, with U' in between (U when using the left-hand version); after the first run you have the matched corner pair, and the second run is the familiar case. That is not carelessness but a measurement: every sequence up to eleven moves has been computed, and none solves it. So it takes nineteen moves, against nine, and still only one sequence has to be learned.\n\n" +
        'The second look is at the edges, and there are four pictures. If a side face shows three equal colours in its top row, its edge already matches its two corners and the other three travel in a ring; which way round is told by the edge opposite. If no side shows such a line, two pairs have to be swapped, either adjacent ones or opposite ones.\n\n' +
        'As the model confirms, after each of the six sequences the work of the first stage is complete again: every top colour faces up again. After any sequence of this stage, in the full scope too, the top layer as a whole may be offset; one move of the top layer at the end sets it straight.\n\n' +
        'With that the last layer is settled in two passes instead of four steps. The gain does not lie in the number of sequences, as each of the two passes still needs two here, but in their reliability. Each look is settled after a fixed number of applications: one, or two in the corner case without a pair. In the beginner method the same layer takes up to nineteen with the built-in solver, counted the way the lessons teach the applications, over all 62,208 positions of the last layer, because there the same sequence has to be applied again and again until the picture is right.',
      vorstellung:
        'Which pieces are already right, and what travels where. With the corners a side face with two equal colours tells you, with the edges a continuous line of three.',
      aufgabe:
        'The exercise sets up a position with the last layer already oriented and its pieces not yet in their places. It is solved once the cube is solved: the goal of this stage is also the goal of the whole.\n\n' +
        'What counts is not how often you have practised, but which cases you have solved. The next stage is released once every case of this one has been solved once; which are still missing is shown by the list below the text. The buttons next to the case demonstrate its sequence and first turn the top layer the way the case needs it.',
      fassung: {
        reduced: 'Guided: {anzahl} cases',
        full: 'Full scope: {anzahl} cases',
      },
      fassungGewinn:
        'In the full scope a single sequence solves what the guided scope needs two for. In exchange there are more cases to learn. Both scopes stay available, and switching costs no progress.',
      rueckfall:
        'You have not practised this case yet. The guided scope solves the same position in two steps with its own few cases; you can switch below under “The scope of this stage”.',
      ohneHinterlegtenFall:
        'The current scope has no sequence for this position. The full scope covers it; you can switch below under “The scope of this stage”.',
    },
    firstTwoLayers: {
      titel: 'Two layers at once',
      einstieg:
        'The third stage merges two steps of the beginner method into one. Lesson 3 places the corners of the first layer, lesson 4 the edges of the middle layer; here corner and edge travel to their place together. The bottom and the middle layer thus come about in one pass instead of two.\n\n' +
        // Die Kurzbezeichnung dieser Stufe, einmal und mit Erklärung, nach der
        // Entscheidung vom 2026-08-28 in 4T-0122. Den Namen CFOP löst Stufe 1
        // auf; hier steht er nicht noch einmal.
        'The term is already familiar. Lesson 4 calls corner and edge a pair and says there that faster methods assemble this pair from the start. Competition slang shortens the stage to F2L, after the English words for the first two layers; here it is called the first two layers, and that is the name used here throughout.',
      erklaerung:
        'A pair consists of a corner of the first layer and the edge that lies next to it. Both share two colours, and that settles which edge belongs to which corner: to the corner with white, blue and orange belongs the edge with blue and orange. Four corners, four edges, four pairs, and each has its own slot between two side centres.\n\n' +
        // Die Aussage ist gerechnet und nicht geschätzt: Über 2000 Lösungen
        // öffnen alle 7555 Anwendungen des dritten Schrittes eine Ecke, die
        // vorher an ihrem Platz stand. Die Rechnung steht in 4T-0124.
        'The beginner method takes hold of these corners a second time. Lesson 3 brings each of them to its place and closes the slot; when lesson 4 brings the matching edge, it has to lift that same corner up again to open the slot. Checked against the model over two thousand solutions this holds without exception: every single application of lesson 4 opens a corner that was already solved. Whoever inserts the pair together from the start saves that second journey.\n\n' +
        'The technique for it is the same one lessons 3 and 4 describe, only shorter. One move folds a face up and opens the slot, a turn of the top layer puts corner and edge side by side, and the counter move lays both in together and closes the slot. Three moves, if the pair already lies suitably on top. Checked against the model, the cross at the bottom is whole again afterwards, and of the four pairs only the one being worked on has moved in the end. On the way, the first move carries along an edge of the cross and a second pair, and the counter move brings both back. For the other three slots it is the same technique, turned further by one, two or three quarter turns depending on the slot, exactly as in lessons 3 and 4. In the cases of this stage, short move patterns like this one are called triggers.\n\n' +
        'Every slot lies between two faces, and either of them can open it. Which of the two is due is told by the position of the pair on top and not by a rule; that is the point at which this stage demands thinking rather than recall.\n\n' +
        'The same technique also takes pieces out. If a corner or an edge sits in the wrong slot or the wrong way round in it, one application at that slot brings the two pieces sitting there into the top layer; if the other piece of the pair sits in a second slot, even the right way round in its own, a second application follows there. The same technique also takes out a piece that already sits correctly in its slot while the other lies on top, for the pair is inserted together. Checked against the model the two pieces sitting there really do end up on top. If a piece of the pair already lies on top, turn the top layer in between so that it does not end up where the two pieces from the slot lie after the first move; the counter move lays whatever lies there into the slot. What counts is where it lies after the first move, for the first move carries along the top pieces on the face it folds up. Once both pieces of the pair lie on top after the counter move, the route starts again from the beginning. So there is nothing new to learn: one technique serves both tasks.\n\n' +
        'The top layer is the workbench here and no longer merely the shelf. Corner and edge are assembled up there so that a single turn brings them together in front of the open slot. How many moves that costs depends on how the two of them lie, and therein lies the actual work of this stage.\n\n' +
        'What has to be learned is not a list of positions. There are collections that give a fixed sequence for every position, and they come later; whoever has the mental picture also solves a position that appears in no list. The gain of this stage can be seen but not counted: the number of moves drops visibly, and by how much depends on the position. To promise a particular number would be dishonest.',
      vorstellung:
        'Open the slot, lay the pair in, close the slot. The top layer is the workbench on which corner and edge come together before they go down as one.',
      aufgabe:
        'The exercise sets up a scrambled cube. It is solved once the first two layers are complete, that is the whole bottom layer solved and all four edges of the middle layer in their places. The cross belongs to it and comes first as before. The next stage is released once three exercises from different starting positions are solved; the count is shown below the text.\n\n' +
        // Was das Programm nicht prüfen kann, steht hier und wird nicht
        // überspielt. Die Entscheidung dazu ist am 2026-08-28 in 4T-0124
        // gefallen, samt der Messung, die zwei Wegkriterien verworfen hat.
        'What is checked is the position on the cube and not the way there. Whoever carries out the two steps of the beginner method one after the other reaches the same goal, and the cube does not show it in the end. Whether the work was done in pairs is therefore known to the user alone.',
      // **Die einzige Stufe, deren beide Umfänge sich in der Art unterscheiden
      // und nicht in der Zahl**, 4T-0196. Die Begründung steht bei der
      // deutschen Fassung.
      fassung: {
        reduced: 'Insert pairs yourself',
        full: 'Full scope: {anzahl} cases',
      },
      fassungGewinn:
        'In the full scope a ready-made sequence inserts the pair in a few moves, for every position it can take. It shortens the way you go yourself, it does not replace it: whatever appears in no list you still solve with the technique of this stage. In exchange there is a sequence to learn for every position, where your own route makes do with one technique. The stage is completed with exercises under “Insert pairs yourself”. Both scopes stay available, and switching costs no progress.',
      rueckfall:
        'You have not practised this case yet. You can also insert the pair yourself, with the technique of this stage; you can switch below under “The scope of this stage”.',
      ohneHinterlegtenFall:
        "No sequence is stored for this position, and that is deliberate: a piece of the pair is stuck in a slot here. Bring it up with the technique of this stage. If the other piece of the pair is already on top, turn the top layer in between so that it does not end up where the two pieces from the slot lie after the first move, for the counter move lays whatever lies there into the slot: at every slot the corner directly above it and the top edge on the face the first move folds up, so at the front right slot with R … R' the top front right corner and the top right edge, with F' … F the top front right corner and the top front edge. What counts is where it lies after the first move, for the first move carries along the top pieces on the face it folds up. If it is no longer on top after the first move, any turn will do. If a piece of the pair is then still in a slot, the same technique at the slot it sits in takes it out in the same way. You then arrive at one of the positions for which a sequence stands ready.",
    },
    plannedCross: {
      titel: 'The planned cross',
      einstieg:
        'The fourth stage is the only one whose task stays unchanged. At the end there is the same white cross at the bottom that lesson 2 builds, with the same four edges in the same places. What changes is the procedure alone: the four edges are looked at together instead of being sought one after another.\n\n' +
        // Keine Kurzbezeichnung der Wettkampfszene. Abschnitt 6 des
        // Didaktik-Konzepts nennt genau drei, und cross ist keine davon,
        // sondern das englische Wort für das Kreuz. Entschieden in 4T-0122.
        'With it the transition is complete. Whoever knows the three previous stages already solves the cube by the new method; whoever plans the cross as well manages without a pause for thought between the start and what follows.',
      erklaerung:
        'Lesson 2 works edge by edge: find one, turn it over its place, pull it down, then the next. Each of these four rounds starts with a fresh look, and whatever happened along the way in the previous round does not count. That is exactly what gets lost, and exactly what this stage brings back.\n\n' +
        'Planning ahead means: look first, turn afterwards. Before the first move all four white edges are located and their positions considered together. Only then comes the decision in which order they go to their places.\n\n' +
        // Die vorgeführte Lage steht fest im Text und wird nicht gezogen,
        // entschieden am 2026-08-28 in 4T-0125. Alle Zahlen darin sind über
        // eine vollständige Breitensuche gerechnet, die Rechnung steht im Task.
        'An example on which this can be shown. The white and green edge is already in place at the bottom front. The white and orange one lies at the top back, with white facing up. The white and red one is stuck in the middle layer, front right, with white facing forward. The white and blue one lies at the bottom right, that is in the spot belonging to the white and orange one, and the wrong way round there: blue points down and white to the side.\n\n' +
        'Whoever works edge by edge sees three separate tasks: pull the white and orange one down, get the white and red one out of the middle layer, free the white and blue one from its wrong position. Whoever looks at all four together sees one move that shifts three of them. A quarter turn on top puts the white and orange one over its place; the half turn of the right face that then pulls it down at the same time lifts the white and blue one out of its wrong position and pushes the white and red one from the front slot of the middle layer into the back one, from which it drops into its place three moves later. Four moves then remain, and the cross is complete.\n\n' +
        'So it takes six moves on this position. Edge by edge the same cross on the same position takes eleven. The difference lies not in dexterity but in the fact that one way looks before the first move and the other does not.\n\n' +
        'How far this carries has been calculated. All positions the four white edges can take have been counted and worked through one by one; there are just over a hundred and ninety thousand. Not a single one of them needs more than eight moves, and on average it is not quite six. Edge by edge, the way the built-in solver goes about it, it is fifteen on average and at most twenty-six, measured over 3000 scrambles. The eight is a bound and not a promise: it says that it never has to be longer, not that the user finds the shortest way.\n\n' +
        'What this stage brings in is time and no new picture on the cube. In the end the cube looks exactly as it does after lesson 2, and whoever only looks at it notices no difference. That is why this stage comes last: its gain is the only one of the transition that cannot be seen, only measured.',
      vorstellung:
        'Look at four edges together instead of seeking them one after another. Look first, turn afterwards: whoever knows where all four lie finds the order in which one move shifts more than one edge.',
      aufgabe:
        'The exercise sets up a scrambled cube. It is solved once the white cross is complete at the bottom, that is all four white edges in their places and the right way round, with their second colours at the centres of their sides. Nothing is released any more, as this is the last stage; three solved exercises are required all the same, and the count is shown below the text.\n\n' +
        // Zwei Grenzen der Prüfbarkeit, benannt und nicht überspielt. Die
        // zweite fällt mit der Zeitnahme in 2A-0020 weg.
        'Two things the program does not check here. Whether planning happened before the first move cannot be seen on the finished cube; it only shows that the cross is complete. And the time that makes up the gain of this stage is measured by the timer only for the whole cube, not for the cross alone. Whoever wants to see the difference counts their own moves and compares them with the fifteen of the old way.',
    },
    // Die erste Stufe von Roux, seit 4T-0241; Begründung im deutschen Baum.
    rouxTopCorners: {
      titel: 'The top corners',
      einstieg:
        'The path to Roux requires the beginner method and nothing else; whoever knows CFOP already knows the cases of this stage. Like the transition to CFOP, the path starts at the top and not at the bottom: first comes what is closest to what you know. In Roux two blocks come first, at the bottom left and right, each a layer of three by two pieces, and the top corners come after them, still before the edges. This stage is that step.\n\n' +
        'What is new compared with the beginner method is the order: the top corners come before the top edges show upwards. The top edges and the edges at the bottom front and the bottom back may still be in any state, and the picture of the corners has to do without them.',
      erklaerung:
        'First the four top corners are twisted until each shows the top colour upwards, then they are moved to their places. There are seven cases for twisting and two for placing, nine in all. The top colour is the colour opposite the one on the underside of the two blocks, because in Roux the top centre may show a different colour. In the full scope a single sequence does both, with more cases; more on this below under “The scope of this stage”. At the end of the stage, in both scopes, the top layer as a whole may be offset; one move of the top layer then brings the corners to the colours of the blocks. The pictures compare stickers on all four side faces; the left and the back ones come into view when you turn the view by dragging. The front stays face F, as the crosses in the corners name it, and likewise right R, back B and left L; “Reset view” restores the starting view.\n\n' +
        'Whoever knows CFOP already knows these nine cases, with the same sequences from its first two stages. Only the picture is new: in CFOP the top edges already point up at this point, here not necessarily, so only the corner stickers count for the picture. Whoever does not know CFOP learns the nine cases here.\n\n' +
        'Until you know every case by heart, the sequences of lessons 7 and 8 carry you: first place the corners, then twist them. They solve the corners here as well, only in more applications, and with one difference: the top edges still lie anywhere here, and so exactly two corners are often in place, or all four are shifted round in a ring, cases lesson 7 does not know, because its sequence always swaps three. So turn the top until exactly one or all four corners are in place, which is allowed here because the top edges do not count yet; if no turn achieves that, apply the sequence once in any hold, and then the technique begins again from the start, with turning the top. Checked by calculation on all 24 arrangements of the top corners, for every choice of hold. If the middle slice is offset, first set it straight until the centre in the top colour is on top: lesson 7 reads at the centres whether a corner is in place, and M disturbs neither the blocks nor the corners.\n\n' +
        'Whoever knows this stage and nothing else of Roux still reaches the end, by falling back on what they know. Solve the first two layers as usual, flip the top edges up with lesson 5, solve the corners by this stage in two looks, line them up with the centres by turning the top, and place the edges last with the sequence of lesson 6 without turning the top: the edge already in place is the anchor, and if none is, apply the sequence once in any hold. Unlike in lesson 6, the top is not turned to look for an anchor, because the corners already placed would then no longer be in place. Lesson 5 comes before the corners there, and for a reason: its sequence mixes solved corners up again. After the sequences of the two looks, on the other hand, the top edges show upwards again, and after the sequence of lesson 6 the corners are as they were. Both have been checked for every position, and from all 48 positions the two looks can leave, this way back ends with a solved cube. The sequences of the full scope do not suit this way back, because some of them flip top edges and others displace the edges at the bottom front or bottom back.',
      vorstellung:
        'Look only at the four top corners, not at the edges. In two looks, first twist until each corner shows the top colour upwards, then place; in the full scope, both with one sequence. The top colour is the colour opposite the one on the underside of the blocks.',
      aufgabe:
        'The exercise sets up a position in which both blocks are complete and the four top corners are not yet solved; the top edges and the edges at the bottom front and the bottom back may be in any state. A case for twisting has succeeded as soon as each of the four top corners shows the top colour upwards, one for placing as soon as the four top corners are in their places, apart from a turn of the top layer. In the full scope a case has succeeded as soon as both hold at once. Each time the blocks, too, must be back in place at the end; what the edges do does not matter for the verdict.\n\n' +
        'What counts is which case has succeeded. The stage is mastered as soon as each of the nine cases of the two looks has succeeded once, or in the full scope each of its cases; the list below the text shows which are still missing.',
      fassung: {
        reduced: 'Two looks: {anzahl} cases',
        full: 'Full scope: {anzahl} cases',
      },
      fassungGewinn:
        'In the full scope a single sequence twists and places the four top corners, where the two looks first twist and then place: one look fewer per cube, at the point where Roux otherwise looks twice. In exchange there are more cases to learn. Some are known to whoever knows CFOP, because its sequences, too, put the blocks back in place at the end; where a case carries a sequence from there or from the two looks, its explanation says so. Both scopes stay available, and switching costs no progress.',
      rueckfall:
        'You have not practised this case yet. The two looks solve the same position with their own cases: twist the corners first, then place them; you can switch below under “The scope of this stage”.',
      ohneHinterlegtenFall:
        'The current scope has no sequence for this position. The full scope covers it; you can switch below under “The scope of this stage”.',
    },
    rouxLastSixEdges: {
      titel: 'The last six edges',
      einstieg:
        'This stage begins where the first one ends: both blocks are complete, and the top corners are solved. Six edges are open, the four on top and the two at the bottom front and bottom back, and with them the middle slice and its centres. All of this is solved with U and M alone, and nothing more is needed. Any other turn disturbs the blocks: R displaces the right one as a whole, L the left one, and D, F and B break both.\n\n' +
        "M is new. It turns the middle slice between left and right, in the same direction as L; the top front edge moves to the bottom front. M' turns back, M2 by half a turn. On the practice cube M is on the key M, with Shift and Alt as for the faces, and the keypad shows it as a group of its own. If the middle slice is not straight, that is, the top centre is not yellow, the solution and the hint pause until it is straight again; the exercise of this stage still counts.",
      erklaerung:
        'The method has three steps, and it is a way of thinking and not a list of positions: first make all six edges good, then bring the two edges at the top left and top right to their places, last the four edges of the middle slice and the centres with them.\n\n' +
        "An edge is good if U and half turns of the middle slice alone can bring it to its place the right way round, and bad if that needs a quarter turn M. When the slice is offset by a quarter turn, this holds for the position after M or M' has brought it straight or upside down; both lead to the same verdict. You can tell by its sticker in the top or bottom colour. These are the colours of the top and bottom faces, as the top corners show them upwards and the blocks downwards; the top centre does not carry them when the slice is offset by a quarter turn. At the top left and top right an edge is good if this sticker points up or down. In the middle slice it is good if it points along the same axis as the two centres in the top and bottom colours: up or down while the slice is straight or upside down, front or back when it is offset by a quarter turn. Bad edges always come in an even number, zero, two, four or six.\n\n" +
        "Neither M nor M2 turns a bad edge into a good one, and U does so only while the slice is offset by a quarter turn: then U moves an edge between the slice and a side on top, and in doing so it can change whether the edge is good. The first step uses exactly that, in passes: offset the slice by a quarter turn with M or M', swap bad edges with U and set the slice back. Before a pass you may turn the top and give the slice a half turn, for with the slice straight or upside down, U and M2 do not change which edges are good. If the slice is offset by a quarter turn, first bring it straight or upside down with M or M', and only then look: the number of bad edges stays the same, their places mostly do not. The number of bad edges does not drop with every pass, and so a fixed picture leads the way: four bad edges, three on top and one at the bottom. From this picture one pass makes them all good, and the slice tells which. If the bad edge lies at the bottom front, turn the top until the good one lies at the top back, then M' U M or M' U' M; if it lies at the bottom back, until the good one lies at the top front, then M U M' or M U' M'. With two bad edges a fixed pass leads to this picture, here always with U and not with U'. If both lie on top, turn the top until they lie at the front and right, or at the front and back if they are opposite each other, then M U M'. If both lie at the bottom, M2 brings them up, opposite each other, and it goes on as with two edges on top. If one lies at the bottom front, turn the top until the other lies at the top left, then M U M'; if one lies at the bottom back, until the other lies at the top right, then M' U M. With four distributed otherwise, a pass also leads to the picture, often only one with U2 instead of U; with six, first a pass down to two. Which pass it is, you find out there by trying, also turning the top first, for if a pass does not lead there, its reverse takes it back. If all four lie on top, only passes with U2 lead to the picture, M U2 M' as well as M' U2 M. Calculated on the model, each of these steps succeeds from every position.\n\n" +
        'After that no good edge turns bad again as long as U is turned only while the slice is straight or upside down. The edges at the top left and top right come to their places, the four of the slice last; the centres are in place at the end, once the slice is straight again.',
      vorstellung:
        'First count which edges are bad, then turn. First make all edges good, then place the two side edges on top, last the four in the middle slice.',
      aufgabe:
        'The exercise sets up a position in which both blocks are complete and the top corners solved; the six edges may be in any state, and the middle slice is often offset. An exercise counts as soon as the cube is solved. Every one of these positions can be solved with U and M, because it is made from them. The exercise counts even if the solved cube is held differently at the end; the solution and the hint, however, pause while the top centre is not yellow.\n\n' +
        'The stage is mastered once three exercises are solved, and the count is shown below the text. On your own cube this stage and what you know take you to the end like this: the first two layers as usual, the top corners with the sequences of lessons 7 and 8 regardless of the edges, as the first stage describes: each time turning the top until exactly one or all four corners are in place, and if no turn achieves that, the sequence once in any hold and then again from the start; then the edges by this stage.',
    },
    rouxSecondBlock: {
      titel: 'The second block',
      einstieg:
        "With the block at the bottom left in place, this stage builds the same block at the bottom right, from the bottom right edge, the two bottom right corners and the two right edges in the middle layer. Only R, r, M and U are allowed; r turns the right face and the middle slice together. Neither the keypad nor the keyboard has a move r of its own: r is the same as R and M' one after the other, and that is how it is turned on the practice cube. On the keyboard the key R turns only the right face, with Shift the other way; it never gives r.\n\n" +
        'The restriction is the core of the stage. Every turn of the bottom, front or back breaks the left block, and every turn of the left takes it off its place as a whole, the half turn as well as the quarter turn, because each of these layers carries pieces of the block, and every turn of a layer carries all its pieces to other places. R, r, M and U contain no piece of the left block.',
      erklaerung:
        'The way of thinking is known from lesson 4 and, for whoever knows CFOP, from its third stage: corner and edge are put together on top as a pair and brought to their place together. Only the destination is new: next to a block instead of into a slot, and with fewer moves allowed: only R, r, M and U.\n\n' +
        'First the bottom right edge goes to its place, like an edge of the cross, only with R, r, M and U. If its bottom colour points to the right or, while the edge is on top, sideways, a single method works from all seven of these positions: lay the edge with R and U at the top front so that this colour faces forward, then r U R2. Then the two pairs, one at the front, one at the back. A pair is formed on top with U and R and goes to its place with R or r. If a piece is stuck in the middle slice, a turn of the middle slice brings it up without touching the left block.\n\n' +
        'What is learned here is not a list of positions but this idea. Whoever has it also solves a position never seen before.\n\n' +
        'Until the fourth stage the left block is built from what is known: the bottom left edge like an edge of the cross, the two left pairs as in lesson 4 or the third stage of CFOP. The edges at the bottom front and bottom back stay where they are, otherwise the middle slice is no longer open. Whoever lays the whole cross out of habit shrinks the second block to two pairs; that is not a fault, but it is not the exercise of this stage.',
      vorstellung:
        'The pair of corner and edge, only now next to a block instead of in a slot. First the bottom right edge, then the two pairs, and only with R, r, M and U.',
      aufgabe:
        'The exercise sets up a position in which the left block is complete and everything else is mixed up, the middle slice often offset. An exercise counts as solved as soon as both blocks are complete, however the middle slice is turned and whatever the top layer looks like. This check does not pause even when the top centre is not yellow.\n\n' +
        'The stage is mastered once three exercises are solved, and the count is shown below the text. On your own cube this takes you to the end: the left block from what you know, the right one by this stage, the top corners by the first and the edges by the second.',
    },
    zzLastLayer: {
      titel: 'The last layer with good edges',
      einstieg:
        'The path to ZZ requires the beginner method and nothing else; whoever knows CFOP already knows the cases of this stage. It starts at the top, like the paths to CFOP and Roux, with the last layer. In ZZ it does without orienting the edges, because ZZ makes all edges good in its first step; what that means is taught by the next stage.\n\n' +
        'This stage is the last layer in three looks: twist the corners, place the corners, place the edges. The top edges already point upwards.',
      erklaerung:
        'There are seven cases for twisting the corners, two for placing the corners and four for placing the edges, thirteen in all. None of their sequences leaves an edge flipped, even though some flip edges along the way.\n\n' +
        'Whoever knows CFOP already knows these thirteen cases: they are those of its first stage without its first look, plus those of its second, with the same pictures and sequences. What succeeded there counts here as well. Whoever does not know CFOP learns them here; until you know each case, the sequences of lessons 6, 7 and 8 carry you as a fallback, namely as a whole chain in their order, as in the beginner method after lesson 5. For a single look of this stage they do not serve: lesson 6 may displace placed corners when it turns the top, and lesson 7 does not know every arrangement of the corners when the edges lie anywhere.\n\n' +
        'On your own cube this stage alone takes you to the end like this: the first two layers as usual, the top edges flipped up with lesson 5, then the last layer by this stage.',
      vorstellung:
        'Three looks one after the other: which corners point up, which pieces are already in place, and what moves where.',
      aufgabe:
        'The exercise sets up a position in which the first two layers are complete, all edges are good and a case of one of the three looks is open. It succeeds when its look is solved.\n\n' +
        'What counts is not how often you practised but which case succeeded; cases that already succeeded in CFOP count here as well. The stage is mastered as soon as each case has succeeded once; the list below the text shows which are still missing.',
      fassung: {
        reduced: 'Guided: {anzahl} cases',
        full: 'Full scope: {anzahl} cases',
      },
      fassungGewinn:
        'In the full scope a single sequence places the whole layer, where the guided scope first places the corners and then the edges. Twisting the corners stays the same look with the same seven cases in both scopes. In exchange there are more cases to learn; they are the placing cases from the full scope of CFOP, and what succeeded there counts here as well. Both scopes stay available, and switching costs no progress.',
      rueckfall:
        'You have not practised this case yet. The guided scope solves the same position with its own cases: place the corners first, then the edges where that is still needed; you can switch below under “The scope of this stage”.',
      ohneHinterlegtenFall:
        'The current scope has no sequence for this position. The full scope covers it; you can switch below under “The scope of this stage”.',
    },
    zzEdgesAndLine: {
      titel: 'Orienting the edges and laying the line',
      einstieg:
        'This stage is the genuinely new part of ZZ. Before any block is built, all twelve edges are made good, and the two edges bottom front and bottom back go to their places as well. These two are called the line.\n\n' +
        'After that, all edges stay good as long as the front and back are only given half turns, and the middle slice M likewise, which has its own key on the practice cube, and that is exactly what the next stage uses: it builds the blocks without a quarter turn of the front or back.',
      erklaerung:
        'An edge is good in ZZ if it reaches its place the right way round without a quarter turn of the front or back, and bad if it needs such a quarter turn. Of all turns of the six faces, only quarter turns of the front and back flip an edge, and each flips exactly the four edges of its face. Half turns of the front and back flip none, and neither do turns of the top, bottom, right and left.\n\n' +
        'If you know Roux, you already know the question. There an edge is good if it reaches its place the right way round without a quarter turn of the middle slice. The question is the same; the axis is new, the front and back faces instead of the middle slice between left and right. What the excluded turn does is different too: a quarter turn of the front or back flips exactly the four edges of its face. The Roux criterion still serves: in the positions of the last six edges, with the middle slice straight or upside down, it judges every edge the same as the criterion here.\n\n' +
        'A bad edge is recognised by its reference sticker, and sometimes its second sticker is needed as well. For the eight edges on top and bottom the reference sticker is the one on top or bottom, for the four edges of the middle layer the one on the front or back. The edge is bad if its reference sticker shows the colour of the left or right centre, or the colour of the front or back centre while its other sticker shows the colour of the top or bottom centre; in every other case it is good. The colours are read at the centres, the way the cube is being held right now. An example on the solved cube: after F, the top front edge shows the colour of the left centre on top and is bad, like the three other front edges.\n\n' +
        'The approach is a way of thinking and not a list of positions. First count which edges are bad; there is always an even number of them, six averaged over all positions. Then bring bad edges to the front or back face with turns that flip nothing, and flip them there with a quarter turn. Because it flips all four edges of that face, what was bad becomes good there and what was good becomes bad. It helps most with four bad edges on the face, and with two bad and two good it does not change the count. With four or more bad edges, therefore, bring four of them together onto the same face, front or back. With exactly two it cannot be done in one go, for however they are placed the count does not drop: then first flip one bad edge together with three good ones, which makes four. Calculated on the model, either can be set up from every position. Last comes the line: the edges for bottom front and bottom back go to their places, with turns that flip nothing and with half turns of the front and back.\n\n' +
        'Calculated on the model, at most seven face turns suffice for good edges from any position, about four and a half averaged over all positions, and at most nine for good edges together with the line, about six on average. Counting only quarter turns of the front and back, at most three suffice for good edges, just under two averaged over all positions. These are the shortest ways; going edge by edge takes more.',
      vorstellung:
        'First find the bad edges, then bring them to the front or back face and flip them there with a quarter turn. The line at the bottom comes last.',
      aufgabe:
        'The exercise sets up a scrambled cube. An exercise counts as solved as soon as all twelve edges are good and the edges bottom front and bottom back lie in their places, whatever the rest looks like; it is judged by how the cube is held right now. The stage is mastered once three exercises are solved, and the count is shown below the text.\n\n' +
        'On your own cube this stage and what you know take you to the end like this: the first two layers as usual, the top edges flipped up with lesson 5, then the last layer by the first stage. The gain does not last yet, and that is part of it: the sequences of lesson 4 for the middle layer flip two edges at every slot, those of lesson 3 for the first layer corners at two of the four slots per application. Only the next stage builds the first two layers without flipping.',
    },
    zzBlocks: {
      titel: 'The two blocks without a quarter turn of the front or back',
      einstieg:
        'The last stage of the path: above the line, one block forms on each side, left and right, as in Roux, each from the bottom edge on its side and two pairs of a bottom corner and a middle layer edge each. They are built with R, L and U only.\n\n' +
        'After that the cube is solved except for the last layer, with twelve good edges, and the first stage solves it. With this stage you solve completely by ZZ.',
      erklaerung:
        'The restriction is the purpose of the stage. A quarter turn of the front or back flips the four edges of its face and so spoils the work of the second stage; whoever turns those faces out of habit only notices it in the last layer. R, L and U flip no edge, and they do not touch the line at the bottom.\n\n' +
        'The way of thinking is familiar, from lesson 4, from the pairs of the third stage of CFOP and from the blocks of Roux: bring corner and edge together on top and turn them into their place as a pair. What is new is only which turns are allowed. Where CFOP inserts a pair with a turn of the front face, here it goes via the right or left face and the top.\n\n' +
        "An example, scrambled from the solved cube with R, L and U only: R2 L' U' R' U' R L U R' U2 R2 U L' U' L' U2. Seven moves then suffice for the left block, again from R, L and U only: R2 U2 R' U2 R' U2 L2. There is no shorter way in this position with these moves, calculated on the model. After that the right block forms without breaking the left one, for instance with R' U2 R U2 R' U R2 U2 R2, nine moves. None of the moves turns the front or back face, and all edges stay good.\n\n" +
        'The rule does not apply to the rest. Three of the seven sequences for twisting the corners in the first stage and both for placing the corners contain quarter turns of the front or back, and none of them flips an edge in the end. Executing them spoils nothing.\n\n' +
        'Whether the rule was kept, the program does not see; it checks the result. Good edges and complete layers are also reached by someone who later undoes a quarter turn of the front. You learn to keep the rule by asking before every move whether it turns the front or back face.',
      vorstellung:
        'The pair of corner and edge, only without turning the front or back. First the left block, then the right one, with R, L and U only.',
      aufgabe:
        'The exercise sets up a position in which all edges are good and the line is laid; the rest has been mixed up with R, L and U and can therefore be solved with them. An exercise counts as solved as soon as the first two layers are complete and all edges are good, judged by how the cube is held right now. The stage is mastered once three exercises are solved, and the count is shown below the text.\n\n' +
        'On your own cube you now solve completely by ZZ: first the edges good and the line by the second stage, then the two blocks by this one, finally the last layer by the first.',
    },
    rouxPlannedBlock: {
      titel: 'The first block, planned',
      einstieg:
        'Up to here the left block is built from what is known, from an edge as in the cross and two pairs one after the other. This stage builds it as a whole, in a few moves that are settled before the first turn. It is the last stage of the path: after it you solve completely by Roux.\n\n' +
        'Whoever knows CFOP knows the way of thinking from its fourth stage, the planned cross: first see, then turn.',
      erklaerung:
        'The block consists of five pieces: the bottom left edge, the two bottom left corners and the two left edges in the middle layer. Before the hand moves, each of these five pieces is found, and for each one it is worked out how it gets to its place without undoing those already planned. Only when the whole route is clear in your mind is anything turned.\n\n' +
        'It helps to start with what already fits together: an edge lying next to its corner is half a pair, and two pieces that come together with one move save a step. Unlike the second block, all sides are free here, because nothing is built yet that a move could break.\n\n' +
        "An example, scrambled with L B2 L2 D' L' F' L' D2 R2 L2 B U2 L U' B2 R' B' D' L U2, with white at the bottom. The edge for the left back of the middle layer is already in its place. The edge for the left front lies at the bottom left, in the spot belonging to the edge for the bottom left, and that one lies at the bottom front. The corner for the bottom left front lies at the bottom right back and is twisted, the corner for the bottom left back lies at the top right front, with white facing up.\n\n" +
        'Whoever searches piece by piece sees four tasks. Whoever looks at the block as a whole plans five moves: R, D2, R, F2, D. R brings the corner for the bottom left front to the front and turns its white downwards. D2 moves three of the five pieces at once: this corner, the edge for the bottom left and the edge for the left front. The second R brings the corner for the bottom left back down and puts the edge for the left front into the middle layer, F2 takes it to its place. After that, the two corners and the edge at the bottom already lie correctly relative to one another, only offset by a quarter turn, and the last D sets all three in their places at the same time. At this position it cannot be done in fewer moves.\n\n' +
        'The gain is not a new picture on the cube but time and moves. At the end it is the same block as before; planned, it only comes about faster, because the way there is not searched for along the way. Calculated on the model, at most nine turns of the faces suffice for the bottom left block with white at the bottom from any position, about seven on average after a scramble.\n\n' +
        'Whether you planned, the program cannot see; it only checks whether the block is complete. Planning is learned by pausing before each go and looking at the way first.',
      vorstellung:
        'Look at the whole block before the hand moves. Find five pieces, plan their way, then turn.',
      aufgabe:
        'The exercise sets up a scrambled cube. An exercise counts as solved as soon as the left block is complete, whatever the rest looks like and however the middle slice is turned.\n\n' +
        'The stage is mastered once three exercises are solved, and the count is shown below the text. With it the path to Roux is complete: the left block planned, the right one by the third stage, the top corners by the first and the edges by the second.',
    },
  },

  fallImPfad: {
    zz: {
      cornersTwoUpFrontSplit: {
        erklaerung:
          'After the sequence all four top corners show the colour of the top face upwards, and the layer is oriented. Where the corners end up is not something this case promises; the placing afterwards sorts that out.\n\n' +
          'Three of the four top edges move during the sequence, and afterwards all four are as they were, so good edges are good again, and ZZ asks no more at this point. The alternative beside it is the same movement for the left hand, with the same hold.',
      },
    },
  },

  fall: {
    edgesAngle: {
      name: 'The angle',
      bild:
        'Exactly two of the four top edges show the colour of the top face upwards, and they lie next to one another. Lesson 5 calls this picture the angle.\n\n' +
        'Turn the top layer until the two edges whose top colour does not point up yet lie at the front and on the right. That is the same hold lesson 5 describes from the other side: the two whose top colour already points up then lie at the back and on the left.',
      erklaerung:
        'After the sequence all four top edges show the colour of the top face upwards, and the cross is there. It is not the sequence from lesson 5; that one first turns the angle into the line and needs a second run afterwards.\n\n' +
        'Where the edges end up is not something this case promises, and where the top corners end up just as little. The next look and the placing afterwards sort out both. The alternative beside it uses the same two faces in a different order. For this case the mirrored version for the left hand is not given: using the left face it wants the angle at the back right instead of the back left and would therefore not be a choice of hand but a second way of lining up.',
    },
    edgesLine: {
      name: 'The line',
      bild:
        'Exactly two of the four top edges show the colour of the top face upwards, and they lie opposite one another. Lesson 5 calls this picture the line.\n\n' +
        'Turn the top layer until the two edges whose top colour does not point up yet lie at the front and at the back. The line then lies across in front of you, from left to right. Lying lengthwise the same sequence leads back to the dot.',
      erklaerung:
        'It is the sequence from lesson 5, unchanged and in the same hold. After it all four top edges point upwards, and the cross is there. Of the sixteen cases that stages 1 and 2 practise in the guided scope this is one of two whose sequence you already know unchanged; the other is “One matched corner pair” with the sequence from lesson 7.\n\n' +
        'Where the edges end up is not something this case promises, and where the top corners end up just as little. The next look and the placing afterwards sort out both. The alternative beside it is the same movement for the left hand, and it wants the same hold.',
    },
    edgesDot: {
      name: 'The dot',
      bild:
        'None of the four top edges shows the colour of the top face upwards; the centre is all that shows. Lesson 5 calls this picture the dot.\n\n' +
        'There is nothing to line up here. The case looks the same from every hold, and the sequence works from every one.',
      erklaerung:
        'It is two sequences in one: first the one for the line, then a half turn of the top layer, then the one for the angle. The first part turns the dot into an angle, the half turn puts it into the hold the second part wants, and that one closes the cross. No third sequence has to be learned for this case.\n\n' +
        'A sequence of its own is two moves shorter, eleven instead of thirteen, but it would be a third one to learn; in the full scope it is the one of the case “Dot, no corner up, two pairs at the sides”. Shorter than eleven moves is not possible: every sequence up to ten moves has been computed, and none solves this case. The half turn in the middle is not there for show, as the second part is the reverse of the first; without it the two cancel out, and a quarter turn in its place does not work either. The alternative beside it is the same movement for the left hand.',
    },
    cornersTwoUpFrontSplit: {
      name: 'Two corners at the front, colours to the sides',
      bild:
        'Two of the four top corners already show the colour of the top face upwards, and they lie next to one another. The other two show their top colour on two opposite side faces.\n\n' +
        'Turn the top layer until the two finished corners lie at the front. Neither the front nor the back face then shows the colour of the top face; if the finished corners lie at the back, it is the same picture in the wrong hold.',
      erklaerung:
        'After the sequence all four top corners show the colour of the top face upwards, and the layer is oriented. Where the corners end up is not something this case promises; the placing afterwards sorts that out.\n\n' +
        'Three of the four top edges move during the sequence, and afterwards all four are as they were, so the work of the first look is complete again. The alternative beside it is the same movement for the left hand, with the same hold.',
    },
    cornersTwoUpFrontShared: {
      name: 'Two corners at the front, colours to the back',
      bild:
        'Two of the four top corners already show the colour of the top face upwards, and they lie next to one another. The other two show their top colour on one and the same side face: its top row carries the colour of the top face twice.\n\n' +
        'Turn the top layer until that one side face lies at the back. The two finished corners then lie at the front, and three of the four side faces show no colour of the top face in their top row.',
      erklaerung:
        'After the sequence all four top corners show the colour of the top face upwards, and the layer is oriented. Nine moves, and shorter is not possible: every sequence up to eight moves has been computed, and none solves this case.\n\n' +
        'Three of the four top edges move during the sequence, and afterwards all four are as they were. The sequence uses three faces, none of them the top one, which keeps it smooth despite its length; the same goes for all three cases with two corners up. The alternative beside it is the same movement for the left hand.',
    },
    cornersTwoUpDiagonal: {
      name: 'Two corners across the diagonal',
      bild:
        'Two of the four top corners already show the colour of the top face upwards, and they lie diagonally opposite one another. The other two show their top colour on two neighbouring side faces.\n\n' +
        'Turn the top layer until neither the right nor the front face shows the colour of the top face in its top row. The finished corners then lie at the front right and the back left; a finished corner at the front right is not enough on its own: in half of those holds the sequence fails.',
      erklaerung:
        'After the sequence all four top corners show the colour of the top face upwards, and the layer is oriented. Three of the four top edges move during the sequence, and afterwards all four are as they were.\n\n' +
        'For this case the mirrored version for the left hand is not given: it wants the finished corners on the other diagonal and would therefore not be a choice of hand but a second way of lining up. The alternative beside it uses the same hold with other faces.',
    },
    cornersOneUpFrontLeft: {
      name: 'One corner at the front left',
      bild:
        'Only one of the four top corners shows the colour of the top face upwards. Exactly one side face shows no top colour at all in its top row, the other three show one each. With that one side face at the front, the finished corner lies at the front left.\n\n' +
        'Turn the top layer until that one side face lies at the front. The finished corner then lies at the front left. If it lies at the front right, it is the mirrored case “One corner at the front right” and not this one.',
      erklaerung:
        'After the sequence all four top corners show the colour of the top face upwards, and the layer is oriented. Seven moves, and shorter is not possible. The sequence makes do with the left and the top face.\n\n' +
        'The sequence swaps all four top corners, and three of the top edges change places as well. In the beginner method that would be a step backwards, as there corners and edges on top are already placed by this time; here nothing is placed yet, and the placing afterwards does it. For this case the mirrored version for the right hand is not given, as it solves the case “One corner at the front right”.',
    },
    cornersOneUpFrontRight: {
      name: 'One corner at the front right',
      bild:
        'Only one of the four top corners shows the colour of the top face upwards. Exactly one side face shows no top colour at all in its top row, the other three show one each. With that one side face at the front, the finished corner lies at the front right.\n\n' +
        'Turn the top layer until that one side face lies at the front. The finished corner then lies at the front right. If it lies at the front left, it is the mirrored case “One corner at the front left” and not this one.',
      erklaerung:
        'After the sequence all four top corners show the colour of the top face upwards, and the layer is oriented. Seven moves, and shorter is not possible. The sequence makes do with the right and the top face.\n\n' +
        'The sequence swaps all four top corners, and three of the top edges change places as well. In the beginner method that would be a step backwards, as there corners and edges on top are already placed by this time; here nothing is placed yet, and the placing afterwards does it. For this case the mirrored version for the left hand is not given, as it solves the case “One corner at the front left”.',
    },
    cornersNoneUpBackPair: {
      name: 'No corner up, the pair at the back',
      bild:
        'None of the four top corners shows the colour of the top face upwards. Exactly one side face shows no top colour at all in its top row, one shows it twice, the other two once each.\n\n' +
        'Turn the top layer until the side face without a top colour lies at the front. The one with the two top colours then lies at the back.',
      erklaerung:
        'After the sequence all four top corners show the colour of the top face upwards, and the layer is oriented. Nine moves, and shorter is not possible.\n\n' +
        'The sequence uses only two faces and switches repeatedly between quarter and half turns. Where corners and edges on top end up is not something this case promises; the placing afterwards sorts that out. The alternative beside it is the same movement for the left hand, with the same hold.',
    },
    cornersNoneUpSidePairs: {
      name: 'No corner up, two pairs at the sides',
      bild:
        'None of the four top corners shows the colour of the top face upwards. Two opposite side faces show the top colour twice each in their top row, the other two not at all.\n\n' +
        'Turn the top layer until the two side faces without a top colour lie at the front and at the back. Which of the two lies at the front makes no difference: after a half turn the case looks exactly as it did before.',
      erklaerung:
        'After the sequence all four top corners show the colour of the top face upwards, and the layer is oriented. Eleven moves, and shorter is not possible: every sequence up to ten moves has been computed, and none solves this case. It is thereby the longest sequence in this look, and like three others it uses just two faces.\n\n' +
        'Afterwards each of the four top corners is in the same spot as before; the sequence has only twisted them. Among the seven cases in this look it is thus the only one that twists the corners alone, without displacing a single one of them. Three of the top edges, on the other hand, have changed places; the last look places them. The alternative beside it is the same movement for the left hand.',
    },
    cornersMatchedPair: {
      name: 'One matched corner pair',
      bild:
        'Exactly one of the four side faces shows the same colour at both corners of its top row. Speedcubers call this pair “headlights”; here it is the matched corner pair.\n\n' +
        'Turn the top layer until that face is at the front, and only then apply the sequence. The hold belongs to the case: with the matched corner pair elsewhere, the same sequence does a different job.',
      erklaerung:
        'The sequence moves three corners of the top layer round in a ring; the fourth, at the back left, ends up back in the same spot. After the sequence every one of the four side faces shows a matched corner pair: the colour that was on both corners of the top row at the front is now on both corners of the top row on the right. Along the way the two corners from the front are separated. Three of the four top edges move during the sequence, and afterwards all four are as they were.\n\n' +
        'Because the sequence only rearranges the corners relative to one another, the top layer as a whole may be offset afterwards. If it is, one move of the top layer at the end brings the corners to the colours of the centres. The alternative beside it is the same movement mirrored for the left hand, and it needs the same hold: with it, the corner at the back right ends up back in the same spot, and the pair from the front is then on the left.',
    },
    cornersNoMatchedPair: {
      name: 'No matched corner pair',
      bild:
        'None of the four side faces shows the same colour at both corners of its top row.\n\n' +
        'There is nothing to line up here. The case looks the same from every hold, and the sequence works from every one.',
      erklaerung:
        'It is the sequence of the matched corner pair, applied twice, with a quarter turn of the top layer in between. After the first run the matched corner pair is there, and the second run is therefore the familiar case. No second sequence has to be learned for this case.\n\n' +
        'Together the two runs swap the diagonally opposite corners at the front right and the back left. Unlike the first case, the four top edges have changed places afterwards; the next look places them. The direction of the quarter turn is given in the sequence and is reversed in the left-hand version.',
    },
    // Die Ecken oben bei Roux, seit 4T-0236; Begründung im deutschen Baum.
    rouxCornersTwoUpFrontSplit: {
      name: 'Two corners at the front, colours to the sides',
      bild:
        'Look only at the four top corners; the edges between them do not count here, however they lie. The top colour is the colour opposite the one on the underside of your two blocks, even when the top centre happens to show a different one. Two corners already show it upwards, and they lie next to one another. The other two show it on two opposite side faces.\n\n' +
        'Turn the top layer until the two finished corners lie at the front. Then no corner sticker in the top row of the front or the back face carries the top colour; if the finished corners lie at the back, it is the same picture in the wrong hold.',
      erklaerung:
        'Afterwards each of the four top corners carries the top colour on the top face. The second look sorts out where they end up.\n\n' +
        'It is the same case as in CFOP, with the same sequence: whoever learned it there learns nothing new here except to leave the edges and the top centre out when looking. After the sequence, both blocks are as they were. The alternative beside it is the same movement for the left hand, with the same hold.',
    },
    rouxCornersTwoUpFrontShared: {
      name: 'Two corners at the front, colours to the back',
      bild:
        'Look only at the four top corners, and take as the top colour the colour opposite the one on the underside of your blocks. Two corners already show it upwards, and they lie next to one another. The other two show it on the same side face: both corner stickers in the top row of that face carry the top colour.\n\n' +
        'Turn the top layer until this one side face lies at the back. The two finished corners then lie at the front, and on the other three side faces no corner sticker of the top row carries the top colour.',
      erklaerung:
        'Afterwards each of the four top corners carries the top colour on the top face. The sequence is nine moves long and uses three faces without turning the top one, which keeps it smooth despite its length.\n\n' +
        'It is the same case as in CFOP, with the same sequence; only the picture is new. After the sequence, both blocks are as they were. The alternative beside it is the same movement for the left hand.',
    },
    rouxCornersTwoUpDiagonal: {
      name: 'Two corners across the diagonal',
      bild:
        'Look only at the four top corners, and take as the top colour the colour opposite the one on the underside of your blocks. Two corners already show it upwards, and they lie diagonally opposite one another. The other two show it on two neighbouring side faces.\n\n' +
        'Turn the top layer until no corner sticker in the top row of the right and the front face carries the top colour. The finished corners then lie at the front right and the back left; a finished corner at the front right is not enough on its own: in half of those holds the sequence fails.',
      erklaerung:
        'Afterwards each of the four top corners carries the top colour on the top face, and both blocks are back in place.\n\n' +
        'It is the same case as in CFOP, with the same sequence. For this case the mirrored version for the left hand is not given: it wants the finished corners on the other diagonal and would therefore not be a choice of hand but a second way of lining up. The alternative beside it uses the same hold with the left face instead of the right one.',
    },
    rouxCornersOneUpFrontLeft: {
      name: 'One corner at the front left',
      bild:
        'Look only at the four top corners, and take as the top colour the colour opposite the one on the underside of your blocks. Only one corner shows it upwards. Exactly one side face carries no top colour at all on the corner stickers of its top row, the other three one each. With that one side face at the front, the finished corner lies at the front left.\n\n' +
        'Turn the top layer until that one side face lies at the front. The finished corner then lies at the front left. If it lies at the front right, it is the mirrored case “One corner at the front right” and not this one.',
      erklaerung:
        'Afterwards each of the four top corners carries the top colour on the top face. In doing so the sequence displaces all four top corners; the second look brings them to their places. The sequence gets by with the left and the top face.\n\n' +
        'It is the same case as in CFOP, with the same sequence. After the sequence, both blocks are as they were. For this case the mirrored version for the right hand is not given, as it solves the case “One corner at the front right”.',
    },
    rouxCornersOneUpFrontRight: {
      name: 'One corner at the front right',
      bild:
        'Look only at the four top corners, and take as the top colour the colour opposite the one on the underside of your blocks. Only one corner shows it upwards. Exactly one side face carries no top colour at all on the corner stickers of its top row, the other three one each. With that one side face at the front, the finished corner lies at the front right.\n\n' +
        'Turn the top layer until that one side face lies at the front. The finished corner then lies at the front right. If it lies at the front left, it is the mirrored case “One corner at the front left” and not this one.',
      erklaerung:
        'Afterwards each of the four top corners carries the top colour on the top face. In doing so the sequence displaces all four top corners; the second look brings them to their places. The sequence gets by with the right and the top face.\n\n' +
        'It is the same case as in CFOP, with the same sequence. After the sequence, both blocks are as they were. For this case the mirrored version for the left hand is not given, as it solves the case “One corner at the front left”.',
    },
    rouxCornersNoneUpBackPair: {
      name: 'No corner up, the pair at the back',
      bild:
        'Look only at the four top corners, and take as the top colour the colour opposite the one on the underside of your blocks. No corner shows it upwards. On the corner stickers of the top row exactly one side face does not carry it at all, one carries it twice, the other two once each.\n\n' +
        'Turn the top layer until the side face without the top colour lies at the front. The one that carries it twice then lies at the back.',
      erklaerung:
        'Afterwards each of the four top corners carries the top colour on the top face. The sequence uses only two faces and switches repeatedly between quarter and half turns.\n\n' +
        'It is the same case as in CFOP, with the same sequence. After the sequence, both blocks are as they were; the second look sorts out where the corners end up. The alternative beside it is the same movement for the left hand, with the same hold.',
    },
    rouxCornersNoneUpSidePairs: {
      name: 'No corner up, two pairs at the sides',
      bild:
        'Look only at the four top corners, and take as the top colour the colour opposite the one on the underside of your blocks. No corner shows it upwards. Two opposite side faces carry it on both corner stickers of their top row, the other two on neither.\n\n' +
        'Turn the top layer until the two side faces without the top colour lie at the front and the back. Which of the two lies at the front does not matter: after a half turn the case looks exactly as before.',
      erklaerung:
        'Afterwards each of the four top corners carries the top colour on the top face and is in the same spot as before; the sequence has only twisted them.\n\n' +
        'It is the same case as in CFOP, with the same sequence, and, at eleven moves, the longest in this look. After the sequence, both blocks are as they were. The alternative beside it is the same movement for the left hand.',
    },
    rouxCornersMatchedPair: {
      name: 'One matched corner pair',
      bild:
        'Look only at the four top corners; the edges between them do not count here, even if their colour happens to match. Exactly one of the four side faces shows the same colour on both corner stickers of its top row. Speedcubers call this pair “headlights”; here it is called the matched corner pair.\n\n' +
        'Turn the top layer until this face lies at the front, and only then apply the sequence. The hold belongs to the case: with the matched corner pair elsewhere, the same sequence does a different job.',
      erklaerung:
        'The sequence moves three corners of the top layer round in a ring; the fourth, at the back left, ends up back in the same spot. After the sequence every one of the four side faces shows a matched corner pair: the colour that was on both corner stickers of the top row at the front is now on both corner stickers of the top row on the right. Along the way the two corners from the front are separated. Because the sequence only rearranges the corners relative to one another, the top layer as a whole may be offset afterwards; if it is, one move of the top layer at the end brings the corners to the colours of the blocks.\n\n' +
        'It is the same case as in CFOP, with the same sequence. After the sequence, both blocks are as they were. The alternative beside it is the same movement mirrored for the left hand, and it needs the same hold: with it, the corner at the back right ends up back in the same spot, and the pair from the front is then on the left.',
    },
    rouxCornersNoMatchedPair: {
      name: 'No matched corner pair',
      bild:
        'Look only at the four top corners. None of the four side faces shows the same colour on both corner stickers of its top row.\n\n' +
        'There is nothing to line up here. The case looks the same from every hold, and the sequence works from every one.',
      erklaerung:
        'It is the sequence of the matched corner pair, applied twice, with a quarter turn of the top layer in between. After the first pass the matched corner pair is there, and the second pass is thus the known case. Together they swap the diagonally opposite corners at the front right and the back left.\n\n' +
        'It is the same case as in CFOP, with the same sequence. After the sequence, both blocks are as they were. The direction of the quarter turn is given in the sequence and is reversed in the left-hand version.',
    },
    // The corners in one look, 4T-0320.
    rouxCornersAllUpMatchedPair: {
      name: 'All corners up, one matched corner pair',
      bild:
        'Look only at the four top corners; the edges between them do not count here, however they lie. The top colour is the colour opposite the one on the underside of your two blocks, even if the top centre currently shows another. All four corners already show it upwards. Exactly one of the four side faces shows the same colour on both corner stickers of its top row, the matched corner pair.\n\n' +
        'Turn the top layer until this pair lies at the front, and only then apply the sequence.',
      erklaerung:
        'The sequence moves three corners of the top layer round in a ring; the fourth, at the back left, ends up back in the same spot, and the top edges end up as they were too. After the sequence every one of the four side faces shows a matched corner pair: the colour that was on both corner stickers of the top row at the front is now on both corner stickers of the top row on the right. Along the way the two corners from the front are separated. If the top layer as a whole is offset afterwards, one move of the top layer at the end brings the corners to the colours of the blocks.\n\n' +
        'It is the same sequence as for the matched corner pair in two looks: whoever learned it there learns nothing new here. After the sequence, both blocks are as they were. The alternative beside it is the same movement mirrored for the left hand, and it needs the same hold: with it, the corner at the back right ends up back in the same spot, and the pair from the front is then on the left.',
    },
    rouxCornersAllUpNoMatchedPair: {
      name: 'All corners up, no matched corner pair',
      bild:
        'Look only at the four top corners, and take as the top colour the colour opposite the one on the underside of your blocks. All four corners already show it upwards. None of the four side faces shows the same colour on both corner stickers of its top row.\n\n' +
        'There is nothing to line up here. The case looks the same from every hold, and the sequence works from every one.',
      erklaerung:
        'The sequence consists of half turns at the front, on top and on the right, and two quarter turns on top. It swaps the two front corners with each other and the two back corners with each other; together with one move of the top layer at the end, that is the swap of two opposite corners the case needs. Five of the six edges still unsolved in Roux change places in doing so, including the bottom front one; the stage “The last six edges” puts them in order.\n\n' +
        'In two looks this case needs the sequence of the matched corner pair twice, nineteen moves in all; here it is eleven. After the sequence, both blocks are as they were. The alternative beside it is the same sequence with R and F exchanged; it too swaps the two front corners with each other and the two back ones with each other, and works from every hold.',
    },
    rouxCornersTwoUpFrontSplitPairFront: {
      name: 'Two corners at the front, colours to the sides, pair at the front',
      bild:
        'Look only at the four top corners; the edges between them do not count here, however they lie. The top colour is the colour opposite the one on the underside of your blocks. Two corners already show it upwards, and they lie next to each other; the other two show it on two opposite side faces. With the two finished corners at the front, the two corner stickers of the top row at the front show the same colour, those at the back two colours that lie opposite each other on the solved cube.\n\n' +
        'Turn the top layer until the two finished corners lie at the front.',
      erklaerung:
        'The sequence twists the two back corners upright where they are, and the two front ones end up as they were. Five of the six edges still unsolved in Roux change places in doing so, including the bottom front one; the stage “The last six edges” puts them in order.\n\n' +
        'The two-look approach twists first and places afterwards; here one sequence does both. After the sequence, both blocks are as they were. The alternative beside it solves the same case by another route, from the same hold. It moves all four top corners, but only three of the six unsolved edges, the top right, top left and top back ones; the other three, the top front, bottom front and bottom back ones, each end up in the same spot as before.',
    },
    rouxCornersTwoUpFrontSplitPairsBoth: {
      name: 'Two corners at the front, colours to the sides, pairs front and back',
      bild:
        'Look only at the four top corners, and take as the top colour the colour opposite the one on the underside of your blocks. Two corners already show it upwards, and they lie next to each other; the other two show it on two opposite side faces. With the two finished corners at the front, the two corner stickers of the top row at the front show the same colour, and at the back as well.\n\n' +
        'Turn the top layer until the two finished corners lie at the front.',
      erklaerung:
        'The sequence moves all four corners round in a ring. The front ones end up at the back, pointing upwards there, and the back ones twist upright on their way to the front. Five of the six edges still unsolved in Roux change places in doing so, including the bottom back one; the stage “The last six edges” puts them in order.\n\n' +
        'The two-look approach twists first and places afterwards; here one sequence does both. After the sequence, both blocks are as they were. The alternative beside it is the same movement for the other hand, with the same hold.',
    },
    rouxCornersTwoUpFrontSplitPairBack: {
      name: 'Two corners at the front, colours to the sides, pair at the back',
      bild:
        'Look only at the four top corners, and take as the top colour the colour opposite the one on the underside of your blocks. Two corners already show it upwards, and they lie next to each other; the other two show it on two opposite side faces. With the two finished corners at the front, the two corner stickers of the top row at the front show two colours that lie opposite each other on the solved cube, those at the back the same colour.\n\n' +
        'Turn the top layer until the two finished corners lie at the front.',
      erklaerung:
        'The sequence displaces all four top corners and twists the two that face sideways upright on the way. It begins and ends with half turns at the front and on the right, which open the blocks briefly and close them again.\n\n' +
        'The two-look approach twists first and places afterwards; here one sequence does both. After the sequence, both blocks are as they were. The alternative beside it is the same movement for the other hand, with the same hold.',
    },
    rouxCornersTwoUpFrontSplitOppositeBoth: {
      name: 'Two corners at the front, colours to the sides, opposite colours front and back',
      bild:
        'Look only at the four top corners, and take as the top colour the colour opposite the one on the underside of your blocks. Two corners already show it upwards, and they lie next to each other; the other two show it on two opposite side faces. With the two finished corners at the front, the two corner stickers of the top row at the front show two colours that lie opposite each other on the solved cube, and at the back as well.\n\n' +
        'Turn the top layer until the two finished corners lie at the front.',
      erklaerung:
        'The sequence only uses the front, the right and the top, in nine moves. It twists the two corners that face sideways upright and at the same time puts all four in order, up to one move of the top layer.\n\n' +
        'The two-look approach twists first and places afterwards; here one sequence does both. After the sequence, both blocks are as they were. The alternative beside it solves the same case with moves at the front and half turns on the left and right, from the same hold.',
    },
    rouxCornersTwoUpFrontSplitCrossLeft: {
      name: 'Two corners at the front, colours to the sides, crosswise from front left',
      bild:
        'Look only at the four top corners, and take as the top colour the colour opposite the one on the underside of your blocks. Two corners already show it upwards, and they lie next to each other; the other two show it on two opposite side faces. With the two finished corners at the front, the two corner stickers of the top row at the front show colours of neighbouring sides, and at the back as well. Compared crosswise: the front sticker of the front left corner has the same colour as the back sticker of the back right corner. If instead the front sticker of the front right corner has the same colour as the back sticker of the back left corner, it is the mirrored case.\n\n' +
        'Turn the top layer until the two finished corners lie at the front.',
      erklaerung:
        'It is the left-hand version of the sequence with which the two looks twist this picture, with the same hold; there it is the alternative. When this case is present, it puts the corners not only upright but also in the right order at the same time, up to one move of the top layer; placing afterwards is not needed. Whoever learned the left-hand version in the two looks learns nothing new here; whoever only knows the main sequence there learns its mirror image here.\n\n' +
        'After the sequence, both blocks are as they were. The alternative beside it comes from the full scope of CFOP and works from the same hold.',
    },
    rouxCornersTwoUpFrontSplitCrossRight: {
      name: 'Two corners at the front, colours to the sides, crosswise from front right',
      bild:
        'Look only at the four top corners, and take as the top colour the colour opposite the one on the underside of your blocks. Two corners already show it upwards, and they lie next to each other; the other two show it on two opposite side faces. With the two finished corners at the front, the two corner stickers of the top row at the front show colours of neighbouring sides, and at the back as well. Compared crosswise: the front sticker of the front right corner has the same colour as the back sticker of the back left corner. If instead the front sticker of the front left corner has the same colour as the back sticker of the back right corner, it is the mirrored case.\n\n' +
        'Turn the top layer until the two finished corners lie at the front.',
      erklaerung:
        'It is the sequence with which the two looks twist this picture, with the same hold. When this case is present, it puts the corners not only upright but also in the right order at the same time, up to one move of the top layer; placing afterwards is not needed. Whoever knows the two looks learns nothing new here, only to recognise this case.\n\n' +
        'After the sequence, both blocks are as they were. The alternative beside it comes from the full scope of CFOP and works from the same hold.',
    },
    rouxCornersTwoUpFrontSharedPairFront: {
      name: 'Two corners at the front, colours to the back, pair at the front',
      bild:
        'Look only at the four top corners; the edges between them do not count here, however they lie. The top colour is the colour opposite the one on the underside of your blocks. Two corners already show it upwards, and they lie next to each other. The other two show it on the same side face: both corner stickers of its top row show the top colour. With this face at the back, the two corner stickers of the top row at the front show the same colour, those on the right and on the left two colours of neighbouring sides each.\n\n' +
        'Turn the top layer until this face lies at the back.',
      erklaerung:
        'The sequence swaps the two front corners with the two back ones and twists the back ones upright on the way. In the full scope of CFOP it appears as the alternative for “Angle at the back left, two corners at the front, colours to the back”; whoever learned the main sequence there learns a new one here.\n\n' +
        'The two-look approach twists first and places afterwards; here one sequence does both. After the sequence, both blocks are as they were. The alternative beside it only uses the right, the front and the top, is just as long and works from the same hold.',
    },
    rouxCornersTwoUpFrontSharedPairFrontOppositeSides: {
      name: 'Two corners at the front, colours to the back, pair at the front, opposite colours at the sides',
      bild:
        'Look only at the four top corners, and take as the top colour the colour opposite the one on the underside of your blocks. Two corners already show it upwards, and they lie next to each other. The other two show it on the same side face: both corner stickers of its top row show the top colour. With this face at the back, the two corner stickers of the top row at the front show the same colour, those on the right and on the left two colours each that lie opposite each other on the solved cube.\n\n' +
        'Turn the top layer until this face lies at the back.',
      erklaerung:
        'The sequence twists the back left corner upright where it is and moves the other three round in a ring, in ten moves using only the front, the right and the top.\n\n' +
        'The two-look approach twists first and places afterwards; here one sequence does both. After the sequence, both blocks are as they were. The alternative beside it comes from the full scope of CFOP, is two moves longer and works from the same hold.',
    },
    rouxCornersTwoUpFrontSharedOppositeFront: {
      name: 'Two corners at the front, colours to the back, opposite colours at the front',
      bild:
        'Look only at the four top corners, and take as the top colour the colour opposite the one on the underside of your blocks. Two corners already show it upwards, and they lie next to each other. The other two show it on the same side face: both corner stickers of its top row show the top colour. With this face at the back, the two corner stickers of the top row at the front show two colours that lie opposite each other on the solved cube, those on the right and on the left two colours of neighbouring sides each.\n\n' +
        'Turn the top layer until this face lies at the back.',
      erklaerung:
        "Six moves, the shortest sequence given in the full scope of this stage: a frame of R' and R around F' U' F U. Afterwards all four corners show the top colour upwards and sit correctly relative to each other, up to one move of the top layer. The sequence from lesson 5 that flips the top edges up also has six moves and solves this case as well, with U' before it and U after it.\n\n" +
        'The two-look approach twists first and places afterwards; here one sequence does both. After the sequence, both blocks are as they were. The alternative beside it comes from the full scope of CFOP and works from the same hold.',
    },
    rouxCornersTwoUpFrontSharedOppositeAll: {
      name: 'Two corners at the front, colours to the back, opposite colours everywhere',
      bild:
        'Look only at the four top corners, and take as the top colour the colour opposite the one on the underside of your blocks. Two corners already show it upwards, and they lie next to each other. The other two show it on the same side face: both corner stickers of its top row show the top colour. With this face at the back, the two corner stickers of the top row at the front, on the right and on the left show two colours each that lie opposite each other on the solved cube.\n\n' +
        'Turn the top layer until this face lies at the back.',
      erklaerung:
        'It is the sequence with which the two looks twist this picture, with the same hold. When this case is present, it puts the corners not only upright but also in the right order at the same time, up to one move of the top layer; placing afterwards is not needed. Whoever knows the two looks learns nothing new here, only to recognise this case.\n\n' +
        'After the sequence, both blocks are as they were. The alternative beside it is the same movement for the left hand, as in the two looks, and solves the same case from the same hold.',
    },
    rouxCornersTwoUpFrontSharedCrossRight: {
      name: 'Two corners at the front, colours to the back, crosswise on the right',
      bild:
        'Look only at the four top corners, and take as the top colour the colour opposite the one on the underside of your blocks. Two corners already show it upwards, and they lie next to each other. The other two show it on the same side face: both corner stickers of its top row show the top colour. With this face at the back, the two corner stickers of the top row at the front, on the right and on the left show two colours of neighbouring sides each. Compared crosswise: the front sticker of the front right corner has the same colour as the right sticker of the back right corner. If instead the front sticker of the front left corner has the same colour as the left sticker of the back left corner, it is the mirrored case.\n\n' +
        'Turn the top layer until this face lies at the back.',
      erklaerung:
        'The sequence moves three corners round in a ring, and the front right corner ends up as it was; the two back ones twist upright on the way.\n\n' +
        "The two-look approach twists first and places afterwards; here one sequence does both. After the sequence, both blocks are as they were. The alternative beside it is a frame of L and L' around a sequence that only uses the front, the right and the top; it works from the same hold.",
    },
    rouxCornersTwoUpFrontSharedCrossLeft: {
      name: 'Two corners at the front, colours to the back, crosswise on the left',
      bild:
        'Look only at the four top corners, and take as the top colour the colour opposite the one on the underside of your blocks. Two corners already show it upwards, and they lie next to each other. The other two show it on the same side face: both corner stickers of its top row show the top colour. With this face at the back, the two corner stickers of the top row at the front, on the right and on the left show two colours of neighbouring sides each. Compared crosswise: the front sticker of the front left corner has the same colour as the left sticker of the back left corner. If instead the front sticker of the front right corner has the same colour as the right sticker of the back right corner, it is the mirrored case.\n\n' +
        'Turn the top layer until this face lies at the back.',
      erklaerung:
        'The sequence moves three corners round in a ring, and the front left corner ends up as it was; the two back ones twist upright on the way.\n\n' +
        "The two-look approach twists first and places afterwards; here one sequence does both. After the sequence, both blocks are as they were. The alternative beside it is a frame of R' and R around a sequence that only uses the front, the left and the top; it works from the same hold.",
    },
    rouxCornersTwoUpDiagonalNeighboursFarRight: {
      name: 'Two corners across the diagonal, neighbouring colours, opposite colours crosswise',
      bild:
        'Look only at the four top corners; the edges between them do not count here, however they lie. The top colour is the colour opposite the one on the underside of your blocks. Two corners already show it upwards, and they lie diagonally opposite each other. In the hold in which no corner sticker of the top row on the right and at the front shows the top colour, the two corner stickers of the top row at the front show colours of neighbouring sides, on the right as well. Compared crosswise: the front sticker of the front right corner and the right sticker of the back right corner show two colours that lie opposite each other on the solved cube.\n\n' +
        'Turn the top layer until no corner sticker of the top row on the right and at the front shows the top colour; the finished corners then lie at the front right and the back left.',
      erklaerung:
        'The sequence moves all four corners round in a ring and twists the two that face sideways upright on the way.\n\n' +
        'The two-look approach twists first and places afterwards; here one sequence does both. After the sequence, both blocks are as they were. The alternative beside it is just as long and works from the same hold.',
    },
    rouxCornersTwoUpDiagonalNeighboursSameRight: {
      name: 'Two corners across the diagonal, neighbouring colours, same colour crosswise',
      bild:
        'Look only at the four top corners, and take as the top colour the colour opposite the one on the underside of your blocks. Two corners already show it upwards, and they lie diagonally opposite each other. In the hold in which no corner sticker of the top row on the right and at the front shows the top colour, the two corner stickers of the top row at the front show colours of neighbouring sides, on the right as well. Compared crosswise: the front sticker of the front right corner has the same colour as the right sticker of the back right corner.\n\n' +
        'Turn the top layer until no corner sticker of the top row on the right and at the front shows the top colour; the finished corners then lie at the front right and the back left.',
      erklaerung:
        'The sequence swaps the two right corners with each other and the two left ones with each other, and twists the two that face sideways upright on the way.\n\n' +
        'The two-look approach twists first and places afterwards; here one sequence does both. After the sequence, both blocks are as they were. The alternative beside it is one move longer and works from the same hold.',
    },
    rouxCornersTwoUpDiagonalOppositeRightFar: {
      name: 'Two corners across the diagonal, opposite colours on the right, opposite colours crosswise',
      bild:
        'Look only at the four top corners, and take as the top colour the colour opposite the one on the underside of your blocks. Two corners already show it upwards, and they lie diagonally opposite each other. In the hold in which no corner sticker of the top row on the right and at the front shows the top colour, the two corner stickers of the top row at the front show colours of neighbouring sides, those on the right two that lie opposite each other on the solved cube. Compared crosswise: the front sticker of the front left corner and the right sticker of the back right corner also show two opposite colours.\n\n' +
        'Turn the top layer until no corner sticker of the top row on the right and at the front shows the top colour; the finished corners then lie at the front right and the back left.',
      erklaerung:
        'The sequence moves three corners round in a ring, and the front right corner ends up as it was.\n\n' +
        'The two-look approach twists first and places afterwards; here one sequence does both. After the sequence, both blocks are as they were. The alternative beside it is one move longer and works from the same hold.',
    },
    rouxCornersTwoUpDiagonalOppositeRightSame: {
      name: 'Two corners across the diagonal, opposite colours on the right, same colour crosswise',
      bild:
        'Look only at the four top corners, and take as the top colour the colour opposite the one on the underside of your blocks. Two corners already show it upwards, and they lie diagonally opposite each other. In the hold in which no corner sticker of the top row on the right and at the front shows the top colour, the two corner stickers of the top row at the front show colours of neighbouring sides, those on the right two that lie opposite each other on the solved cube. Compared crosswise: the front sticker of the front left corner has the same colour as the right sticker of the back right corner.\n\n' +
        'Turn the top layer until no corner sticker of the top row on the right and at the front shows the top colour; the finished corners then lie at the front right and the back left.',
      erklaerung:
        'Seven moves, using only the front, the top and the right. The sequence moves all four corners round in a ring and twists the two that face sideways upright on the way.\n\n' +
        'The alternative beside it is the sequence with which the two looks twist this picture; when this case is present it also puts the corners in order, up to one move of the top layer, and placing afterwards is not needed. Whoever knows the two looks therefore already has this case. After either sequence both blocks are as they were, and each works from the same hold.',
    },
    rouxCornersTwoUpDiagonalOppositeFrontSame: {
      name: 'Two corners across the diagonal, opposite colours at the front, same colour crosswise',
      bild:
        'Look only at the four top corners, and take as the top colour the colour opposite the one on the underside of your blocks. Two corners already show it upwards, and they lie diagonally opposite each other. In the hold in which no corner sticker of the top row on the right and at the front shows the top colour, the two corner stickers of the top row at the front show two colours that lie opposite each other on the solved cube, those on the right colours of neighbouring sides. Compared crosswise: the front sticker of the front left corner has the same colour as the right sticker of the back right corner.\n\n' +
        'Turn the top layer until no corner sticker of the top row on the right and at the front shows the top colour; the finished corners then lie at the front right and the back left.',
      erklaerung:
        'The sequence moves three corners round in a ring, and the back left corner ends up as it was.\n\n' +
        'The two-look approach twists first and places afterwards; here one sequence does both. After the sequence, both blocks are as they were. The alternative beside it comes from the full scope of CFOP, is three moves longer and works from the same hold.',
    },
    rouxCornersTwoUpDiagonalOppositeFrontFar: {
      name: 'Two corners across the diagonal, opposite colours at the front, opposite colours crosswise',
      bild:
        'Look only at the four top corners, and take as the top colour the colour opposite the one on the underside of your blocks. Two corners already show it upwards, and they lie diagonally opposite each other. In the hold in which no corner sticker of the top row on the right and at the front shows the top colour, the two corner stickers of the top row at the front show two colours that lie opposite each other on the solved cube, those on the right colours of neighbouring sides. Compared crosswise: the front sticker of the front left corner and the right sticker of the back right corner also show two opposite colours.\n\n' +
        'Turn the top layer until no corner sticker of the top row on the right and at the front shows the top colour; the finished corners then lie at the front right and the back left.',
      erklaerung:
        "The sequence is a frame of B' and B around a sequence using only the front, the right and the top. It moves three corners round in a ring, and the front right corner ends up as it was.\n\n" +
        "The two-look approach twists first and places afterwards; here one sequence does both. The shortest sequence that a search over the top, right, front, left and back faces finds for this case has nine moves, but it needs a different hold; the one given here has ten, so that the whole group is read from the same hold. After the sequence, both blocks are as they were. The alternative beside it is also a frame of B' and B, from the same hold.",
    },
    rouxCornersOneUpFrontLeftSameNeighbour: {
      name: 'One corner at the front left, same and neighbouring colours on the back corners',
      bild:
        'Look only at the four top corners; the edges between them do not count here, however they lie. The top colour is the colour opposite the one on the underside of your blocks. Only one corner shows it upwards. Exactly one side face carries no top colour at all on the corner stickers of its top row, the other three one each. With that side face at the front, the finished corner lies at the front left. Take the colour the finished corner shows on the left side face as the reference colour. The back sticker of the back left corner shows the reference colour itself, the right sticker of the back right corner a colour next to the reference colour on the solved cube.\n\n' +
        'Turn the top layer until that side face lies at the front; the finished corner then lies at the front left.',
      erklaerung:
        'It is the sequence with which the two looks twist this picture, with the same hold. When this case is present, it puts the corners not only upright but also in the right order at the same time, up to one move of the top layer; placing afterwards is not needed. Whoever knows the two looks learns nothing new here, only to recognise this case.\n\n' +
        'After the sequence, both blocks are as they were. The alternative beside it is also given for this picture in the two looks and solves this case from the same hold.',
    },
    rouxCornersOneUpFrontLeftSameOpposite: {
      name: 'One corner at the front left, same and opposite colours on the back corners',
      bild:
        'Look only at the four top corners, and take as the top colour the colour opposite the one on the underside of your blocks. Only one corner shows it upwards. Exactly one side face carries no top colour at all on the corner stickers of its top row, the other three one each. With that side face at the front, the finished corner lies at the front left. Take the colour the finished corner shows on the left side face as the reference colour. The back sticker of the back left corner shows the reference colour itself, the right sticker of the back right corner the colour opposite the reference colour.\n\n' +
        'Turn the top layer until that side face lies at the front; the finished corner then lies at the front left.',
      erklaerung:
        'The sequence twists the front right corner upright where it is and moves the other three round in a ring.\n\n' +
        'The two-look approach twists first and places afterwards; here one sequence does both. After the sequence, both blocks are as they were. The alternative beside it comes from the full scope of CFOP, is two moves longer and works from the same hold.',
    },
    rouxCornersOneUpFrontLeftNeighbourSame: {
      name: 'One corner at the front left, neighbouring and same colours on the back corners',
      bild:
        'Look only at the four top corners, and take as the top colour the colour opposite the one on the underside of your blocks. Only one corner shows it upwards. Exactly one side face carries no top colour at all on the corner stickers of its top row, the other three one each. With that side face at the front, the finished corner lies at the front left. Take the colour the finished corner shows on the left side face as the reference colour. The back sticker of the back left corner shows a colour next to the reference colour on the solved cube, the right sticker of the back right corner the reference colour itself.\n\n' +
        'Turn the top layer until that side face lies at the front; the finished corner then lies at the front left.',
      erklaerung:
        'The sequence twists the back right corner upright where it is and moves the other three round in a ring.\n\n' +
        'The two-look approach twists first and places afterwards; here one sequence does both. After the sequence, both blocks are as they were. The alternative beside it comes from the full scope of CFOP, is three moves longer and works from the same hold.',
    },
    rouxCornersOneUpFrontLeftOppositeSame: {
      name: 'One corner at the front left, opposite and same colours on the back corners',
      bild:
        'Look only at the four top corners, and take as the top colour the colour opposite the one on the underside of your blocks. Only one corner shows it upwards. Exactly one side face carries no top colour at all on the corner stickers of its top row, the other three one each. With that side face at the front, the finished corner lies at the front left. Take the colour the finished corner shows on the left side face as the reference colour. The back sticker of the back left corner shows the colour opposite the reference colour, the right sticker of the back right corner the reference colour itself.\n\n' +
        'Turn the top layer until that side face lies at the front; the finished corner then lies at the front left.',
      erklaerung:
        'The sequence moves the other three corners round in a ring and twists them upright on the way; the finished front left corner ends up as it was.\n\n' +
        'The two-look approach twists first and places afterwards; here one sequence does both. After the sequence, both blocks are as they were. The alternative beside it comes from the full scope of CFOP, is one move longer and works from the same hold.',
    },
    rouxCornersOneUpFrontLeftNeighbourOpposite: {
      name: 'One corner at the front left, neighbouring and opposite colours on the back corners',
      bild:
        'Look only at the four top corners, and take as the top colour the colour opposite the one on the underside of your blocks. Only one corner shows it upwards. Exactly one side face carries no top colour at all on the corner stickers of its top row, the other three one each. With that side face at the front, the finished corner lies at the front left. Take the colour the finished corner shows on the left side face as the reference colour. The back sticker of the back left corner shows a colour next to the reference colour on the solved cube, the right sticker of the back right corner the colour opposite the reference colour.\n\n' +
        'Turn the top layer until that side face lies at the front; the finished corner then lies at the front left.',
      erklaerung:
        'Seven moves. All four corners change their places, and the three that face sideways twist upright on the way.\n\n' +
        'The two-look approach twists first and places afterwards; here one sequence does both. After the sequence, both blocks are as they were. The alternative beside it comes from the full scope of CFOP, is three moves longer and works from the same hold.',
    },
    rouxCornersOneUpFrontLeftOppositeNeighbour: {
      name: 'One corner at the front left, opposite and neighbouring colours on the back corners',
      bild:
        'Look only at the four top corners, and take as the top colour the colour opposite the one on the underside of your blocks. Only one corner shows it upwards. Exactly one side face carries no top colour at all on the corner stickers of its top row, the other three one each. With that side face at the front, the finished corner lies at the front left. Take the colour the finished corner shows on the left side face as the reference colour. The back sticker of the back left corner shows the colour opposite the reference colour, the right sticker of the back right corner a colour next to the reference colour on the solved cube.\n\n' +
        'Turn the top layer until that side face lies at the front; the finished corner then lies at the front left.',
      erklaerung:
        'In the full scope of CFOP the sequence appears as the alternative for “Angle at the back right, one corner at the front left”; whoever learned the main sequence there learns a new one here. All four corners change their places, and the three that face sideways twist upright on the way.\n\n' +
        'The two-look approach twists first and places afterwards; here one sequence does both. After the sequence, both blocks are as they were. The alternative beside it is just as long and works from the same hold.',
    },
    rouxCornersOneUpFrontRightSameNeighbour: {
      name: 'One corner at the front right, same and neighbouring colours on the back corners',
      bild:
        'Look only at the four top corners; the edges between them do not count here, however they lie. The top colour is the colour opposite the one on the underside of your blocks. Only one corner shows it upwards. Exactly one side face carries no top colour at all on the corner stickers of its top row, the other three one each. With that side face at the front, the finished corner lies at the front right. Take the colour the finished corner shows on the right side face as the reference colour. The back sticker of the back right corner shows the reference colour itself, the left sticker of the back left corner a colour next to the reference colour on the solved cube.\n\n' +
        'Turn the top layer until that side face lies at the front; the finished corner then lies at the front right.',
      erklaerung:
        'It is the sequence with which the two looks twist this picture, with the same hold. When this case is present, it puts the corners not only upright but also in the right order at the same time, up to one move of the top layer; placing afterwards is not needed. Whoever knows the two looks learns nothing new here, only to recognise this case.\n\n' +
        'After the sequence, both blocks are as they were. The alternative beside it is also given for this picture in the two looks and solves this case from the same hold.',
    },
    rouxCornersOneUpFrontRightNeighbourSame: {
      name: 'One corner at the front right, neighbouring and same colours on the back corners',
      bild:
        'Look only at the four top corners, and take as the top colour the colour opposite the one on the underside of your blocks. Only one corner shows it upwards. Exactly one side face carries no top colour at all on the corner stickers of its top row, the other three one each. With that side face at the front, the finished corner lies at the front right. Take the colour the finished corner shows on the right side face as the reference colour. The back sticker of the back right corner shows a colour next to the reference colour on the solved cube, the left sticker of the back left corner the reference colour itself.\n\n' +
        'Turn the top layer until that side face lies at the front; the finished corner then lies at the front right.',
      erklaerung:
        'The sequence twists the back left corner upright where it is and moves the other three round in a ring.\n\n' +
        'The two-look approach twists first and places afterwards; here one sequence does both. After the sequence, both blocks are as they were. The alternative beside it comes from the full scope of CFOP, is three moves longer and works from the same hold.',
    },
    rouxCornersOneUpFrontRightSameOpposite: {
      name: 'One corner at the front right, same and opposite colours on the back corners',
      bild:
        'Look only at the four top corners, and take as the top colour the colour opposite the one on the underside of your blocks. Only one corner shows it upwards. Exactly one side face carries no top colour at all on the corner stickers of its top row, the other three one each. With that side face at the front, the finished corner lies at the front right. Take the colour the finished corner shows on the right side face as the reference colour. The back sticker of the back right corner shows the reference colour itself, the left sticker of the back left corner the colour opposite the reference colour.\n\n' +
        'Turn the top layer until that side face lies at the front; the finished corner then lies at the front right.',
      erklaerung:
        'The sequence twists the front left corner upright where it is and moves the other three round in a ring.\n\n' +
        'The two-look approach twists first and places afterwards; here one sequence does both. After the sequence, both blocks are as they were. The alternative beside it comes from the full scope of CFOP, is two moves longer and works from the same hold.',
    },
    rouxCornersOneUpFrontRightNeighbourOpposite: {
      name: 'One corner at the front right, neighbouring and opposite colours on the back corners',
      bild:
        'Look only at the four top corners, and take as the top colour the colour opposite the one on the underside of your blocks. Only one corner shows it upwards. Exactly one side face carries no top colour at all on the corner stickers of its top row, the other three one each. With that side face at the front, the finished corner lies at the front right. Take the colour the finished corner shows on the right side face as the reference colour. The back sticker of the back right corner shows a colour next to the reference colour on the solved cube, the left sticker of the back left corner the colour opposite the reference colour.\n\n' +
        'Turn the top layer until that side face lies at the front; the finished corner then lies at the front right.',
      erklaerung:
        'Seven moves. All four corners change their places, and the three that face sideways twist upright on the way.\n\n' +
        'The two-look approach twists first and places afterwards; here one sequence does both. After the sequence, both blocks are as they were. The alternative beside it comes from the full scope of CFOP, is three moves longer and works from the same hold.',
    },
    rouxCornersOneUpFrontRightOppositeSame: {
      name: 'One corner at the front right, opposite and same colours on the back corners',
      bild:
        'Look only at the four top corners, and take as the top colour the colour opposite the one on the underside of your blocks. Only one corner shows it upwards. Exactly one side face carries no top colour at all on the corner stickers of its top row, the other three one each. With that side face at the front, the finished corner lies at the front right. Take the colour the finished corner shows on the right side face as the reference colour. The back sticker of the back right corner shows the colour opposite the reference colour, the left sticker of the back left corner the reference colour itself.\n\n' +
        'Turn the top layer until that side face lies at the front; the finished corner then lies at the front right.',
      erklaerung:
        'The sequence moves the other three corners round in a ring and twists them upright on the way; the finished front right corner ends up as it was.\n\n' +
        'The two-look approach twists first and places afterwards; here one sequence does both. After the sequence, both blocks are as they were. The alternative beside it comes from the full scope of CFOP, is one move longer and works from the same hold.',
    },
    rouxCornersOneUpFrontRightOppositeNeighbour: {
      name: 'One corner at the front right, opposite and neighbouring colours on the back corners',
      bild:
        'Look only at the four top corners, and take as the top colour the colour opposite the one on the underside of your blocks. Only one corner shows it upwards. Exactly one side face carries no top colour at all on the corner stickers of its top row, the other three one each. With that side face at the front, the finished corner lies at the front right. Take the colour the finished corner shows on the right side face as the reference colour. The back sticker of the back right corner shows the colour opposite the reference colour, the left sticker of the back left corner a colour next to the reference colour on the solved cube.\n\n' +
        'Turn the top layer until that side face lies at the front; the finished corner then lies at the front right.',
      erklaerung:
        'In the full scope of CFOP the sequence appears as the alternative for “Angle at the back left, one corner at the front right”; whoever learned the main sequence there learns a new one here. All four corners change their places, and the three that face sideways twist upright on the way.\n\n' +
        'The two-look approach twists first and places afterwards; here one sequence does both. After the sequence, both blocks are as they were. The alternative beside it is just as long and works from the same hold.',
    },
    rouxCornersNoneUpBackPairOppositeNeighbour: {
      name: 'No corner up, pair at the back, opposite colours at the front, neighbouring colours crosswise',
      bild:
        'Look only at the four top corners; the edges between them do not count here, however they lie. The top colour is the colour opposite the one on the underside of your blocks. No corner shows it upwards. On the corner stickers of the top row exactly one side face does not carry it at all, one carries it twice, the other two once each. With the side face without the top colour at the front, the two corner stickers of the top row at the front show two colours that lie opposite each other on the solved cube. Compared crosswise: the front sticker of the front right corner and the left sticker of the back left corner show colours of neighbouring sides.\n\n' +
        'Turn the top layer until the side face without the top colour lies at the front; the one that carries it twice then lies at the back.',
      erklaerung:
        'It is the sequence with which the two looks twist this picture, with the same hold. When this case is present, it puts the corners not only upright but also in the right order at the same time, up to one move of the top layer; placing afterwards is not needed. Whoever knows the two looks learns nothing new here, only to recognise this case.\n\n' +
        'After the sequence, both blocks are as they were. The alternative beside it is also given for this picture in the two looks and solves this case from the same hold.',
    },
    rouxCornersNoneUpBackPairOppositeSame: {
      name: 'No corner up, pair at the back, opposite colours at the front, same colour crosswise',
      bild:
        'Look only at the four top corners, and take as the top colour the colour opposite the one on the underside of your blocks. No corner shows it upwards. On the corner stickers of the top row exactly one side face does not carry it at all, one carries it twice, the other two once each. With the side face without the top colour at the front, the two corner stickers of the top row at the front show two colours that lie opposite each other on the solved cube. Compared crosswise: the front sticker of the front right corner has the same colour as the left sticker of the back left corner.\n\n' +
        'Turn the top layer until the side face without the top colour lies at the front; the one that carries it twice then lies at the back.',
      erklaerung:
        'The sequence twists the back right corner where it is and moves the other three round in a ring; all four twist upright on the way.\n\n' +
        'The two-look approach twists first and places afterwards; here one sequence does both. After the sequence, both blocks are as they were. The alternative beside it is the same movement for the other hand, with the same hold; with it, the back left corner twists where it is.',
    },
    rouxCornersNoneUpBackPairNeighbourOpposite: {
      name: 'No corner up, pair at the back, neighbouring colours at the front, opposite colours crosswise',
      bild:
        'Look only at the four top corners, and take as the top colour the colour opposite the one on the underside of your blocks. No corner shows it upwards. On the corner stickers of the top row exactly one side face does not carry it at all, one carries it twice, the other two once each. With the side face without the top colour at the front, the two corner stickers of the top row at the front show colours of neighbouring sides. Compared crosswise: the front sticker of the front right corner and the left sticker of the back left corner show two colours that lie opposite each other on the solved cube.\n\n' +
        'Turn the top layer until the side face without the top colour lies at the front; the one that carries it twice then lies at the back.',
      erklaerung:
        'The sequence twists the front left corner where it is and moves the other three round in a ring; all four twist upright on the way.\n\n' +
        'The two-look approach twists first and places afterwards; here one sequence does both. After the sequence, both blocks are as they were. The alternative beside it is just as long and works from the same hold.',
    },
    rouxCornersNoneUpBackPairNeighbourSame: {
      name: 'No corner up, pair at the back, neighbouring colours at the front, same colour crosswise',
      bild:
        'Look only at the four top corners, and take as the top colour the colour opposite the one on the underside of your blocks. No corner shows it upwards. On the corner stickers of the top row exactly one side face does not carry it at all, one carries it twice, the other two once each. With the side face without the top colour at the front, the two corner stickers of the top row at the front show colours of neighbouring sides. Compared crosswise: the front sticker of the front right corner has the same colour as the left sticker of the back left corner.\n\n' +
        'Turn the top layer until the side face without the top colour lies at the front; the one that carries it twice then lies at the back.',
      erklaerung:
        'The sequence twists the front right corner where it is and moves the other three round in a ring; all four twist upright on the way. It only uses the front, the top and the right.\n\n' +
        'The two-look approach twists first and places afterwards; here one sequence does both. After the sequence, both blocks are as they were. The alternative beside it likewise only uses the right, the front and the top, is just as long and works from the same hold.',
    },
    rouxCornersNoneUpBackPairSameOpposite: {
      name: 'No corner up, pair at the back, same colour at the front, opposite colours crosswise',
      bild:
        'Look only at the four top corners, and take as the top colour the colour opposite the one on the underside of your blocks. No corner shows it upwards. On the corner stickers of the top row exactly one side face does not carry it at all, one carries it twice, the other two once each. With the side face without the top colour at the front, the two corner stickers of the top row at the front show the same colour. Compared crosswise: the front sticker of the front right corner and the left sticker of the back left corner show two colours that lie opposite each other on the solved cube.\n\n' +
        'Turn the top layer until the side face without the top colour lies at the front; the one that carries it twice then lies at the back.',
      erklaerung:
        'The sequence twists the front left corner where it is and moves the other three round in a ring; all four twist upright on the way. It comes from the full scope of CFOP; whoever knows that learns no new one here.\n\n' +
        'The two-look approach twists first and places afterwards; here one sequence does both. After the sequence, both blocks are as they were. The alternative beside it is the same movement for the left hand, also from the full scope of CFOP, with the same hold; with it, the front right corner twists where it is.',
    },
    rouxCornersNoneUpBackPairSameNeighbour: {
      name: 'No corner up, pair at the back, same colour at the front, neighbouring colours crosswise',
      bild:
        'Look only at the four top corners, and take as the top colour the colour opposite the one on the underside of your blocks. No corner shows it upwards. On the corner stickers of the top row exactly one side face does not carry it at all, one carries it twice, the other two once each. With the side face without the top colour at the front, the two corner stickers of the top row at the front show the same colour. Compared crosswise: the front sticker of the front right corner and the left sticker of the back left corner show colours of neighbouring sides.\n\n' +
        'Turn the top layer until the side face without the top colour lies at the front; the one that carries it twice then lies at the back.',
      erklaerung:
        'The sequence swaps the two right corners with each other and the two left ones with each other; all four twist upright on the way. It comes from the full scope of CFOP; whoever knows that learns no new one here.\n\n' +
        'The two-look approach twists first and places afterwards; here one sequence does both. After the sequence, both blocks are as they were. The alternative beside it is the same movement for the left hand, also from the full scope of CFOP, with the same hold.',
    },
    rouxCornersNoneUpSidePairsOppositeBoth: {
      name: 'No corner up, two pairs at the sides, opposite colours front and back',
      bild:
        'Look only at the four top corners; the edges between them do not count here, however they lie. The top colour is the colour opposite the one on the underside of your blocks. No corner shows it upwards. Two opposite side faces carry it on both corner stickers of their top row, the other two on neither. With the two side faces without the top colour at the front and the back, the two corner stickers of the top row at the front show two colours that lie opposite each other on the solved cube, and at the back as well.\n\n' +
        'Turn the top layer until the two side faces without the top colour lie at the front and the back. Which face lies at the front does not matter here; the sequence works from both holds.',
      erklaerung:
        'Nine moves, only quarter turns at the front and half turns on top. The sequence moves all four corners round in a ring and twists them upright on the way.\n\n' +
        'The alternative beside it is the sequence with which the two looks twist this picture; when this case is present it also puts the corners in order, up to one move of the top layer, and placing afterwards is not needed. It is two moves longer. After either sequence both blocks are as they were, and each works from both holds.',
    },
    rouxCornersNoneUpSidePairsPairBack: {
      name: 'No corner up, two pairs at the sides, same colour at the back',
      bild:
        'Look only at the four top corners, and take as the top colour the colour opposite the one on the underside of your blocks. No corner shows it upwards. Two opposite side faces carry it on both corner stickers of their top row, the other two on neither. On one of the two side faces without the top colour, the two corner stickers of the top row show the same colour, on the other two colours that lie opposite each other on the solved cube.\n\n' +
        'Turn the top layer until the two side faces without the top colour lie at the front and the back. The one with the same colour belongs at the back; if it lies at the front, give the top layer a half turn.',
      erklaerung:
        'The sequence twists the back left corner where it is and moves the other three round in a ring; all four twist upright on the way. It comes from the full scope of CFOP; whoever knows that learns no new one here.\n\n' +
        'The two-look approach twists first and places afterwards; here one sequence does both. After the sequence, both blocks are as they were. The alternative beside it also comes from the full scope of CFOP, is just as long and works from the same hold.',
    },
    rouxCornersNoneUpSidePairsNeighbourBoth: {
      name: 'No corner up, two pairs at the sides, neighbouring colours front and back',
      bild:
        'Look only at the four top corners, and take as the top colour the colour opposite the one on the underside of your blocks. No corner shows it upwards. Two opposite side faces carry it on both corner stickers of their top row, the other two on neither. With the two side faces without the top colour at the front and the back, the two corner stickers of the top row at the front show colours of neighbouring sides, and at the back as well.\n\n' +
        'Turn the top layer until the two side faces without the top colour lie at the front and the back. Of the two holds, the one that counts is the one in which the front sticker of the front right corner shows the same colour as the back sticker of the back right corner; if it does not, give the top layer a half turn.',
      erklaerung:
        'The sequence twists the back left corner where it is and moves the other three round in a ring; all four twist upright on the way.\n\n' +
        'The two-look approach twists first and places afterwards; here one sequence does both. After the sequence, both blocks are as they were. The alternative beside it comes from the full scope of CFOP, is one move longer and works from the same hold.',
    },
    rouxCornersNoneUpSidePairsPairsBoth: {
      name: 'No corner up, two pairs at the sides, same colours front and back',
      bild:
        'Look only at the four top corners, and take as the top colour the colour opposite the one on the underside of your blocks. No corner shows it upwards. Two opposite side faces carry it on both corner stickers of their top row, the other two on neither. With the two side faces without the top colour at the front and the back, the two corner stickers of the top row at the front show the same colour, and at the back as well.\n\n' +
        'Turn the top layer until the two side faces without the top colour lie at the front and the back. Which face lies at the front does not matter here; the sequence works from both holds.',
      erklaerung:
        'The sequence swaps the two front corners with each other and the two back ones with each other; all four twist upright on the way.\n\n' +
        'The two-look approach twists first and places afterwards; here one sequence does both. After the sequence, both blocks are as they were. The alternative beside it is the same movement for the left hand and likewise works from both holds.',
    },
    edgesCycleClockwise: {
      name: 'Three edges travel clockwise',
      bild:
        'Exactly one of the four side faces shows three equal colours in its top row, that is, an unbroken line. Its edge already matches its two corners. With that face at the front, the back edge shows the colour of the right-hand face. If it shows the colour of the left-hand face instead, the other case in which three edges travel is in front of you. The colour of a face is read here at its two top corner stickers and not at the centre, because the top layer does not always line up with the centres.\n\n' +
        'Turn the top layer until the face with the unbroken line is at the front.',
      erklaerung:
        'The sequence moves three edges round clockwise: the back one to the right, the right one past the front one to the left, the left one to the back. The front one already matches its two corners and ends up back in the same spot. All four top corners move during the sequence, and afterwards they are as they were.\n\n' +
        'Because the sequence only rearranges the edges relative to one another, the top layer as a whole may be offset afterwards. If it is, one move of the top layer at the end sets it straight. Two alternatives are given beside it: a sequence for the left hand, the mirror image of the sequence for the opposite direction, and a shorter one of nine moves that uses four faces and twice turns the right and the left face together, each time both the same way in space.',
    },
    edgesCycleCounterClockwise: {
      name: 'Three edges travel anticlockwise',
      bild:
        'Exactly one of the four side faces shows three equal colours in its top row, that is, an unbroken line. Its edge already matches its two corners. With that face at the front, the back edge shows the colour of the left-hand face. If it shows the colour of the right-hand face instead, the other case in which three edges travel is in front of you. The colour of a face is read here at its two top corner stickers and not at the centre, because the top layer does not always line up with the centres.\n\n' +
        'Turn the top layer until the face with the unbroken line is at the front.',
      erklaerung:
        'The sequence moves three edges round anticlockwise: the left one past the front one to the right, the back one to the left, the right one to the back. The front one already matches its two corners and ends up back in the same spot. All four top corners move during the sequence, and afterwards they are as they were.\n\n' +
        'It is the reverse of the sequence for the opposite direction, and both are the same length. Because the sequence only rearranges the edges relative to one another, the top layer as a whole may be offset afterwards. If it is, one move of the top layer at the end sets it straight. Two alternatives are given beside it: a sequence for the left hand, the mirror image of the sequence for the opposite direction, and a shorter one of nine moves that uses four faces and twice turns the right and the left face together, each time both the same way in space.',
    },
    edgesSwapNeighbours: {
      name: 'Two neighbouring edge pairs',
      bild:
        'No side face shows an unbroken line, so no edge is in place yet. Each of them shows the colour of one of its two neighbouring faces.\n\n' +
        'Two side faces opposite each other carry an edge that, looking at its face from outside, belongs on the left. Turn the top layer until one of them is at the front: the front edge then belongs on the left. The colour of a face is read here at its two top corner stickers and not at the centre, because the top layer does not always line up with the centres.',
      erklaerung:
        'The sequence swaps two pairs of neighbouring edges, the front one with the left one and the right one with the back one. All four top corners move during the sequence, and afterwards they are as they were.\n\n' +
        'Because the sequence only rearranges the edges relative to one another, the top layer as a whole may be offset afterwards. If it is, one move of the top layer at the end sets it straight. It takes twelve moves, and shorter is not possible: every sequence up to eleven moves has been computed, and none solves this case. The alternative beside it is a sequence of its own for the left hand.',
    },
    edgesSwapOpposite: {
      name: 'Two opposite edge pairs',
      bild:
        'No side face shows an unbroken line, so no edge is in place yet. Each of them shows the colour of the face opposite. The colour of a face is read here at its two top corner stickers and not at the centre, because the top layer does not always line up with the centres.\n\n' +
        'There is nothing to line up here. The case looks the same from every hold, and the sequence works from every one.',
      erklaerung:
        'The sequence swaps the front edge with the back one and the left one with the right one. All four top corners move during the sequence, and afterwards they are as they were.\n\n' +
        'Because the sequence only rearranges the edges relative to one another, the top layer as a whole may be offset afterwards. If it is, one move of the top layer at the end sets it straight. There is also a sequence of nine moves for this case. It turns the bottom layer, and the top corners lose their place in doing so; that is why it is not the one here. The alternative beside it is a sequence of its own for the left hand.',
    },
    matchedPairEdgesAlong: {
      name: 'A matched corner pair, the edges fit the corners',
      bild:
        'Exactly one of the four side faces shows the same colour at both corners of its top row, the matched corner pair. With that face at the front, the edge in the colour of the matched corner pair lies at the front, the one in the opposite colour on the left.\n\n' +
        'Turn the top layer until that face is at the front.',
      erklaerung:
        'Measured against the top left corner of its face, looking at that face from outside, which at the back means the back right corner, every edge already sits correctly; only the corners are left to place. Eleven moves, and the sequence uses no more than the right, the back and the top face.\n\n' +
        'The sequence moves three of the top corners and three of the top edges. Afterwards each edge, measured as in the paragraph above, sits as correctly as before. The alternative beside it wants the same hold and uses the left face instead of the right one; it therefore suits the left hand better.',
    },
    matchedPairCycleCounterClockwiseRight: {
      name: 'A matched corner pair, edges cycle anticlockwise around the right one',
      bild:
        'Exactly one of the four side faces shows the same colour at both corners of its top row, the matched corner pair. With that face at the front, the edge in the colour of the matched corner pair lies on the left, the one in the opposite colour at the back.\n\n' +
        'Turn the top layer until that face is at the front.',
      erklaerung:
        'Measured against the top left corner of its face, looking at that face from outside, which at the back means the back right corner, the right edge already sits correctly. Each of the other three belongs on the face where the top left corner shows the colour of the edge: the back one on the left, the left one at the front, and the front one at the back, past the right one. Thirteen moves.\n\n' +
        'The sequence moves three of the top corners and three of the top edges, the right one among them; afterwards the same corner as before sits to its left, seen from outside. The alternative beside it wants the same hold and uses the left and the front face instead of the right and the back one. The targets in the paragraph above are measured against the corners, and in every sequence corners change places too. If the corner at the top left of the named face, the one showing the colour of the edge there, changes places, the edge ends up on a face other than the named one. This also holds for the edge that already sits correctly.',
    },
    matchedPairCycleClockwiseRight: {
      name: 'A matched corner pair, edges cycle clockwise around the right one',
      bild:
        'Exactly one of the four side faces shows the same colour at both corners of its top row, the matched corner pair. With that face at the front, the edge in the colour of the matched corner pair lies at the back, the one in the opposite colour at the front.\n\n' +
        'Turn the top layer until that face is at the front.',
      erklaerung:
        'Measured against the top left corner of its face, looking at that face from outside, which at the back means the back right corner, the right edge already sits correctly. Each of the other three belongs on the face where the top left corner shows the colour of the edge: the front one on the left, the left one at the back, and the back one at the front, past the right one. Fourteen moves, which makes it one of the longest in this look.\n\n' +
        'What else the sequence moves is not something this case spells out in detail: at this point corners and edges on top are both still to be placed, and the sequence touches both. The alternative beside it wants the same hold and uses the back face instead of the front one. The targets in the paragraph above are measured against the corners, and in every sequence corners change places too. If the corner at the top left of the named face, the one showing the colour of the edge there, changes places, the edge ends up on a face other than the named one. This also holds for the edge that already sits correctly.',
    },
    matchedPairSwapNeighboursRight: {
      name: 'A matched corner pair, front and right edge swapped',
      bild:
        'As with the mirrored case “A matched corner pair, edges cycle anticlockwise around the right one”, exactly one side face carries a matched corner pair. With that face at the front, the edge in the colour of the matched corner pair lies on the right, the one in the opposite colour at the back.\n\n' +
        'Turn the top layer until that face is at the front.',
      erklaerung:
        'Measured against the top left corner of its face, looking at that face from outside, which at the back means the back right corner, no edge sits correctly. Each belongs on the face where the top left corner shows the colour of the edge: the front one on the right and the right one at the front, the back one on the left and the left one at the back. Thirteen moves.\n\n' +
        'It is the mirrored case of the anticlockwise cycle around the right edge: whoever knows that sequence mirrors it and has this movement. The sequence moves three of the top corners and three of the top edges. The targets in the paragraph above are measured against the corners, and in every sequence corners change places too. If the corner at the top left of the named face, the one showing the colour of the edge there, changes places, the edge ends up on a face other than the named one.',
    },
    matchedPairCycleClockwiseLeft: {
      name: 'A matched corner pair, edges cycle clockwise around the left one',
      bild:
        'Exactly one of the four side faces shows the same colour at both corners of its top row, the matched corner pair. With that face at the front, the edge in the colour of the matched corner pair lies on the right, the one in the opposite colour on the left.\n\n' +
        'Turn the top layer until that face is at the front.',
      erklaerung:
        'Measured against the top left corner of its face, looking at that face from outside, which at the back means the back right corner, the left edge already sits correctly. Each of the other three belongs on the face where the top left corner shows the colour of the edge: the back one on the right, the right one at the front, and the front one at the back, past the left one. The back left corner already matches both its edges: on the left and at the back, corner and edge show the same colour in the top row. Eleven moves, and the sequence uses no more than the right, the back and the top face.\n\n' +
        'The sequence swaps the two back corners, and on the cube all four top edges move one place clockwise, including the left one. Afterwards the corner from the back left sits at the back right, and its two edges sit next to it: the left one at the back, the back one on the right. The front one ends up on the left rather than at the back because the corner it is measured against changes places too: the back right corner sits at the back left afterwards, which seen from outside is the top left corner of the left face. The alternative beside it wants the same hold and uses the left face instead of the right one.',
    },
    matchedPairCycleClockwiseBack: {
      name: 'A matched corner pair, edges cycle clockwise around the back one',
      bild:
        'Exactly one of the four side faces shows the same colour at both corners of its top row, the matched corner pair. With that face at the front, the edge in the colour of the matched corner pair lies on the right, the one in the opposite colour at the front.\n\n' +
        'Turn the top layer until that face is at the front.',
      erklaerung:
        'Measured against the top left corner of its face, looking at that face from outside, which at the back means the back right corner, the back edge already sits correctly. Each of the other three belongs on the face where the top left corner shows the colour of the edge: the right one at the front, the front one on the left, and the left one on the right, past the back one. Fourteen moves.\n\n' +
        'The sequence moves three of the top corners and the other three edges. The alternative beside it wants the same hold and uses the back face instead of the front one; it also moves the back edge, together with its left corner, and the right one ends up in the same spot as before. The targets in the paragraph above are measured against the corners, and in every sequence corners change places too. If the corner at the top left of the named face, the one showing the colour of the edge there, changes places, the edge ends up on a face other than the named one. This also holds for the edge that already sits correctly.',
    },
    matchedPairCycleCounterClockwiseLeft: {
      name: 'A matched corner pair, edges cycle anticlockwise around the left one',
      bild:
        'Exactly one of the four side faces shows the same colour at both corners of its top row, the matched corner pair. With that face at the front, the edge in the colour of the matched corner pair lies at the back, the one in the opposite colour on the left.\n\n' +
        'Turn the top layer until that face is at the front.',
      erklaerung:
        'Measured against the top left corner of its face, looking at that face from outside, which at the back means the back right corner, the left edge already sits correctly. Each of the other three belongs on the face where the top left corner shows the colour of the edge: the front one on the right, the right one at the back, and the back one at the front, past the left one. Fourteen moves.\n\n' +
        'What else the sequence moves is not something this case spells out in detail: at this point corners and edges on top are both still to be placed, and the sequence touches both. The alternative beside it wants the same hold and uses the back face instead of the front one. The targets in the paragraph above are measured against the corners, and in every sequence corners change places too. If the corner at the top left of the named face, the one showing the colour of the edge there, changes places, the edge ends up on a face other than the named one. This also holds for the edge that already sits correctly.',
    },
    matchedPairCycleCounterClockwiseFront: {
      name: 'A matched corner pair, edges cycle anticlockwise around the front one',
      bild:
        'Exactly one of the four side faces shows the same colour at both corners of its top row, the matched corner pair. With that face at the front, the edge in the colour of the matched corner pair lies at the front, the one in the opposite colour at the back.\n\n' +
        'Turn the top layer until that face is at the front.',
      erklaerung:
        'Measured against the top left corner of its face, looking at that face from outside, which at the back means the back right corner, the front edge already sits correctly. Each of the other three belongs on the face where the top left corner shows the colour of the edge: the right one at the back, the back one on the left, and the left one on the right, past the front one. Fourteen moves.\n\n' +
        'The sequence moves three of the top corners, and the four top edges change places as well, including the front one, which already sat correctly; afterwards each sits correctly relative to both its corners. The alternative beside it wants the same hold and uses the back face instead of the front one.',
    },
    matchedPairSwapNeighboursLeft: {
      name: 'A matched corner pair, front and left edge swapped',
      bild:
        'As with the mirrored case “A matched corner pair, edges cycle clockwise around the back one”, exactly one side face carries a matched corner pair. With that face at the front, the edge in the colour of the matched corner pair lies on the left, the one in the opposite colour at the front.\n\n' +
        'Turn the top layer until that face is at the front.',
      erklaerung:
        'Measured against the top left corner of its face, looking at that face from outside, which at the back means the back right corner, no edge sits correctly. Each belongs on the face where the top left corner shows the colour of the edge: the front one on the left and the left one at the front, the back one on the right and the right one at the back. Fourteen moves.\n\n' +
        'It is the mirrored case of the clockwise cycle around the back edge: whoever knows that sequence mirrors it and has this movement. What else the sequence moves is not something this case spells out in detail. The targets in the paragraph above are measured against the corners, and in every sequence corners change places too. If the corner at the top left of the named face, the one showing the colour of the edge there, changes places, the edge ends up on a face other than the named one.',
    },
    matchedPairCycleCounterClockwiseBack: {
      name: 'A matched corner pair, edges cycle anticlockwise around the back one',
      bild:
        'As with the mirrored case “A matched corner pair, edges cycle clockwise around the left one”, exactly one side face carries a matched corner pair. With that face at the front, the edge in the colour of the matched corner pair lies on the left, the one in the opposite colour on the right.\n\n' +
        'Turn the top layer until that face is at the front.',
      erklaerung:
        'Measured against the top left corner of its face, looking at that face from outside, which at the back means the back right corner, the back edge already sits correctly. Each of the other three belongs on the face where the top left corner shows the colour of the edge: the left one at the front, the front one on the right, and the right one on the left, past the back one. The back right corner already matches both its edges: at the back and on the right, corner and edge show the same colour in the top row. Eleven moves, which makes it one of the shortest in this look.\n\n' +
        'It is the mirrored case of the clockwise cycle around the left edge. The sequence swaps the two back corners, and on the cube all four top edges move one place anticlockwise, including the back one. Afterwards the corner from the back right sits at the back left, and its two edges sit next to it: the back one on the left, the right one at the back. The right one ends up at the back rather than on the left because the corner it is measured against changes places too: the back left corner sits at the back right afterwards, which seen from outside is the top left corner of the back face.',
    },
    matchedPairCycleClockwiseFront: {
      name: 'A matched corner pair, edges cycle clockwise around the front one',
      bild:
        'As with the mirrored case “A matched corner pair, the edges fit the corners”, exactly one side face carries a matched corner pair. With that face at the front, the edge in the colour of the matched corner pair lies at the front, the one in the opposite colour on the right.\n\n' +
        'Turn the top layer until that face is at the front.',
      erklaerung:
        'Measured against the top left corner of its face, looking at that face from outside, which at the back means the back right corner, the front edge already sits correctly. Each of the other three belongs on the face where the top left corner shows the colour of the edge: the left one at the back, the back one on the right, and the right one on the left, past the front one. Eleven moves.\n\n' +
        'It is the mirrored case of the one whose edges already fit the corners. The sequence moves three of the top corners and three of the top edges, the front one among them; afterwards the same corner as before sits to its left, seen from outside. The targets in the paragraph above are measured against the corners, and in every sequence corners change places too. If the corner at the top left of the named face, the one showing the colour of the edge there, changes places, the edge ends up on a face other than the named one. This also holds for the edge that already sits correctly.',
    },
    matchedPairSwapOpposite: {
      name: 'A matched corner pair, opposite edges swapped',
      bild:
        'As with the mirrored case “A matched corner pair, edges cycle anticlockwise around the left one”, exactly one side face carries a matched corner pair. With that face at the front, the edge in the colour of the matched corner pair lies at the back, the one in the opposite colour on the right.\n\n' +
        'Turn the top layer until that face is at the front.',
      erklaerung:
        'Measured against the top left corner of its face, looking at that face from outside, which at the back means the back right corner, no edge sits correctly. Each belongs on the face where the top left corner shows the colour of the edge: the front one at the back and the back one at the front, the left one on the right and the right one on the left. Fourteen moves.\n\n' +
        'It is the mirrored case of the anticlockwise cycle around the left edge. The sequence moves three of the top corners and three of the top edges. The targets in the paragraph above are measured against the corners, and in every sequence corners change places too. If the corner at the top left of the named face, the one showing the colour of the edge there, changes places, the edge ends up on a face other than the named one.',
    },
    noMatchedPairCycleCounterClockwise: {
      name: 'No matched corner pair, edges cycle anticlockwise',
      bild:
        'None of the four side faces shows the same colour at both corners of its top row. Compare instead, on each side face, its top edge with the top left corner of the same face, looking at that face from outside, which at the back means the back right corner. On exactly one face the two show the same colour. With that face at the front, the right edge differs from its left corner by one quarter turn, the left one by two. Count from the centre in the colour of the corner to the centre in the colour of the edge, clockwise seen from above.\n\n' +
        'Turn the top layer until that face is at the front.',
      erklaerung:
        'Measured against the top left corner of its face, looking at that face from outside, which at the back means the back right corner, the front edge already sits correctly. Each of the other three belongs on the face where the top left corner shows the colour of the edge: the right one at the back, the back one on the left, and the left one on the right, past the front one. Fourteen moves.\n\n' +
        'What else the sequence moves is not something this case spells out in detail: at this point corners and edges on top are both still to be placed, and the sequence touches both. The alternative beside it wants the same hold and uses one face more. The targets in the paragraph above are measured against the corners, and in every sequence corners change places too. If the corner at the top left of the named face, the one showing the colour of the edge there, changes places, the edge ends up on a face other than the named one. This also holds for the edge that already sits correctly.',
    },
    noMatchedPairCycleClockwise: {
      name: 'No matched corner pair, edges cycle clockwise',
      bild:
        'None of the four side faces shows the same colour at both corners of its top row. Compare instead, on each side face, its top edge with the top left corner of the same face, looking at that face from outside, which at the back means the back right corner. On exactly one face the two show the same colour. With that face at the front, the right edge differs from its left corner by two quarter turns, the left one by three. Count from the centre in the colour of the corner to the centre in the colour of the edge, clockwise seen from above.\n\n' +
        'Turn the top layer until that face is at the front.',
      erklaerung:
        'Measured against the top left corner of its face, looking at that face from outside, which at the back means the back right corner, the front edge already sits correctly. Each of the other three belongs on the face where the top left corner shows the colour of the edge: the left one at the back, the back one on the right, and the right one on the left, past the front one. Thirteen moves.\n\n' +
        'What else the sequence moves is not something this case spells out in detail: at this point corners and edges on top are both still to be placed, and the sequence touches both. The alternative beside it wants the same hold and uses one face more. The targets in the paragraph above are measured against the corners, and in every sequence corners change places too. If the corner at the top left of the named face, the one showing the colour of the edge there, changes places, the edge ends up on a face other than the named one. This also holds for the edge that already sits correctly.',
    },
    noMatchedPairEdgesAlong: {
      name: 'No matched corner pair, the edges fit the corners',
      bild:
        'None of the four side faces shows the same colour at both corners of its top row. Compare instead, on each side face, its top edge with the top left corner of the same face, looking at that face from outside, which at the back means the back right corner. On all four faces the two show the same colour.\n\n' +
        'There is nothing to line up here: the case looks the same from every hold, and the sequence works from every one.',
      erklaerung:
        'Measured against the top left corner of its face, looking at that face from outside, which at the back means the back right corner, every edge already sits correctly; only the corners are left to place. In two of the four turns of the top layer two opposite corners are already in their places, in the other two none. Thirteen moves.\n\n' +
        'The sequence swaps all four top corners, and the four top edges change places as well; afterwards each is back next to the corner it matches and sits correctly relative to it. The alternative beside it wants the same hold and uses the back face instead of the front one.',
    },
    noMatchedPairSwapNeighbours: {
      name: 'No matched corner pair, neighbouring edges swapped',
      bild:
        'None of the four side faces shows the same colour at both corners of its top row. Compare instead, on each side face, its top edge with the top left corner of the same face, looking at that face from outside, which at the back means the back right corner. On no face do the two show the same colour: two edges opposite each other differ in one direction, the other two in the other.\n\n' +
        'Turn the top layer until the front edge shows the same colour as the top left corner of the right face; two holds achieve this, and which of them does not matter.',

      erklaerung:
        'Measured against the top left corner of its face, looking at that face from outside, which at the back means the back right corner, no edge sits correctly. Each belongs on the face where the top left corner shows the colour of the edge: the front one on the right and the right one at the front, the back one on the left and the left one at the back. Fourteen moves.\n\n' +
        'The sequence swaps all four top corners, and the four top edges change places as well. The alternative beside it wants the same hold and uses the back face instead of the front one. The targets in the paragraph above are measured against the corners, and in every sequence corners change places too. If the corner at the top left of the named face, the one showing the colour of the edge there, changes places, the edge ends up on a face other than the named one.',
    },
    noMatchedPairSwapOpposite: {
      name: 'No matched corner pair, opposite edges swapped',
      bild:
        'No side face shows the same colour at both of its top corners, and no top edge shows the colour of the top left corner of its face, looking at that face from outside, which at the back means the back right corner; each differs by two quarter turns.\n\n' +
        'There is nothing to line up here. The case looks the same from every hold, and the sequence works from every one.',
      erklaerung:
        'Measured against the top left corner of its face, looking at that face from outside, which at the back means the back right corner, no edge sits correctly. Each belongs on the face where the top left corner shows the colour of the edge: the front one at the back and the back one at the front, the left one on the right and the right one on the left. Thirteen moves.\n\n' +
        'It is the mirrored case of the one whose edges already fit the corners. The sequence swaps all four top corners, and the four top edges change places as well. The targets in the paragraph above are measured against the corners, and in every sequence corners change places too. If the corner at the top left of the named face, the one showing the colour of the edge there, changes places, the edge ends up on a face other than the named one.',
    },
    crossTwoUpFrontSplit: {
      name: 'Cross, two corners at the front, colours to the sides',
      bild:
        'All four top edges show the colour of the top face upwards; the cross is already complete. Two of the four top corners show it upwards as well, and they lie next to one another; the other two show their top colour on two opposite side faces.\n\n' +
        'Turn the top layer until the two finished corners lie at the front. Neither the front nor the back face then shows the colour of the top face; if the finished corners lie at the back, it is the same picture in the wrong hold.',
      erklaerung:
        'It is the same sequence as in the case “Two corners at the front, colours to the sides” of the guided scope. Anyone who learned it there applies it here unchanged; once the cross is complete, all that is left of the whole orientation is twisting the corners.\n\n' +
        'After the sequence all four top corners point upwards, and the layer is oriented in a single application. Three of the four top edges move during the sequence, and afterwards all four are as they were, so the cross is complete again. The alternative beside it is the same movement for the left hand.',
    },
    crossTwoUpFrontShared: {
      name: 'Cross, two corners at the front, colours to the back',
      bild:
        'All four top edges show the colour of the top face upwards; the cross is already complete. Two of the four top corners show it upwards as well, and they lie next to one another; the other two show their top colour on one and the same side face, whose top row therefore carries the colour twice.\n\n' +
        'Turn the top layer until that one side face lies at the back. The two finished corners then lie at the front, and three of the four side faces show no colour of the top face in their top row.',
      erklaerung:
        'It is the same sequence as in the case “Two corners at the front, colours to the back” of the guided scope. Anyone who learned it there applies it here unchanged; once the cross is complete, all that is left of the whole orientation is twisting the corners.\n\n' +
        'Three of the four top edges move during the sequence, and afterwards all four are as they were, so the cross is complete again. Nine moves, and shorter is not possible. The alternative beside it is the same movement for the left hand.',
    },
    crossTwoUpDiagonal: {
      name: 'Cross, two corners across the diagonal',
      bild:
        'All four top edges show the colour of the top face upwards; the cross is already complete. Two of the four top corners show it upwards as well, and they lie diagonally opposite one another; the other two show their top colour on two neighbouring side faces.\n\n' +
        'Turn the top layer until neither the right nor the front face shows the colour of the top face in its top row. The finished corners then lie at the front right and the back left; a finished corner at the front right is not enough on its own: in half of those holds the sequence fails.',
      erklaerung:
        'It is the same sequence as in the case “Two corners across the diagonal” of the guided scope. Anyone who learned it there applies it here unchanged; once the cross is complete, all that is left of the whole orientation is twisting the corners.\n\n' +
        'Three of the four top edges move during the sequence, and afterwards all four are as they were, so the cross is complete again. For this case the mirrored version for the left hand is not given: it wants the finished corners on the other diagonal. The alternative beside it uses the same hold with other faces.',
    },
    crossOneUpFrontLeft: {
      name: 'Cross, one corner at the front left',
      bild:
        'All four top edges show the colour of the top face upwards; the cross is already complete. Only one of the four top corners shows it upwards as well, and exactly one side face shows no top colour at all in its top row, the other three show one each. With that one side face at the front, the finished corner lies at the front left.\n\n' +
        'Turn the top layer until that one side face lies at the front. The finished corner then lies at the front left. If it lies at the front right, it is the mirrored case “Cross, one corner at the front right” and not this one.',
      erklaerung:
        'It is the same sequence as in the case “One corner at the front left” of the guided scope. Anyone who learned it there applies it here unchanged; once the cross is complete, all that is left of the whole orientation is twisting the corners. Seven moves, and the sequence makes do with the left and the top face.\n\n' +
        'The sequence swaps all four top corners, and three of the top edges change places as well. At the end no edge is flipped, so the cross is complete again, and where the pieces end up is sorted out by the placing afterwards. For this case the mirrored version for the right hand is not given, as it solves the case “Cross, one corner at the front right”.',
    },
    crossOneUpFrontRight: {
      name: 'Cross, one corner at the front right',
      bild:
        'All four top edges show the colour of the top face upwards; the cross is already complete. Only one of the four top corners shows it upwards as well, and exactly one side face shows no top colour at all in its top row, the other three show one each. With that one side face at the front, the finished corner lies at the front right.\n\n' +
        'Turn the top layer until that one side face lies at the front. The finished corner then lies at the front right. If it lies at the front left, it is the mirrored case “Cross, one corner at the front left” and not this one.',
      erklaerung:
        'It is the mirrored case of the one with the finished corner at the front left, and it is the same sequence as in the case “One corner at the front right” of the guided scope. Seven moves, and the sequence makes do with the right and the top face.\n\n' +
        'The sequence swaps all four top corners, and three of the top edges change places as well. At the end no edge is flipped, so the cross is complete again.',
    },
    crossNoneUpBackPair: {
      name: 'Cross, no corner up, the pair at the back',
      bild:
        'All four top edges show the colour of the top face upwards; the cross is already complete. None of the four top corners shows it upwards. Exactly one side face shows no top colour at all in its top row, one shows it twice, the other two once each.\n\n' +
        'Turn the top layer until the side face without a top colour lies at the front. The one with the two top colours then lies at the back.',
      erklaerung:
        'It is the same sequence as in the case “No corner up, the pair at the back” of the guided scope. Anyone who learned it there applies it here unchanged; once the cross is complete, all that is left of the whole orientation is twisting the corners.\n\n' +
        'Nine moves, and it uses only two faces. Where corners and edges on top end up is not something this case promises; the placing afterwards sorts that out. The alternative beside it is the same movement for the left hand.',
    },
    crossNoneUpSidePairs: {
      name: 'Cross, no corner up, two pairs at the sides',
      bild:
        'All four top edges show the colour of the top face upwards; the cross is already complete. None of the four top corners shows it upwards. Two opposite side faces show the top colour twice each in their top row, the other two not at all.\n\n' +
        'Turn the top layer until the two side faces without a top colour lie at the front and at the back. Which of the two lies at the front makes no difference: after a half turn the case looks exactly as it did before.',
      erklaerung:
        'It is the same sequence as in the case “No corner up, two pairs at the sides” of the guided scope. Eleven moves, which makes it the longest of these seven; like three others it uses just two faces.\n\n' +
        'Afterwards each of the four top corners is in the same spot as before; the sequence has only twisted them. Three of the top edges, on the other hand, have changed places, yet none is flipped, and the cross is complete again. The alternative beside it is the same movement for the left hand.',
    },
    lineAllUp: {
      name: 'Line, all four corners up',
      bild:
        'Exactly two of the four top edges show the colour of the top face upwards, and they lie opposite one another; lesson 5 calls this picture the line. All four top corners, by contrast, already show the colour upwards. Two opposite side faces carry exactly one sticker in the colour of the top face in their top row, namely at their edge; the other two carry none there.\n\n' +
        'Turn the top layer until the two edges whose top colour does not point up yet lie at the front and at the back. The line then lies across in front of you, from left to right. Which of the two lies at the front does not matter: after a half turn the case looks the same, and the sequence works from either hold.',
      erklaerung:
        'Twelve moves over the front, the right and the top face. It is one of the three cases in which the edges alone are to be flipped, and the sequence from lesson 5 is out of the question for it: that one would twist two of the four corners, which already point up here.\n\n' +
        'All four top corners show the top colour upwards before the sequence and again after it, but three of them end up in a different place; the four top edges change places as well. Allowing any face, there is a ten-move version, but it needs four faces instead of three. The alternative beside it uses the same hold with the left hand.',
    },
    lineTwoUpFrontSplitCrosswise: {
      name: 'Line across, two corners at the front, colours to the sides',
      bild:
        'Exactly two of the four top edges show the colour of the top face upwards, and they lie opposite one another; lesson 5 calls this picture the line. Two of the four top corners already show the colour upwards, and they lie next to one another; the other two show their top colour on two opposite side faces. With the two finished corners at the front, the line lies across in front of you, from left to right.\n\n' +
        'Turn the top layer until the two finished corners lie at the front. The line then lies across in front of you, from left to right, and each of the four side faces carries exactly one sticker in the colour of the top face in its top row. If the finished corners lie at the back, it is the same picture in the wrong hold.',
      erklaerung:
        'Eleven moves over the front, the right and the top face. That is one move more than the shortest there is for this case, and in return the hand stays with three faces instead of four. The case “Line lengthwise, two corners at the front, colours to the sides” shows the same corner picture with the line lying lengthwise and wants a different sequence; the direction of the line is not incidental here, but the mark that tells them apart.\n\n' +
        'In one go, the sequence flips the two edges and twists the two corners that are not yet oriented; the four top edges change places in doing so. The alternative beside it is the same movement for the left hand.',
    },
    lineTwoUpFrontShared: {
      name: 'Line across, two corners at the front, colours to the back',
      bild:
        'Exactly two of the four top edges show the colour of the top face upwards, and they lie opposite one another; lesson 5 calls this picture the line. Two of the four top corners already show the colour upwards, and they lie next to one another; the other two show their top colour on one and the same side face, and since the edge of that face shows it sideways too, its top row carries the colour three times.\n\n' +
        'Turn the top layer until that one side face lies at the back. The two finished corners then lie at the front, and the line lies across in front of you, from left to right.',
      erklaerung:
        'Eight moves over the back, the right and the top face. Only nine of the fifty-seven sequences in this look are shorter, and it works at the back rather than at the front: the side face whose top row carries the colour three times is where the sequence takes hold.\n\n' +
        'The sequence displaces all four top corners and three of the top edges. The alternative beside it is the same movement for the left hand.',
    },
    lineTwoUpDiagonalFrontRight: {
      name: 'Line across, two corners on the diagonal through the front right',
      bild:
        'Exactly two of the four top edges show the colour of the top face upwards, and they lie opposite one another; lesson 5 calls this picture the line. Two of the four top corners already show the colour upwards, and they lie diagonally opposite one another; the other two show their top colour on two adjacent side faces. Exactly one side face carries no sticker in the colour of the top face in its top row; with it on the right, the finished corners lie at the front right and the back left.\n\n' +
        'Turn the top layer until the line lies across in front of you, from left to right, and the top row on the right carries not a single sticker in the colour of the top face. The finished corners then lie at the front right and the back left; a finished corner at the front right is not enough on its own: in half of those holds the sequence fails. If a finished corner lies at the front left, it is the mirrored case “Line across, two corners on the diagonal through the front left” and not this one.',
      erklaerung:
        'Nine moves over the front, the right and the top face. The right hand does the turning; the mirrored case “Line across, two corners on the diagonal through the front left” is solved by the mirrored sequence.\n\n' +
        'About the edges and the corners this case promises nothing beyond orienting the layer; where they end up is sorted out by the placing afterwards. The alternative beside it uses the same hold with the left hand, held in place by two moves of the right.',
    },
    lineOneUpFrontLeftLengthwise: {
      name: 'Line lengthwise, one corner at the front left',
      bild:
        'Exactly two of the four top edges show the colour of the top face upwards, and they lie opposite one another; lesson 5 calls this picture the line. Only one of the four top corners shows the colour upwards as well, and exactly one side face shows no top colour at all in its top row. With that one side face at the front, the finished corner lies at the front left.\n\n' +
        'Turn the top layer until that one side face lies at the front. The finished corner then lies at the front left, and the line lies lengthwise in front of you, from front to back. If the finished corner lies at the front right, it is the mirrored case and not this one.',
      erklaerung:
        'Ten moves over the front, the right and the top face, and it is at the same time the shortest sequence there is for this case at all.\n\n' +
        'About the edges and the corners this case promises nothing beyond orienting the layer; where they end up is sorted out by the placing afterwards. The alternative beside it uses the same hold with the left hand.',
    },
    lineTwoUpFrontSplitLengthwise: {
      name: 'Line lengthwise, two corners at the front, colours to the sides',
      bild:
        'Exactly two of the four top edges show the colour of the top face upwards, and they lie opposite one another; lesson 5 calls this picture the line. Two of the four top corners already show the colour upwards, and they lie next to one another; the other two show their top colour on two opposite side faces. With the two finished corners at the front, the line lies lengthwise in front of you, from front to back.\n\n' +
        'Turn the top layer until the two finished corners lie at the front. The line then lies lengthwise in front of you, from front to back. On the right and on the left the top row carries two stickers each in the colour of the top face, at the front and at the back not a single one. If the finished corners lie at the back, it is the same picture in the wrong hold.',
      erklaerung:
        'Eight moves over the front, the right and the top face. It is the same corner picture as in “Line across, two corners at the front, colours to the sides”, and still a different sequence: the line lies lengthwise here, and what the sequence has to flip therefore lies on other faces.\n\n' +
        'After the sequence, three of the top edges have changed places. The alternative beside it is the same movement for the left hand.',
    },
    lineTwoUpRightShared: {
      name: 'Line across, two corners on the right, colours to the left',
      bild:
        'Exactly two of the four top edges show the colour of the top face upwards, and they lie opposite one another; lesson 5 calls this picture the line. Two of the four top corners already show the colour upwards, and they lie next to one another; the other two show their top colour on one and the same side face, whose top row therefore carries the colour twice.\n\n' +
        'Turn the top layer until that one side face lies on the left. The two finished corners then lie next to one another on the right, and the line lies across in front of you, from left to right.',
      erklaerung:
        'Six moves over the front, the right and the top face, and thereby, level with two cases of the angle, the shortest sequence of the whole full scope. Among the cases of this group with two finished corners next to each other it is the only one where these do not lie at the front; the guided scope has the same corner case with the corners at the front, and here the line does not allow it.\n\n' +
        'The sequence displaces all four top corners and three of the top edges. The alternative beside it is a second sequence of the same hold, over the back face instead of the front; it too is for the right hand, for a left-handed sequence would want the mirrored hold with the finished corners on the left.',
    },
    lineOneUpFrontRightCrosswise: {
      name: 'Line across, one corner at the front right',
      bild:
        'Exactly two of the four top edges show the colour of the top face upwards, and they lie opposite one another; lesson 5 calls this picture the line. Only one of the four top corners shows the colour upwards as well, and exactly one side face shows the top colour twice in its top row, the other three once each. With the side face with the two top colours at the back, the finished corner lies at the front right.\n\n' +
        'Turn the top layer until the side face with the two top colours lies at the back. The finished corner then lies at the front right, and the line lies across in front of you, from left to right. If the finished corner lies at the front left, it is the mirrored case “Line across, one corner at the front left” and not this one.',
      erklaerung:
        'Eleven moves over the front, the right and the top face. That is one move more than the shortest there is for this case, and in return the hand stays with three faces instead of four.\n\n' +
        'About the edges and the corners this case promises nothing beyond orienting the layer; where they end up is sorted out by the placing afterwards. The alternative beside it is one of those shortest sequences: ten moves from the same hold over the left, the back, the right and the top face.',
    },
    lineOneUpFrontLeftCrosswise: {
      name: 'Line across, one corner at the front left',
      bild:
        'Exactly two of the four top edges show the colour of the top face upwards, and they lie opposite one another; lesson 5 calls this picture the line. Only one of the four top corners shows the colour upwards as well, and exactly one side face shows the top colour twice in its top row, the other three once each. With the side face with the two top colours at the back, the finished corner lies at the front left.\n\n' +
        'Turn the top layer until the side face with the two top colours lies at the back. The finished corner then lies at the front left, and the line lies across in front of you, from left to right. If the finished corner lies at the front right, it is the mirrored case “Line across, one corner at the front right” and not this one.',
      erklaerung:
        'It is the mirrored case of “Line across, one corner at the front right”, and the sequence is its mirror image: anyone who learned it there performs the same movement here with the left hand. Eleven moves over the front, the left and the top face.\n\n' +
        'The alternative beside it is likewise the mirror image of the alternative from there.',
    },
    lineTwoUpDiagonalFrontLeft: {
      name: 'Line across, two corners on the diagonal through the front left',
      bild:
        'Exactly two of the four top edges show the colour of the top face upwards, and they lie opposite one another; lesson 5 calls this picture the line. Two of the four top corners already show the colour upwards, and they lie diagonally opposite one another; the other two show their top colour on two adjacent side faces. Exactly one side face carries no sticker in the colour of the top face in its top row; with it on the left, the finished corners lie at the front left and the back right.\n\n' +
        'Turn the top layer until the line lies across in front of you, from left to right, and the top row on the left carries not a single sticker in the colour of the top face. The finished corners then lie at the front left and the back right; a finished corner at the front left is not enough on its own: in half of those holds the sequence fails. If a finished corner lies at the front right, it is the mirrored case “Line across, two corners on the diagonal through the front right” and not this one.',
      erklaerung:
        'It is the mirrored case of “Line across, two corners on the diagonal through the front right”, and the sequence is its mirror image: whoever learned it there performs the same movement here with the left hand. Nine moves over the left, the front and the top face.\n\n' +
        'The alternative beside it is likewise the mirror image of the alternative from there.',
    },
    lineNoneUpBackPairLengthwise: {
      name: 'Line lengthwise, no corner up, the pair at the back',
      bild:
        'Exactly two of the four top edges show the colour of the top face upwards, and they lie opposite one another; lesson 5 calls this picture the line. None of the four top corners shows the colour upwards, and exactly one side face shows no top colour at all in its top row.\n\n' +
        'Turn the top layer until that one side face lies at the front. The line then lies lengthwise in front of you, from front to back. The pair in the name means the two corners at the back, which both show their top colour to the back.',
      erklaerung:
        'Ten moves over the right, the back and the top face. It works at the back rather than at the front, for that is where the two corners lie whose top colour points at the same side face.\n\n' +
        'Afterwards each of the four top corners is in the same spot as before; the sequence has only twisted them. Three of the top edges, on the other hand, have changed places. The alternative beside it is the same movement for the left hand.',
    },
    lineNoneUpSidePairsCrosswise: {
      name: 'Line across, no corner up, two pairs at the sides',
      bild:
        'Exactly two of the four top edges show the colour of the top face upwards, and they lie opposite one another; lesson 5 calls this picture the line. None of the four top corners shows the colour upwards. Two opposite side faces show the top colour twice each in their top row, the other two once each.\n\n' +
        'Turn the top layer until the two side faces with one top colour each lie at the front and at the back. The line then lies across in front of you, from left to right. Which of the two lies at the front makes no difference: after a half turn the case looks exactly as it did before. The two pairs in the name mean the corners on the right and the corners on the left: on the right both show their top colour to the right, on the left both to the left.',
      erklaerung:
        'Twelve moves over the front, the right and the top face, which makes it, level with “Line, all four corners up”, the longest sequence of this edge picture.\n\n' +
        'The sequence flips up the two edges outside the line and twists the four corners upright; the line becomes the cross, and three of the top edges change places. Where the four top corners end up is sorted out by the placing afterwards. The alternative beside it is the same movement for the left hand.',
    },
    lineNoneUpBackPairCrosswise: {
      name: 'Line across, no corner up, the pair at the back',
      bild:
        'Exactly two of the four top edges show the colour of the top face upwards, and they lie opposite one another; lesson 5 calls this picture the line. None of the four top corners shows the colour upwards, and exactly one side face shows the top colour three times in its top row.\n\n' +
        'Turn the top layer until that one side face lies at the back. The line then lies across in front of you, from left to right. The pair in the name means the two corners at the back: both show their top colour to the back, and so does the edge between them.',
      erklaerung:
        'Ten moves over the front, the right and the top face, and it begins with the same four moves as the sequence of “Line across, two corners on the right, colours to the left”, one of the three shortest of the whole full scope.\n\n' +
        'The sequence swaps all four top corners. Where the top edges end up is not something this case promises; the placing afterwards sorts that out. The alternative beside it is the same movement for the left hand.',
    },
    lineOneUpFrontRightLengthwise: {
      name: 'Line lengthwise, one corner at the front right',
      bild:
        'Exactly two of the four top edges show the colour of the top face upwards, and they lie opposite one another; lesson 5 calls this picture the line. Only one of the four top corners shows the colour upwards as well, and exactly one side face shows no top colour at all in its top row. With that one side face at the front, the finished corner lies at the front right.\n\n' +
        'Turn the top layer until that one side face lies at the front. The finished corner then lies at the front right, and the line lies lengthwise in front of you, from front to back. If the finished corner lies at the front left, it is the mirrored case and not this one.',
      erklaerung:
        'It is the mirrored case of “Line lengthwise, one corner at the front left”, and the sequence is its mirror image: anyone who learned it there performs the same movement here with the left hand. Ten moves over the front, the left and the top face.\n\n' +
        'The alternative beside it is likewise the mirror image of the alternative from there.',
    },
    lineNoneUpSidePairsLengthwise: {
      name: 'Line lengthwise, no corner up, two pairs at the sides',
      bild:
        'Exactly two of the four top edges show the colour of the top face upwards, and they lie opposite one another; lesson 5 calls this picture the line. None of the four top corners shows the colour upwards. Two opposite side faces show the top colour three times each in their top row, the other two not at all.\n\n' +
        'Turn the top layer until the two side faces without a top colour lie at the front and at the back. The line then lies lengthwise in front of you, from front to back. Which of the two lies at the front makes no difference: after a half turn the case looks exactly as it did before. The two pairs in the name mean the corners on the right and the corners on the left: on the right both show their top colour to the right, on the left both to the left, and on both sides the edge between them does so too.',
      erklaerung:
        'Eleven moves over the front, the right and the top face.\n\n' +
        'The sequence flips up the two edges outside the line and twists the four corners upright; the line becomes the cross, and three of the top edges change places. Where the four top corners end up is sorted out by the placing afterwards. The alternative beside it is the same movement for the left hand.',
    },
    dotAllUp: {
      name: 'Dot, all four corners up',
      bild:
        'None of the four top edges shows the colour of the top face upwards; of the cross, only the centre shows on top, and lesson 5 calls this picture the dot. All four top corners, by contrast, already show the colour upwards. Each of the four side faces carries the colour of the top face exactly once in its top row, namely at its edge.\n\n' +
        'There is nothing to line up here. The case looks the same from every hold, and the sequence works from every one.',
      erklaerung:
        'It is the only one of these eight cases in which the edges alone have to be flipped. The sequence for the dot from the guided scope does not get there in one look here: it flips the edges and twists the corners in doing so, and here the corners already point up.\n\n' +
        'Thirteen moves, and it gets by with three faces. Twelve-move sequences exist too, but the program includes none: those with the fewest faces use four and twice turn two opposite faces together, each time against each other in space. The thirteen-move sequence displaces all four top corners, and the four top edges change places as well; where the pieces end up is sorted out by the placing afterwards. The alternative beside it is the same movement for the left hand.',
    },
    dotTwoUpFrontSplit: {
      name: 'Dot, two corners at the front, colours to the sides',
      bild:
        'None of the four top edges shows the colour of the top face upwards; of the cross, only the centre shows on top, and lesson 5 calls this picture the dot. Two of the four top corners already show the colour upwards, and they lie next to each other; the other two show their top colour on two opposite side faces.\n\n' +
        'Turn the top layer until the two finished corners lie at the front. The top row then carries the colour of the top face twice on the right and on the left, and only once at the front and at the back, namely at the edge. If the finished corners lie at the back, it is the same picture in the wrong hold.',
      erklaerung:
        'Eleven moves over the right, the back and the top face. It flips the four edges and twists the two rear corners in a single pass; a second one need not be learned for this case.\n\n' +
        'After the sequence, three of the top edges have changed places; where the pieces end up is sorted out by the placing afterwards. The alternative beside it is the same movement for the left hand.',
    },
    dotTwoUpFrontShared: {
      name: 'Dot, two corners at the front, colours to the back',
      bild:
        'None of the four top edges shows the colour of the top face upwards; of the cross, only the centre shows on top, and lesson 5 calls this picture the dot. Two of the four top corners already show the colour upwards, and they lie next to each other; the other two show their top colour on one and the same side face.\n\n' +
        'Turn the top layer until that one side face lies at the back. Its top row then carries the colour of the top face three times, the other three once each.',
      erklaerung:
        'Twelve moves over the front, the right and the top face, one more than most of the eight dot cases take. Eleven-move sequences exist from the same hold as well, but they use at least four faces instead of three; from three faces without the bottom one, twelve is the shortest.\n\n' +
        'What the sequence does to the corners and edges on top is not promised by this case; the placing afterwards sorts it out. The alternative beside it is the same movement for the left hand.',
    },
    dotTwoUpDiagonal: {
      name: 'Dot, two corners across the diagonal',
      bild:
        'None of the four top edges shows the colour of the top face upwards; of the cross, only the centre shows on top, and lesson 5 calls this picture the dot. Two of the four top corners already show the colour upwards, and they lie diagonally opposite each other; the other two show their top colour on two adjacent side faces.\n\n' +
        'Turn the top layer until the top row carries the colour of the top face twice at the back and on the left, and only once at the front and on the right. The finished corners then lie at the front right and the back left; a finished corner at the front right is not enough on its own: in half of those holds the sequence fails.',
      erklaerung:
        'Eleven moves over the right, the back and the top face. The mirrored version is not given here as the alternative: it wants the finished corners on the other diagonal.\n\n' +
        'After the sequence, three of the top edges have changed places; where the pieces end up is sorted out by the placing afterwards. The alternative beside it uses the same hold with the left and the front face.',
    },
    dotOneUpFrontLeft: {
      name: 'Dot, one corner at the front left',
      bild:
        'None of the four top edges shows the colour of the top face upwards; of the cross, only the centre shows on top, and lesson 5 calls this picture the dot. Only one of the four top corners already shows the colour upwards, and exactly one side face carries the colour of the top face in its top row only at its edge; the other three carry it at a corner as well. With that one side face at the front, the finished corner lies at the front left.\n\n' +
        'Turn the top layer until that one side face lies at the front. The finished corner then lies at the front left. If it lies at the front right, it is the mirrored case “Dot, one corner at the front right” and not this one.',
      erklaerung:
        'Eleven moves over the left, the back and the top face. The left hand does the turning here; the mirrored case “Dot, one corner at the front right” is solved by the mirrored sequence.\n\n' +
        "The sequence displaces all four top corners, and the four top edges change places as well. The alternative beside it uses the same hold with the right hand; it is not the mirror image of this sequence, as that one solves the mirrored case. The alternative differs from the sequence of the mirrored case in a single move, the sixth: B' instead of B.",
    },
    dotOneUpFrontRight: {
      name: 'Dot, one corner at the front right',
      bild:
        'None of the four top edges shows the colour of the top face upwards; of the cross, only the centre shows on top, and lesson 5 calls this picture the dot. Only one of the four top corners already shows the colour upwards, and exactly one side face carries the colour of the top face in its top row only at its edge; the other three carry it at a corner as well. With that one side face at the front, the finished corner lies at the front right.\n\n' +
        'Turn the top layer until that one side face lies at the front. The finished corner then lies at the front right. If it lies at the front left, it is the mirrored case “Dot, one corner at the front left” and not this one.',
      erklaerung:
        'It is the mirrored case of the one with the finished corner at the front left, and the sequence is its mirror image: whoever learned it there performs the same movement here with the right hand. Eleven moves over the right, the back and the top face.\n\n' +
        'The sequence displaces all four top corners, and the four top edges change places as well. The alternative beside it is likewise the mirror image of the alternative from there.',
    },
    dotNoneUpBackPair: {
      name: 'Dot, no corner up, the pair at the back',
      bild:
        'None of the four top edges shows the colour of the top face upwards; of the cross, only the centre shows on top, and lesson 5 calls this picture the dot. None of the four top corners shows the colour upwards either. Exactly one side face carries the colour of the top face in its top row only at its edge, one at both corners as well, the other two at one corner as well.\n\n' +
        'Turn the top layer until the side face that also carries the colour at both corners lies at the back. At the front then lies the one that carries it at its edge alone. The pair in the name means the two corners at the back: both show their top colour to the back, and so does the edge between them.',
      erklaerung:
        'Eleven moves over the right, the back and the top face; no hold allows a shorter one.\n\n' +
        'After the sequence, the four top edges have changed places; where corners and edges end up is sorted out by the placing afterwards. The alternative beside it is the same movement for the left hand.',
    },
    dotNoneUpSidePairs: {
      name: 'Dot, no corner up, two pairs at the sides',
      bild:
        'None of the four top edges shows the colour of the top face upwards; of the cross, only the centre shows on top, and lesson 5 calls this picture the dot. None of the four top corners shows the colour upwards either. Two opposite side faces carry the colour of the top face three times in their top row, the other two only once, namely at their edge.\n\n' +
        'Turn the top layer until the two side faces that carry the colour of the top face only at their edge lie at the front and at the back. The two that carry it three times then lie on the left and on the right. Which of the two lies at the front makes no difference: after a half turn the case looks exactly as it did before. The two pairs in the name mean the corners on the right and the corners on the left: on the right both show their top colour to the right, on the left both to the left, and on both sides the edge between them does so too.',
      erklaerung:
        'Eleven moves over the right, the front and the top face. Because the case looks the same after a half turn, it comes up half as often as six of the other seven; the case with all four corners up looks the same after any turn and comes up only a quarter as often.\n\n' +
        'After the sequence, the four top edges have changed places; where the pieces end up is sorted out by the placing afterwards. The alternative beside it uses the same hold with the back face instead of the front one.',
    },
    angleAllUp: {
      name: 'Angle, all four corners up',
      bild:
        'Exactly two of the four top edges show the colour of the top face upwards, and they lie next to one another; lesson 5 calls this picture the angle. All four top corners already show the colour upwards, and therefore no side face carries even a single sticker in the top colour at its corners.\n\n' +
        'Turn the top layer until the two edges whose top colour does not point up yet lie at the front and on the right. Exactly those two side faces then carry a single sticker in the colour of the top face in their top row, the left and the back none.',
      erklaerung:
        'Nine moves over the back, the right and the front face. It is the third and last case in which only the edges have to be flipped, and like the other two it needs a sequence of its own: the edge flipping sequence from lesson 5 would twist the corners here that already point up.\n\n' +
        'After the sequence for this case, three of the top edges have changed places. The alternative beside it is for the left hand and needs two more moves.',
    },
    angleTwoUpBackSplitRight: {
      name: 'Angle at the back left, two corners at the back, colours to the sides',
      bild:
        'Exactly two of the four top edges show the colour of the top face upwards, and they lie next to one another; lesson 5 calls this picture the angle. Two of the four top corners already show the colour upwards, and they lie next to one another; the other two show their top colour away from each other, each on the side face it does not share with the other. The corner between the two edges whose top colour does not point up yet is one of the two twisted ones. With those two edges at the front and on the right, the two finished corners lie at the back.\n\n' +
        'Turn the top layer until the two edges whose top colour does not point up yet lie at the front and on the right. The two finished corners then lie at the back, the right carries two stickers in the colour of the top face in its top row and the back not a single one. If a finished corner then lies at the front left, it is the mirrored case “Angle at the back right, two corners at the back, colours to the sides” and not this one.',
      erklaerung:
        'Nine moves over the back, the right and the top face, and it is at the same time the shortest sequence that exists for this case at all.\n\n' +
        'About the edges and the corners this case promises nothing beyond orienting the layer; where they end up is sorted out by the placing afterwards. The alternative beside it uses the same hold with the left hand.',
    },
    angleTwoUpRightSharedLeft: {
      name: 'Angle at the back right, two corners on the right, colours to the left',
      bild:
        'Exactly two of the four top edges show the colour of the top face upwards, and they lie next to one another; lesson 5 calls this picture the angle. Two of the four top corners already show the colour upwards, and they lie next to one another; the other two show their top colour on the same side face, and since the edge of that face shows it sideways too, its top row carries the colour three times. The corner between the two edges whose top colour does not point up yet is one of the two twisted ones. With the side face with the three stickers on the left, those two edges lie at the front and on the left.\n\n' +
        'Turn the top layer until that one side face lies on the left. The two finished corners then lie next to one another on the right, and the two edges whose top colour does not point up yet lie at the front and on the left.',
      erklaerung:
        'Six moves over the front, the left and the top face, and thus, level with the mirrored case, the shortest sequence of this edge picture. It is the mirror image of the sequence of “The angle” in the guided scope, and it achieves more here than it does there: it twists the corners at the same time.\n\n' +
        'The sequence displaces all four top corners, and three of the top edges change places as well. The alternative beside it uses the same hold with the right hand and takes two more moves for it.',
    },
    angleTwoUpDiagonalFrontLeftLeft: {
      name: 'Angle at the back right, two corners on the diagonal through the front left',
      bild:
        'Exactly two of the four top edges show the colour of the top face upwards, and they lie next to one another; lesson 5 calls this picture the angle. Two of the four top corners already show the colour upwards, and they lie diagonally opposite one another; the other two show their top colour on two neighbouring side faces. Each of the four side faces carries exactly one sticker in the colour of the top face on top, and the corner between the two edges whose top colour does not point up yet is one of the two finished ones.\n\n' +
        'Turn the top layer until the two edges whose top colour does not point up yet lie at the front and on the left. One of the two finished corners then lies at the front left, the other at the back right.',
      erklaerung:
        'Nine moves over the back, the right and the top face, and it is at the same time the shortest sequence that exists for this case at all. It works at the back right, on the side of the angle, for that is where the second finished corner lies.\n\n' +
        'The sequence displaces all four top corners, and three of the top edges change places as well. The alternative beside it uses the same hold with the left hand and takes one more move for it.',
    },
    angleOneUpBackLeftRight: {
      name: 'Angle at the back left, one corner at the back left',
      bild:
        'Exactly two of the four top edges show the colour of the top face upwards, and they lie next to one another; lesson 5 calls this picture the angle. Only one of the four top corners shows the colour upwards as well. Of the four side faces one shows no sticker in the colour of the top face at all in its top row, the one beside it exactly one, and the two remaining ones two each. The finished corner lies between those first two. With the side face with the single sticker at the back, the empty side face lies on the left.\n\n' +
        'Turn the top layer until the side face with the single sticker lies at the back. The empty side face then lies on the left, the finished corner at the back left, and the two edges whose top colour does not point up yet lie at the front and on the right. If the empty side face lies on the right, it is the mirrored case “Angle at the back right, one corner at the back right” and not this one.',
      erklaerung:
        'Seven moves over the back, the front and the right face, and it is at the same time the shortest sequence that exists for this case at all.\n\n' +
        'The sequence displaces all four top corners. The alternative beside it uses the same hold with the left hand and takes one more move for it.',
    },
    angleTwoUpBackSplitLeft: {
      name: 'Angle at the back right, two corners at the back, colours to the sides',
      bild:
        'Exactly two of the four top edges show the colour of the top face upwards, and they lie next to one another; lesson 5 calls this picture the angle. Two of the four top corners already show the colour upwards, and they lie next to one another; the other two show their top colour away from each other, each on the side face it does not share with the other. The corner between the two edges whose top colour does not point up yet is one of the two twisted ones. With those two edges at the front and on the left, the two finished corners lie at the back.\n\n' +
        'Turn the top layer until the two edges whose top colour does not point up yet lie at the front and on the left. The two finished corners then lie at the back, the left carries two stickers in the colour of the top face in its top row and the back not a single one. If a finished corner then lies at the front right, it is the mirrored case “Angle at the back left, two corners at the back, colours to the sides” and not this one.',
      erklaerung:
        'It is the mirrored case of “Angle at the back left, two corners at the back, colours to the sides”, and the sequence is its mirror image: anyone who learned it there performs the same movement here with the left hand. Nine moves over the back, the left and the top face.\n\n' +
        'The alternative beside it is likewise the mirror image of the alternative from there.',
    },
    angleTwoUpDiagonalFrontRightRight: {
      name: 'Angle at the back left, two corners on the diagonal through the front right',
      bild:
        'Exactly two of the four top edges show the colour of the top face upwards, and they lie next to one another; lesson 5 calls this picture the angle. Two of the four top corners already show the colour upwards, and they lie diagonally opposite one another; the other two show their top colour on two neighbouring side faces. The corner between the two edges whose top colour does not point up yet is one of the two finished ones, and two neighbouring side faces carry two stickers each in the colour of the top face in their top row, the other two not a single one.\n\n' +
        'Turn the top layer until the two edges whose top colour does not point up yet lie at the front and on the right. At the front and on the right the top row then carries two stickers each in the colour of the top face, on the left and at the back not a single one.',
      erklaerung:
        'Eight moves over the front, the right and the top face.\n\n' +
        'After the sequence, three of the top edges have changed places. The alternative beside it uses the same hold with the left hand and takes one more move for it.',
    },
    angleTwoUpLeftSharedRight: {
      name: 'Angle at the back left, two corners on the left, colours to the right',
      bild:
        'Exactly two of the four top edges show the colour of the top face upwards, and they lie next to one another; lesson 5 calls this picture the angle. Two of the four top corners already show the colour upwards, and they lie next to one another; the other two show their top colour on the same side face, and since the edge of that face shows it sideways too, its top row carries the colour three times. The corner between the two edges whose top colour does not point up yet is one of the two twisted ones. With the side face with the three stickers on the right, those two edges lie at the front and on the right.\n\n' +
        'Turn the top layer until that one side face lies on the right. The two finished corners then lie next to one another on the left, and the two edges whose top colour does not point up yet lie at the front and on the right.',
      erklaerung:
        'It is the mirrored case of “Angle at the back right, two corners on the right, colours to the left”, and the sequence is its mirror image. It is at the same time exactly the sequence of “The angle” in the guided scope: anyone who knows it from there can apply it here unchanged and twists the corners at the same time. Six moves over the front, the right and the top face.\n\n' +
        'The sequence displaces all four top corners, and three of the top edges change places as well. The alternative beside it is the mirror image of the alternative of the mirrored case.',
    },
    angleOneUpBackRightLeft: {
      name: 'Angle at the back right, one corner at the back right',
      bild:
        'Exactly two of the four top edges show the colour of the top face upwards, and they lie next to one another; lesson 5 calls this picture the angle. Only one of the four top corners shows the colour upwards as well. Of the four side faces one shows no sticker in the colour of the top face at all in its top row, the one beside it exactly one, and the two remaining ones two each. The finished corner lies between those first two. With the side face with the single sticker at the back, the empty side face lies on the right.\n\n' +
        'Turn the top layer until the side face with the single sticker lies at the back. The empty side face then lies on the right, the finished corner at the back right, and the two edges whose top colour does not point up yet lie at the front and on the left. If the empty side face lies on the left, it is the mirrored case “Angle at the back left, one corner at the back left” and not this one.',
      erklaerung:
        'It is the mirrored case of “Angle at the back left, one corner at the back left”, and the sequence is its mirror image: whoever learned it there carries out the same movement here with the left hand. Seven moves over the back, the front and the left face.\n\n' +
        'Here too the sequence displaces all four top corners. The alternative beside it is likewise the mirror image of the alternative from there.',
    },
    angleTwoUpFrontSharedLeft: {
      name: 'Angle at the back right, two corners at the front, colours to the back',
      bild:
        'Exactly two of the four top edges show the colour of the top face upwards, and they lie next to one another; lesson 5 calls this picture the angle. Two of the four top corners already show the colour upwards, and they lie next to one another; the other two show their top colour on the same side face. The corner between the two edges whose top colour does not point up yet is one of the two finished ones. With those two edges at the front and on the left, the two finished corners lie at the front.\n\n' +
        'Turn the top layer until the two edges whose top colour does not point up yet lie at the front and on the left. The two finished corners then lie at the front, and the back carries two stickers in the colour of the top face in its top row, the right not a single one. If a finished corner then lies at the back left, it is the mirrored case “Angle at the back left, two corners at the front, colours to the back” and not this one.',
      erklaerung:
        'Eleven moves over the front, the right and the top face. From three faces without the bottom one it is the shortest sequence for this case; one of ten moves exists, from the same hold as well, but it uses four faces including the bottom one. Together with the sequence of the mirrored case, it is the longest of the thirteen sequences of the angle with two or four corners up; the extra move is the price of leaving out the bottom face.\n\n' +
        'About the edges and the corners this case promises nothing beyond orienting the layer; where they end up is sorted out by the placing afterwards. The alternative beside it uses the same hold with the left hand, equally long.',
    },
    angleOneUpBackRightRight: {
      name: 'Angle at the back left, one corner at the back right',
      bild:
        'Exactly two of the four top edges show the colour of the top face upwards, and they lie next to one another; lesson 5 calls this picture the angle. Only one of the four top corners shows the colour upwards as well. Of the four side faces one shows no sticker in the colour of the top face at all in its top row, the one beside it exactly one, and the two remaining ones two each. The finished corner lies at the empty side face, at the end that points away from the one with the single sticker. With the empty side face at the back, the finished corner lies at the back right.\n\n' +
        'Turn the top layer until the empty side face lies at the back. The side face with the single sticker then lies on the left, the finished corner at the back right, and the two edges whose top colour does not point up yet lie at the front and on the right. If the finished corner lies at the back left, it is the mirrored case “Angle at the back right, one corner at the back left” and not this one.',
      erklaerung:
        'Seven moves over the back, the front and the right face, and it is at the same time the shortest sequence that exists for this case at all.\n\n' +
        'After the sequence, three of the top edges have changed places. The alternative beside it uses the same hold with the left hand and takes three more moves for it.',
    },
    angleTwoUpDiagonalFrontRightLeft: {
      name: 'Angle at the back right, two corners on the diagonal through the front right',
      bild:
        'Exactly two of the four top edges show the colour of the top face upwards, and they lie next to one another; lesson 5 calls this picture the angle. Two of the four top corners already show the colour upwards, and they lie diagonally opposite one another; the other two show their top colour on two neighbouring side faces. The corner between the two edges whose top colour does not point up yet is one of the two twisted ones. With those two edges at the front and on the left, the right side face carries no sticker in the colour of the top face in its top row.\n\n' +
        'Turn the top layer until the two edges whose top colour does not point up yet lie at the front and on the left. One of the two finished corners then lies at the front right, the other at the back left, and the right carries not a single sticker in the colour of the top face in its top row. If the top row at the back then carries no sticker in the colour of the top face, it is the mirrored case “Angle at the back left, two corners on the diagonal through the front left” and not this one.',
      erklaerung:
        'Ten moves over the front, the right and the top face, and it is at the same time the shortest sequence that exists for this case at all.\n\n' +
        'The sequence displaces all four top corners, and the four top edges change places as well. The alternative beside it uses the same hold with the left hand, equally long.',
    },
    angleOneUpFrontLeftLeft: {
      name: 'Angle at the back right, one corner at the front left',
      bild:
        'Exactly two of the four top edges show the colour of the top face upwards, and they lie next to one another; lesson 5 calls this picture the angle. Only one of the four top corners shows the colour upwards as well. No side face stays entirely without the colour of the top face in its top row: one carries it in the middle alone, a second one twice, the two remaining ones once each at a corner. With the side face at the front that carries the colour in the middle alone, the one with the two stickers lies on the left and the finished corner at the front left.\n\n' +
        'Turn the top layer until the side face with the single sticker in the middle lies at the front. The side face with the two stickers then lies on the left, the finished corner at the front left, and the two edges whose top colour does not point up yet lie at the front and on the left. If the finished corner lies at the front right, it is the case “Angle at the back right, one corner at the front right” and not this one.',
      erklaerung:
        'Ten moves over the front, the left and the top face, and it is at the same time the shortest sequence that exists for this case at all.\n\n' +
        'About the edges and the corners this case promises nothing beyond orienting the layer; where they end up is sorted out by the placing afterwards. The alternative beside it uses the same hold with the right hand and takes one more move for it.',
    },
    angleOneUpFrontLeftRight: {
      name: 'Angle at the back left, one corner at the front left',
      bild:
        'Exactly two of the four top edges show the colour of the top face upwards, and they lie next to one another; lesson 5 calls this picture the angle. Only one of the four top corners shows the colour upwards as well. No side face stays entirely without the colour of the top face in its top row: one carries it in the middle alone, a second one twice, the two remaining ones once each at a corner. With the side face at the front that carries the colour in the middle alone, the one with the two stickers lies on the right and the finished corner at the front left.\n\n' +
        'Turn the top layer until the side face with the single sticker in the middle lies at the front. The side face with the two stickers then lies on the right, the finished corner at the front left, and the two edges whose top colour does not point up yet lie at the front and on the right. If the finished corner lies at the front right, it is the case “Angle at the back left, one corner at the front right” and not this one.',
      erklaerung:
        'Eleven moves over the front, the left and the top face, and it is at the same time the shortest sequence that exists for this case at all. Together with the sequence of the mirrored case, it is the longest of the eight sequences of the angle with one corner up.\n\n' +
        'Afterwards each of the four top corners is in the same spot as before. The alternative beside it uses the same hold with the right hand, takes one more move for it and works over the back face instead of the top one.',
    },
    angleNoneUpBackPairLeft: {
      name: 'Angle at the back right, no corner up, the pair at the back',
      bild:
        'Exactly two of the four top edges show the colour of the top face upwards, and they lie next to one another; lesson 5 calls this picture the angle. None of the four top corners shows the colour upwards. Of the four side faces two show two stickers each in the colour of the top face in their top row and two show one each; the two with the two stickers border on one another. With the two side faces with two stickers each at the back and on the left, the two edges whose top colour does not point up yet lie at the front and on the left.\n\n' +
        'Turn the top layer until the two side faces with two stickers each lie at the back and on the left. The two edges whose top colour does not point up yet then lie at the front and on the left. If they lie on the right and at the back, it is the mirrored case “Angle at the back left, no corner up, the pair at the back” and not this one. The pair in the name means the two corners at the back, which both show their top colour to the back.',
      erklaerung:
        'Ten moves over the left, the front and the top face, and it is at the same time the shortest sequence that exists for this case at all.\n\n' +
        'After the sequence, three of the top edges have changed places. The alternative beside it uses the same hold with the right hand and takes two more moves for it.',
    },
    angleTwoUpFrontSplitRight: {
      name: 'Angle at the back left, two corners at the front, colours to the sides',
      bild:
        'Exactly two of the four top edges show the colour of the top face upwards, and they lie next to one another; lesson 5 calls this picture the angle. Two of the four top corners already show the colour upwards, and they lie next to one another; the other two show their top colour away from each other, each on the side face it does not share with the other. The corner between the two edges whose top colour does not point up yet is one of the two finished ones. With those two edges at the front and on the right, the two finished corners lie at the front.\n\n' +
        'Turn the top layer until the two edges whose top colour does not point up yet lie at the front and on the right. The two finished corners then lie at the front, the right carries two stickers in the colour of the top face in its top row and the back not a single one. If a finished corner then lies at the back right, it is the mirrored case “Angle at the back right, two corners at the front, colours to the sides” and not this one.',
      erklaerung:
        'Ten moves over the front, the left and the top face. The left hand does the turning here: the sequence works on the side where the angle lies, that is on the left.\n\n' +
        'The sequence displaces all four top corners, and the four top edges change places as well. The alternative beside it uses the same hold with the right hand and takes one more move for it.',
    },
    angleNoneUpSidePairsRight: {
      name: 'Angle at the back left, no corner up, two pairs at the sides',
      bild:
        'Exactly two of the four top edges show the colour of the top face upwards, and they lie next to one another; lesson 5 calls this picture the angle. None of the four top corners shows the colour upwards. Of the four side faces one shows three stickers in the colour of the top face in its top row, one shows two, one shows one and one shows none at all; the one with the three stickers and the empty one border on each other. With the side face with the three stickers on the right, the empty one lies at the back.\n\n' +
        'Turn the top layer until the side face with the three stickers lies on the right. The empty one then lies at the back, the one with the two stickers on the left, and the two edges whose top colour does not point up yet lie at the front and on the right. The two pairs in the name mean the corners on the right and the corners on the left: on the right both show their top colour to the right, on the left both to the left, and on the right the edge between them does so too.',
      erklaerung:
        'Eleven moves over the back, the right and the top face. From three faces without the bottom one it is the shortest sequence for this case; with a fourth face ten moves suffice, from the same hold.\n\n' +
        'After the sequence, three of the top edges have changed places. The alternative beside it uses the same hold with the left hand and takes one more move for it.',
    },
    angleNoneUpFrontPairRight: {
      name: 'Angle at the back left, no corner up, the pair at the front',
      bild:
        'Exactly two of the four top edges show the colour of the top face upwards, and they lie next to one another; lesson 5 calls this picture the angle. None of the four top corners shows the colour upwards. Of the four side faces one shows three stickers in the colour of the top face in its top row, one shows two, one shows one and one shows none at all; the one with the three stickers and the empty one lie opposite each other. With the side face with the three stickers at the front, the one with the two stickers lies on the right.\n\n' +
        'Turn the top layer until the side face with the three stickers lies at the front. The empty one then lies at the back, the one with the two stickers on the right, and the two edges whose top colour does not point up yet lie at the front and on the right. The pair in the name means the two corners at the front: both show their top colour to the front, and so does the edge between them.',
      erklaerung:
        'Nine moves over the front, the right and the top face, and it is at the same time the shortest sequence that exists for this case at all. Together with its mirror image it is the shortest of the six sequences of the angle with no corner up.\n\n' +
        'The sequence displaces all four top corners and three of the top edges. The alternative beside it uses the same hold with the left hand and is exactly as long.',
    },
    angleTwoUpFrontSplitLeft: {
      name: 'Angle at the back right, two corners at the front, colours to the sides',
      bild:
        'Exactly two of the four top edges show the colour of the top face upwards, and they lie next to one another; lesson 5 calls this picture the angle. Two of the four top corners already show the colour upwards, and they lie next to one another; the other two show their top colour away from each other, each on the side face it does not share with the other. The corner between the two edges whose top colour does not point up yet is one of the two finished ones. With those two edges at the front and on the left, the two finished corners lie at the front.\n\n' +
        'Turn the top layer until the two edges whose top colour does not point up yet lie at the front and on the left. The two finished corners then lie at the front, the left carries two stickers in the colour of the top face in its top row and the back not a single one. If a finished corner then lies at the back left, it is the mirrored case “Angle at the back left, two corners at the front, colours to the sides” and not this one.',
      erklaerung:
        'It is the mirrored case of “Angle at the back left, two corners at the front, colours to the sides”, and the sequence is its mirror image: anyone who learned it there performs the same movement here with the right hand. Ten moves over the front, the right and the top face.\n\n' +
        'The sequence displaces all four top corners, and the four top edges change places as well, just as with the mirrored one. The alternative beside it is likewise the mirror image of the alternative from there.',
    },
    angleTwoUpDiagonalFrontLeftRight: {
      name: 'Angle at the back left, two corners on the diagonal through the front left',
      bild:
        'Exactly two of the four top edges show the colour of the top face upwards, and they lie next to one another; lesson 5 calls this picture the angle. Two of the four top corners already show the colour upwards, and they lie diagonally opposite one another; the other two show their top colour on two neighbouring side faces. The corner between the two edges whose top colour does not point up yet is one of the two twisted ones. With those two edges at the front and on the right, the left side face carries no sticker in the colour of the top face in its top row.\n\n' +
        'Turn the top layer until the two edges whose top colour does not point up yet lie at the front and on the right. One of the two finished corners then lies at the front left, the other at the back right, and the left carries not a single sticker in the colour of the top face in its top row. If the top row at the back then carries no sticker in the colour of the top face, it is the mirrored case “Angle at the back right, two corners on the diagonal through the front right” and not this one.',
      erklaerung:
        'It is the mirrored case of “Angle at the back right, two corners on the diagonal through the front right”, and the sequence is its mirror image: anyone who learned it there performs the same movement here with the left hand. Ten moves over the front, the left and the top face.\n\n' +
        'The sequence displaces all four top corners, and the four top edges change places as well, just as with the mirrored one. The alternative beside it is likewise the mirror image of the alternative from there.',
    },
    angleOneUpFrontRightLeft: {
      name: 'Angle at the back right, one corner at the front right',
      bild:
        'Exactly two of the four top edges show the colour of the top face upwards, and they lie next to one another; lesson 5 calls this picture the angle. Only one of the four top corners shows the colour upwards as well. No side face stays entirely without the colour of the top face in its top row: one carries it in the middle alone, a second one twice, the two remaining ones once each at a corner. With the side face at the front that carries the colour in the middle alone, the one with the two stickers lies on the left and the finished corner at the front right.\n\n' +
        'Turn the top layer until the side face with the single sticker in the middle lies at the front. The side face with the two stickers then lies on the left, the finished corner at the front right, and the two edges whose top colour does not point up yet lie at the front and on the left. If the finished corner lies at the front left, it is the case “Angle at the back right, one corner at the front left” and not this one.',
      erklaerung:
        'It is the mirrored case of “Angle at the back left, one corner at the front left”, and the sequence is its mirror image: whoever learned it there carries out the same movement here with the right hand. Eleven moves over the front, the right and the top face.\n\n' +
        'Here too each of the four top corners ends up in the same spot as before. The alternative beside it is likewise the mirror image of the alternative from there.',
    },
    angleTwoUpFrontSharedRight: {
      name: 'Angle at the back left, two corners at the front, colours to the back',
      bild:
        'Exactly two of the four top edges show the colour of the top face upwards, and they lie next to one another; lesson 5 calls this picture the angle. Two of the four top corners already show the colour upwards, and they lie next to one another; the other two show their top colour on the same side face. The corner between the two edges whose top colour does not point up yet is one of the two finished ones. With those two edges at the front and on the right, the two finished corners lie at the front.\n\n' +
        'Turn the top layer until the two edges whose top colour does not point up yet lie at the front and on the right. The two finished corners then lie at the front, and the back carries two stickers in the colour of the top face in its top row, the left not a single one. If a finished corner then lies at the back right, it is the mirrored case “Angle at the back right, two corners at the front, colours to the back” and not this one.',
      erklaerung:
        'It is the mirrored case of “Angle at the back right, two corners at the front, colours to the back”, and the sequence is its mirror image: anyone who learned it there performs the same movement here with the left hand. Eleven moves over the front, the left and the top face.\n\n' +
        'The alternative beside it is likewise the mirror image of the alternative from there.',
    },
    angleNoneUpBackPairRight: {
      name: 'Angle at the back left, no corner up, the pair at the back',
      bild:
        'Exactly two of the four top edges show the colour of the top face upwards, and they lie next to one another; lesson 5 calls this picture the angle. None of the four top corners shows the colour upwards. Of the four side faces two show two stickers each in the colour of the top face in their top row and two show one each; the two with the two stickers border on one another. With the two side faces with two stickers each at the back and on the right, the two edges whose top colour does not point up yet lie at the front and on the right.\n\n' +
        'Turn the top layer until the two side faces with two stickers each lie at the back and on the right. The two edges whose top colour does not point up yet then lie at the front and on the right. If they lie on the left and at the back, it is the mirrored case “Angle at the back right, no corner up, the pair at the back” and not this one. The pair in the name means the two corners at the back, which both show their top colour to the back.',
      erklaerung:
        'It is the mirrored case of “Angle at the back right, no corner up, the pair at the back”, and the sequence is its mirror image: whoever learned it there carries out the same movement here with the right hand. Ten moves over the right, the front and the top face.\n\n' +
        'Here too three of the top edges change places. The alternative beside it is likewise the mirror image of the alternative from there and takes two more moves.',
    },
    angleNoneUpSidePairsLeft: {
      name: 'Angle at the back right, no corner up, two pairs at the sides',
      bild:
        'Exactly two of the four top edges show the colour of the top face upwards, and they lie next to one another; lesson 5 calls this picture the angle. None of the four top corners shows the colour upwards. Of the four side faces one shows three stickers in the colour of the top face in its top row, one shows two, one shows one and one shows none at all; the one with the three stickers and the empty one border on each other. With the side face with the three stickers on the left, the empty one lies at the back.\n\n' +
        'Turn the top layer until the side face with the three stickers lies on the left. The empty one then lies at the back, the one with the two stickers on the right, and the two edges whose top colour does not point up yet lie at the front and on the left. The two pairs in the name mean the corners on the right and the corners on the left: on the right both show their top colour to the right, on the left both to the left, and on the left the edge between them does so too.',
      erklaerung:
        'It is the mirrored case of “Angle at the back left, no corner up, two pairs at the sides”, and the sequence is its mirror image: whoever learned it there carries out the same movement here with the left hand. Eleven moves over the back, the left and the top face.\n\n' +
        'Here too three of the top edges change places. The alternative beside it is likewise the mirror image of the alternative from there and takes one more move.',
    },
    angleOneUpFrontRightRight: {
      name: 'Angle at the back left, one corner at the front right',
      bild:
        'Exactly two of the four top edges show the colour of the top face upwards, and they lie next to one another; lesson 5 calls this picture the angle. Only one of the four top corners shows the colour upwards as well. No side face stays entirely without the colour of the top face in its top row: one carries it in the middle alone, a second one twice, the two remaining ones once each at a corner. With the side face at the front that carries the colour in the middle alone, the one with the two stickers lies on the right and the finished corner at the front right.\n\n' +
        'Turn the top layer until the side face with the single sticker in the middle lies at the front. The side face with the two stickers then lies on the right, the finished corner at the front right, and the two edges whose top colour does not point up yet lie at the front and on the right. If the finished corner lies at the front left, it is the case “Angle at the back left, one corner at the front left” and not this one.',
      erklaerung:
        'It is the mirrored case of “Angle at the back right, one corner at the front left”, and the sequence is its mirror image: whoever learned it there carries out the same movement here with the right hand. Ten moves over the front, the right and the top face.\n\n' +
        'The alternative beside it is likewise the mirror image of the alternative from there.',
    },
    angleNoneUpFrontPairLeft: {
      name: 'Angle at the back right, no corner up, the pair at the front',
      bild:
        'Exactly two of the four top edges show the colour of the top face upwards, and they lie next to one another; lesson 5 calls this picture the angle. None of the four top corners shows the colour upwards. Of the four side faces one shows three stickers in the colour of the top face in its top row, one shows two, one shows one and one shows none at all; the one with the three stickers and the empty one lie opposite each other. With the side face with the three stickers at the front, the one with the two stickers lies on the left.\n\n' +
        'Turn the top layer until the side face with the three stickers lies at the front. The empty one then lies at the back, the one with the two stickers on the left, and the two edges whose top colour does not point up yet lie at the front and on the left. The pair in the name means the two corners at the front: both show their top colour to the front, and so does the edge between them.',
      erklaerung:
        'It is the mirrored case of “Angle at the back left, no corner up, the pair at the front”, and the sequence is its mirror image: whoever learned it there carries out the same movement here with the left hand. Nine moves over the front, the left and the top face.\n\n' +
        'Here too the sequence displaces all four top corners and three of the top edges. The alternative beside it is likewise the mirror image of the alternative from there and is exactly as long.',
    },
    angleOneUpBackLeftLeft: {
      name: 'Angle at the back right, one corner at the back left',
      bild:
        'Exactly two of the four top edges show the colour of the top face upwards, and they lie next to one another; lesson 5 calls this picture the angle. Only one of the four top corners shows the colour upwards as well. Of the four side faces one shows no sticker in the colour of the top face at all in its top row, the one beside it exactly one, and the two remaining ones two each. The finished corner lies at the empty side face, at the end that points away from the one with the single sticker. With the empty side face at the back, the finished corner lies at the back left.\n\n' +
        'Turn the top layer until the empty side face lies at the back. The side face with the single sticker then lies on the right, the finished corner at the back left, and the two edges whose top colour does not point up yet lie at the front and on the left. If the finished corner lies at the back right, it is the mirrored case “Angle at the back left, one corner at the back right” and not this one.',
      erklaerung:
        'It is the mirrored case of “Angle at the back left, one corner at the back right”, and the sequence is its mirror image: whoever learned it there carries out the same movement here with the left hand. Seven moves over the back, the front and the left face.\n\n' +
        'Three of the top edges change places here as well. The alternative beside it is likewise the mirror image of the alternative from there.',
    },
    cornerRightEdgeRightUp: {
      name: 'Corner to the right, edge on the right, colour up',
      bild:
        'Both pieces of the pair lie in the top layer. Bring the corner over its slot, and the colour of the bottom face shows on the right side face, neither upwards nor to the front. The edge then lies immediately beside it, at the top right, and the colour that belongs to the front in the slot points upwards on it.\n\n' +
        'You work from a different position than the one in which you recognise the case: keep turning the top layer until the corner lies at the top back right, that is a quarter turn past its slot.',
      erklaerung:
        'The pair lies together and yet does not match: the corner looks to the side while the edge turns its front colour upwards. In this position it does not go in with a single trigger.\n\n' +
        'The sequence therefore reaches for the right face twice. The first trigger prepares the pair, the second inserts it; seven moves over the right face and the top layer, and the hand stays in the same place throughout.\n\n' +
        'Without this case you would take the route of the beginner method: first insert the corner alone, then push the edge in with the sequence that the lesson on the second layer teaches. Counted with the built-in solver that is 11 to 12 moves instead of 7 to 8; the case saves you the moves and the thinking.',
    },
    cornerRightEdgeRightSide: {
      name: 'Corner to the right, edge on the right, colour to the side',
      bild:
        'Both pieces of the pair lie in the top layer. Bring the corner over its slot, and the colour of the bottom face shows on the right side face. The edge lies immediately beside it, at the top right, and the colour that belongs to the front in the slot does not point upwards on it but to the side.\n\n' +
        'You work from exactly this position: the corner sits above its slot, and the top layer is not turned any further.',
      erklaerung:
        'Corner and edge lie next to one another, and both show their colours on the same side face. That looks like a finished pair but is not one: the two colours belong on different sides of the slot.\n\n' +
        'The sequence therefore takes the two apart first. The trigger on the right face sends the corner down and back up, the trigger on the front face then inserts the now-aligned pair; seven moves, and both hands are involved.\n\n' +
        'Without this case you insert the corner alone first and push the edge in afterwards. The case makes a single pass out of that.',
    },
    cornerRightEdgeFrontUp: {
      name: 'Corner to the right, edge at the front, colour up',
      bild:
        'Both pieces of the pair lie in the top layer. Bring the corner over its slot, and the colour of the bottom face shows on the right side face. The edge lies at the top front, that is on the other side of the slot, and the colour that belongs to the front in the slot points upwards on it.\n\n' +
        'You work from a different position: keep turning the top layer until the corner lies at the top front left, that is a quarter turn short of its slot.',
      erklaerung:
        'Corner and edge lie on either side of the slot, and neither piece is placed so that it would go in without preparation. The sequence therefore deals with the edge first and inserts the pair afterwards.\n\n' +
        'The trigger on the front face prepares the edge, the trigger on the right face inserts it; seven moves, both hands involved, and only one half turn among them. The alternative beside it is nine moves long and carries three half turns; it is a second way and not a second hand.\n\n' +
        'Without this case you first get the corner down and fetch the edge afterwards. What the case takes off your hands is the question in which order, and some moves besides: counted with the built-in solver 19 to 20 moves instead of 7 to 8.',
    },
    cornerRightEdgeFrontSide: {
      name: 'Corner to the right, edge at the front, colour to the side',
      bild:
        'Both pieces of the pair lie in the top layer. Bring the corner over its slot, and the colour of the bottom face shows on the right side face. The edge lies at the top front, and the colour that belongs to the front in the slot does not point upwards on it but to the side.\n\n' +
        'You work from a different position: keep turning the top layer until the corner lies at the top back right. The pair is then formed, and the edge follows the corner.',
      erklaerung:
        'With three moves this is one of the four shortest cases of the stage. Corner and edge already match; they only have to go in together. The front face opens, the top layer brings the pair along, the front face closes.\n\n' +
        'Its sequence is the trigger on the front face, one of the two from which the sequences of all the other cases in this group are built; the other is the one on the right face. Once you know it well, you will recognise it inside the longer sequences. The alternative beside it needs six moves and starts at the right face; it is listed there because the same movement for the other hand is not to be had here.\n\n' +
        'Without this case it takes no longer here: if you insert the corner by the beginner method, the edge goes in with it from this position. Counted with the built-in solver, both ways take 3 to 4 moves.',
    },
    cornerRightEdgeLeftUp: {
      name: 'Corner to the right, edge on the left, colour up',
      bild:
        'Both pieces of the pair lie in the top layer. Bring the corner over its slot, and the colour of the bottom face shows on the right side face. The edge lies diagonally opposite the corner, at the top left, and the colour that belongs to the front in the slot points upwards on it.\n\n' +
        'You work from a different position: keep turning the top layer until the corner lies at the top back right.',
      erklaerung:
        'It is the same way as in the case “Corner to the right, edge on the right, colour up”: the same trigger on the right face twice, with a turn of the top layer in between. Whoever knows that one carries out the same movement here with different turns between the triggers.\n\n' +
        'The difference lies solely in where the edge waits. Seven moves, and the hand stays at the right face.\n\n' +
        'Without this case you insert the corner alone first and push the edge in afterwards; counted with the built-in solver 11 to 12 moves instead of 7 to 8.',
    },
    cornerRightEdgeLeftSide: {
      name: 'Corner to the right, edge on the left, colour to the side',
      bild:
        'Both pieces of the pair lie in the top layer. Bring the corner over its slot, and the colour of the bottom face shows on the right side face. The edge lies diagonally opposite the corner, at the top left, and the colour that belongs to the front in the slot points to the side.\n\n' +
        'You work from a different position: keep turning the top layer until the corner lies at the top front left, that is a quarter turn short of its slot.',
      erklaerung:
        'The two pieces are far apart, and the edge shows its colour to the wrong side. The sequence therefore reaches for the front face twice: the first trigger brings the edge into the right tilt, the second inserts the pair.\n\n' +
        'Seven moves over the front face and the top layer, entirely without the right face. That is the left-handed case of this group; a version for the right hand does not exist for this case, and the alternative beside it is therefore a second way and not a second hand.\n\n' +
        'Without this case you would need two goes here as well, and the second would only be recognisable after the first.',
    },
    cornerRightEdgeBackUp: {
      name: 'Corner to the right, edge at the back, colour up',
      bild:
        'Both pieces of the pair lie in the top layer. Bring the corner over its slot, and the colour of the bottom face shows on the right side face. The edge lies diagonally opposite the corner, at the top back, and the colour that belongs to the front in the slot points upwards on it.\n\n' +
        'You work from exactly this position: the corner sits above its slot, and the top layer is not turned any further.',
      erklaerung:
        'Three moves, and it is the trigger everyone learns first: the right face opens, the top layer brings the pair along, the right face closes. Corner and edge travel down together in doing so.\n\n' +
        'It too is the trigger on the right face, except that the top layer turns the other way in between. The alternative beside it needs seven moves and uses the same face; it is a second way and not the same movement for the other hand, because at this stage it is the case, not you, that decides which hand inserts the pair.\n\n' +
        'Without this case you insert the corner alone first and push the edge in afterwards with the sequence from the lesson on the second layer; two goes instead of one.',
    },
    cornerRightEdgeBackSide: {
      name: 'Corner to the right, edge at the back, colour to the side',
      bild:
        'Both pieces of the pair lie in the top layer. Bring the corner over its slot, and the colour of the bottom face shows on the right side face. The edge lies diagonally opposite the corner, at the top back, and the colour that belongs to the front in the slot points to the side.\n\n' +
        'You work from a different position: keep turning the top layer until the corner lies at the top front left.',
      erklaerung:
        'It is the same way as in the case “Corner to the right, edge on the left, colour to the side”: the same trigger on the front face twice, with a turn of the top layer in between. Whoever knows that one carries out the same movement here with different turns between the triggers.\n\n' +
        'The difference lies solely in where the edge waits. Seven moves over the front face and the top layer.\n\n' +
        'Without this case you insert the corner alone first and push the edge in afterwards; counted with the built-in solver 11 to 12 moves instead of 7 to 8.',
    },
    cornerFrontEdgeRightUp: {
      name: 'Corner to the front, edge on the right, colour up',
      bild:
        'Both pieces of the pair lie in the top layer. Bring the corner over its slot, and the colour of the bottom face shows on the front side face, neither upwards nor to the right. The edge lies at the top right, and the colour that belongs to the front in the slot points upwards on it.\n\n' +
        'You work from a different position than the one in which you recognise the case: keep turning the top layer until the corner lies at the top front left, that is a quarter turn short of its slot.',
      erklaerung:
        'Three moves, and this case needs no more: the right face opens, the top layer brings the pair along, the right face closes. Corner and edge travel down together in doing so.\n\n' +
        'Its sequence is the trigger on the right face, one of the two from which the sequences of all the other cases in this group are built; the other is the one on the front face. Once you know it well, you will recognise it inside the longer sequences. The alternative beside it needs six moves and starts at the front face; it is a second way and not the same movement for the other hand, because at this stage it is the case, not you, that decides which hand inserts the pair.\n\n' +
        'Without this case you insert the corner alone first and push the edge in afterwards with the sequence from the lesson on the second layer; two goes instead of one.',
    },
    cornerFrontEdgeRightSide: {
      name: 'Corner to the front, edge on the right, colour to the side',
      bild:
        'Both pieces of the pair lie in the top layer. Bring the corner over its slot, and the colour of the bottom face shows on the front side face. The edge lies immediately beside it, at the top right, and the colour that belongs to the front in the slot does not point upwards on it but to the side.\n\n' +
        'You work from a different position: keep turning the top layer until the corner lies at the top back right, that is a quarter turn past its slot.',
      erklaerung:
        'Corner and edge lie side by side and yet do not match: the corner turns its bottom colour to the front, the edge turns its front colour to the side. In this position the pair does not go in with a single trigger.\n\n' +
        'The sequence therefore takes both faces. The trigger on the right face prepares the pair, the trigger on the front face inserts it; seven moves with only one half turn among them, and both hands are involved.\n\n' +
        'Without this case you insert the corner alone first and fetch the edge afterwards. Counted with the built-in solver that is 12 to 13 moves instead of 7 to 8; the case saves you the moves and the thinking about the order.',
    },
    cornerFrontEdgeFrontUp: {
      name: 'Corner to the front, edge at the front, colour up',
      bild:
        'Both pieces of the pair lie in the top layer. Bring the corner over its slot, and the colour of the bottom face shows on the front side face. The edge lies at the top front, that is on the other side of the slot, and the colour that belongs to the front in the slot points upwards on it.\n\n' +
        'You work from exactly this position: the corner sits above its slot, and the top layer is not turned any further.',
      erklaerung:
        'Corner and edge lie on either side of the slot, and neither of the two pieces is placed so that it would go in without preparation.\n\n' +
        'The sequence therefore starts at the front face and prepares the edge, and only the second trigger on the right face inserts the pair; seven moves with one half turn among them. The alternative beside it is nine moves long and manages without any half turn at all.\n\n' +
        'Without this case you first get the corner down and fetch the edge afterwards. What the case spares you is the question which of the two pieces comes first, and some moves besides: counted with the built-in solver 12 to 13 moves instead of 7 to 8.',
    },
    cornerFrontEdgeFrontSide: {
      name: 'Corner to the front, edge at the front, colour to the side',
      bild:
        'Both pieces of the pair lie in the top layer. Bring the corner over its slot, and the colour of the bottom face shows on the front side face. The edge lies at the top front, and the colour that belongs to the front in the slot points onto the same side face as the bottom colour of the corner.\n\n' +
        'You work from a different position: keep turning the top layer until the corner lies at the top front left, that is a quarter turn short of its slot.',
      erklaerung:
        'Both pieces turn their colour to the same side face. That looks like a finished pair but is not one: the two colours belong to different sides of the slot.\n\n' +
        'The sequence therefore reaches for the front face twice. The first trigger takes the two apart, the second inserts them prepared; seven moves entirely without the right face and without a single half turn. This is the left-handed case of this group, and a version for the right one is not to be had in this case.\n\n' +
        'Without this case you would need two goes, and the second would only be recognisable after the first.',
    },
    cornerFrontEdgeLeftUp: {
      name: 'Corner to the front, edge on the left, colour up',
      bild:
        'Both pieces of the pair lie in the top layer. Bring the corner over its slot, and the colour of the bottom face shows on the front side face. The edge lies diagonally opposite the corner, at the top left, and the colour that belongs to the front in the slot points upwards on it.\n\n' +
        'You work from a different position: keep turning the top layer until the corner lies at the top back right.',
      erklaerung:
        'The two pieces are far apart, and the corner is also the wrong way round. The sequence therefore uses the same trigger on the right face twice: the first puts the corner the right way round, the second inserts the pair.\n\n' +
        'Seven moves over the right face and the top layer, and the hand stays in the same place throughout. Two of the turns are half turns, and that is the price for a sequence that manages without the front face.\n\n' +
        'Without this case you insert the corner alone first and push the edge in afterwards; the case makes a single pass out of that.',
    },
    cornerFrontEdgeLeftSide: {
      name: 'Corner to the front, edge on the left, colour to the side',
      bild:
        'Both pieces of the pair lie in the top layer. Bring the corner over its slot, and the colour of the bottom face shows on the front side face. The edge lies diagonally opposite the corner, at the top left, and the colour that belongs to the front in the slot points to the side.\n\n' +
        'You work from exactly this position: the corner sits above its slot, and the top layer is not turned any further.',
      erklaerung:
        'Three moves, and it is the trigger of the left hand: the front face opens, the top layer brings the pair along, the front face closes. Corner and edge travel down together in doing so.\n\n' +
        'It too is the trigger on the front face, except that the top layer turns the other way in between. The alternative beside it needs seven moves and uses the same face; it is a second way and not a second hand.\n\n' +
        'Without this case it takes hardly any longer here: if you insert the corner by the beginner method, the edge goes in with it from this position. Counted with the built-in solver, that is 4 to 5 moves instead of 3 to 4.',
    },
    cornerFrontEdgeBackUp: {
      name: 'Corner to the front, edge at the back, colour up',
      bild:
        'Both pieces of the pair lie in the top layer. Bring the corner over its slot, and the colour of the bottom face shows on the front side face. The edge lies diagonally opposite the corner, at the top back, and the colour that belongs to the front in the slot points upwards on it.\n\n' +
        'You work from a different position: keep turning the top layer until the corner lies at the top back right.',
      erklaerung:
        'It is the same way as in the case “Corner to the front, edge on the left, colour up”: the same trigger on the right face twice, with a turn of the top layer in between. Whoever knows that one carries out the same movement here with different turns between the triggers.\n\n' +
        'The difference lies solely in where the edge waits. Seven moves, and there is only one half turn among them instead of two.\n\n' +
        'Without this case you insert the corner alone first and push the edge in afterwards; counted with the built-in solver 11 to 12 moves instead of 7 to 8.',
    },
    cornerFrontEdgeBackSide: {
      name: 'Corner to the front, edge at the back, colour to the side',
      bild:
        'Both pieces of the pair lie in the top layer. Bring the corner over its slot, and the colour of the bottom face shows on the front side face. The edge lies diagonally opposite the corner, at the top back, and the colour that belongs to the front in the slot points to the side.\n\n' +
        'You work from a different position: keep turning the top layer until the corner lies at the top back right.',
      erklaerung:
        'It is the same way as in the case “Corner to the front, edge on the right, colour to the side”: first the trigger on the right face that prepares the pair, then the trigger on the front face that inserts it.\n\n' +
        'The difference lies solely in where the edge waits. Seven moves, and this version manages without any half turn at all.\n\n' +
        'Without this case you insert the corner alone first and push the edge in afterwards; counted with the built-in solver 12 to 13 moves instead of 7 to 8.',
    },
    cornerUpEdgeRightUp: {
      name: 'Corner up, edge on the right, colour up',
      bild:
        'Both pieces of the pair lie in the top layer. Bring the corner over its slot, and the colour of the bottom face points upwards and onto neither of the two side faces. The edge lies immediately beside it, at the top right, and the colour that belongs to the front in the slot points upwards on it as well.\n\n' +
        'You work from exactly this position: the corner sits above its slot, and the top layer is not turned any further.',
      erklaerung:
        'The corner looks upwards with its bottom colour, and that is the most awkward position it can be in: it has to turn before it fits, and the edge waits beside it.\n\n' +
        'The sequence therefore uses the same trigger on the right face twice. The first turns the corner, the second inserts the pair; seven moves, the hand stays in the same place, and only one of the turns is a half turn.\n\n' +
        'Without this case you insert the corner alone first and push the edge in afterwards with the sequence from the lesson on the second layer; two goes instead of one.',
    },
    cornerUpEdgeRightSide: {
      name: 'Corner up, edge on the right, colour to the side',
      bild:
        'Both pieces of the pair lie in the top layer. Bring the corner over its slot, and the colour of the bottom face points upwards. The edge lies at the top right, and the colour that belongs to the front in the slot does not point upwards on it but to the side.\n\n' +
        'You work from a different position: keep turning the top layer until the corner lies at the top back left, that is opposite its slot.',
      erklaerung:
        'It is one of the two hardest cases of this stage, and the reason lies in the sequence itself: it cannot be taken apart into the four triggers you know. It begins and ends with a half turn of the front face and moves the pair into place in between.\n\n' +
        'Seven moves, all over the front face and the top layer, three of them half turns. There is a route made of familiar triggers here too, but it needs nine moves and a different position; the shorter sequence is worth the unfamiliar movement.\n\n' +
        'Without this case you first get the corner down and fetch the edge afterwards. Counted with the built-in solver that is 20 to 21 moves instead of 7 to 8; all cases in which the corner looks up save about as much.',
    },
    cornerUpEdgeFrontUp: {
      name: 'Corner up, edge at the front, colour up',
      bild:
        'Both pieces of the pair lie in the top layer. Bring the corner over its slot, and the colour of the bottom face points upwards. The edge lies at the top front, that is on the other side of the slot, and the colour that belongs to the front in the slot points upwards on it as well.\n\n' +
        'You work from a different position: keep turning the top layer until the corner lies at the top back left, that is opposite its slot.',
      erklaerung:
        'It is the counterpart to the case “Corner up, edge on the right, colour to the side”, only at the right face instead of the front one, and it is the second case whose sequence cannot be taken apart into the familiar triggers.\n\n' +
        'Seven moves over the right face and the top layer, three of them half turns. Here too there would be a route made of familiar triggers with nine moves and a different position; the shorter sequence comes first.\n\n' +
        'Without this case you insert the corner alone first and push the edge in afterwards. What the case spares you is the second go, and some moves besides: counted with the built-in solver 20 to 21 moves instead of 7 to 8.',
    },
    cornerUpEdgeFrontSide: {
      name: 'Corner up, edge at the front, colour to the side',
      bild:
        'Both pieces of the pair lie in the top layer. Bring the corner over its slot, and the colour of the bottom face points upwards. The edge lies at the top front, and the colour that belongs to the front in the slot does not point upwards on it but to the side.\n\n' +
        'You work from exactly this position: the corner sits above its slot, and the top layer is not turned any further.',
      erklaerung:
        'The corner looks upwards, the edge turns its front colour to the side: both are wrongly turned, and neither of them goes in without preparation.\n\n' +
        'The sequence therefore uses the same trigger on the front face twice. The first prepares, the second inserts; seven moves entirely without the right face, and only one of the turns is a half turn. This is the left-handed case of this group.\n\n' +
        'Without this case you would need two goes, and the second would only be recognisable after the first.',
    },
    cornerUpEdgeLeftUp: {
      name: 'Corner up, edge on the left, colour up',
      bild:
        'Both pieces of the pair lie in the top layer. Bring the corner over its slot, and the colour of the bottom face points upwards. The edge lies diagonally opposite the corner, at the top left, and the colour that belongs to the front in the slot points upwards on it as well.\n\n' +
        'You work from a different position: keep turning the top layer until the corner lies at the top back left.',
      erklaerung:
        'With six moves it is, together with one other, the shortest case of this group, and it reads as two familiar triggers one after the other: the trigger on the front face brings the edge to its place, the trigger on the right face inserts the pair.\n\n' +
        'Six moves, both hands involved, and not a single half turn among them. The alternative beside it is equally long and reaches to the right first; it is a second way and not a second hand.\n\n' +
        'Without this case you would take the route of the beginner method in two goes, first the corner, then the edge; counted with the built-in solver 20 to 21 moves instead of 6 to 7. The case combines both.',
    },
    cornerUpEdgeLeftSide: {
      name: 'Corner up, edge on the left, colour to the side',
      bild:
        'Both pieces of the pair lie in the top layer. Bring the corner over its slot, and the colour of the bottom face points upwards. The edge lies diagonally opposite the corner, at the top left, and the colour that belongs to the front in the slot points to the side.\n\n' +
        'You work from a different position: keep turning the top layer until the corner lies at the top back right.',
      erklaerung:
        'It is the same way as in the case “Corner up, edge at the front, colour to the side”: the same trigger on the front face twice, with a turn of the top layer in between. The difference lies solely in where the edge waits.\n\n' +
        'Seven moves. The alternative beside it is one move shorter, but it asks for a trigger that this stage does not teach; whoever prefers the six moves finds them there.\n\n' +
        'Without this case you first get the corner down and fetch the edge afterwards; counted with the built-in solver 19 to 20 moves instead of 7 to 8.',
    },
    cornerUpEdgeBackUp: {
      name: 'Corner up, edge at the back, colour up',
      bild:
        'Both pieces of the pair lie in the top layer. Bring the corner over its slot, and the colour of the bottom face points upwards. The edge lies diagonally opposite the corner, at the top back, and the colour that belongs to the front in the slot points upwards on it as well.\n\n' +
        'You work from a different position: keep turning the top layer until the corner lies at the top front left, that is a quarter turn short of its slot.',
      erklaerung:
        'It is the same way as in the case “Corner up, edge on the right, colour up”: the same trigger on the right face twice, with a turn of the top layer in between. The difference lies solely in where the edge waits.\n\n' +
        'Seven moves, the hand stays at the right face. The alternative beside it is one move shorter and asks in return for a trigger that this stage does not teach.\n\n' +
        'Without this case you first get the corner down and fetch the edge afterwards; counted with the built-in solver 19 to 20 moves instead of 7 to 8.',
    },
    cornerUpEdgeBackSide: {
      name: 'Corner up, edge at the back, colour to the side',
      bild:
        'Both pieces of the pair lie in the top layer. Bring the corner over its slot, and the colour of the bottom face points upwards. The edge lies diagonally opposite the corner, at the top back, and the colour that belongs to the front in the slot points to the side.\n\n' +
        'You work from a different position: keep turning the top layer until the corner lies at the top back left.',
      erklaerung:
        'This case too reads as two familiar triggers one after the other, only in the other order than the case with the edge on the left: the trigger on the right face goes first, the trigger on the front face inserts.\n\n' +
        'Six moves, both hands involved, no half turn. Together with that one it is thus the shortest case of this group; none of them can be done in fewer than six moves.\n\n' +
        'Without this case there would be two goes here as well. Once you have learned the whole group, you know, for every position of the pair on top, the one sequence that brings corner and edge down together.',
    },
  },
};
