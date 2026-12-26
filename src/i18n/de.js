// Texte der Oberfläche, Deutsch.
//
// Der Baum ist in beiden Sprachdateien gleich; eine Prüfung weist das in
// beide Richtungen nach. Nachgeschlagen wird über den Bezeichner, niemals
// über den deutschen Text als Schlüssel: Sonst ändert jede Umformulierung
// zugleich den Schlüssel und bricht die andere Sprache.
//
// **Die Notation steht hier nicht.** Sie bleibt in beiden Sprachen
// international, weil sie die gemeinsame Sprache aller weiterführenden
// Quellen ist. Wer sie eingedeutscht lernt, kann später keine fremde
// Anleitung lesen.

export default {
  kopf: {
    // Der Produktname wird nicht übersetzt, bindend aus E-0002.
    titel: 'Zauberwuerfel-Trainer',
    unterzeile: 'Lernpfad und Löser',
    zumLernpfad: 'Zum Lernpfad',
    zumLoeser: 'Zum Löser',
  },

  // «Erklärung» stand hier bis 4T-0062 für den ganzen rechten Bereich. Der Name
  // meinte Lösungsweg und Lernpfad zugleich und traf damit keinen von beiden;
  // seit sie getrennte Bereiche sind, trägt jeder seinen eigenen.
  //
  // «Lösungsweg» und nicht «Lösung», weil die Bühne bereits eine Marke «Lösung»
  // über der Schaltfläche trägt: Der Knopf erzeugt eine Lösung, der Bereich
  // zeigt ihren Weg.
  bereich: {
    wuerfel: 'Würfel',
    loesungsweg: 'Lösungsweg',
    lernpfad: 'Lernpfad',
    anfaengerverfahren: 'Anfängerverfahren',
    cfop: 'CFOP',
    // Seit 4T-0244, als Name des zweiten Weges in Marke und Wahl.
    roux: 'Roux',
    // Seit 4T-0271, der dritte Weg.
    zz: 'ZZ',
    training: 'Training',
    zeitnahme: 'Zeitnahme',
    bedienung: 'Bedienung',
    // Unter einem Text oder einer Liste, die in sich rollt und dort weitergeht, 4T-0890.
    mehr: 'Mehr',
  },

  ansicht: {
    zurueck: 'Ansicht zurücksetzen',
    hinweis: 'Ziehen dreht nur den Blick. Jede Taste dreht dieselbe Seite wie zuvor.',
    hinweisTastatur: 'Mit der Tastatur: Umschalt und eine Pfeiltaste.',
  },

  // Die Legende der Zeichen, 4T-0041. Zwei Bänder, jedes an dem Ort, an dem
  // seine Zeichen gelten: die beiden am Würfel in der Bühne, die vier der
  // Zugfolge unter der Zugliste.
  //
  // **Sie ersetzen die beiden Erklärzeilen, aus denen sie entstanden sind**,
  // `anstehend.hinweis` aus 4T-0034 und `anstehend.zeichen` aus 4T-0040. Die
  // Aussagen sind vollständig übernommen, eine je Zeile; verloren geht keine.
  // Der Grund für den Umbau steht im Task: Ein Zeichen erklärt sich am Muster
  // und nicht im Satz.
  //
  // **Der Saum bekommt zum ersten Mal Worte.** Er ist seit 4T-0034 das
  // auffälligere der beiden Zeichen am Würfel und war bis 2026-08-18 das
  // einzige unbenannte; `anstehend.hinweis` nannte allein die helle Marke.
  //
  // **Jede Zeile benennt ihr Zeichen und beschreibt es zugleich**, obwohl das
  // Muster daneben steht. Das ist keine Doppelung, sondern die Bedingung
  // dafür, dass die Legende ohne Bild trägt: Das Muster ist mit `aria-hidden`
  // aus der Vorlesehilfe genommen, weil es rein grafisch ist, und ein Satz wie
  // «Diese Schicht dreht sich» sagte dort nicht, wovon die Rede ist.
  zeichen: {
    wuerfel: 'Zeichen am Würfel',
    saum: 'Ein Saum um die Felder zeigt, welche Schicht sich dreht.',
    lauf: 'Eine hellere Marke an einer Kante zeigt, in welche Richtung.',
    kreuz:
      'Zwei Kreuze in den Ecken benennen die Seiten: links die, die du siehst, rechts die verdeckten.',
    // Der Sonderfall passt in keine Legendenzeile, weil er von einem Zustand
    // spricht statt von einem Zeichen. Er steht deshalb als Nachsatz unter dem
    // Band und ist der zweite Satz des alten `anstehend.hinweis`.
    halb: 'Bei einer halben Drehung steht die Marke auf beiden Seiten, denn dann ist die Richtung gleichgültig.',
    zugfolge: 'Zeichen der Zugfolge',
    folge: 'Eine Linie unter einer Gruppe zeigt eine gelernte Zugfolge. Ihr Name steht davor.',
    griff:
      'Eine Klammer darüber fasst Züge derselben Seite zu einem Handgriff zusammen. Dahinter steht, wie weit du drehst.',
    hebtAuf: 'Ein Strich bedeutet, dass sich die Züge aufheben und du gar nicht drehst.',
    // Die vierte Zeile erklärt ein Zeichen, das der Task nicht führte. Die
    // Durchsicht des Bestands nach AK5 hat es am 2026-08-18 gefunden: Die
    // goldene Hinterlegung war neben dem Saum das zweite unbenannte Zeichen.
    jetzt: 'Golden hinterlegt ist die Stelle, an der die Wiedergabe steht.',
  },

  verlauf: {
    // Die Taste steht für sich, seit 4T-0781: Ein Telefon hat keine.
    zurueck: 'Zurück',
    zurueckTaste: '· Strg+Z',
    wieder: 'Vor',
    wiederTaste: '· Strg+Y',
    geloest: 'Gelöster Würfel',
    verwuerfeln: 'Verwürfeln',
    wirklich: 'Die geübten Züge gehen dabei verloren. Fortfahren?',
    // Die Beschriftung der Zugfolge unter der Reihe, 4T-0083. Sie steht in der
    // Zeile und nicht darüber: Eine eigene Marke kostete Höhe, und ohne jedes
    // Wort stünde dort für einen Einsteiger eine Reihe rätselhafter Buchstaben.
    // Der Doppelpunkt gehört zum Textbaustein, weil er im Englischen an
    // derselben Stelle steht, aber nicht in jeder Sprache stehen muss.
    verwuerfelungMarke: 'Verwürfelung:',
  },

  bewegung: {
    folge: 'Zehn zufällige Züge',
    // Am Würfel selbst, wenn eine Übung mit dem letzten Zug zu Ende ging, 4T-0857.
    geschafft: 'Geschafft',
    // Über den Zugtasten, solange die Übung in Lektion 1 läuft, 4T-0861.
    auszufuehren: 'Auszuführen: {folge}',
    // Ebenso beim Üben eines Falls, 4T-0932.
    auszufuehrenFall: 'Nach dem Ausrichten: {folge}',
    hinweis:
      'Auf der Tastatur drehen U, D, R, L, F, B und M die Schichten. Umschalt kehrt die Richtung um, Alt macht daraus eine halbe Drehung.',
    // Seit 4T-0258, nach Frage 4 an den Sponsor, Option B. **Gemessen wird an
    // der Mitte oben und nicht an «zu Beginn»**, seit 4T-0264: Die Übungslagen
    // von Roux beginnen oft mit versetzter Scheibe, und der Hinweis stand dann
    // vor dem ersten Zug da und sprach von einem M, das niemand gedreht hatte.
    //
    // **Drei Sätze für drei Lagen**, seit 4T-0867: Bis dahin zählte einer alle Ausnahmen
    // auf, in 106 Wörtern und am Telefon vierzehn Zeilen. Wo der Anwender ist, weiß das
    // Programm. Welcher gilt, entscheidet `zeigeHaltungshinweis`.
    gedreht:
      'Die Mitte oben ist nicht gelb. Drehe M, bis sie es wieder ist, höchstens dreimal. Bis dahin gibt es keine Lösung, Hilfe oder Vorführung, und keine Übung zählt; «Zustand eingeben», «Verstanden, weiter» und im Training die Antworten und «Aufgeben» tun nichts.',
    gedrehtKanten:
      'Die Mitte oben ist nicht gelb. Das gehört zu dieser Aufgabe: Beurteile die Kanten, wie sie liegen, und drehe nicht. Lösung, Vorführung, Eingabe und «Verstanden, weiter» ruhen so lange.',
    gedrehtStufe:
      'Die Mitte oben ist nicht gelb. Bei dieser Übung stört das nicht, sie zählt, sobald ihr Ziel erreicht ist. Allein für eine Lösung, eine Vorführung, die Eingabe oder «Verstanden, weiter» drehe vorher M, bis sie es wieder ist.',
  },

  // Die Zustandseingabe über das Netz, 4T-0067.
  //
  // **Die Farben werden über ihre Seite benannt und nicht über ihren Namen.**
  // Zwei der sechs heißen bei der alternativen Palette anders, und das Netz
  // trägt ohnehin die Seitenmarken U R F D L B. Wer «obere Seite» liest und
  // die Farbfläche daneben sieht, hat die Zuordnung; wer «Grün» liest und
  // Türkis sieht, hat sie nicht. Die Namen selbst kommen mit 4T-0069 hinzu,
  // wo sie sich nicht vermeiden lassen.
  eingabe: {
    marke: 'Zustand eingeben',
    grund:
      'So löst das Programm deinen eigenen Würfel: Übertrage seine Farben Feld für Feld auf das Netz.',
    beginnen: 'Zustand eingeben',
    abbrechen: 'Eingabe abbrechen',
    zurueck: 'Zurücknehmen',
    zurueckTaste: '· Strg+Z',
    leeren: 'Alles leeren',
    geloest: 'Gelöster Würfel',
    // Angekündigt wird ein Verlust und nicht ein Tastendruck: Die Rückfrage
    // erscheint nur, wenn tatsächlich etwas gesetzt ist. Eine Rückfrage vor
    // einer leeren Eingabe erzieht dazu, sie ungelesen wegzuklicken.
    leerenWirklich: 'Die eingetragenen Felder gehen dabei verloren. Fortfahren?',
    geloestWirklich: 'Die eingetragenen Felder werden dabei überschrieben. Fortfahren?',
    hinweis:
      'Das Netz ist dein Würfel, aufgeklappt wie ein Karton. Halte ihn mit Gelb oben und Orange rechts. Die vier Seitenflächen ringsum liest du mit Gelb oben ab. Für die Oberseite kippst du ihn aus dieser Haltung zu dir hin, für die Unterseite von dir weg; Orange bleibt dabei rechts. Farbe wählen, dann auf die Felder tippen.',
    hinweisTastatur:
      'Mit der Tastatur: Pfeiltasten bewegen, die Ziffern 1 bis 6 wählen die Farbe, die Leertaste setzt sie.',
    farbwahl: 'Farbe wählen',
    farbstand: '{farbe}, {seite}, {ist} von {soll} gesetzt',
    feld: '{seite}, Zeile {zeile}, Spalte {spalte}, {farbe}',
    feldFest: '{seite}, Mitte, {farbe}, unveränderlich',
    feldLeer: 'leer',
    feldBefund: '{name}, vom Befund betroffen',
    uebernehmen: 'Übernehmen',
  },

  // Der Befund der Lösbarkeitsprüfung in Worten, 4T-0069.
  //
  // **Die Schlüssel sind wörtlich die Gründe aus `CONDITIONS`** in
  // `core/validate.js`. Eine Umsetzungstabelle von Grund zu Bezeichner wäre
  // eine zweite Wahrheit über dieselbe Liste, und die Prüfstrecke könnte sie
  // nicht gegen den Kern stellen.
  //
  // **Sechs Sätze für sechs erreichbare Fälle.** `validateFacelets` kennt zwei
  // weitere, nämlich eine Feldzahl ungleich 54 und eine Farbe, die es am
  // Würfel nicht gibt. Beide sind über keine Bedienung erreichbar: Die Eingabe
  // führt immer 54 Felder und bietet allein die sechs Seiten an. **Auch die
  // Erfassung aus Fotos erzeugt sie nicht**, denn das in 4T-0010 gewählte
  // Verfahren ordnet die 54 Felder relativ zu den sechs Mitten und kennt keine
  // siebte Farbe. Sie bekommen deshalb keinen eigenen Satz, sondern fallen auf
  // `auffang`; Entscheid des Product Owners vom 2026-08-19.
  //
  // **Die drei letzten Sätze nennen die Ursache und nicht den Erhaltungssatz.**
  // Wer bei der Farbverteilung scheitert, soll hören, dass eine Farbe zu oft
  // vorkommt, und keinen Satz über Vertauschungs-Paritäten.
  befund: {
    farbverteilung:
      'Die Farben sind ungleich verteilt: {liste}. Jede der sechs Farben muss genau neunmal vorkommen. Hervorgehoben sind die Felder, deren Farbe zu oft vorkommt; mindestens eines davon ist falsch.',
    'unbekannter-stein':
      'Die Farben an dieser {art} treffen in dieser Anordnung an keinem Stein des Würfels zusammen. Vermutlich sind zwei Felder verwechselt, mindestens eines davon an den hervorgehobenen; an einer Ecke können es auch zwei ihrer eigenen sein.',
    'stein-doppelt':
      'Ein Stein kommt zweimal vor. Am Würfel gibt es jeden Stein nur einmal. An einer der beiden hervorgehobenen Stellen ist eine Farbe falsch.',
    'ecken-drehung':
      'Eine Ecke steht verdreht, ohne dass eine zweite es ausgleicht. An einem echten Würfel geht das nicht. Vermutlich ist eine Ecke verdreht abgelesen, ihre drei Farben reihum verschoben. Welche, lässt sich aus dem Netz nicht sagen, denn jede der acht könnte es sein; darum ist keine hervorgehoben.',
    'kanten-kippung':
      'Eine Kante steht gekippt, ohne dass eine zweite es ausgleicht. An einem echten Würfel geht das nicht. Vermutlich sind an einer Kante die beiden Farben vertauscht. Welche, lässt sich aus dem Netz nicht sagen, denn jede der zwölf könnte es sein; darum ist keine hervorgehoben.',
    vertauschung:
      'Zwei Steine sind gegeneinander vertauscht. Das lässt sich an einem echten Würfel nicht herstellen, ohne ihn auseinanderzunehmen. Irgendwo sind zwei Felder verwechselt.',
    // Der Ausgang für jeden Grund ohne eigenen Satz. Ohne ihn stünde im
    // Fehlerfall der rohe Bezeichner in der Oberfläche, denn `erzeugeTexte`
    // liefert bei einem fehlenden Baustein den Punktpfad zurück.
    auffang: 'Der eingegebene Zustand lässt sich nicht übernehmen.',
    teil: {
      // Ein Glied der Aufzählung bei ungleicher Farbverteilung. Genannt werden
      // alle abweichenden Farben und nicht nur die, bei der die Prüfung
      // anhält: Die häufigste Ursache ist die Verwechslung zweier Farben, und
      // dann steht die zweite gleich daneben.
      // Wie im Englischen; «8-mal» brach am Bindestrich um, 4T-0869.
      farbanzahl: '{name} ({ist})',
      ecke: 'Ecke',
      kante: 'Kante',
    },
  },

  // Der Lektionsbereich aus 4T-0045. Der Zweig heißt `pfad` und nicht
  // `lektion`, weil er die Bedienung des Pfades trägt und nicht seinen Inhalt.
  // Der Zweig `lektion` gehört den zehn Lektionen allein; die Prüfung auf
  // dynamische Pfade hielte sonst jeden Bedientext für verwendet, sobald eine
  // einzige Lektion angesprochen wird.
  pfad: {
    // Eine eigene Überschrift trägt der Zweig nicht. Der Bereich heißt
    // «Erklärung», und eine zweite Marke unmittelbar darunter sagte dasselbe
    // ein zweites Mal.
    zaehlung: 'Lektion {nummer}',
    stand: '{abgeschlossen} von {gesamt} abgeschlossen',
    vorige: 'Vorige Lektion',
    naechste: 'Nächste Lektion',
    vorfuehren: 'Vorführen: {name}',
    // Das Zeichen zuerst, der Klartext dahinter. Zu lernen ist das Zeichen; der
    // Klartext sagt nur, was es bedeutet, und wird nach einigen Malen überlesen.
    vorfuehrenZug: '{zug} — {seite}, {richtung}',
    ohneFolge: 'Diese Lektion kommt ohne gelernte Zugfolge aus.',
    ueben: 'Übung beginnen',
    uebenNeu: 'Neue Übungslage',
    // Für die beiden Lektionen ohne Würfelaufgabe. Das Programm kann an ihnen
    // nichts prüfen und behauptet es auch nicht; der Anwender gibt selbst frei.
    verstanden: 'Verstanden, weiter',
    // Seit 4T-0843, neben der Übung, sobald die Lektion geschafft ist.
    weiter: 'Weiter mit Lektion {nummer}',
    ueberspringen: 'Überspringen',
    ueberspringenWirklich:
      'Die Lektion gilt danach nicht als abgeschlossen, gibt die folgende aber frei. Fortfahren?',
    // Der freie Einstieg, 4T-0207. **Die Rückfrage nennt die Folge für den
    // Fortschritt**, denn genau sie unterscheidet den Einstieg vom Blättern:
    // Übersprungen ist nicht abgeschlossen, und der Anwender soll das vorher
    // wissen und nicht erst an der Zählung bemerken.
    einsteigen: 'Hier einsteigen',
    einsteigenWirklich:
      'Die noch offenen Lektionen vor dieser gelten danach als übersprungen und nicht als abgeschlossen. Was schon abgeschlossen ist, bleibt es. Hier einsteigen?',
    eingestiegen: 'Übersprungen, worauf diese Lektion aufbaut: {liste}. Die Übung ist jetzt frei.',
    anwendungen: '{getan} von {verlangt} gelungenen Anwendungen',
    abgeschlossen: 'Diese Lektion ist abgeschlossen.',
    uebersprungen: 'Diese Lektion ist übersprungen. Sie lässt sich jederzeit nachholen.',
    bisher: 'Bisher {stand}.',
    // **Der Satz nennt den Weg**, seit 4T-0207. Er sagte bis dahin nur, wann die
    // Lektion frei wird, und an einer gesperrten Stelle war keine Bedienung zu
    // sehen, die das änderte.
    gesperrt:
      'Diese Lektion wird frei, sobald die vorige steht, oder sofort mit «Hier einsteigen».',
    // Die Zustände der Übersicht, angesprochen über pfad.zustand.${zustand}.
    zustand: {
      abgeschlossen: 'abgeschlossen',
      uebersprungen: 'übersprungen',
      offen: 'offen',
      gesperrt: 'gesperrt',
    },
    begonnen: 'Die Übungslage steht. Drehe die Schichten, bis {ziel}.',
    geschafft: 'Geschafft. {getan} von {verlangt} Anwendungen.',
    fertig: 'Geschafft. Diese Lektion ist abgeschlossen.',
    // Der Abschluss des ganzen Weges, aus 4T-0051. Er verdient einen eigenen
    // Satz: Es ist das Ziel des Programms und nicht das einer Lektion.
    wegFertig: 'Geschafft. Der ganze Weg ist abgeschlossen. Du kannst den Zauberwürfel lösen.',
    freigegeben: 'Geschafft. Frei ist jetzt Lektion {nummer}, {name}.',
    bautAufDiese: 'Darauf bauen auf: {liste}.',
    // Die Hilfe der Lektion 9. Sie nennt den Schritt und die Lektion, in der er
    // steht, und keine einzige Zugfolge; wer sie nachsehen will, geht dorthin
    // zurück. Der Verweis auf die Lektion ist deshalb der eigentliche Inhalt.
    hilfe: 'Was ist als Nächstes dran?',
    hilfeSchritt: 'Schritt {nummer} von {von}: {name}. Nachzulesen in Lektion {lektion}.',
    hilfeGeloest: 'Der Würfel ist gelöst. Es bleibt nichts zu tun.',
    hilfeMisslungen: 'Die Auskunft ist nicht zustande gekommen.',
    hilfeGedreht: 'Die Hilfe ruht, solange die Mitte oben nicht gelb ist.',
    // Der Weg zurück aus einer Lektion in die Lösung, aus 4T-0052. Er steht in
    // der Reihe der Navigation und nennt kein Ziel: Zurück geht es dorthin, wo
    // der Sprung begann, und das ist der Schritt, den der Anwender gerade
    // nachgeschlagen hat.
    zurLoesung: 'Zurück zur Lösung',
  },

  // Die Wiedergabe einer Lösung. Die Beschriftungen sind Wörter und keine
  // Zeichen: Ein Symbolsatz für Anfang, Schritt und Zug wäre ohne Legende
  // nicht zu unterscheiden, und die Legende wäre der zweite Ort, an dem
  // dasselbe steht.
  // Die Bedienung des Übergangs zum Verfahren CFOP, aus 4T-0120.
  //
  // **Ein eigener Zweig neben `pfad` und nicht darin.** Gemessen nennen elf der
  // 31 Bausteine von `pfad` das Wort Lektion, in beiden Sprachen dieselben elf,
  // darunter die Zählung, beide Nachbarn und alle drei Zustandssätze. Sie so zu
  // weiten, dass eine Stufe hindurchpasst, machte sie unbestimmter, ohne einen
  // einzigen Baustein zu sparen.
  //
  // Der Zweig trägt allein die Bedienung. Was eine Stufe inhaltlich ist, steht
  // in `stufe`, und was ein Fall ist, in `fall`. Dieselbe Trennung wie zwischen
  // `pfad` und `lektion`, und aus demselben Grund: Ein Bedientext unter einem
  // dynamisch angesprochenen Zweig könnte unbemerkt verwaisen.
  // Das Karteikarten-Training, 4T-0138. Ein eigener Zweig und keine Erweiterung
  // von `uebergang`: Dort geht es um den Weg durch die vier Stufen, hier um das
  // Üben an ihren Fällen. Geliehen wird allein `uebergang.zaehlung` für den
  // vorgelesenen Namen eines Segments, weil «Stufe 1» dort schon steht.
  training: {
    stufeMarke: 'Aus welcher Stufe',
    formMarke: 'Was geübt wird',
    // Die beiden Übungsformen aus `lessons/exercise.js`, angesprochen über
    // training.form.${kennung}. **Die Trennung ist eine Anforderung der Phase**
    // und keine Verfeinerung: Ein Übungsmodus, der beides in einem Durchgang
    // prüft, sagt bei einem Fehler nicht, woran es lag.
    form: {
      recognition: 'Erkennen',
      execution: 'Ausführen',
    },
    // Der Zustand steht im vorgelesenen Namen und nicht nur in der Darstellung.
    // Ein abgeschaltetes Segment ist für die Vorlesehilfe sonst nur ein
    // Segment, das sich nicht drücken lässt, und der Grund bliebe offen.
    frei: 'frei',
    nochGesperrt: 'noch gesperrt',
    // Was die Wahl bewirkt, bevor der erste Druck fällt. Die Übung darunter
    // ist seit 4T-0139 ihre zweite Wirkung.
    umfang: '{titel} · {faelle} Fälle',
    // Die Erkennungsübung, 4T-0139. **Drei Beschriftungen für eine
    // Schaltfläche**, weil sie drei Sachen tut: anfangen, überspringen,
    // weitermachen.
    aufgabeStellen: 'Aufgabe stellen',
    andereAufgabe: 'Andere Aufgabe',
    naechsteAufgabe: 'Nächste Aufgabe',
    // Die Frage steht über den Namen und wird zugleich der vorgelesene Name
    // ihrer Gruppe. Ohne sie wären die Schaltflächen eine Liste ohne Anlass.
    frage: 'Welcher Fall liegt vor?',
    // Die Ausführungsübung, 4T-0141. **Die Aufforderung nennt den Fall**, denn
    // wer eine Zugfolge ausführen soll, muss wissen, welche. Sie steht an
    // derselben Stelle wie die Frage der Erkennung: Beide sagen, was zu tun
    // ist, und zwei Stellen dafür liefen einander davon.
    auftrag: 'Führe am Würfel die Zugfolge aus für: {name}',
    // **Die Schaltfläche sagt, was sie tut, und nicht, was danach kommt.**
    // «Lösung zeigen» wäre der falsche Name: Sie bucht einen Fehlversuch, und
    // die Folge zeigt sie erst mit dem nächsten Task.
    aufgeben: 'Aufgeben',
    // **Der Name steht in jedem Urteil.** Bei einem Fehler ist er die
    // Auskunft, die zählt; bei einem Treffer bestätigt er, worauf der Anwender
    // getippt hat.
    richtig: 'Richtig: {name}',
    falsch: 'Nicht getroffen. Richtig war: {name}',
    // Die beiden Urteile der Ausführung, 4T-0141. Sie sind eigene Bausteine
    // und keine Wiederverwendung der beiden darüber: «Nicht getroffen» spräche
    // von einer Benennung, die hier niemand vorgenommen hat, und der Fall war
    // von Anfang an genannt.
    geschafft: 'Geschafft: {name}',
    aufgegeben: 'Aufgegeben. Der Versuch zählt als Fehlversuch: {name}',
    // Die Auskunft nach einem aufgegebenen Versuch, 4T-0142. **Marken und
    // keine Sätze**, denn was folgt, ist die Sache selbst. Seit 4T-0738 in der
    // Reihenfolge der Arbeit: das Merkmal, der erste Absatz des Bildes, seit
    // 4T-0716, weil der Absatz zur Ausrichtung sich oft auf die Seitenfläche
    // oder das Paar bezieht, das es nennt; dann die Ausrichtung; zuletzt die
    // Zugfolge in Notation. **Die Marke der Ausrichtung nennt die Zugfolge**:
    // «vorher» allein stünde über dem Merkmal und läse sich als «vor dem
    // Erkennen».
    erkennungMarke: 'Woran der Fall zu erkennen ist',
    ausrichtungMarke: 'So wird vor der Zugfolge ausgerichtet',
    folgeMarke: 'Die Zugfolge',
    // **Die Schaltfläche sagt, was sie tut.** Sie legt dieselbe Lage noch einmal
    // auf und zählt einen neuen Versuch; «Wiederherstellen» spräche von der Lage
    // und verschwiege den Versuch.
    wiederholen: 'Noch einmal versuchen',
    // Die Merkmale nach einem Fehler, 4T-0140, angesprochen über
    // training.merkmal.${rolle}. **Beide nennen den Namen mit**, obwohl das
    // Urteil darüber den gesuchten schon nennt: Ohne ihn wären es zwei Absätze
    // ohne Zuordnung, und gerade ihre Gegenüberstellung ist der Nutzen.
    //
    // **Anredefrei**, wie der Bestand es überwiegend hält. «Die gegebene
    // Antwort» sagt dasselbe wie «Ihre Antwort» und passt zu beiden Anreden,
    // die im Sprachbaum je zweimal vorkommen.
    merkmal: {
      gesucht: 'Der gesuchte Fall: {name}',
      genannt: 'Die gegebene Antwort: {name}',
    },
    // Die Messwerte je Fall, 4T-0143. **Die Marke fragt nach dem Stand und
    // nennt nicht die Größe**, denn danach sucht der Anwender: Er will wissen,
    // wo er steht, und nicht, welche Zahl das Programm führt.
    messwerteMarke: 'Wie sicher sitzt jeder Fall',
    // **Die Erklärung ist nötig, weil die Zelle kurz ist.** Zwei Zahlen mit
    // einem Schrägstrich sind ohne sie eine Schreibweise zum Erraten.
    messwerteErklaerung:
      'Die erste Zahl nennt die Versuche, die zweite davon die Fehlversuche. Aufgeben zählt als Fehlversuch.',
    messwerteFall: 'Fall',
    // Der vorgelesene Name einer Zelle, denn «3 / 1» liest die Vorlesehilfe
    // als drei Schrägstrich eins.
    //
    // **Der Wortlaut steht vor der Zahl und nicht dahinter**, und das ist keine
    // Geschmacksfrage: Nachgestellt verlangte er den richtigen Numerus, und
    // «1 Versuche, davon 1 Fehlversuche» ist der häufigste Fall überhaupt, denn
    // jeder Fall geht einmal durch ihn hindurch. Vier Bausteine für die vier
    // Kombinationen wären der Preis; vorangestellt stellt sich die Frage nicht.
    messwertGelesen: 'Versuche: {versuche}, Fehlversuche: {fehler}',
    // **Ein nie geübter Fall trägt einen eigenen Wortlaut und keine zwei
    // Nullen**, entschieden vom Product Owner am 2026-09-02: «nie angefasst»
    // und «zweimal versucht, nie gescheitert» sind zwei Zustände.
    messwertLeer: 'noch nicht geübt',
    // Das Zurücksetzen, 4T-0144. **Die Schaltfläche sagt, was sie tut, und
    // nennt den Gegenstand**: «Zurücksetzen» allein ließe offen, ob es die
    // Zahlen sind oder der Lernfortschritt.
    zuruecksetzen: 'Messwerte zurücksetzen',
    // Der Zustand steht im vorgelesenen Namen, wie bei den Segmenten der
    // Stufenwahl. Eine gesperrte Schaltfläche sagt für sich nicht, warum.
    zuruecksetzenBereit: 'setzt die Zahlen dieser Stufe zurück',
    zuruecksetzenLeer: 'nichts zurückzusetzen, hier ist noch nichts geübt',
    // **Die Rückfrage nennt den Umfang und die Zusage.** Sie nennt die Stufe,
    // damit niemand die Zahlen einer anderen verliert, und sie sagt zu, dass
    // der Lernfortschritt bleibt; sonst wäre sie von «Fortschritt löschen»
    // nicht zu unterscheiden.
    zuruecksetzenWirklich:
      'Die Messwerte der Stufe «{titel}» werden für beide Übungsformen gelöscht. Der Lernfortschritt bleibt erhalten, also welche Fälle bereits gelungen sind. Fortfahren?',
    // Seit 4T-0277: Teilt die Stufe Fälle mit einem anderen Weg, gelten dort
    // dieselben Zahlen, und sie gehen mit verloren.
    zuruecksetzenGeteilt:
      'Die Messwerte der Stufe «{titel}» werden für beide Übungsformen gelöscht, auch für die Fälle, die sie mit {pfade} teilt; dort gelten dieselben Zahlen. Der Lernfortschritt bleibt erhalten, also welche Fälle bereits gelungen sind. Fortfahren?',
    gesperrt:
      'Zum Üben ist noch keine Stufe frei. Die erste wird frei, sobald der Lernpfad abgeschlossen oder übersprungen ist, oder sofort mit «Hier einsteigen» weiter oben.',
    // Warum hier zwei Stufen stehen und im Übergang vier. Der Satz sagt
    // zugleich etwas Richtiges über die beiden anderen und nicht nur, dass sie
    // fehlen.
    nurFaelle:
      'Hier übst du die Stufen, die aus einzelnen Fällen bestehen. Was unter «Ausführen» gelingt, steht auch in der Liste der Stufe als gelungen; «Erkennen» übt allein den Blick. Die übrigen Stufen übst du weiter oben mit «Übung beginnen».',
  },

  // Die Übung schlechter Kanten, 4T-0312, für S-0069. **Ein eigener Block und
  // kein Fall des Trainings**: Gefragt ist hier keine Lage aus dem Bestand,
  // sondern eine Menge von Kanten, und die Antwort ist eine Auswahl.
  kantenuebung: {
    titel: 'Schlechte Kanten erkennen',
    erklaerung:
      'Diese Übung gehört zu Roux und ZZ, für CFOP brauchst du sie nicht. Das Programm legt eine Lage auf. Wähle unten jede Kante aus, die schlecht ist, und drücke dann «Prüfen». Den Blick darfst du drehen, die Schichten nicht. Die Plätze heißen so, wie der Würfel gerade gehalten wird.',
    // Was das Wort heißt, seit 4T-0844, je Achse und in der Fassung des Stufentextes.
    // Bis dahin stand es allein dort, und die Übung fragte nach einem Wort, das hier
    // niemand erklärte.
    schlecht: {
      roux: 'Schlecht ist eine Kante hier, wenn es eine Vierteldrehung der mittleren Scheibe braucht, um sie richtig herum an ihren Platz zu bringen. Steht die Scheibe um ein Viertel versetzt, denke sie dir zuerst gerade.',
      zz: 'Schlecht ist eine Kante hier, wenn es eine Vierteldrehung vorn oder hinten braucht, um sie richtig herum an ihren Platz zu bringen.',
    },
    // Die Achse heißt nach dem Weg, der sie lehrt; die Namen kommen aus
    // `bereich`.
    achseMarke: 'Gute und schlechte Kanten nach',
    aufgabeStellen: 'Aufgabe stellen',
    andereAufgabe: 'Andere Aufgabe',
    pruefen: 'Prüfen',
    // **«Auch keine» steht in der Frage**, denn null schlechte Kanten ist eine
    // richtige Antwort, und ohne den Satz sähe «Prüfen» ohne Auswahl wie ein
    // Bedienfehler aus.
    frage: 'Welche Kanten sind schlecht? Es können auch keine sein.',
    richtig: 'Richtig erkannt.',
    falsch: 'Nicht ganz. Diese Kanten hast du falsch eingeschätzt:',
    // Je falsch eingestufter Kante ein Satz, gefolgt von der Regel ihres
    // Platzes. Beide Bausteine enden mit einem Punkt, damit der Satz mit der
    // Regel zusammen gelesen werden kann.
    warSchlecht: 'Die Kante {platz} war schlecht.',
    warGut: 'Die Kante {platz} war gut.',
    // Das Merkmal der Lage je falsch eingestufter Kante, 4T-0315, angesprochen
    // über kantenuebung.lage.zz.${ein|zwei} und kantenuebung.lage.roux.${regel}.
    // **Es steht vor der Regel**, denn es sagt, was an dieser Lage zu sehen
    // war; die Regel darunter sagt, warum es zählt.
    lage: {
      zz: {
        ein: 'Ihr Feld {ort} zeigt die Farbe der Mitte {mitte}.',
        zwei: 'Ihr Feld {ort} zeigt die Farbe der Mitte {mitte}, ihr Feld {ort2} die der Mitte {mitte2}.',
      },
      roux: {
        seitlich: 'Ihr Feld in der Farbe der {farbe} zeigt {richtung}.',
        scheibe:
          'Ihr Feld in der Farbe der {farbe} zeigt {richtung}; die Mitten in den Farben der Ober- und Unterseite stehen {achse}.',
      },
    },
    // Wo ein Feld liegt und welche Mitte gemeint ist. Im Deutschen dieselben
    // Wörter, im Englischen nicht; deshalb zwei Bäume.
    ort: { U: 'oben', D: 'unten', F: 'vorn', B: 'hinten', L: 'links', R: 'rechts' },
    mitte: { U: 'oben', D: 'unten', F: 'vorn', B: 'hinten', L: 'links', R: 'rechts' },
    richtung: {
      U: 'nach oben',
      D: 'nach unten',
      F: 'nach vorn',
      B: 'nach hinten',
      L: 'nach links',
      R: 'nach rechts',
    },
    farbe: { U: 'Oberseite', D: 'Unterseite' },
    mittenAchse: { U: 'oben und unten', F: 'vorn und hinten' },
    // Die Regeln stehen unter den Merkmalen einmal je Regel, seit 4T-0315.
    regelMarke: 'Woran man es erkennt',
    // Die Regeln aus den Stufentexten, je Achse zwei, angesprochen über
    // kantenuebung.regel.${achse}.${regel}, nach `ruleForPlace`.
    regel: {
      roux: {
        // **Die Farben heißen nach den Seiten und werden an Ecken und Blöcken
        // gezeigt**, Befund 3 aus 4T-0314: Die Mitte oben trägt bei versetzter
        // Scheibe eine andere Farbe, und wer an ihr liest, urteilt oben links
        // und rechts umgekehrt.
        seitlich:
          'Oben links und oben rechts ist eine Kante gut, wenn ihr Feld in der Farbe der Ober- oder Unterseite nach oben oder unten zeigt. Diese Farben zeigen die Ecken oben nach oben und die Blöcke nach unten; die Mitte oben trägt sie bei um ein Viertel versetzter Scheibe nicht.',
        scheibe:
          'In der mittleren Scheibe ist eine Kante gut, wenn ihr Feld in der Farbe der Ober- oder Unterseite zur selben Achse zeigt wie die beiden Mitten in diesen Farben: nach oben oder unten bei gerade oder halb gedrehter Scheibe, nach vorn oder hinten, wenn sie um ein Viertel versetzt steht.',
      },
      zz: {
        obenUnten:
          'Bei den acht Kanten oben und unten, deren Platz mit «oben» oder «unten» beginnt, ist das Bezugsfeld ihr Feld oben oder unten. Schlecht ist die Kante, wenn es die Farbe der Mitte links oder rechts zeigt, oder die Farbe der Mitte vorn oder hinten, während das andere Feld die Farbe der Mitte oben oder unten zeigt.',
        mitte:
          'Bei den vier Kanten der Mittelschicht, vorn rechts, vorn links, hinten links und hinten rechts, ist das Bezugsfeld ihr Feld vorn oder hinten. Schlecht ist die Kante, wenn es die Farbe der Mitte links oder rechts zeigt, oder die Farbe der Mitte vorn oder hinten, während das andere Feld die Farbe der Mitte oben oder unten zeigt.',
      },
    },
    // **Die Quote nennt Treffer und Versuche**, nicht Fehler: Wer erkennen
    // lernt, will wissen, wie oft es gelingt.
    quote: '{achse}: {richtig} von {versuche} richtig',
    quoteLeer: '{achse}: noch nicht geübt',
    // Angesprochen über kantenuebung.hinweis.${hinweis}.
    hinweis: {
      gedreht:
        'Die Aufgabe ist beendet und zählt nicht, weil der Würfel gedreht wurde. Gefragt ist die Lage, wie sie aufgelegt wurde.',
    },
    // Die zwölf Plätze, wie der Anwender sie sieht.
    platz: {
      UR: 'oben rechts',
      UF: 'oben vorn',
      UL: 'oben links',
      UB: 'oben hinten',
      DR: 'unten rechts',
      DF: 'unten vorn',
      DL: 'unten links',
      DB: 'unten hinten',
      FR: 'vorn rechts',
      FL: 'vorn links',
      BL: 'hinten links',
      BR: 'hinten rechts',
    },
  },

  // Der Bereich der Zeitnahme, 4T-0147.
  zeitnahme: {
    // Das Zeichen zwischen Sekunde und Bruchteil. **Es steht im Sprachbaum und
    // nicht in der Rechnung**, denn es ist eine Sprachfrage: Im Deutschen
    // trennt das Komma, im Englischen der Punkt.
    trenner: ',',
    // Die beiden Messarten, benannt nach dem Stück, an dem gemessen wird. Sie
    // hießen bis 4T-0627 «Wege», wie CFOP, Roux und ZZ. **Ein Wortlaut für
    // beide Stellen**, die Schaltfläche und die Marke über der laufenden Uhr;
    // ein zweiter liefe dem ersten davon.
    weg: {
      screen: 'Am Bildschirm',
      ownCube: 'Am eigenen Würfel',
    },
    los: 'Los',
    // **Nicht «Los»**, denn der steht schon für den Beginn des Durchgangs. Zwei
    // Griffe mit demselben Wort an derselben Stelle wären eine Bedienung, die
    // man ausprobieren muss.
    jetzt: 'Jetzt starten',
    fertig: 'Fertig',
    abbrechen: 'Abbrechen',
    // Was im großen Zahlenfeld steht. **Die verstrichene Zeit nackt, die
    // verbleibende mit ihrer Einheit**: Jene wächst und ist als Uhr zu lesen,
    // diese ist eine Frist, und «15» allein ließe offen, worin sie zählt.
    uhrWert: {
      verstrichen: '{zeit}',
      verbleibend: '{zeit} s',
    },
    // Der vorgelesene Name des Feldes. Es zeigt eine nackte Zahl, und ohne ihn
    // sagte die Vorlesehilfe beim Anspringen «12,3» und sonst nichts. **Er
    // wechselt mit der Art**, denn dieselbe Stelle zeigt in der Inspektion die
    // verbleibende Frist, und «Verstrichene Zeit» wäre dort das Gegenteil.
    uhrMarke: {
      verstrichen: 'Verstrichene Zeit',
      verbleibend: 'Verbleibende Inspektionszeit',
    },
    // **Die Zeit nennt ihre Messart**, und das verlangt AK6 von S-0029: Zeiten
    // am Bildschirm und am eigenen Würfel werden getrennt ausgewiesen. Eine
    // nackte Zahl ließe zwei Durchgänge nebeneinander stehen, als wären sie
    // vergleichbar.
    //
    // **Keine Numerusform.** Die Zeit ist eine Dezimalzahl mit fester Einheit;
    // damit fällt der Fall, der im Bestand am häufigsten war, hier gar nicht
    // erst an.
    ergebnis: '{weg}: {zeit}',
    // Das Gebietskennzeichen für Datum und Uhrzeit, 4T-0153. **Es steht hier
    // und nicht in der Rechnung**, aus demselben Grund wie der Trenner
    // darüber: Wie ein Datum geschrieben wird, ist eine Sprachfrage.
    gebiet: 'de-DE',
    // Der Verlauf, 4T-0153. **«Meine Zeiten» und nicht «Verlauf»**, denn
    // «Verlauf» trägt in diesem Programm schon die Folge der Züge mit
    // Zurücknehmen und Wiederherstellen.
    verlaufMarke: 'Meine Zeiten',
    // **Die Erklärung sagt, warum getrennt gerechnet wird**, und nicht, was
    // eine Bestzeit ist. Ohne sie sähe die Aufteilung nach zwei Listen
    // desselben Gegenstands aus.
    verlaufErklaerung:
      'Beide Messarten werden getrennt geführt, und in jeder jedes Verfahren für sich. Eine Zeit am Bildschirm und eine am eigenen Würfel sind nicht vergleichbar, und ebenso wenig eine Zeit nach einem Verfahren mit einer nach einem anderen.',
    verlaufLeer: 'In dieser Messart ist noch kein Versuch gemessen.',
    verlaufBestzeit: 'Bestzeit',
    verlaufSchnitt: 'Schnitt aus {fenster}',
    // **Ein Durchschnitt mit zu wenigen Versuchen ist kein Wert.** Das Vorbild
    // ist «noch nicht geübt» im Training, und der Grund ist derselbe: Eine
    // Zahl, die «Schnitt aus 12» heißt und über vier Versuche läuft, belügt den
    // Anwender.
    verlaufKeinWert: 'noch zu wenige Versuche',
    // Das Verfahren am Versuch, 4T-0307. Die Namen der Verfahren sind die der
    // Wege unter `bereich`; hier stehen allein die Marke der Wahl und der
    // Name für einen Versuch, der keines nennt, etwa einen aus Release 2.
    verfahrenMarke: 'Gelöst nach',
    verfahrenOhne: 'Ohne Angabe',
    // Eine abgelegte Zeit mit ihrer Einheit. **Derselbe Baustein für die
    // Kennzahlen und die Liste**; ein zweiter liefe dem ersten davon.
    verlaufZeit: '{zeit}',
    verlaufSpalte: {
      nummer: 'Versuch',
      verfahren: 'Verfahren',
      zeit: 'Zeit',
      zeitpunkt: 'Zeitpunkt',
    },
    // Der vorgelesene Name einer Zeile. **Er steht an der Zelle mit der Zeit**,
    // wie bei den Messwerten je Fall: Eine Reihe aus drei Zahlen liest die
    // Vorlesehilfe sonst als drei Zahlenkolonnen.
    verlaufGelesen: 'Versuch {nummer}: {zeit}, gemessen am {zeitpunkt}',
    // Der vorgelesene Name der Bestzeit. **Sie nennt ihren Durchgang**, denn
    // sie wird über alle abgelegten Versuche gerechnet und kann älter sein als
    // die Liste darunter.
    verlaufBestzeitGelesen: 'Bestzeit {zeit}, Versuch {nummer}, gemessen am {zeitpunkt}',
    // **Die Gesamtzahl und nicht die Differenz.** Wer zwölf Zeilen sieht und
    // vierzig gemessen hat, will die vierzig wissen und nicht die
    // achtundzwanzig, die fehlen.
    verlaufMehr: 'Angezeigt sind die letzten {gezeigt} von {gesamt} gemessenen Versuchen.',
    // Das Verwerfen, 4T-0154. **Ein Wort und kein Satz**, denn der Griff steht
    // zwölfmal untereinander; welchen Versuch er trifft, sagt der vorgelesene
    // Name darunter.
    verlaufVerwerfen: 'verwerfen',
    verlaufVerwerfenGelesen: 'Versuch {nummer} verwerfen',
    // **Kein Numerus im Wortlaut.** «Alle Zeiten» spricht vom Bestand und
    // nicht von einer Zahl; damit fällt der Fall gar nicht erst an.
    verlaufLoeschen: 'Alle Zeiten löschen',
    // Die Ankündigung nennt ihren Gegenstand beim Namen, wie beim Löschen des
    // Fortschritts und beim Zurücksetzen der Messwerte. **Sie nennt auch, was
    // bleibt**, denn der Lernfortschritt hängt nicht an den Zeiten.
    verlaufLoeschenWirklich:
      'Alle gemessenen Zeiten löschen, in beiden Messarten? Bestzeit und Durchschnitte sind danach fort. Der Lernfortschritt bleibt.',
    verlaufLoeschenBereit: 'löscht die gemessenen Zeiten beider Messarten',
    verlaufLoeschenLeer: 'gesperrt, weil keine Zeit aufgezeichnet ist',
    // Der Hinweis hängt am Schritt und an der Messart. **Die beiden Messarten
    // verlangen Verschiedenes:** Am Bildschirm hält die Uhr von selbst an, am
    // eigenen Würfel drückt der Anwender. Ein Hinweis für beide träfe keinen.
    hinweis: {
      bereit:
        'Bei «Am Bildschirm» verwürfelt das Programm den Würfel, bei «Am eigenen Würfel» nennt es dir die Züge dafür.',
      fertig: 'Ein neuer Durchgang beginnt mit «Am Bildschirm» oder «Am eigenen Würfel».',
      vorbereitet: {
        screen:
          'Die Lage steht. «Los» beginnt den Versuch, mit der Inspektionszeit, wenn sie eingestellt ist.',
        ownCube:
          'Über «Los» steht die Verwürfelung in Notation. Halte deinen gelösten Würfel mit Gelb oben und Orange rechts, drehe sie nach, dann «Los».',
      },
      // Die Inspektionszeit, 4T-0148. **Keine Zahl im Satz**, obwohl die Frist
      // eine ist: Sie steht im Zahlenfeld darüber, und ein Satz mit Zahl
      // verlangte vier Bausteine je Sprache oder eine falsche Numerusform.
      inspektion: {
        screen: 'Sieh dir die Lage an. Die Uhr startet von selbst, «Jetzt starten» sofort.',
        ownCube:
          'Nimm den Würfel in die Hand und sieh dir die Lage an. Die Uhr startet von selbst, «Jetzt starten» sofort.',
      },
      laeuft: {
        screen: 'Die Uhr hält von selbst an, sobald der Würfel gelöst ist.',
        ownCube: '«Fertig» hält die Uhr an.',
      },
    },
  },

  // Die Gegenüberstellung der Verfahren, 4T-0334, nach Abschnitt 14 des
  // Didaktik-Konzepts. **Kein Satz wertet**, 14.6; ein Wächter in
  // `test/view/vergleich.test.js` hält es. **Keine Zahl im Wortlaut**, außer
  // in den Sätzen, was neu ist: Alle Zahlen kommen aus der Rechnung.
  vergleich: {
    titel: 'Die Verfahren im Vergleich',
    erklaerung:
      'Vier Verfahren, je mit ihren Schritten in der Reihenfolge des Lösens. «gelernt» heißt: Zu jedem Fall lernst du eine Zugfolge. «erklärt» heißt: Du lernst eine Denkweise, ohne Liste von Fällen.',
    schritteMarke: 'Schritte',
    art: {
      learned: 'gelernt',
      explained: 'erklärt',
    },
    artGetrennt: 'geführt {gefuehrt}, im vollen Umfang {voll}',
    faelleEine: 'Zugfolgen: {anzahl}.',
    faelle: 'Fälle: {gefuehrt} geführt, {voll} im vollen Umfang, jeder mit eigener Zugfolge.',
    ausAnfaenger:
      'Davon mit einer Folge aus dem Anfängerverfahren: {gefuehrt} geführt, {voll} im vollen Umfang.',
    beiCfop:
      'Davon mit einer Folge, die bei CFOP steht: {gefuehrt} geführt, {voll} im vollen Umfang.',
    neuMarke: 'Neu gegenüber dem Anfängerverfahren',
    neu: {
      beginner:
        'nichts, es ist der Ausgangspunkt. Die drei übrigen Verfahren setzen es voraus und sonst nichts.',
      cfop: 'das Kreuz vorab geplant, die ersten beiden Schichten Paar für Paar statt Stein für Stein, und die letzte Schicht in zwei Schritten, Orientieren und Setzen, im vollen Umfang je in einem Blick.',
      roux: 'zwei Blöcke links und rechts statt ganzer Schichten, die Ecken oben vor den Kanten oben, der Zug M für die mittlere Scheibe, und die letzten sechs Kanten als Denkweise statt einer Liste von Fällen.',
      zz: 'alle Kanten werden vorweg gut gemacht und unten eine Linie gelegt; danach entstehen die Blöcke ohne Vierteldrehung vorn und hinten, und die letzte Schicht kommt ohne das Orientieren der Kanten aus.',
    },
    ausbauZz:
      'Für Fortgeschrittene gibt es einen Ausbau: die ganze letzte Schicht mit einer einzigen Zugfolge lösen. Dafür sind {anzahl} Fälle zu unterscheiden. Das Programm lehrt ihn nicht.',
    zeitenMarke: 'Eigene Zeiten',
    zeit: '{weg}: Bestzeit {bestzeit}, Schnitt aus {fenster}: {schnitt}',
    zeitOhneSchnitt: '{weg}: Bestzeit {bestzeit}',
    keineZeiten: 'Noch keine Zeiten mit diesem Verfahren.',
    ohneVerfahren:
      'Dazu {anzahl} Versuche ohne Angabe des Verfahrens, aus der Zeit, bevor das Programm es festhielt. Sie stehen im Verlauf der Zeitnahme.',
    // Die Einzahl, seit 4T-0345: «Dazu 1 Versuche» stand vorher da.
    ohneVerfahrenEiner:
      'Dazu ein Versuch ohne Angabe des Verfahrens, aus der Zeit, bevor das Programm es festhielt. Er steht im Verlauf der Zeitnahme.',
    fehlt:
      'Nicht aufgeführt ist, wie viele Züge eine ganze Lösung braucht und wie lange andere dafür brauchen: Die Züge hat das Programm nicht für jedes Verfahren gemessen, die Zeiten anderer kennt es nicht. Deine eigenen Zeiten stehen bei jedem Verfahren.',
    // Die Entscheidungshilfe, 4T-0339, nach Abschnitt 15 des Didaktik-Konzepts;
    // die Fragen seit 4T-0342. **Jeder Grund steht nach der Antwort**, mit
    // einem Doppelpunkt davor und klein beginnend, die Antwort seit 4T-0349
    // in Anführungszeichen: «Ja»: alle 28 Fälle …
    hilfe: {
      titel: 'Welcher Weg passt zu dir?',
      erklaerung:
        'Drei Fragen nach dir. Der Vorschlag nennt die Wege, die zu den meisten deiner Antworten passen, und warum, mit den Zahlen von oben. Er wählt nichts und merkt sich nichts.',
      frage: {
        cfopFull: 'Kannst du CFOP im vollen Umfang?',
        memorize: 'Wie viele Zugfolgen magst du lernen?',
        order: 'Wie soll der Ablauf sein?',
      },
      antwort: {
        notYet: 'Nein, noch nicht',
        yes: 'Ja',
        fewestFirst: 'Für den Anfang möglichst wenige',
        fewestLongTerm: 'Auf Dauer möglichst wenige',
        many: 'Gern viele',
        either: 'Ist mir gleich',
        layersFirst:
          'Wie beim Anfängerverfahren: erst die ersten beiden Schichten, dann die letzte',
        blocks: 'Gern anders: zwei Blöcke, zuletzt sechs Kanten mit der mittleren Scheibe',
      },
      neuBeginnen: 'Neu beginnen',
      offen: 'Sobald alle drei Fragen beantwortet sind, steht hier ein Vorschlag.',
      // Der Kopf sagt, zu wie vielen Antworten der Vorschlag passt, seit
      // 4T-0342: Nicht jeder vorgeschlagene Weg passt zu allen.
      passt: 'Zu {anzahl} passt:',
      gleichGut: 'Zu {anzahl} passen gleich gut:',
      anzahl: {
        1: 'einer der drei Antworten',
        2: 'zwei der drei Antworten',
        3: 'allen drei Antworten',
      },
      gruende: 'Was passt',
      nichtPassend: 'Was nicht passt',
      grund: {
        beginnerOnly: 'der Weg setzt das Anfängerverfahren voraus und sonst nichts.',
        cfopItself: 'du kennst seine {full} Fälle im vollen Umfang schon.',
        cfopAll: 'alle {full} Fälle im vollen Umfang haben eine Folge, die bei CFOP steht.',
        cfopPart:
          'von {full} Fällen im vollen Umfang haben {sharedFull} eine Folge, die bei CFOP steht.',
        fewestFirst: '{reduced} Fälle im geführten Umfang, die kleinste Zahl der drei Wege.',
        moreFirst:
          '{reduced} Fälle im geführten Umfang; die kleinste Zahl der drei Wege ist {fewest}.',
        fewestLongTerm: '{full} Fälle im vollen Umfang, die kleinste Zahl der drei Wege.',
        moreLongTerm:
          '{full} Fälle im vollen Umfang; die kleinste Zahl der drei Wege ist {fewest}.',
        most: '{full} Fälle im vollen Umfang, die größte Zahl der drei Wege.',
        notMost: '{full} Fälle im vollen Umfang; die größte Zahl der drei Wege ist {most}.',
        // **Die Gründe zum Ablauf sagen eine Tatsache über das Ende des
        // Weges**, seit 4T-0356; bis 4T-0349 wiederholten sie die Antwort.
        // Nicht über das Bauen: ZZ beginnt mit Kantenorientierung und Linie
        // und baut Blöcke wie Roux, gemeinsam mit dem Anfängerverfahren hat es
        // nur die ganze letzte Schicht. Bei Roux ist vor den letzten sechs
        // Kanten keine Schicht fertig, denn unten fehlen die Kanten vorn und
        // hinten. Beide Sätze tragen auch unter «Was nicht passt».
        layers: 'zuletzt bleibt eine ganze Schicht, wie beim Anfängerverfahren.',
        blocks: 'vor dem letzten Schritt ist keine Schicht ganz fertig.',
      },
      // Die Antwort in Anführungszeichen, seit 4T-0349: Sie trägt selbst
      // einen Doppelpunkt, der sonst mit dem vor dem Grund zusammenfiele.
      zeile: '«{antwort}»: {grund}',
      hinweis: 'Gewählt wird darunter bei «Weg wählen»; die Hilfe ändert dort nichts.',
    },
  },

  uebergang: {
    // Der Titel des Bereichs je Weg, seit 4T-0928, angesprochen über uebergang.titel.${weg}.
    titel: { cfop: 'CFOP lernen', roux: 'Roux lernen', zz: 'ZZ lernen' },
    // Wie man hier lernt, angesprochen über uebergang.einleitung.${gesperrtDurch} oder `offen`.
    einleitung: {
      offen:
        'So lernst du {verfahren}: Stufe für Stufe. Lies den Text der Stufe und drücke «Übung beginnen». Dann liegt eine Lage auf dem Würfel, und darunter steht, was zu erreichen ist. Hat die Stufe Fälle, steht unten ihre Liste: Ein Druck auf einen Fall legt genau ihn auf, mit seiner Zugfolge.',
      lernpfad:
        'Hier lernst du {verfahren}, Stufe für Stufe und mit Übungen am Würfel. Dafür solltest du den Würfel schon so lösen können, wie es der Lernpfad zeigt. Kannst du das, drücke «Hier einsteigen».',
      stufe:
        'Hier lernst du {verfahren}, Stufe für Stufe. Diese Stufe baut auf der vorigen auf. Kannst du die schon, drücke «Hier einsteigen».',
    },
    zaehlung: 'Stufe {nummer}',
    stand: '{abgeschlossen} von {gesamt} abgeschlossen',
    vorige: 'Vorige Stufe',
    naechste: 'Nächste Stufe',
    ueben: 'Übung beginnen',
    uebenNeu: 'Neue Übungslage',
    uebenGleich: 'Gleiche Übungslage',
    ueberspringen: 'Überspringen',
    einsteigen: 'Hier einsteigen',
    abgeschlossen: 'Diese Stufe ist abgeschlossen.',
    uebersprungen: 'Diese Stufe ist übersprungen. Sie lässt sich jederzeit nachholen.',
    bisher: 'Bisher {stand}.',
    // **Zwei Sätze und nicht einer**, seit 4T-0207. Die erste Stufe baut auf dem
    // Lernpfad auf und nicht auf einer vorigen Stufe, und ihr den gemeinsamen
    // Satz zu geben hieß, auf etwas zu verweisen, das es nicht gibt. Gefunden
    // im Abnahmelauf vom 2026-09-08. Angesprochen über
    // uebergang.gesperrt.${gesperrtDurch}.
    gesperrt: {
      lernpfad:
        'Diese Stufe wird frei, sobald der Lernpfad abgeschlossen oder übersprungen ist, oder sofort mit «Hier einsteigen».',
      stufe: 'Diese Stufe wird frei, sobald die vorige steht, oder sofort mit «Hier einsteigen».',
    },
    // Die Zustände der Übersicht, angesprochen über uebergang.zustand.${zustand}.
    zustand: {
      abgeschlossen: 'abgeschlossen',
      uebersprungen: 'übersprungen',
      offen: 'offen',
      gesperrt: 'gesperrt',
    },
    // Die beiden Maße aus Abschnitt 11.7 des Didaktik-Konzepts, nebeneinander,
    // weil sie Verschiedenes zählen: Fälle sind Bilder, die man erkennt,
    // Anwendungen sind Durchgänge, die man übt.
    deckung: '{getan} von {verlangt} Fällen gelungen',
    anwendungen: '{getan} von {verlangt} gelungenen Anwendungen',
    deckungMarke:
      'Die Fälle dieser Stufe im gewählten Umfang. Ein Druck auf einen Fall legt ihn zum Üben auf, mit Erklärung und Zugfolge.',
    // Der Stand je Fall steht im vorgelesenen Namen und nicht nur in der
    // Darstellung. Ohne ihn wäre die Liste für eine Vorlesehilfe eine Liste aus
    // Namen und sonst nichts.
    fallGelungen: 'gelungen',
    fallFehlt: 'fehlt noch',
    // Seit 4T-0274, S-0053 AK6: ein Fall, der in einem anderen Weg gelungen ist.
    fallAngerechnet: 'gelungen bei {pfad}',
    // Die Zugfolge steht auf der Schaltfläche und nicht dahinter. Zu lernen ist
    // sie selbst, und wer sie erst nach einem Druck zu sehen bekäme, lernte den
    // Druck und nicht die Folge.
    vorfuehren: 'Vorführen: {folge}',
    vorfuehrenAlternative: 'Alternative: {folge}',
    ohneFall: 'Am Würfel liegt gerade kein Fall dieser Stufe.',
    // Hinter diesem und dem nächsten Satz, wo die Übung schon frei ist, 4T-0906.
    uebungLegtAuf: 'Die Übung legt einen auf.',
    // Seit 4T-0303: Die Lage hat die Grundlage der Stufe noch nicht.
    ohneGrundlage:
      'An dieser Lage steht noch nicht, worauf diese Stufe aufbaut. Ihre Fälle setzen erst dort an.',
    // Seit 4T-0277, bei ZZ: Die Blicke setzen gute Kanten voraus.
    kantenSchlecht:
      'An dieser Lage sind Kanten oben gekippt. Die Fälle dieser Stufe setzen gute Kanten voraus; zuerst die Kanten oben mit Lektion 5 nach oben kippen.',
    // Die Wahl der Fassung, 4T-0171. **Die Marke steht hier und die Wahl bei
    // der Stufe**, seit 4T-0196: Dass es einen Umfang gibt, gilt allen Stufen;
    // was die beiden Umfänge sind, ist je Stufe verschieden. Die Bausteine
    // `fassung`, `fassungGewinn` und `rueckfall` stehen deshalb unter
    // `stufe.<Bezeichner>`.
    fassungMarke: 'Der Umfang dieser Stufe',
    // Die Wahl des Weges über Übergang und Training, seit 4T-0244.
    pfadWahl: 'Weg wählen',
    // Der Fall wird zurückgehalten, solange im Training eine Erkennungsübung
    // läuft, 4T-0139. **Ein anderer Satz als der darüber**, denn hier gibt es
    // sehr wohl einen Fall; er wird nur nicht genannt.
    verdeckt: 'Während einer Übungsaufgabe bleibt der Fall hier verborgen.',
    // Die Rückmeldungen der Bedienung, 4T-0121. Sie stehen hier und werden
    // nicht aus `pfad` geliehen: Jede von jenen spricht von einer Lektion, und
    // elf der 28 Bausteine dort nennen das Wort ausdrücklich.
    ueberspringenWirklich:
      'Die Stufe gilt danach nicht als abgeschlossen, gibt die folgende aber frei. Fortfahren?',
    // Der freie Einstieg, 4T-0207. **Die Rückfrage nennt den Lernpfad
    // ausdrücklich**, denn wer bei einer Stufe einsteigt, überspringt auch die
    // noch offenen Lektionen, und das ist aus dem Bereich des Übergangs heraus
    // nicht zu sehen.
    einsteigenWirklich:
      'Was vor dieser Stufe noch offen ist, gilt danach als übersprungen und nicht als abgeschlossen, auch Lektionen des Lernpfads. Was schon abgeschlossen ist, bleibt es. Hier einsteigen?',
    eingestiegen: 'Übersprungen, worauf diese Stufe aufbaut: {liste}. Die Übung ist jetzt frei.',
    begonnen: 'Die Übungslage steht. Drehe die Schichten, bis {ziel}.',
    // Dasselbe unter dem Namen des Falls, solange die Übung läuft, 4T-0903.
    ziel: 'Drehe die Schichten, bis {ziel}.',
    geschafft: 'Geschafft. {getan} von {verlangt} Anwendungen.',
    // **Der einzige ohne Vorbild im Lernpfad.** Bei einer Fallmenge zählt nicht
    // der wievielte Durchgang es war, sondern welcher Fall dazugekommen ist;
    // eine Zahl allein sagte dem Anwender nicht, was er als Nächstes üben soll.
    fallGeschafft: 'Geschafft: {fall}. {getan} von {verlangt} Fällen gelungen.',
    // Seit 4T-0928: Unter dem gelösten Fall liegt oft schon der nächste, und er zählt mit.
    fallGeschafftWeiter:
      'Geschafft: {fall}. {getan} von {verlangt} Fällen gelungen. Am Würfel liegt gleich der nächste: {folgender}.',
    // Seit 4T-0928: Nach einer Folge aus falscher Haltung liegt oft ein anderer Fall.
    andererFall:
      'Jetzt liegt ein anderer Fall am Würfel: {fall}. Löse ihn, oder beginne mit «Gleiche Übungslage» noch einmal.',
    fertig: 'Geschafft. Diese Stufe ist abgeschlossen.',
    // Seit 4T-0244 vom Weg und nicht vom Übergang: Auch ein Weg mit einer
    // einzigen Stufe meldet so sein Ende.
    wegFertig: 'Geschafft. Jede Stufe dieses Weges ist abgeschlossen.',
    freigegeben: 'Geschafft. Frei ist jetzt Stufe {nummer}, {name}.',
    bautAufDiese: 'Darauf bauen auf: {liste}.',
    weiter: 'Weiter mit Stufe {nummer}',
  },

  // Woran eine Übung gemessen wird, eingesetzt nach «Drehe die Schichten, bis …», 4T-0894. Nicht
  // «Seiten»: Bei den letzten sechs Kanten von Roux dreht man vor allem die mittlere Scheibe.
  // Welches gilt, sagt `goalNameFor` in `lessons/exercise.js`; dass jeder Satz zur Rechnung
  // passt, hält `test/lessons/exercise.test.js` an den Übungslagen.
  uebungsziel: {
    notation: 'die Folge {folge} ausgeführt ist',
    bottomCross: 'unten das weiße Kreuz steht und jede seiner Kanten zur Mitte ihrer Seite passt',
    firstLayer: 'die erste Schicht vollständig steht',
    twoLayers: 'die ersten beiden Schichten stehen',
    topCrossVisible:
      'die ersten beiden Schichten stehen und alle vier Kanten oben Gelb nach oben zeigen',
    topEdgesMatched:
      'die ersten beiden Schichten stehen und jede Kante oben zur Mitte ihrer Seite passt',
    topCornersPlaced: 'jeder Stein an seinem Platz steht; Ecken oben dürfen noch verdreht sein',
    cubeSolved: 'der Würfel gelöst ist',
    topLayerOriented: 'die ersten beiden Schichten stehen und die Oberseite ganz gelb ist',
    topCornersUpToTurn:
      'die ersten beiden Schichten und die vier Ecken oben stehen und die Oberseite ganz gelb ist; eine Drehung der oberen Ebene darf noch fehlen',
    cubeUpToTurn: 'der Würfel gelöst ist; eine Drehung der oberen Ebene darf noch fehlen',
    blocksAndCornersOriented: 'beide Blöcke stehen und alle vier Ecken oben Gelb nach oben zeigen',
    blocksAndCornersUpToTurn:
      'beide Blöcke und die vier Ecken oben stehen; eine Drehung der oberen Ebene darf noch fehlen',
    rouxSecondBlock: 'beide Blöcke stehen',
    rouxPlannedBlock: 'der linke Block steht',
    zzEdgesAndLine: 'alle zwölf Kanten gut sind und die Linie unten liegt',
    zzBlocks: 'die ersten beiden Schichten stehen und alle Kanten gut sind',
  },

  wiedergabe: {
    marke: 'Lösung',
    erzeugen: 'Lösung erzeugen',
    schonGeloest: 'Der Würfel ist schon gelöst. Verwürfle ihn zuerst oder gib deinen eigenen ein.',
    beenden: 'Wiedergabe beenden',
    // Bei einer Vorführung in einer Stufe, der eine Drehung oben vorangeht, 4T-0861 und 4T-0928.
    ausrichten:
      'Der erste Zug dreht die obere Ebene so, wie der Fall sie braucht. Danach kommt die Zugfolge.',
    anfang: 'Anfang',
    schrittZurueck: 'Schritt zurück',
    // «Handgriff» und nicht «Zug», seit 4T-0040: Ein Druck führt aus, was der
    // Anwender in einer Bewegung dreht, und das sind zwei oder drei Züge der
    // Lösung, sobald sie dieselbe Seite betreffen.
    zugZurueck: 'Handgriff zurück',
    abspielen: 'Abspielen',
    anhalten: 'Anhalten',
    zugVor: 'Handgriff vor',
    schrittVor: 'Schritt vor',
    ende: 'Ende',
    stand: 'Zug {stelle} von {anzahl}',
    hinweis:
      'Leertaste spielt ab und hält an, die Pfeiltasten gehen einen Handgriff, Bild auf und Bild ab springen auf die Schrittgrenzen, Pos 1 und Ende an die Enden.',
    grund:
      'Der Übungswürfel ist während der Wiedergabe gesperrt. Ein eigener Zug machte die Zugfolge ungültig.',
    // Die kurze Lösung, 4T-0082. Der Fortschritt nennt die laufende Nummer und
    // keine Gesamtzahl: Wie viele Teile die Vorbereitung hat, weiß allein der
    // Löser, und eine hier zweitgeschriebene Zahl liefe ihm davon.
    kurz: 'Kurze Lösung',
    abbrechen: 'Abbrechen',
    rechnetVorbereitung: 'Der Löser wird vorbereitet, Schritt {nummer} …',
    rechnetSuche: 'Die Lösung wird gesucht …',
    rechnetMisslungen: 'Die kurze Lösung ließ sich nicht erzeugen.',
    rechnetAbgebrochen: 'Die Rechnung ist abgebrochen.',
    rechnetVeraltet:
      'Der Würfel ist inzwischen gedreht worden; die Lösung zur Lage von vorhin entfällt.',
    // Steht an der Stelle, an der sonst die Begründung des Schrittes steht.
    // Der Platz wird bei der kurzen Lösung frei, weil sie keine Schritte hat,
    // und F-0009 verlangt, dass das Programm den Unterschied ausspricht,
    // statt ihn den Anwender selbst herausfinden zu lassen.
    ohneSystematik:
      'Das ist die kürzeste Lösung, die das Programm findet. Sie folgt keiner menschlichen Systematik, ist deshalb nicht in Schritte gegliedert und wird nicht begründet.',
  },

  // Die Anzeige des anstehenden Zuges, 4T-0034. Der Klartext steht neben der
  // Notation, weil «R'» einem Einsteiger nichts über die Richtung sagt und
  // weil die Marke am Würfel einmal gedeutet werden muss.
  anstehend: {
    marke: 'Nächster Handgriff',
    keiner: 'Die Zugfolge ist abgespielt.',
    // Am Ende einer Vorführung, seit 4T-0841. Eine Lösung endet am gelösten Würfel, und
    // zurück geht es dort nirgendhin.
    vorgefuehrt: 'Die Zugfolge ist abgespielt. Mit «Wiedergabe beenden» geht es zurück.',
    // Allein für die Vorlesehilfe, hinter dem Satz des kommenden Handgriffs.
    erledigt: '{stelle} von {anzahl} Zügen erledigt',
    klartext: '{seite}, {richtung}, auf diese Seite gesehen',
    klartextHalb: '{seite}, {richtung}',
    // Der Satz für die sechsunddreißig Züge aus 2A-0016, seit 4T-0100. Sie
    // haben keine einzelne Seite, deshalb nennt er die Art der Schicht und die
    // Fläche, von der aus die Drehung gesehen wird. Ohne diese Angabe bliebe
    // «im Uhrzeigersinn» bei einer Mittelschicht ohne Bezug.
    klartextErweitert: '{art}, {richtung}, gesehen von {bezug}',
    schritt: 'Schritt {nummer} von {von}: {name}',
    fortschritt: 'Zug {getan} von {anzahl} in diesem Schritt',
    // Der Weg in die Lektion, aus 4T-0052. Der Name des Schrittes steht bereits
    // in der Zeile darüber, deshalb nennt die Schaltfläche allein die Nummer;
    // beides zusammen ergäbe denselben Namen zweimal untereinander.
    lektion: 'In Lektion {nummer} nachlesen',
    liste: 'Zugfolge',
    // Der Griff aus 4T-0040: zwei oder drei Drehungen derselben Seite sind für
    // die Hand eine einzige. Der zweite Text nennt den Fall, in dem sie sich
    // ganz aufheben; ohne ihn sähe eine leere Ansage wie ein Fehler aus.
    griff: 'Aus {anzahl} Zügen der Zugfolge: {zuege}',
    hebtAuf: 'Diese {anzahl} Züge heben einander auf. Du drehst nicht.',
    // Die Deutung der Kennzeichnungen stand bis 4T-0041 hier als `zeichen` und
    // steht seitdem im Zweig `zeichen` als Band unter der Liste. Der Ort ist
    // derselbe geblieben, die Form nicht: Ein Zeichen erklärt sich am Muster
    // und nicht im Satz.
  },

  // Die Zugliste. Die Marke über jeder Gruppe nennt Schritt und Lektion, die
  // Marke vor einer gelernten Zugfolge deren Namen. Der Name des Schrittes
  // kommt seit 4T-0052 aus `lektion.<kennung>.titel` und steht nicht hier.
  zugliste: {
    schritt: '{nummer}. {name} · Lektion {lektion}',
  },

  // Die sieben Einträge für die sechs gelernten Zugfolgen. Kurz gehalten, weil
  // sie in der Zugliste zwischen den Zügen stehen. Der ausführliche Name und
  // die Begründung stehen später in der Lektion, siehe 2A-0007.
  folge: {
    firstLayerCorner: 'Ecke einsetzen',
    secondLayerRight: 'Kante nach rechts',
    secondLayerLeft: 'Kante nach links',
    topCross: 'Kreuz oben',
    topEdges: 'Kanten im Ring',
    topCorners: 'Ecken im Ring',
    cornerTwist: 'Ecke drehen',
  },

  // Die sechs Seiten und die drei Drehrichtungen. Sie tragen den Klartext des
  // anstehenden Zuges und werden vom Lernpfad in 2A-0007 wieder gebraucht.
  seite: {
    U: 'obere Seite',
    R: 'rechte Seite',
    F: 'vordere Seite',
    D: 'untere Seite',
    L: 'linke Seite',
    B: 'hintere Seite',
  },

  // Die drei Zugarten jenseits der Flächendrehung und die sechs Blicke auf
  // sie, seit 4T-0100. Sie stehen neben `seite` und nicht darin: Eine mittlere
  // Scheibe ist keine Seite, und «obere Seite» wäre für sie schlicht falsch.
  zugart: {
    mittel: 'mittlere Scheibe',
    doppel: 'Doppelschicht',
    ganz: 'ganzer Würfel',
  },

  // Dieselben sechs Flächen als Blickrichtung. Der Satz lautet «gesehen von
  // links», und «gesehen von der linken Seite» wäre dieselbe Aussage in
  // umständlicher.
  seiteAus: {
    U: 'oben',
    R: 'rechts',
    F: 'vorn',
    D: 'unten',
    L: 'links',
    B: 'hinten',
  },

  // Die Farben beim Namen, je Palette, 4T-0069.
  //
  // **Das ist eine zweite Wahrheit über die Zuordnung von Seite zu Farbe**,
  // denn die erste steht als `--seite-u` bis `--seite-b` in `src/stil.css`.
  // Sie ist unvermeidbar, weil ein Farbwert keinen Namen trägt, und wer dort
  // eine Farbe tauscht, ändert sie hier mit.
  //
  // **Vermeiden ist hier kein Weg**, anders als bei der Farbwahl der Eingabe,
  // wo die Oberfläche die Seite benennt. Der Befund kann jede der sechs Farben
  // betreffen, und «die Farbe der linken Seite kommt zu oft vor» ist kein
  // Satz, mit dem jemand einen Würfel absucht.
  //
  // **Entschärft wird die zweite Wahrheit durch die Hervorhebung:** Die
  // betroffenen Feldchen leuchten am Netz auf, und damit zeigt die Meldung,
  // welche Farbe sie meint, auch wenn der Name einmal danebenläge.
  farbe: {
    kanonisch: { U: 'Gelb', R: 'Orange', F: 'Grün', D: 'Weiß', L: 'Rot', B: 'Blau' },
    alternativ: { U: 'Gelb', R: 'Orange', F: 'Türkis', D: 'Weiß', L: 'Magenta', B: 'Blau' },
  },

  richtung: {
    uhr: 'im Uhrzeigersinn',
    gegen: 'gegen den Uhrzeigersinn',
    halb: 'eine halbe Drehung',
  },

  // Die acht Einstellungen des Katalogs. **Bei jeder steht unter `grund`, was sie bewirkt**,
  // seit 4T-0866. Bis dahin stand dort wörtlich, warum der Katalog sie führt, etwa «Zwei
  // Zielsprachen sind zugesagt»; das beantwortet eine Frage, die kein Anwender hat.
  einstellung: {
    sprache: 'Sprache',
    palette: 'Würfelfarben',
    kennzeichnung: 'Kennzeichnung ohne Farbe',
    bewegung: 'Bewegung',
    ansicht: 'Ansicht',
    schriftgroesse: 'Schriftgröße',
    inspektion: 'Inspektionszeit',
    ton: 'Ton',
    vorgabe: 'Vorgabe: {wert}',
    zuruecksetzen: 'Zurücksetzen',
    allesZuruecksetzen: 'Alle Einstellungen zurücksetzen',
    allesWirklich: 'Alle Einstellungen auf ihre Vorgabe zurücksetzen?',
    zurueckgesetzt:
      'Alle Einstellungen stehen wieder auf ihrer Vorgabe. Fortschritt und Zeiten sind geblieben.',
    spaeter: 'Wirkt, sobald der Würfel steht.',
  },

  grund: {
    sprache: 'Gilt für alle Texte. Dein Fortschritt bleibt beim Wechsel erhalten.',
    palette:
      '«Für Farbfehlsichtigkeit» zeigt Türkis statt Grün und Magenta statt Rot. Das hilft bei einer Rot-Grün-Schwäche.',
    kennzeichnung:
      'Jedes Feld trägt zusätzlich ein bis sechs Punkte wie ein Spielwürfel, je Farbe eine andere Zahl. Das hilft, wenn du die Farben allein nicht sicher unterscheidest.',
    bewegung:
      'Wie schnell sich der Würfel dreht. Bei «Aus» springt er ohne Bewegung in die neue Lage, falls dir bewegte Bilder nicht guttun.',
    ansicht:
      'Das flache Netz zeigt alle sechs Seiten zugleich. Es hilft auch, wenn der räumliche Würfel auf deinem Gerät ruckelt.',
    schriftgroesse: 'Gilt für alle Texte. Abstände und Schaltflächen wachsen mit.',
    inspektion:
      'Bei der Zeitnahme: Zeit, den Würfel anzusehen, bevor die Uhr läuft, wie im Wettkampf.',
    // Der Wortlaut nennt beide Signale. Wer nicht weiß, wann es klingt, schaltet
    // einen Ton nicht ein, dessen Vorgabe «aus» ist.
    ton: 'Zwei Signale bei der Zeitnahme: wenn die Uhr zu laufen beginnt und, am Bildschirm, wenn der Würfel gelöst ist.',
  },

  wert: {
    palette: { kanonisch: 'Standard', alternativ: 'Für Farbfehlsichtigkeit' },
    kennzeichnung: { aus: 'Aus', an: 'An' },
    bewegung: { aus: 'Aus', langsam: 'Langsam', mittel: 'Mittel', schnell: 'Schnell' },
    ansicht: { raeumlich: 'Räumlich', netz: 'Flaches Netz' },
    schriftgroesse: { klein: 'Klein', normal: 'Normal', gross: 'Groß', sehrGross: 'Sehr groß' },
    sprache: { de: 'Deutsch', en: 'English' },
    // **Kurz und mit Einheitszeichen**, und das ist gemessen: Ausgeschrieben
    // läuft die Segmentreihe im schmalen Fenster um 22 px über und wird
    // zweizeilig. Worin gezählt wird, sagt der Name des Feldes darüber.
    inspektion: { aus: 'Aus', s15: '15 s', s30: '30 s' },
    ton: { aus: 'Aus', an: 'An' },
  },

  ablage: {
    marke: 'Sichern',
    sichern: 'Als Datei sichern',
    holen: 'Aus Datei holen',
    grund:
      'Der Speicher des Browsers hängt am Ort der Datei. Wird sie verschoben oder auf einem anderen Gerät geöffnet, sind Fortschritt, Einstellungen und Zeiten dort nicht zu sehen; «Als Datei sichern» nimmt sie mit.',
    kein: 'Dieser Browser gibt keinen Speicher frei. Das Programm läuft weiter, vergisst beim Schließen aber Einstellungen, Fortschritt und gemessene Zeiten. Sichere den Stand als Datei.',
    // Es lag schon ein Stand im Speicher, und das Ablegen scheitert, 4T-0792.
    stockt:
      'Der Browser nimmt gerade nichts Neues in seinen Speicher auf, vermutlich ist er voll. Der zuletzt gespeicherte Stand bleibt, alles Neue geht beim Schließen verloren. Sichere den Stand als Datei.',
    jetztSichern: 'Jetzt sichern?',
    // Das andere Fenster konnte ablegen, dieses nicht, 4T-0798.
    vorUebernahme:
      'Ein anderes Fenster dieses Programms hat gespeichert, und dieses übernimmt jetzt dessen Stand. Was hier zuletzt dazukam, ließ sich nicht speichern und geht dabei verloren. Vorher als Datei sichern? Wer ablehnt, übernimmt ihn ohne Sicherung.',
    ergaenzt:
      'Ein Stand aus einer älteren Fassung wurde übernommen und auf den heutigen Aufbau gebracht; verloren ging nichts.',
    geholt: 'Der gesicherte Stand ist übernommen.',
    abgewiesen:
      'Diese Datei gehört nicht zu diesem Programm oder ist beschädigt. Der vorhandene Stand bleibt unverändert.',
    // Die beiden Hinweise zur neueren Fassung, 4T-0118.
    //
    // **Sie sagen verschiedene Dinge, weil verschieden gehandelt wird.** Im
    // Speicher wird der Stand gelesen und geschont, die Datei wird abgewiesen.
    // Beide nennen ausdrücklich, was mit dem vorhandenen Stand geschieht; das
    // ist die Frage, die der Anwender in diesem Augenblick hat.
    zuNeu:
      'Der gespeicherte Stand stammt aus einer neueren Fassung dieses Programms. Er bleibt unangetastet, dafür wird in dieser Sitzung nichts gespeichert. Öffne die neuere Fassung, oder hole einen gesicherten Stand aus einer Datei.',
    dateiZuNeu:
      'Diese Datei stammt aus einer neueren Fassung dieses Programms und wurde nicht übernommen. Der vorhandene Stand bleibt unverändert.',
    ueberschreiben: 'Der vorhandene Stand wird durch die Datei ersetzt. Fortfahren?',
    // Das Löschen des Fortschritts, 4T-0084.
    //
    // **Die Rückfrage nennt beides**, was verloren geht und was bleibt. Das
    // Programm hält zwei Dinge ab, Einstellungen und Fortschritt, und eine
    // Schaltfläche für jedes; wer die eine drückt, soll nicht raten müssen, ob
    // sie auch das andere trifft.
    loeschen: 'Fortschritt löschen',
    //
    // **Die gemessenen Zeiten bleiben, und der Satz sagt es**, seit 4T-0150.
    // Entschieden vom Product Owner am 2026-09-03: Zeiten sind kein
    // Lernfortschritt, sondern gemessene Leistung, und der Verlauf bekommt sein
    // eigenes Löschen mit eigener Ankündigung.
    loeschenWirklich:
      'Der gesamte Fortschritt geht dabei verloren, in allen Wegen, CFOP, Roux und ZZ: abgeschlossene und übersprungene Lektionen und Stufen, die gelungenen Fälle, der gewählte Umfang je Stufe, die Messwerte des Trainings samt der Trefferquote in «Schlechte Kanten erkennen» und die bisher gezählten Anwendungen. Danach gilt wieder CFOP. Die Einstellungen und die gemessenen Zeiten bleiben. Fortfahren?',
    geloescht: 'Der Fortschritt ist gelöscht. Der Lernpfad steht wieder am Anfang.',
  },

  // Die zehn Lektionen des Lernpfads. Die Titel stammen aus Abschnitt 3 des
  // Didaktik-Konzepts und sind keine Platzhalter; sie stehen dort seit der
  // Freigabe des Lektionsschnitts. Erklärung, Vorstellung und Anweisung treten
  // mit 3E-0014 und 3E-0015 daneben, je Lektion unter derselben Kennung.
  //
  // **Der Titel ist zugleich der Name des Schrittes, der ihn anwendet.** Bis
  // 4T-0052 gab es dafür einen eigenen Zweig `schritt.*` mit sieben zweiten
  // Namen; fünf waren wortgleich mit dem Titel, zwei nicht, und der Anwender
  // hätte für dieselbe Sache zwei Namen gelesen. S-0023 verlangt in AK1 den
  // einen, und weil die Bezeichner der Schritte genau die der Lektionen 2 bis 8
  // sind, ist der Zugriff die Identität und keine Tabelle.
  //
  // **Die Zugfolge behält ihren eigenen Zweig.** «Kreuz oben» heißt hier eine
  // Lektion und in `folge` eine gelernte Zugfolge; das sind zwei Gegenstände,
  // und die Namen fallen nur zufällig zusammen. In der Zugliste stehen beide
  // nebeneinander, und der Zweig `folge` ist kurz gehalten, weil er zwischen
  // die Züge muss.
  //
  // **Die vier Bausteine je Lektion stehen in `view/lektion.js`**, samt ihrer
  // Reihenfolge und ihrer Begründung. Hier stehen die Worte. Mehrere Absätze
  // eines Bausteins sind durch eine Leerzeile getrennt, und beide Sprachen
  // tragen je Baustein gleich viele; die Prüfstrecke rechnet das nach, denn
  // eine abweichende Zahl ist das Anzeichen einer fehlenden Aussage.
  //
  // **Genannte Farben sind auf beide Paletten geprüft.** Weiß, Gelb, Blau und
  // Orange heißen in der alternativen Palette genauso, Grün und Rot nicht: Dort
  // treten Türkis und Magenta an ihre Stelle. Ein Beispiel mit Rot und Grün
  // stünde für einen Teil der Anwender neben einem Würfel, der diese Farben
  // nicht zeigt, und wäre gerade für die, denen die Palette hilft, unbrauchbar.
  lektion: {
    pieces: {
      titel: 'Der Würfel',
      einstieg:
        'Diese Lektion zeigt, woraus der Zauberwürfel besteht und warum sich seine Mitten zueinander nicht verschieben lassen. Ohne diese Einsicht bleibt jeder Lösungsschritt eine Vorschrift ohne Grund.',
      erklaerung:
        'Sichtbar sind sechsundzwanzig Steine, und sie sind von dreierlei Art. Sechs Mitten tragen eine einzige Farbe und sitzen in der Mitte einer Seite. Zwölf Kanten tragen zwei Farben und sitzen zwischen zwei Mitten. Acht Ecken tragen drei Farben und sitzen an den Ecken des Würfels. Sechs, zwölf und acht ergeben sechsundzwanzig; einen siebenundzwanzigsten Stein in der Mitte gibt es nicht, dort steckt die Mechanik.\n\n' +
        'Die Farben eines Steins lassen sich nicht trennen. Eine Kante mit Weiß und Blau bleibt eine Kante mit Weiß und Blau, gleich wohin sie wandert, und es gibt sie genau einmal. Wer ein weißes Feld sucht, sucht deshalb immer einen ganz bestimmten Stein und nicht irgendeinen weißen.\n\n' +
        'Die sechs Mitten bewegen sich zueinander nie. Jede Drehung einer Seite dreht eine Schicht um ihre Mitte, und die Mitte selbst bleibt, wo sie ist. Damit steht die Farbe jeder Seite von Anfang an fest: Weiß ist dort, wo die weiße Mitte sitzt, und nirgends sonst. Das lässt sich am Modell nachsehen. Eine beliebige Drehung einer Seite über das Tastenfeld, danach ein Blick auf die sechs Mitten, und sie stehen einander gegenüber wie zuvor.\n\n' +
        'Daraus folgt die Arbeitsweise des ganzen Lernpfads. Sortiert werden nicht Farben, sondern Steine werden an ihren Platz gebracht, und wo dieser Platz liegt, sagen die Mitten.',
      vorstellung:
        'Der Zauberwürfel ist kein Haufen bunter Felder, sondern ein Gerüst aus sechs festen Mitten, um das sich zwanzig bewegliche Steine drehen.',
      aufgabe:
        'Zu jedem Stein der Anzeige gehört eine der drei Arten: Mitte, Kante oder Ecke. Wer sie an einigen Beispielen sicher benennt, meldet die Lektion als verstanden. Das Programm prüft hier nichts, denn eine Einsicht kann es nicht sehen.',
    },
    notation: {
      titel: 'Notation',
      einstieg:
        'Diese Lektion führt die Schreibweise ein, mit der sich Züge aufschreiben und lesen lassen. Sie ist der einzige Fachbegriff des Lernpfads und bleibt international: Jede weiterführende Anleitung verwendet dieselben sechs Buchstaben.',
      erklaerung:
        'Jeder Buchstabe steht für eine Seite des Würfels, gesehen von dem, der davor sitzt. U ist oben, D ist unten, R ist rechts, L ist links, F ist vorn, B ist hinten. Es sind die Anfangsbuchstaben der englischen Wörter, und genau deshalb sind sie in jeder Sprache dieselben.\n\n' +
        'Ein Buchstabe allein bedeutet eine Vierteldrehung dieser Seite im Uhrzeigersinn, von außen auf die Seite gesehen. Das «von außen» ist die Stelle, an der sich Einsteiger vertun: Bei D wird von unten auf den Würfel gesehen, und dieselbe Drehung läuft von oben betrachtet gegen den Uhrzeigersinn.\n\n' +
        // Der Strich ist der gerade Apostroph und nicht der typografische. Er
        // steht so auf dem Tastenfeld und in jeder Zugfolge des Programms; ein
        // anderes Zeichen im Text wäre ein zweites, das der Anwender vergeblich
        // sucht.
        "Ein Strich hinter dem Buchstaben kehrt die Richtung um. R' ist die Vierteldrehung der rechten Seite gegen den Uhrzeigersinn. Eine Zwei bedeutet eine halbe Drehung, also zwei Vierteldrehungen; bei ihr ist die Richtung gleichgültig, denn beide Richtungen führen auf dieselbe Lage.\n\n" +
        // **«und mehr braucht dieser Weg nicht» und nicht «und mehr kennt der
        // Würfel nicht»**, seit 4T-0101. Der frühere Halbsatz war eine Aussage
        // über den Gegenstand und mit dem erweiterten Zugraum unwahr geworden.
        // Die neue Fassung sagt dasselbe über den Weg, bleibt wahr und behält
        // die Wirkung: Der Anfänger soll wissen, dass die Liste vor ihm
        // abgeschlossen ist. Ein Wächter in `test/i18n.test.js` hält die alte
        // Behauptung fern.
        'Sechs Seiten mit je drei Möglichkeiten ergeben achtzehn Züge, und mehr braucht dieser Weg nicht. Sie stehen alle auf den Tasten beim Würfel. Die drei Tasten mit M dort drehen die mittlere Scheibe; dieser Weg braucht sie nicht.\n\n' +
        'Die Schaltflächen unter diesem Text führen jedes Zeichen einzeln vor. Wer sie der Reihe nach drückt und dabei den Würfel ansieht, hat die Notation gesehen und muss sie nicht auswendig lernen.',
      vorstellung:
        'Ein Buchstabe benennt die Seite, ein Strich die Gegenrichtung, eine Zwei die halbe Drehung. Gedreht wird immer so, wie es aussähe, säße man vor genau dieser Seite.',
      aufgabe:
        'Die Übung beginnt am gelösten Würfel. Auszuführen ist die Folge {folge}, Zug für Zug über das Tastenfeld oder die Tastatur. Geprüft wird die erreichte Lage und nicht die Tastenfolge: Ein Vertippen lässt sich zurücknehmen oder mit dem Gegenzug beheben, und die Aufgabe gilt trotzdem als gelöst.',
    },
    cross: {
      titel: 'Weißes Kreuz',
      einstieg:
        'Diese Lektion baut das weiße Kreuz auf der Unterseite. Sie ist die einzige des ganzen Weges, die ohne eine gelernte Zugfolge auskommt: Vier Kanten werden gesucht, über ihren Platz gedreht und heruntergezogen.',
      erklaerung:
        'Die weiße Mitte sitzt unten, also entsteht das Kreuz unten. Der Würfel wird auf diesem Weg nie umgedreht; stattdessen kippt die Ansicht auf die Unterseite, sobald diese Lektion geöffnet wird. Vorn bleibt dabei vorn und rechts bleibt rechts, und jeder Buchstabe der Notation behält seine Bedeutung.\n\n' +
        'Gesucht sind die vier Kanten mit einem weißen Feld. Jede von ihnen trägt eine zweite Farbe, und diese zweite Farbe bestimmt ihren Platz: Die Kante mit Weiß und Blau gehört zwischen die weiße Mitte unten und die blaue Mitte hinten, und nirgendwo sonst hin. Wer allein auf die weißen Felder achtet, baut ein Kreuz, das nur von unten wie eines aussieht. Von der Seite betrachtet stünden die zweiten Farben dann quer zu ihren Mitten, und die erste Schicht ließe sich darauf nicht aufbauen.\n\n' +
        'Der Weg einer Kante hat drei Schritte. Zuerst wird sie in die obere Ebene gebracht, mit dem weißen Feld nach oben. Dann dreht die obere Ebene sie über ihren Platz, also über die Mitte ihrer zweiten Farbe. Zuletzt zieht eine halbe Drehung dieser Seite sie nach unten; bei der blauen Mitte hinten ist das B2.\n\n' +
        "Drei Fälle brauchen einen Umweg. Unterwegs kann sich eine Kante bewegen, die schon richtig unten saß; nach jedem Umweg steht sie wieder an ihrem Platz. Zeigt das weiße Feld oben zur Seite statt nach oben, dreht die obere Ebene die Kante nicht über ihren Platz, sondern eine Stelle weiter, und drei Züge legen sie richtig herum hinein. Liegt ihr Platz vorn, kommt sie nach oben rechts, dann R' F R; liegt er rechts, nach oben hinten, dann B' R B; liegt er hinten, nach oben links, dann L' B L; liegt er links, nach oben vorn, dann F' L F. Steckt eine Kante in der Mittelschicht, holt ein Dreizug sie nach oben: die Seite hochdrehen, die obere Ebene weiterdrehen und die Seite zurückdrehen, für die Stelle vorn rechts etwa R U R'. Sitzt eine Kante bereits unten, gehört aber woanders hin oder liegt verkehrt herum, holt eine halbe Drehung ihrer Seitenfläche sie nach oben. Danach beginnt der Weg dieser Kante von vorn, und sie wird zu Ende gebracht, bevor die nächste an der Reihe ist. Ausprobieren kostet hier nichts: In dieser Lektion ist jeder Zug erlaubt, und jeder lässt sich zurücknehmen.",
      vorstellung:
        'Kante suchen, über ihren Platz drehen, herunterziehen. Mehr ist das Kreuz nicht.',
      aufgabe:
        'Die Übung legt eine Lage auf, in der eine bis vier der weißen Kanten verschoben oder gekippt liegen. Sie ist gelöst, wenn alle vier unten stehen und ihre zweiten Farben zu den Mitten ihrer Seiten passen. Das Programm erkennt beides am Würfel und gibt die nächste Lektion frei.',
    },
    firstLayerCorners: {
      titel: 'Weiße Ecken',
      einstieg:
        'Zur ersten Schicht fehlen jetzt noch die vier Ecken. Hier steht die erste gelernte Zugfolge des Weges, und sie ist zugleich die meistgebrauchte: In keiner einzigen Lösung kommt sie ohne Anwendung aus.',
      erklaerung:
        'Eine Ecke trägt drei Farben, und damit liegt ihr Platz fest: Die Ecke mit Weiß, Blau und Orange gehört dorthin, wo die weiße, die blaue und die orangene Mitte zusammentreffen. Gesucht sind die vier Ecken mit einem weißen Feld; die übrigen vier gehören nach oben und stören hier nicht.\n\n' +
        'Gearbeitet wird an einer einzigen Stelle, der Lücke unten vorn rechts. Die Ecke, die dorthin gehört, wird zuerst in die obere Ebene gebracht und dort mit Drehungen der oberen Ebene genau über diese Lücke gestellt, also nach oben vorn rechts.\n\n' +
        'Von dort setzt die Zugfolge {firstLayerCorner} sie ein. Der erste Zug klappt die vordere Seite hoch und öffnet damit die Lücke, der zweite dreht die obere Ebene und legt die Ecke hinein, der dritte schließt die Lücke wieder, und der vierte stellt die obere Ebene zurück. Nach vier Zügen stehen das Kreuz und die übrigen Ecken unten wieder wie vorher, und eine Ecke mehr sitzt an ihrem Platz, je nach ihrer Drehung schon richtig herum oder noch verdreht. Verschoben haben sich dabei Steine der oberen Ebene und die Kante vorn rechts in der Mittelschicht. Wartet oben noch eine weiße Ecke, kann auch sie ihren Platz gewechselt haben; sie wird wie gewohnt über ihre Lücke gestellt.\n\n' +
        'Dieselbe Folge löst zwei weitere Fälle, ohne dass etwas Neues zu lernen wäre. Steht die Ecke schon in ihrer Lücke, aber verdreht, so drehen zwei oder vier Anwendungen sie an Ort und Stelle, je nachdem, wohin sie verdreht ist. Sitzt eine falsche Ecke in der Lücke, so holt eine einzige Anwendung sie heraus nach oben; danach wird die richtige Ecke wie gewohnt über die Lücke gestellt und eingesetzt. Gezählt werden muss weder beim Einsetzen noch beim Geraderichten: Die Folge wird wiederholt, bis die Ecke sitzt. Eine falsche Ecke dagegen wird nur einmal herausgeholt; steckt die richtige selbst in einer anderen Lücke unten, holt sie eine Anwendung dort zuerst nach oben.\n\n' +
        'Die Folge ist für die Lücke vorn rechts aufgeschrieben, und es gibt vier Lücken. Wer einen eigenen Würfel in der Hand hält, dreht dafür den ganzen Würfel, bis die richtige Lücke vorn rechts liegt. Am Bildschirm bleibt der Würfel liegen, und stattdessen wandern die Buchstaben um dieselbe Vierteldrehung mit: F wird R, R wird B, B wird L, L wird F. Oben und unten bleiben, wo sie sind, denn gedreht wird um die senkrechte Achse.',
      vorstellung:
        'Die Lücke wird geöffnet, die Ecke fällt hinein, die Lücke schließt sich wieder. Die obere Ebene ist dabei nur die Ablage, aus der die Ecke kommt.',
      aufgabe:
        'Die Übung legt eine Lage auf, in der das Kreuz steht und die weißen Ecken noch fehlen oder verdreht sind. Sie ist gelöst, wenn die erste Schicht vollständig steht, also alle vier Ecken an ihrem Platz und ungedreht. Die Schaltfläche darüber führt die Zugfolge am Würfel vor, so wie er gerade liegt.',
    },
    secondLayer: {
      titel: 'Zweite Schicht',
      einstieg:
        'Mit der ersten Schicht steht der Boden, und es fehlen die vier Kanten der Mittelschicht. Diese Lektion trägt als einzige des Weges zwei Zugfolgen. Sie sind einander gespiegelt, und die Wahl zwischen ihnen ist nichts zum Auswendiglernen: Sie folgt daraus, auf welcher Seite die Lücke liegt.',
      erklaerung:
        'Jede Kante der Mittelschicht sitzt neben einer Ecke der ersten Schicht, und beide teilen sich zwei Farben. Die Kante mit Blau und Orange gehört zwischen die blaue Mitte hinten und die orangene Mitte rechts; unter ihr steht die Ecke mit Weiß, Blau und Orange, die in der vorigen Lektion gesetzt worden ist. Ecke und Kante bilden ein Paar, und das ist keine Redeweise: Die Zugfolge nimmt die Ecke kurz mit nach oben und legt beide gemeinsam wieder hinein. Schnellere Verfahren setzen dieses Paar von vornherein zusammen, statt die Ecke erst allein zu setzen. Wer hier in Paaren denkt, muss das dort nicht neu lernen.\n\n' +
        'Gesucht sind die vier Kanten ohne Gelb. Gelb liegt oben, und jede Kante mit einem gelben Feld gehört deshalb in die letzte Schicht; sie stört hier nicht. Die übrigen vier gehören in die Mittelschicht, und wohin genau, sagen wie beim Kreuz ihre beiden Farben.\n\n' +
        'Gearbeitet wird an einer Kante, die oben liegt. Die obere Ebene wird gedreht, bis das seitliche Feld der Kante zur Mitte darunter passt; die Kante steht dann über ihrer eigenen Seite, und diese Seite ist beim Anwenden die vordere. Ihre zweite Farbe zeigt jetzt nach oben, und sie entscheidet alles Weitere: Trägt sie die Farbe der rechten Mitte, gehört die Kante in die Lücke vorn rechts, trägt sie die der linken, in die Lücke vorn links.\n\n' +
        // Beide Platzhalter stehen in diesem Absatz. Der Wortlaut kommt aus
        // `SEQUENCES` des Lösers; abgeschrieben liefe er ihm davon, und zwar in
        // beiden Sprachen zugleich.
        'Für die rechte Lücke steht die Folge {secondLayerRight}, für die linke {secondLayerLeft}. Beide arbeiten gleich. Der erste Zug parkt die Kante zur Seite, damit sie nicht im Weg liegt. Die nächsten drei holen die Ecke der ersten Schicht nach oben und öffnen damit die Lücke; danach liegen Kante und Ecke oben als Paar nebeneinander, und das Kreuz unten ist wieder ganz. Die Züge fünf bis sieben schieben das Paar beiseite, klappen die Vorderseite hoch und holen das Paar zurück über die Lücke; der achte legt beide gemeinsam ein und klappt die Vorderseite zurück. Danach stehen die erste Schicht und die übrigen Kanten der Mittelschicht wieder wie vorher, und ein Paar mehr sitzt an seinem Platz. Verschoben haben sich dabei Steine der oberen Ebene und der Stein, der vorher in der Lücke steckte; er liegt danach oben. Wartet dort noch eine Kante der Mittelschicht, liegt auch sie danach an einer anderen Stelle und wird wie gewohnt über ihre Seite gestellt.\n\n' +
        'Oft liegt die gesuchte Kante gar nicht oben, sondern steckt bereits in einer Lücke der Mittelschicht, an der falschen Stelle oder verkehrt herum. Dafür braucht es nichts Neues: Eine einzige Anwendung der Folge, die zu dieser Lücke gehört, holt die Kante nach oben, und an ihre Stelle rutscht dabei eine Kante der oberen Ebene. Von oben aus beginnt der Weg dann von vorn. Das sieht aus, als arbeite das Verfahren gegen sich selbst, ist aber der kürzeste Weg: Mit den beiden gelernten Folgen führt keiner unmittelbar von einer Lücke in die andere.\n\n' +
        'Beide Folgen sind für die Lücken vorn rechts und vorn links aufgeschrieben, und es gibt vier Lücken. Wie bei den Ecken der ersten Schicht bleibt der Würfel am Bildschirm liegen, und stattdessen wandern die Buchstaben mit: F wird R, R wird B, B wird L, L wird F. Zwei Folgen in vier Haltungen ergeben acht Anwendungsfälle, und auf jede Lücke passen genau zwei davon, je einer für die beiden Lagen, in denen die Kante oben liegen kann.',
      vorstellung:
        'Die Kante wird geparkt, die Lücke geöffnet, die Kante mit ihrer Ecke hineingelegt. Die obere Ebene ist dabei die Werkbank, auf der Ecke und Kante zusammenfinden.',
      aufgabe:
        'Die Übung legt eine Lage auf, in der die erste Schicht steht und die Kanten der Mittelschicht noch fehlen. Sie ist gelöst, wenn beide Schichten vollständig stehen; das Programm erkennt es am Würfel und gibt die nächste Lektion frei. Die beiden Schaltflächen darüber führen je eine der Folgen vor, so wie der Würfel gerade liegt.',
    },
    topCross: {
      titel: 'Kreuz oben',
      einstieg:
        'Zwei Schichten stehen, und die letzte ist in vier Lektionen gelöst. Diese hier ist die erste von ihnen und zugleich die erste, die gelernt statt erklärt wird: Ihre Zugfolge lässt sich nicht mehr auf eine einzelne Technik zurückführen. An die Stelle der Erklärung tritt ein Bild, und es gibt genau drei davon.',
      erklaerung:
        'Gesucht ist das gelbe Kreuz auf der Oberseite, also die vier Kanten oben mit ihrem gelben Feld nach oben. Wohin diese Kanten dabei seitlich zeigen, ist in dieser Lektion gleichgültig; sie an ihren Platz zu bringen ist die Aufgabe der nächsten. Dieser Schritt orientiert allein, er setzt nicht. Genau diese Trennung führen die schnellen Verfahren später weiter, und wer sie hier lernt, muss sie dort nicht neu fassen.\n\n' +
        'Wie viele der vier Kanten schon gelb nach oben zeigen, ist nicht beliebig: Es sind null, zwei oder vier, niemals eine und niemals drei. Der Grund liegt am Würfel selbst, denn jede Drehung ändert die Zahl der gekippten Kanten um eine gerade Zahl. Vier ist das Ziel, und für die übrigen Möglichkeiten bleiben drei Bilder. Beim Punkt zeigt keine Kante nach oben, sichtbar ist allein die gelbe Mitte. Bei der Linie sind es zwei einander gegenüberliegende, beim Winkel zwei benachbarte.\n\n' +
        'Die Zugfolge {topCross} führt ein Bild in das nächste: aus dem Punkt wird ein Winkel, aus dem Winkel eine Linie, aus der Linie das Kreuz. Aus dem Punkt sind es damit drei Anwendungen, aus dem Winkel zwei, aus der Linie eine. Dass dieselbe Folge mehrmals nacheinander nötig ist, gehört zur Sache und ist kein Zeichen eines Fehlers.\n\n' +
        'Entscheidend ist, wie das Bild dabei liegt. Die Linie muss quer vor dem Anwender liegen, also von links nach rechts; längs liegend führt dieselbe Folge zurück zum Punkt. Beim Winkel müssen die beiden Kanten, deren gelbes Feld nach oben zeigt, hinten und links liegen. Aus dieser Haltung entsteht die Linie gleich quer, und die zweite Anwendung folgt ohne weiteres Drehen. Beim Punkt ist die Haltung gleichgültig, denn er sieht von allen vier Seiten gleich aus.\n\n' +
        "Ausgerichtet wird das Bild durch Drehen der oberen Ebene, mit U, U2 oder U'. Das ist die Erleichterung dieser Lektion gegenüber den beiden vorigen: Weil die Lage der Kanten hier noch nichts bedeutet, kostet eine Drehung oben nichts, und die Buchstaben der Zugfolge bleiben, wie sie aufgeschrieben sind. Wer falsch ausrichtet, verdirbt nichts; das Bild bleibt dann, wie es war, oder wechselt in ein anderes, und der Weg wird länger.",
      vorstellung:
        'Drei Bilder, und jedes wird zum nächsten: Punkt, Winkel, Linie, Kreuz. Die Folge ist immer dieselbe, und allein die Lage des Bildes entscheidet, welchen Schritt sie tut.',
      aufgabe:
        'Die Übung legt eine Lage auf, in der zwei Schichten stehen und oben eines der drei Bilder liegt. Sie ist gelöst, wenn alle vier Kanten oben gelb zeigen; das Programm erkennt es am Würfel. Verlangt sind mehrere gelungene Anwendungen aus verschiedenen Ausgangslagen, denn ein einziger Durchgang zeigt nur eines der drei Bilder; die Zählung steht unter dem Text.',
    },
    topEdges: {
      titel: 'Kanten setzen',
      einstieg:
        'Das gelbe Kreuz steht, und damit zeigen die vier Kanten oben, was sie zeigen sollen. Nur liegen sie meist an der falschen Stelle. Diese Lektion bringt sie an ihren Platz, ohne eine von ihnen wieder zu kippen. Das ist der zweite der beiden Begriffe, die die letzte Schicht gliedern: Nach dem Orientieren folgt das Setzen.',
      erklaerung:
        'Eine Kante steht an ihrem Platz, wenn ihre zweite Farbe zur Mitte darunter passt. Die Kante mit Gelb und Blau gehört zwischen die gelbe Mitte oben und die blaue Mitte hinten; liegt sie dort, ist sie fertig, und liegt sie irgendwo sonst oben, muss sie wandern. Weil das Kreuz steht, ist die Frage nach der Kippung erledigt, und es bleibt allein die Frage nach dem Platz.\n\n' +
        'Die Zugfolge {topEdges} vertauscht drei der vier Kanten oben ringförmig, und die vierte, die hintere, steht danach wieder an derselben Stelle. Unterwegs bewegt sie auch Ecken und Steine der unteren Schichten; nachgerechnet stehen am Ende alle Ecken und beide unteren Schichten wieder wie vorher, und keine Kante ist gekippt, das gelbe Kreuz also ganz. Diese vierte Kante ist der Anker der ganzen Lektion.\n\n' +
        'Die Technik besteht deshalb darin, diesen Anker zu finden. Die obere Ebene wird gedreht, bis genau eine Kante zu ihrer Mitte passt. Passen dabei gleich alle vier, so war allein die obere Ebene versetzt, und der Schritt ist ohne eine einzige Anwendung erledigt. Sonst ist die passende Kante der Anker, und die Zugfolge wird in der Haltung angewandt, in der diese Kante hinten liegt. Wer einen eigenen Würfel hält, dreht dafür den ganzen Würfel; am Bildschirm bleibt er liegen, und stattdessen wandern die Buchstaben um dieselbe Vierteldrehung mit: F wird R, R wird B, B wird L, L wird F.\n\n' +
        'Steht das Ziel nach einer Anwendung nicht, so genügt eine zweite. Der Grund ist die Bauart der Folge: Dreimal angewandt stellt sie die Ausgangslage wieder her, und zweimal angewandt ergibt sie deshalb denselben Ringtausch in die Gegenrichtung. Damit sind beide Richtungen mit einer einzigen gelernten Folge zu erreichen, und die zweite Folge, die andere Anleitungen an dieser Stelle führen, wird nicht gebraucht.\n\n' +
        'Selten findet sich keine Drehlage, in der genau eine Kante passt. Dann stehen zwei zu tauschende Paare einander gegenüber, und es gibt keinen Anker. Auch dafür ist nichts Neues zu lernen: Die Folge wird einmal in beliebiger Haltung angewandt, und danach gibt es eine Drehlage mit genau einer passenden Kante. Von dort greift die Technik wie sonst.',
      vorstellung:
        'Drei Kanten wandern im Ring, die vierte steht danach wieder an derselben Stelle. Gesucht ist deshalb zuerst die Kante, die schon an ihrem Platz steht; den Rest erledigt die Folge.',
      aufgabe:
        'Die Übung legt eine Lage auf, in der das gelbe Kreuz steht und die Kanten oben vertauscht sind. Sie ist gelöst, wenn alle vier Kanten oben zu den Mitten ihrer Seiten passen; das Programm erkennt es am Würfel. Verlangt sind mehrere gelungene Anwendungen aus verschiedenen Ausgangslagen, denn die Anordnung ist jedes Mal eine andere; die Zählung steht unter dem Text.',
    },
    topCorners: {
      titel: 'Ecken setzen',
      einstieg:
        'Die Kanten oben stehen, und mit ihnen beide unteren Schichten; es fehlen die vier Ecken. Diese Lektion bringt sie an ihren Platz und dreht sie nicht. Manche werden danach verdreht dastehen, und das ist kein Fehler, sondern genau die Lage, auf der die nächste Lektion aufbaut.',
      erklaerung:
        'Eine Ecke steht an ihrem Platz, wenn ihre drei Farben zu den drei Mitten passen, die dort zusammentreffen. Die Ecke mit Gelb, Blau und Orange gehört nach oben hinten rechts, wo die gelbe, die blaue und die orangene Mitte aneinanderstoßen. Wie sie dabei gedreht ist, spielt hier keine Rolle: Ob Gelb nach oben, nach hinten oder nach rechts zeigt, sie steht an ihrem Platz. Diese Unterscheidung ist die ganze Aussage der Lektion, und sie zu übersehen ist der häufigste Grund, an dieser Stelle zu suchen, was gar nicht fehlt.\n\n' +
        'Die Zugfolge {topCorners} vertauscht drei der vier Ecken oben ringförmig, und die vierte, die hinten links, steht danach wieder an derselben Stelle. Unterwegs bewegt sie auch Kanten und die Ecken unten; nachgerechnet ist am Ende jede der drei so gedreht wie vorher, und alle übrigen Steine stehen wie vorher. Wie bei den Kanten ist diese vierte Ecke der Anker, und wie dort genügt eine zweite Anwendung für die Gegenrichtung, weil die Folge dreimal angewandt die Ausgangslage wiederherstellt.\n\n' +
        'Gesucht ist deshalb die Ecke, die schon an ihrem Platz steht, gleich wie sie gedreht ist. Die Zugfolge wird in der Haltung angewandt, in der diese Ecke hinten links liegt; am Bildschirm wandern dafür wieder die Buchstaben mit, F wird R, R wird B, B wird L, L wird F. Anders als bei den Kanten wird hier oben nicht gedreht, und zwar nicht aus Vorsicht, sondern weil es nichts brächte: Die Kanten stehen bereits, und jede Drehung der oberen Ebene nähme sie von ihrem Platz.\n\n' +
        'Steht keine einzige Ecke an ihrem Platz, so sind zwei Paare zu tauschen, und es gibt keinen Anker. Die Folge wird dann einmal in beliebiger Haltung angewandt; danach steht genau eine Ecke, und die Technik greift wie sonst. Weil an dieser Stelle alle zwölf Kanten stehen, sind das die einzigen beiden Fälle, die es überhaupt gibt: drei Ecken im Ring, oder zwei Paare, die je ihre Plätze tauschen.\n\n' +
        'Für denselben Ringtausch gibt es eine kürzere und weiter verbreitete Folge aus acht Zügen. Sie ist hier nicht gewählt, obwohl sie handlicher ist, denn sie dreht die drei Ecken zusätzlich um je eine Drittelumdrehung. Damit wäre die Aussage dieses Schrittes falsch, dass er setzt und nicht dreht, und die Trennung zwischen Setzen und Drehen ginge verloren. Die hier gelernte Form kostet einen Zug mehr und hält die Aussage. In den schnellen Verfahren, die zuerst orientieren und danach setzen, taugt die kurze Folge erst recht nicht, denn sie verdürbe das Orientieren; auch dort setzt eine Folge, die nicht dreht. Welche passt, entscheidet die Reihenfolge der Schritte und nicht ihre Länge.',
      vorstellung:
        'Drei Ecken wandern im Ring, die vierte steht danach wieder an derselben Stelle. Gesucht ist die Ecke, die schon an ihrem Platz steht, und verdreht darf sie dabei sein.',
      aufgabe:
        'Die Übung legt eine Lage auf, in der die Kanten oben stehen und die Ecken vertauscht sind. Sie ist gelöst, wenn jede Ecke an ihrem Platz steht; verdrehte Ecken sind dabei erlaubt, und das Programm erkennt den Unterschied. Verlangt sind mehrere gelungene Anwendungen aus verschiedenen Ausgangslagen; die Zählung steht unter dem Text.',
    },
    cornerTwist: {
      titel: 'Ecken drehen',
      einstieg:
        'Der letzte Schritt des Weges, und der am kürzesten zu beschreibende. Jeder Stein steht an seinem Platz, einige Ecken oben sind nur noch verdreht, und eine einzige Zugfolge dreht sie gerade. Vorweg gehört ein Satz, den keine andere Lektion braucht: Der Würfel sieht zwischendurch zerstört aus.\n\n' +
        'Das ist kein Fehler, sondern das Verfahren. Von den zwanzig beweglichen Steinen stehen mitten in der Zugfolge zeitweise nur noch zwei, und alles kehrt zurück, sobald die letzte Ecke gerade steht und die obere Ebene zurückgedreht ist. Genau hier hören die meisten auf, kurz bevor sie fertig sind. Damit der Blick nicht an der Unordnung hängen bleibt, zeigt die Anzeige in dieser Lektion allein die Arbeitsstelle; alles Übrige tritt zurück.',
      erklaerung:
        'Zu suchen sind die Ecken oben, deren gelbes Feld noch nicht nach oben zeigt. Ihre Zahl ist nicht beliebig: Es sind zwei, drei oder vier, niemals eine einzige. Dahinter steht derselbe Erhaltungssatz, aus dem sich später auch die Unordnung wieder auflöst, denn die Drehungen aller acht Ecken ergeben zusammen immer ein Vielfaches einer ganzen Umdrehung. Bei einem zufällig verwürfelten Würfel steht an dieser Stelle selten schon alles, gemessen in rund vier von hundert Fällen, wenn die Schritte davor wie in den Lektionen gegangen werden; in der Übung ist immer etwas zu tun.\n\n' +
        'Gearbeitet wird an einer einzigen Stelle, der Ecke oben vorn rechts. Sie ist die, die in der Anzeige stehen bleibt. Die Zugfolge {cornerTwist} dreht die Ecke, die dort liegt; die übrigen Steine der oberen Ebene stehen danach wieder wie vorher. Zwei Anwendungen drehen sie um eine Drittelumdrehung, vier um zwei Drittel; angewandt wird, bis ihr gelbes Feld nach oben zeigt. Nach einer ungeraden Zahl von Anwendungen steckt die Ecke unten, deshalb kommen nur gerade Zahlen in Betracht.\n\n' +
        'Wer die erste Schicht gebaut hat, kennt diese vier Züge bereits. Es ist dieselbe Folge wie in Lektion 3, nur umgeklappt: Denkt man sich den Würfel um die Kante vorn rechts halb gedreht, wird aus der vorderen Seite die rechte und aus der oberen die untere. Dort öffnet die vordere Seite die Lücke unten, die obere Ebene legt die Ecke hinein, und beides schließt sich wieder. Hier öffnet die rechte Seite, und die untere Ebene übernimmt die Rolle, die dort die obere hatte. Anders als die obere Ebene in Lektion 3 ist sie hier aber kein Platz, an dem Steine warten, sondern die Werkbank selbst, und auf einer Werkbank liegt es unordentlich: Zwischen den Anwendungen sehen die unteren Schichten verwürfelt aus, und erst wenn die letzte Ecke gedreht ist, stimmen sie wieder.\n\n' +
        'Steht die Ecke richtig, wird die obere Ebene gedreht, bis die nächste verdrehte Ecke vorn rechts liegt, und die Folge beginnt von vorn. Sonst wird nichts gedreht. Diese eine Regel ist die ganze Technik, und wer sie befolgt, kann den Würfel mit dieser Folge nicht verlieren.\n\n' +
        'Zuletzt wird die obere Ebene so weit zurückgedreht, wie sie zwischendurch bewegt worden ist. Erst dieser eine Zug bringt den Würfel zurück: Vorher stehen zwölf der zwanzig Steine, danach alle zwanzig. Wer sich verzählt, verliert dabei nichts, denn sechs Anwendungen hintereinander führen genau auf die Ausgangslage zurück.\n\n' +
        'Andere Anleitungen führen an dieser Stelle eine kürzere Folge aus sieben Zügen, die nur die obere und die rechte Seite braucht und die unteren Schichten so zurücklässt, wie sie waren. Hier wäre sie trotzdem falsch, und der Grund ist nicht ihre Länge: Nachgerechnet vertauscht sie drei Kanten ringförmig und alle vier Ecken der oberen Ebene paarweise. Auf diesem Weg stehen beide bereits, und sie zerstörte damit die Arbeit der zwei vorigen Lektionen. Die schnellen Verfahren drehen zuerst und setzen danach; dort steht noch nichts, was sie zerstören könnte, und dort ist sie die richtige Wahl. Welche Folge passt, entscheidet also die Reihenfolge der Schritte und nicht ihre Länge.',
      vorstellung:
        'Die obere Ebene wird nie gedreht, außer um die nächste Ecke an die Arbeitsstelle zu bringen und um die Ebene am Ende zurückzudrehen. Alles Übrige heilt sich selbst.',
      aufgabe:
        'Die Übung legt eine Lage auf, in der jeder Stein an seinem Platz steht und zwei bis vier Ecken oben verdreht sind. Sie ist gelöst, wenn der Würfel gelöst ist. Zum ersten Mal auf diesem Weg ist das Ziel der Lektion zugleich das Ziel des Ganzen. Verlangt sind mehrere gelungene Anwendungen aus verschiedenen Ausgangslagen; die Zählung steht unter dem Text.',
    },
    solveAlone: {
      titel: 'Der ganze Weg',
      einstieg:
        'Die letzte Lektion bringt nichts Neues. Alle sechs Zugfolgen sind gelernt, alle sieben Schritte sind erklärt, und was hier hinzukommt, ist allein die Aufgabe, sie ohne Anleitung anzuwenden: drei verwürfelte Würfel nacheinander.\n\n' +
        'Die Schwierigkeit liegt jetzt woanders als in den Lektionen davor. Dort war der Schritt vorgegeben und die Ausgangslage dazu aufgelegt; hier steht ein beliebig verwürfelter Würfel, und die einzige Frage ist, welcher Schritt an der Reihe ist. Das Programm beantwortet sie nicht mehr von selbst. Eine Hilfe gibt es, aber nur auf Abruf, und sie nennt den Schritt und nicht die Züge.',
      erklaerung:
        'Der Weg besteht aus sieben Schritten in fester Reihenfolge: das weiße Kreuz unten aus Lektion 2, die vier weißen Ecken aus Lektion 3, die vier Kanten der Mittelschicht aus Lektion 4, das gelbe Kreuz oben aus Lektion 5, die Kanten der letzten Schicht an ihren Platz aus Lektion 6, die Ecken an ihren Platz aus Lektion 7, und zuletzt die Ecken gerade gedreht aus Lektion 8.\n\n' +
        'Diese Reihenfolge ist keine Gewohnheit, sondern eine Bedingung. Jeder Schritt setzt voraus, was der vorige hergestellt hat, und an seinem Ende ist es wieder ganz: Die Folge der zweiten Schicht arbeitet über der fertigen ersten, die Folgen der letzten Schicht arbeiten über beiden. Wer einen Schritt vorzieht, zerlegt damit den, der ihm vorausgeht.\n\n' +
        'Zu erkennen, wo man steht, geht deshalb von unten nach oben, und zwar mit sechs Fragen. Steht das weiße Kreuz unten? Steht die erste Schicht vollständig, also auch ihre vier Ecken? Sitzen die vier Kanten der Mittelschicht an ihrem Platz, und zwar richtig herum? Zeigen alle vier Kanten oben ihr gelbes Feld nach oben? Passen deren zweite Farben zu den Mitten darunter? Steht jede Ecke oben an ihrem Platz, gleich wie sie gedreht ist? Die erste Frage, die mit Nein zu beantworten ist, nennt den Schritt, der an der Reihe ist; wird keine mit Nein beantwortet, fehlt allein noch das Drehen der Ecken.\n\n' +
        'Genau diese Frage beantwortet auch die Hilfe unter dem Text. Sie nennt die Nummer des Schrittes, seinen Namen und die Lektion, in der er steht. Die Zugfolge selbst zeigt sie nicht, denn dort steht sie samt ihrer Erklärung, und wer sie hier vorgesetzt bekäme, hätte sie beim nächsten Würfel wieder vergessen. Ihre Antwort gilt für die Lage, die in diesem Augenblick auf dem Tisch liegt, und verschwindet deshalb beim nächsten Zug.\n\n' +
        'Verlieren lässt sich dabei nichts. Jeder Zug ist zurückzunehmen, und auch ein gründlich zerlegter Würfel bedeutet nur, dass ein früherer Schritt wieder an der Reihe ist; von jeder Lage aus führt derselbe Weg zum Ziel. Wer sich festgefahren hat, verlangt eine neue Lage und fängt diesen einen Durchgang von vorn an.\n\n' +
        'Ein Wort zum Umfang, damit die Zahl der Züge nicht erschreckt. Eine vollständige Lösung nach diesem Verfahren braucht im Mittel 107 Züge, im günstigsten gemessenen Fall 63 und im ungünstigsten 139. Wer zum ersten Mal allein löst, braucht mehr, weil er zwischendurch nachsieht und den einen oder anderen Zug zurücknimmt. Gezählt wird hier nicht die Zahl der Züge, sondern der gelöste Würfel.',
      vorstellung:
        'Nicht nach einer Lösung suchen, sondern fragen, welcher Schritt an der Reihe ist. Der Weg läuft immer von unten nach oben, und gelöst wird der Zauberwürfel nicht in einem Einfall, sondern in sieben Antworten auf dieselbe Frage.',
      aufgabe:
        'Die Übung verwürfelt den Würfel und tritt zurück. Sie ist gelöst, wenn der Würfel gelöst ist; das Programm erkennt es selbst und zählt den Durchgang. Verlangt sind drei gelöste Würfel nacheinander, und damit ist der Lernpfad zu Ende. Ein aufgegebener Durchgang zählt nicht mit, kostet aber auch nichts: Die bereits gelösten bleiben gezählt.\n\n' +
        'Wer einen eigenen Würfel besitzt, sollte spätestens jetzt danach greifen. Am Bildschirm bleibt der Würfel liegen und die Buchstaben wandern mit der Haltung; in der Hand wird stattdessen der ganze Würfel gedreht, bis die Stelle, an der gearbeitet wird, dort liegt, wo die Lektion sie zeigt. In der Hand ist das der leichtere Weg. Eine Ausnahme gilt beim Drehen der Ecken aus Lektion 8: Dort wird zwischen den Anwendungen nie der ganze Würfel gedreht, sondern allein die obere Ebene, wie die Lektion es sagt, denn sonst endet der Weg nicht am gelösten Würfel. Alles Übrige ist dasselbe.',
    },
  },

  // Die Worte zu den Fällen von CFOP, angesprochen über `textKeyFor` in
  // `lessons/cases.js`. Drei Bausteine je Fall, festgelegt in 4T-0112 und dort
  // begründet; die Liste steht in `CASE_TEXTS` und nicht hier.
  //
  // **Das Erkennungsbild nennt keine Farbe, sondern zwei gleiche.** Damit
  // trägt es in beiden Paletten, und es trägt in jeder Haltung: Gemessen ist
  // die Zahl der gleichfarbigen Seiten über alle 288 Lagen des Blicks je Fall
  // konstant, während jede Aussage über die Anordnung der Ecken es nicht ist.
  //
  // **Die Kurzbezeichnung der Wettkampfszene wird einmal genannt und erklärt**,
  // wie Abschnitt 11.5 des Didaktik-Konzepts es vorsieht, und danach wird
  // deutsch weitergesprochen.
  // Die vier Stufen des Übergangs, aus 4T-0120.
  //
  // **Heute allein ihre Titel.** Die vier Textbausteine je Stufe entstehen in
  // 3E-0039 und 3E-0040 und werden an der Anzeige geschrieben, die 4T-0120
  // aufstellt. Der Titel steht schon hier, weil der Bereich ohne ihn seinen
  // eigenen Bezeichner anzeigte.
  //
  // **Die Titel nennen Orientieren und Setzen**, wie AK3 von S-0037 es
  // verlangt, und stellen keine zweite Begriffswelt daneben. Die Zahl der
  // Blicke gehört dabei in den Titel und nicht erst in den Text: Sie ist der
  // Gewinn, um den es in diesem Abschnitt des Lernwegs geht.
  stufe: {
    orientLastLayer: {
      titel: 'Orientieren in einem Blick',
      einstieg:
        'Der Übergang zu CFOP setzt das Anfängerverfahren voraus und sonst nichts; wer schon die erste Stufe von Roux kann, kennt die Zugfolgen der Ecken aus den ersten beiden Stufen hier bereits. Die erste Stufe ordnet die letzte Schicht neu. Das Anfängerverfahren löst sie in vier Schritten: erst das Kreuz oben, dann die Kanten setzen, dann die Ecken setzen, zuletzt die Ecken drehen. CFOP macht daraus zwei Arbeitsgänge, erst orientieren und dann setzen, und diese Stufe ist der erste davon.\n\n' +
        // Die einzige Auflösung des Namens im ganzen Programm, entschieden am
        // 2026-08-28 in 4T-0122. Sie nennt die englischen Wörter, weil die vier
        // Buchstaben sonst dunkel blieben, und von den Kurzbezeichnungen der
        // Wettkampfszene allein die eigene. Die der Stufen 2 und 3 stehen dort,
        // wo sie hingehören; eine zweite Nennung hier nähme sie ihnen weg.
        'Der Name CFOP nennt die vier Stufen des Verfahrens mit ihren englischen Anfangsbuchstaben: cross ist das Kreuz unten, first two layers sind die ersten beiden Schichten, orientation steht für das Orientieren der letzten Schicht und permutation ihr Setzen. Diese Stufe ist die dritte davon und steht hier trotzdem am Anfang: Das Kreuz und die ersten beiden Schichten löst du vorerst wie im Lernpfad, und neu ist zuerst nur, was oben geschieht. Die Wettkampfszene kürzt sie OLL ab; hier heißt sie das Orientieren der letzten Schicht, und dabei bleibt es.',
      erklaerung:
        'Orientieren heißt, dass jeder Stein der letzten Schicht seine Oberfarbe nach oben zeigt. Wo er dabei steht, ist gleichgültig; das ordnet der zweite Arbeitsgang. Im Anfängerverfahren ist diese eine Aufgabe auf zwei Lektionen verteilt, die weit auseinanderliegen: Lektion 5 kippt die Kanten nach oben, Lektion 8 dreht die Ecken gerade, und dazwischen stehen die beiden Lektionen, die setzen. Hier rücken sie zusammen und werden ein Arbeitsgang.\n\n' +
        'Der erste Blick gilt den Kanten, und er ist bekannt. Es sind dieselben drei Bilder, die Lektion 5 zeigt: der Punkt, die Linie und der Winkel. Neu ist allein, dass jedes von ihnen hier seine eigene Zugfolge hat und in einem einzigen Durchgang zum Kreuz führt, statt zunächst das nächste Bild zu erzeugen. Im geführten Umfang ist es bei der Linie dieselbe Folge wie dort; für den Punkt und den Winkel kommt je eine neue dazu.\n\n' +
        // Die Einstufung «gelernt» aus Abschnitt 11.4 wird hier ausgesprochen
        // und nicht umschrieben. Ein Text, der mehr behauptet, wäre eine
        // unwahre Aussage über das Verfahren.
        'Der zweite Blick gilt den Ecken, und er wird gelernt und nicht erklärt. Abzulesen ist, welche von ihnen ihre Oberfarbe schon nach oben zeigen und wohin die übrigen weisen; mehr sagt das Bild nicht, und mehr braucht es auch nicht. Zu jedem Bild gehört eine Zugfolge, und welche zur vorliegenden Lage passt, nennt die Anzeige. Warum diese Folge diese Ecken dreht, lässt sich nicht in einem Satz sagen; wer den Grund sucht, findet ihn nicht, und das ist keine Lücke dieser Anleitung.\n\n' +
        'An einer Stelle wird eine Aussage des Anfängerverfahrens zurückgenommen, und zwar mit Grund. Lektion 8 verwirft eine kurze und weit verbreitete Folge aus sieben Zügen ausdrücklich: Sie vertauscht drei Kanten ringförmig und alle vier Ecken der oberen Ebene paarweise und macht damit die Arbeit der Lektionen 6 und 7 zunichte. Hier steht oben noch nichts, was sie zerstören könnte, denn gesetzt wird erst danach. Derselbe Eingriff ist dort Schaden und hier Aufgabe, und zwei Folgen dieser Bauart lösen deshalb je einen Fall dieser Stufe. Die ältere Aussage bleibt richtig, denn sie gilt einer anderen Reihenfolge der Schritte.\n\n' +
        'Wer diese Stufe kann und sonst nichts vom Übergang, kommt trotzdem zum Ende. Nach ihr zeigt jeder Stein der letzten Schicht seine Oberfarbe nach oben. Die Folgen der Lektionen 6 und 7 bringen die Steine danach an ihren Platz, und nachgerechnet ist nach keiner von ihnen eine Kante gekippt oder eine Ecke verdreht. Der Übergang lässt sich deshalb Stufe für Stufe gehen und muss nicht am Stück gelernt werden.\n\n' +
        'Zwei Zugfolgen sind es also, erst die für die Kanten und dann die für die Ecken, und jede wird genau einmal angewandt. Im Anfängerverfahren verlangen dieselben beiden Aufgaben mehrere Anwendungen derselben Folge: aus dem Punkt drei und aus dem Winkel zwei, und beim Drehen zwei oder vier je Ecke. Darin liegt auch, was Lektion 8 unangenehm macht: Zwischen ihren Anwendungen sieht der Würfel zerstört aus, und weitermachen muss man trotzdem. Hier ist jeder Fall mit einer einzigen Anwendung erledigt, und danach stehen die ersten beiden Schichten wieder.',
      vorstellung:
        'Zuerst die Kanten, dann die Ecken, und beide Male sagt allein das Bild oben, welche Folge dran ist. Die drei Bilder der Kanten sind die aus Lektion 5. Bei den Ecken zählt, welche ihre Oberfarbe schon nach oben zeigen und wohin die übrigen weisen.',
      aufgabe:
        'Die Übung legt eine Lage auf, in der die ersten beiden Schichten stehen und die letzte Schicht noch nicht orientiert ist. Sie ist gelöst, wenn oben eine einzige Farbe zu sehen ist; wo die Steine dabei stehen, spielt keine Rolle, und das Programm erkennt den Unterschied.\n\n' +
        // **Keine Zahl im Wortlaut.** Wie viele Fälle die Stufe hat, rechnet
        // `casesOf` aus dem Bestand, und die Anzeige zeigt es. Eine geschriebene
        // Zahl liefe der gerechneten davon, sobald der Bestand wächst.
        'Gezählt wird nicht, wie oft geübt worden ist, sondern welcher Fall gelungen ist. Frei wird die nächste Stufe, sobald jeder Fall dieser einmal gelungen ist; welche noch fehlen, zeigt die Liste unter dem Text. Die Schaltflächen beim Fall führen seine Zugfolge vor und drehen die obere Ebene vorher so, wie der Fall sie braucht.',
      // Die Wahl des Umfangs, seit 4T-0196 je Stufe. **Keine Fallzahl im
      // Wortlaut**, sondern ein Platzhalter: Wie viele Fälle eine Fassung
      // trägt, rechnet `casesOf` aus dem Bestand, und eine geschriebene Zahl
      // liefe der gerechneten davon.
      fassung: {
        reduced: 'Geführt: {anzahl} Fälle',
        full: 'Voller Umfang: {anzahl} Fälle',
      },
      fassungGewinn:
        'Im vollen Umfang löst eine einzige Zugfolge, wofür der geführte Umfang zwei braucht. Dafür sind mehr Fälle zu lernen. Beide Umfänge bleiben offen, und der Wechsel kostet keinen Fortschritt.',
      // Der Hinweis auf den Rückfall, 4T-0172. **Er nennt den Weg und geht ihn
      // nicht**, und das ist die Grenze zur Bevormundung: Dieselbe Grenze zieht
      // S-0041 in ihrer Abgrenzung für den automatischen Wechsel.
      //
      // **Er verspricht keine kürzere Lösung**, denn der geführte Weg spart
      // keine Züge, er verteilt sie auf zwei Folgen, die der Anwender bereits
      // kennt.
      rueckfall:
        'Dieser Fall ist noch nicht geübt. Der geführte Umfang löst dieselbe Lage in zwei Schritten mit seinen eigenen, wenigen Fällen; umschalten lässt sich das unten bei «Der Umfang dieser Stufe».',
      // Der Satz an einer Lage, zu der der geltende Umfang nichts führt,
      // 4T-0196. **Er steht auch dort, wo er heute nicht auszulösen ist**, denn
      // ob eine Fassung jede Lage deckt, hängt am Fallbestand und kann sich
      // ändern; ein fehlender Baustein zeigte dann einen Punktpfad.
      ohneHinterlegtenFall:
        'Zu dieser Lage führt der geltende Umfang keine Zugfolge. Der volle Umfang deckt sie ab; umschalten lässt sich das unten bei «Der Umfang dieser Stufe».',
    },
    permuteLastLayer: {
      titel: 'Setzen in einem Blick',
      einstieg:
        'Die zweite Stufe bringt die Steine der letzten Schicht an ihren Platz. Was die vorige orientiert hat, wird hier gesetzt, und danach ist der Würfel gelöst. Das Anfängerverfahren braucht dafür zwei Lektionen, erst die Kanten und dann die Ecken; hier gehören beide zu einem Arbeitsgang.\n\n' +
        // Die Kurzbezeichnung dieser Stufe, einmal und mit Erklärung, nach der
        // Entscheidung vom 2026-08-28 in 4T-0122. Den Namen CFOP löst Stufe 1
        // auf; hier steht er nicht noch einmal.
        'Der Begriff steht schon. Lektion 6 und 7 heißen Setzen, und dasselbe Wort trägt jetzt die zweite der beiden Stufen. Die Wettkampfszene kürzt sie PLL ab; hier heißt sie das Setzen der letzten Schicht, und dabei bleibt es.',
      erklaerung:
        'Nach der ersten Stufe zeigt oben eine einzige Farbe, und damit ist die Frage nach der Orientierung erledigt. Offen ist allein die Frage nach dem Platz: Jeder Stein der letzten Schicht gehört zwischen die Mitten, deren Farben er trägt. Das ist dieselbe Aufgabe, die im Anfängerverfahren auf Lektion 6 und 7 verteilt ist, nur ohne den Schritt, der danach noch etwas drehen müsste.\n\n' +
        'Gearbeitet wird in zwei Blicken, erst die Ecken und dann die Kanten. Diese Reihenfolge ist keine Gewohnheit, sondern nachgerechnet: Nach jeder der vier Kantenfolgen stehen die Ecken oben wieder wie vorher, nach einer der beiden Eckenfolgen dagegen haben die vier Kanten oben den Platz gewechselt. Wer zuerst die Kanten setzte, könnte sich die Arbeit mit der nächsten Folge wieder zunichtemachen.\n\n' +
        'Der erste Blick gilt den Ecken, und es gibt zwei Bilder. Entweder zeigt eine der vier Seitenflächen an ihren beiden oberen Ecken dieselbe Farbe, oder keine tut es. Im ersten Fall steht dieses Paar bereits richtig zueinander, und die Folge ordnet die übrigen dazu; im zweiten steht nichts, und es ist der seltenere der beiden.\n\n' +
        // Die Zahlen sind gemessen, nicht abgeschrieben: 9 gegen 19 Züge, und
        // die Suche bis elf Züge steht in 4T-0112.
        "Für den zweiten Eckenfall gibt es keine eigene Folge. Er wird gelöst, indem die Folge des ersten zweimal angewandt wird, mit U' dazwischen, bei der Fassung für die linke Hand mit U; nach dem ersten Durchgang steht das gleichfarbige Eckenpaar da, und der zweite ist der bekannte Fall. Das ist keine Nachlässigkeit, sondern eine Messung: Bis elf Züge sind alle Folgen durchgerechnet, und keine löst ihn. Neunzehn Züge sind es damit gegen neun, und zu lernen ist trotzdem nur eine Folge.\n\n" +
        'Der zweite Blick gilt den Kanten, und es gibt vier Bilder. Zeigt eine Seitenfläche in ihrer obersten Reihe drei gleiche Farben, so passt ihre Kante bereits zu ihren beiden Ecken, und die drei anderen wandern im Ring; welche Richtung, sagt die Kante gegenüber. Zeigt keine Seite eine solche Linie, so sind zwei Paare zu tauschen, entweder benachbarte oder gegenüberliegende.\n\n' +
        'Nachgerechnet ist nach jeder der sechs Folgen die Arbeit der ersten Stufe wieder vollständig: Jede Oberfarbe zeigt wieder nach oben. Nach jeder Folge dieser Stufe, auch im vollen Umfang, kann die obere Ebene als Ganzes versetzt sein; ein Zug der oberen Ebene am Ende bringt sie zurecht.\n\n' +
        'Damit ist die letzte Schicht in zwei Arbeitsgängen erledigt statt in vier Schritten. Der Gewinn liegt dabei nicht in der Zahl der Zugfolgen, denn jeder der beiden Arbeitsgänge braucht hier noch zwei, sondern in ihrer Verlässlichkeit. Jeder Blick ist nach einer festen Zahl von Anwendungen erledigt: nach einer Anwendung, beim Eckenfall ohne Paar nach zweien. Im Anfängerverfahren sind es für dieselbe Schicht mit dem Löser des Programms bis zu neunzehn, gezählt, wie die Lektionen die Anwendungen lehren, über alle 62 208 Lagen der letzten Schicht, weil dort dieselbe Folge mehrfach anzuwenden ist, bis das Bild stimmt.',
      vorstellung:
        'Wer steht schon richtig, und was wandert wohin. Bei den Ecken sagt es eine Seitenfläche mit zwei gleichen Farben, bei den Kanten eine durchgehende Linie aus dreien.',
      aufgabe:
        'Die Übung legt eine Lage auf, in der die letzte Schicht bereits orientiert ist und ihre Steine noch nicht an ihrem Platz stehen. Sie ist gelöst, wenn der Würfel gelöst ist: Das Ziel dieser Stufe ist zugleich das Ziel des Ganzen.\n\n' +
        'Gezählt wird nicht, wie oft geübt worden ist, sondern welcher Fall gelungen ist. Frei wird die nächste Stufe, sobald jeder Fall dieser einmal gelungen ist; welche noch fehlen, zeigt die Liste unter dem Text. Die Schaltflächen beim Fall führen seine Zugfolge vor und drehen die obere Ebene vorher so, wie der Fall sie braucht.',
      fassung: {
        reduced: 'Geführt: {anzahl} Fälle',
        full: 'Voller Umfang: {anzahl} Fälle',
      },
      fassungGewinn:
        'Im vollen Umfang löst eine einzige Zugfolge, wofür der geführte Umfang zwei braucht. Dafür sind mehr Fälle zu lernen. Beide Umfänge bleiben offen, und der Wechsel kostet keinen Fortschritt.',
      rueckfall:
        'Dieser Fall ist noch nicht geübt. Der geführte Umfang löst dieselbe Lage in zwei Schritten mit seinen eigenen, wenigen Fällen; umschalten lässt sich das unten bei «Der Umfang dieser Stufe».',
      ohneHinterlegtenFall:
        'Zu dieser Lage führt der geltende Umfang keine Zugfolge. Der volle Umfang deckt sie ab; umschalten lässt sich das unten bei «Der Umfang dieser Stufe».',
    },
    firstTwoLayers: {
      titel: 'Zwei Schichten auf einmal',
      einstieg:
        'Die dritte Stufe fasst zwei Schritte des Anfängerverfahrens zu einem zusammen. Lektion 3 setzt die Ecken der ersten Schicht, Lektion 4 die Kanten der Mittelschicht; hier gehen Ecke und Kante gemeinsam an ihren Platz. Der Boden und die Mittelschicht entstehen damit in einem Arbeitsgang statt in zweien.\n\n' +
        // Die Kurzbezeichnung dieser Stufe, einmal und mit Erklärung, nach der
        // Entscheidung vom 2026-08-28 in 4T-0122. Den Namen CFOP löst Stufe 1
        // auf; hier steht er nicht noch einmal.
        'Der Begriff steht schon. Lektion 4 nennt Ecke und Kante ein Paar und sagt dort bereits, dass schnellere Verfahren dieses Paar von vornherein zusammensetzen. Die Wettkampfszene kürzt die Stufe F2L ab, nach den englischen Wörtern für die ersten beiden Schichten; hier heißt sie die ersten beiden Schichten, und dabei bleibt es.',
      erklaerung:
        'Ein Paar besteht aus einer Ecke der ersten Schicht und der Kante, die neben ihr liegt. Beide teilen sich zwei Farben, und damit steht fest, welche Kante zu welcher Ecke gehört: Zur Ecke mit Weiß, Blau und Orange gehört die Kante mit Blau und Orange. Vier Ecken, vier Kanten, vier Paare, und jedes hat seine eigene Lücke zwischen zwei Seitenmitten.\n\n' +
        // Die Aussage ist gerechnet und nicht geschätzt: Über 2000 Lösungen
        // öffnen alle 7555 Anwendungen des dritten Schrittes eine Ecke, die
        // vorher an ihrem Platz stand. Die Rechnung steht in 4T-0124.
        'Das Anfängerverfahren fasst diese Ecken ein zweites Mal an. Lektion 3 bringt sie an ihren Platz und schließt die Lücke; wenn Lektion 4 die zugehörige Kante bringt, muss sie dieselbe Ecke wieder nach oben holen, um die Lücke zu öffnen. Nachgerechnet über zweitausend Lösungen gilt das ausnahmslos: Jede einzelne Anwendung der Lektion 4 öffnet eine Ecke, die bereits stand. Wer das Paar von Anfang an gemeinsam einsetzt, spart diesen zweiten Weg.\n\n' +
        'Die Technik dafür ist dieselbe, die Lektion 3 und 4 beschreiben, nur kürzer. Ein Zug klappt die Seite hoch und öffnet die Lücke, eine Drehung der oberen Ebene stellt Ecke und Kante nebeneinander, und der Gegenzug legt beide gemeinsam hinein und schließt die Lücke. Drei Züge, wenn das Paar oben bereits passend liegt. Nachgerechnet ist danach das Kreuz unten wieder ganz, und von den vier Paaren hat sich am Ende allein das bewegt, an dem gerade gearbeitet wird. Unterwegs nimmt der erste Zug eine Kante des Kreuzes und ein zweites Paar mit, und der Gegenzug bringt beide zurück. Für die anderen drei Lücken ist es dieselbe Technik, je nach Lücke um eine, zwei oder drei Vierteldrehungen weitergedreht, genau wie in Lektion 3 und 4. Bei den Fällen dieser Stufe heißen solche kurzen Zugmuster Griffe.\n\n' +
        'Jede Lücke liegt zwischen zwei Seiten, und beide können sie öffnen. Welche der beiden dran ist, sagt die Lage des Paares oben und nicht eine Regel; das ist der Punkt, an dem diese Stufe Nachdenken verlangt statt Abrufen.\n\n' +
        'Dieselbe Technik holt auch heraus. Steckt eine Ecke oder eine Kante in der falschen Lücke oder verkehrt herum darin, so bringt eine Anwendung an dieser Lücke die beiden Steine, die dort stecken, in die obere Ebene; steckt der andere Stein des Paares in einer zweiten Lücke, auch richtig herum in seiner eigenen, folgt dort eine zweite Anwendung. Dieselbe Technik holt auch einen Stein heraus, der schon richtig in seiner Lücke sitzt, während der andere oben liegt, denn eingesetzt wird das Paar gemeinsam. Nachgerechnet landen die beiden Steine, die dort stecken, tatsächlich oben. Liegt dabei schon ein Stein des Paares oben, wird die obere Ebene dazwischen so gedreht, dass er nicht dorthin kommt, wo nach dem ersten Zug die beiden Steine aus der Lücke liegen; was dort liegt, legt der Gegenzug in die Lücke. Maßgeblich ist, wo er nach dem ersten Zug liegt, denn der erste Zug nimmt die Steine oben an der Seite mit, die er hochklappt. Liegen nach dem Gegenzug beide Steine des Paares oben, beginnt der Weg neu. Es ist also nichts Zweites zu lernen, sondern eine Technik für zwei Aufgaben.\n\n' +
        'Die obere Ebene ist dabei die Werkbank und nicht mehr nur die Ablage. Ecke und Kante werden dort so zusammengestellt, dass eine einzige Drehung sie gemeinsam vor die offene Lücke bringt. Wie viele Züge das kostet, hängt davon ab, wie die beiden liegen, und darin besteht die eigentliche Arbeit dieser Stufe.\n\n' +
        'Zu lernen ist keine Liste von Lagen. Es gibt Sammlungen, die für jede Lage eine feste Folge angeben, und sie kommen später; wer die Vorstellung hat, löst auch eine Lage, die in keiner Liste steht. Der Gewinn dieser Stufe ist zu sehen und nicht zu zählen: Die Zahl der Züge sinkt sichtbar, und um wie viel, hängt von der Lage ab. Eine bestimmte Zahl zu versprechen wäre unredlich.',
      vorstellung:
        'Die Lücke öffnen, das Paar hineinlegen, die Lücke schließen. Die obere Ebene ist die Werkbank, auf der Ecke und Kante zusammenfinden, bevor sie gemeinsam nach unten gehen.',
      aufgabe:
        'Die Übung legt einen verwürfelten Würfel auf. Sie ist gelöst, wenn die ersten beiden Schichten stehen, also der Boden vollständig und alle vier Kanten der Mittelschicht an ihrem Platz. Das Kreuz gehört dazu und entsteht wie bisher zuerst. Frei wird die nächste Stufe nach drei gelungenen Anwendungen aus verschiedenen Ausgangslagen; der Stand steht unter dem Text.\n\n' +
        // Was das Programm nicht prüfen kann, steht hier und wird nicht
        // überspielt. Die Entscheidung dazu ist am 2026-08-28 in 4T-0124
        // gefallen, samt der Messung, die zwei Wegkriterien verworfen hat.
        'Geprüft wird die Lage am Würfel und nicht der Weg dorthin. Wer die beiden Schritte des Anfängerverfahrens nacheinander ausführt, erreicht dasselbe Ziel, und der Würfel sieht es ihm am Ende nicht an. Ob paarweise gearbeitet worden ist, weiß deshalb nur der Anwender selbst.',
      // **Die einzige Stufe, deren beide Umfänge sich in der Art unterscheiden
      // und nicht in der Zahl**, 4T-0196. Der geführte Weg trägt hier keinen
      // einzigen Fall, und «Geführt: 0 Fälle» läse sich als Mangel, wo in
      // Wahrheit die Technik dieser Stufe steht. Der Satz über den Gewinn
      // nennt deshalb nicht eine Zugfolge statt zweier, sondern die kürzere
      // Einlage, und er sagt ausdrücklich, dass sie abkürzt und nicht ersetzt.
      // Das ist die Anforderung von AK5 und AK6 aus S-0043, an der Bedienung.
      fassung: {
        reduced: 'Selbst einlegen',
        full: 'Voller Umfang: {anzahl} Fälle',
      },
      fassungGewinn:
        'Im vollen Umfang legt eine fertige Zugfolge das Paar aus jeder seiner Lagen in wenigen Zügen ein. Sie kürzt den eigenen Weg ab und ersetzt ihn nicht: Was in keiner Liste steht, löst weiterhin die Technik dieser Stufe. Dafür ist für jede Lage eine eigene Folge zu lernen, wo der eigene Weg mit einer Technik auskommt. Abgeschlossen wird die Stufe mit Übungen unter «Selbst einlegen». Beide Umfänge bleiben offen, und der Wechsel kostet keinen Fortschritt.',
      rueckfall:
        'Dieser Fall ist noch nicht geübt. Das Paar lässt sich auch selbst einlegen, mit der Technik dieser Stufe; umschalten lässt sich das unten bei «Der Umfang dieser Stufe».',
      // Der Satz für die siebzehn Lagen, in denen ein Stein des Paares in einer
      // Lücke steckt. **Der Product Owner hat sie am 2026-09-06 bewusst nicht
      // hinterlegt**, weil gerade sie das Überlegen verlangen, das diese Stufe
      // erhalten soll; der Satz nennt deshalb den Weg und keine Zugfolge.
      ohneHinterlegtenFall:
        "Zu dieser Lage ist keine Zugfolge hinterlegt, und das mit Absicht: Hier steckt ein Stein des Paares in einer Lücke. Die Technik dieser Stufe holt ihn nach oben. Liegt der andere Stein des Paares schon oben, wird die obere Ebene dazwischen so gedreht, dass er nicht dorthin kommt, wo nach dem ersten Zug die beiden Steine aus der Lücke liegen, denn was dort liegt, legt der Gegenzug in die Lücke: an jeder Lücke die Ecke direkt über ihr und die Kante oben an der Seite, die der erste Zug hochklappt, an der Lücke vorn rechts also bei R … R' die Ecke oben vorn rechts und die Kante oben rechts, bei F' … F die Ecke oben vorn rechts und die Kante oben vorn. Maßgeblich ist, wo er nach dem ersten Zug liegt, denn der erste Zug nimmt die Steine oben an der Seite mit, die er hochklappt. Liegt er nach dem ersten Zug nicht mehr oben, passt jede Drehung. Steckt danach noch ein Stein des Paares in einer Lücke, holt ihn dieselbe Technik an der Lücke, in der er steckt, ebenso heraus. Danach liegt eine der Lagen vor, für die eine Folge bereitsteht.",
    },
    plannedCross: {
      titel: 'Das geplante Kreuz',
      einstieg:
        'Die vierte Stufe ist die einzige, deren Aufgabe unverändert bleibt. Am Ende steht dasselbe weiße Kreuz unten, das Lektion 2 baut, mit denselben vier Kanten an denselben Plätzen. Was sich ändert, ist allein das Vorgehen: Die vier Kanten werden zugleich betrachtet und nicht nacheinander gesucht.\n\n' +
        // Keine Kurzbezeichnung der Wettkampfszene. Abschnitt 6 des
        // Didaktik-Konzepts nennt genau drei, und cross ist keine davon,
        // sondern das englische Wort für das Kreuz. Entschieden in 4T-0122.
        'Mit ihr ist der Übergang vollständig. Wer die drei vorigen Stufen kann, löst den Zauberwürfel bereits nach dem neuen Verfahren; wer zusätzlich das Kreuz plant, kommt ohne Denkpause zwischen Anfang und Fortsetzung aus.',
      erklaerung:
        'Lektion 2 arbeitet Kante für Kante: eine suchen, über ihren Platz drehen, herunterziehen, dann die nächste. Jede dieser vier Runden beginnt mit einem frischen Blick, und was in der vorigen Runde nebenbei geschehen ist, zählt dabei nicht mit. Genau das geht verloren, und genau das holt diese Stufe zurück.\n\n' +
        'Vorausschauend heißt: erst schauen, dann drehen. Vor dem ersten Zug werden alle vier weißen Kanten gesucht und ihre Lagen nebeneinandergelegt. Erst danach fällt die Entscheidung, in welcher Reihenfolge sie an ihren Platz gehen.\n\n' +
        // Die vorgeführte Lage steht fest im Text und wird nicht gezogen,
        // entschieden am 2026-08-28 in 4T-0125. Alle Zahlen darin sind über
        // eine vollständige Breitensuche gerechnet, die Rechnung steht im Task.
        'Ein Beispiel, an dem sich das zeigen lässt. Die weiß-grüne Kante steht bereits unten vorn. Die weiß-orangene liegt oben hinten, mit Weiß nach oben. Die weiß-rote steckt in der Mittelschicht, vorn rechts, mit Weiß nach vorn. Die weiß-blaue liegt unten rechts, also auf dem Platz der weiß-orangenen, und dort verkehrt herum: Blau zeigt nach unten und Weiß zur Seite.\n\n' +
        'Wer Kante für Kante arbeitet, sieht drei getrennte Aufgaben: die weiß-orangene herunterziehen, die weiß-rote aus der Mittelschicht holen, die weiß-blaue aus ihrer falschen Lage befreien. Wer alle vier zugleich betrachtet, sieht einen Zug, der drei davon bewegt. Eine Vierteldrehung oben stellt die weiß-orangene über ihren Platz; die halbe Drehung der rechten Seite, die sie danach hinunterzieht, hebt zugleich die weiß-blaue aus ihrer falschen Lage nach oben und schiebt die weiß-rote von der vorderen Lücke der Mittelschicht in die hintere, aus der sie drei Züge später an ihren Platz fällt. Vier Züge fehlen dann noch, und das Kreuz steht.\n\n' +
        'Sechs Züge sind es damit an dieser Lage. Kante für Kante gerechnet braucht dasselbe Kreuz an derselben Lage elf. Der Unterschied liegt nicht in der Geschicklichkeit, sondern darin, dass der eine Weg vor dem ersten Zug hinsieht und der andere nicht.\n\n' +
        'Wie weit das trägt, ist gerechnet. Alle Lagen, die die vier weißen Kanten einnehmen können, sind durchgezählt und einzeln durchgerechnet worden; es sind gut hundertneunzigtausend. Keine einzige davon braucht mehr als acht Züge, und im Mittel sind es nicht ganz sechs. Kante für Kante, wie der Löser des Programms vorgeht, sind es über 3000 Verwürfelungen gemessen im Mittel fünfzehn und höchstens sechsundzwanzig. Die acht ist dabei eine Schranke und keine Zusage: Sie sagt, dass es nie länger sein muss, und nicht, dass der Anwender den kürzesten Weg findet.\n\n' +
        'Was diese Stufe einbringt, ist Zeit und kein neues Bild auf dem Würfel. Am Ende sieht der Würfel genauso aus wie nach Lektion 2, und wer nur auf ihn schaut, merkt keinen Unterschied. Deshalb steht diese Stufe zuletzt: Ihr Gewinn ist der einzige des Übergangs, den man nicht sehen, sondern nur messen kann.',
      vorstellung:
        'Vier Kanten zugleich betrachten statt sie nacheinander zu suchen. Erst schauen, dann drehen: Wer weiß, wo alle vier liegen, findet die Reihenfolge, in der ein Zug mehr als eine Kante bewegt.',
      aufgabe:
        'Die Übung legt einen verwürfelten Würfel auf. Sie ist gelöst, wenn das weiße Kreuz unten steht, also alle vier weißen Kanten an ihrem Platz und richtig herum, mit ihren zweiten Farben an den Mitten ihrer Seiten. Frei wird nichts mehr, denn dies ist die letzte Stufe; verlangt sind trotzdem drei gelungene Anwendungen, und der Stand steht unter dem Text.\n\n' +
        // Zwei Grenzen der Prüfbarkeit, benannt und nicht überspielt. Die
        // zweite fällt mit der Zeitnahme in 2A-0020 weg.
        'Zwei Dinge prüft das Programm hier nicht. Ob vor dem ersten Zug geplant worden ist, sieht der fertige Würfel nicht an; er zeigt nur, dass das Kreuz steht. Und die Zeit, die den Gewinn dieser Stufe ausmacht, misst die Zeitnahme nur über den ganzen Würfel und nicht für das Kreuz allein. Wer den Unterschied sehen will, zählt seine Züge selbst und vergleicht sie mit den fünfzehn des alten Weges.',
    },
    // Die erste Stufe von Roux, seit 4T-0241. Sie nennt CFOP mit Namen, weil
    // S-0054 verlangt, dass wer CFOP kennt, erfährt, was er schon kann; die
    // Regel dazu steht im Didaktik-Konzept 11.5.
    rouxTopCorners: {
      titel: 'Die Ecken oben',
      einstieg:
        'Der Weg zu Roux setzt das Anfängerverfahren voraus und sonst nichts; wer CFOP kann, bringt die Fälle dieser Stufe schon mit. Der Weg beginnt oben und nicht unten, wie der Übergang zu CFOP auch: Am Anfang steht, was dem Bekannten am nächsten ist. Bei Roux entstehen zuerst zwei Blöcke, links und rechts unten je eine Schicht aus drei mal zwei Steinen, und die Ecken oben kommen danach, noch vor den Kanten. Diese Stufe ist dieser Schritt.\n\n' +
        'Neu gegenüber dem Anfängerverfahren ist die Reihenfolge: Die Ecken oben kommen, bevor die Kanten oben nach oben zeigen. Die Kanten oben und die Kanten unten vorn und unten hinten liegen dabei noch beliebig, und das Bild der Ecken muss ohne sie auskommen.',
      erklaerung:
        'Erst werden die vier Ecken oben gedreht, bis jede die Farbe von oben nach oben zeigt, dann gesetzt, bis sie an ihren Plätzen stehen. Sieben Fälle gibt es zum Drehen und zwei zum Setzen, neun zusammen. Die Farbe von oben ist dabei die Gegenfarbe der Unterseite der beiden Blöcke, denn die Mitte oben kann bei Roux eine andere Farbe zeigen. Im vollen Umfang tut eine einzige Folge beides, mit mehr Fällen; mehr dazu unten bei «Der Umfang dieser Stufe». Am Ende der Stufe kann die obere Ebene als Ganzes versetzt sein, in beiden Umfängen; ein Zug der oberen Ebene bringt die Ecken dann an die Farben der Blöcke. Die Bilder vergleichen Felder an allen vier Seitenflächen; die linke und die hintere kommen in den Blick, wenn man ihn durch Ziehen dreht. Vorn bleibt dabei die Seite F, wie die Kreuze in den Ecken sie benennen, und ebenso rechts R, hinten B und links L; «Ansicht zurücksetzen» stellt den Ausgangsblick wieder her.\n\n' +
        'Wer CFOP kennt, kennt diese neun Fälle schon, mit denselben Zugfolgen aus den ersten beiden Stufen dort. Neu ist allein das Bild: Bei CFOP zeigen die Kanten oben an dieser Stelle schon nach oben, hier nicht unbedingt, und beim Bild zählen deshalb allein die Eckfelder. Wer CFOP nicht kennt, lernt die neun Fälle hier.\n\n' +
        'Bis jeder Fall sitzt, tragen die Folgen der Lektionen 7 und 8: erst die Ecken setzen, dann drehen. Sie lösen die Ecken auch hier, nur in mehr Anwendungen, und mit einem Unterschied: Die Kanten oben liegen hier noch beliebig, und deshalb stehen oft genau zwei Ecken an ihrem Platz oder alle vier im Ring versetzt, Fälle, die Lektion 7 nicht kennt, denn ihre Folge tauscht immer drei. Darum wird oben gedreht, bis genau eine oder alle vier Ecken stehen, was hier erlaubt ist, weil die Kanten oben noch nicht zählen; gelingt das in keiner Drehung, wird die Folge einmal in beliebiger Haltung angewandt, und danach beginnt die Technik von vorn, mit dem Drehen oben. Nachgerechnet an allen 24 Belegungen der Ecken oben, bei jeder Wahl der Haltung. Steht die mittlere Scheibe versetzt, wird sie vorher gerade gestellt, bis oben die Mitte in der Farbe von oben steht: Ob eine Ecke steht, liest Lektion 7 an den Mitten, und M stört dabei weder die Blöcke noch die Ecken.\n\n' +
        'Wer diese Stufe kann und sonst nichts von Roux, kommt trotzdem zum Ende, auf einem Rückweg in Bekanntes. Er löst die ersten beiden Schichten wie gewohnt, kippt die Kanten oben mit Lektion 5 nach oben, löst die Ecken nach dieser Stufe in zwei Blicken, richtet sie mit der oberen Ebene an den Mitten aus und setzt die Kanten zuletzt mit der Folge der Lektion 6, ohne oben zu drehen: Die Kante, die schon an ihrem Platz steht, ist der Anker, und steht keine, wird die Folge einmal in beliebiger Haltung angewandt. Anders als in Lektion 6 wird oben nicht gedreht, um einen Anker zu suchen, denn danach stünden die gesetzten Ecken nicht mehr an ihrem Platz. Lektion 5 steht dabei vor den Ecken, und das mit Grund: Ihre Folge bringt gelöste Ecken wieder durcheinander. Nach den Folgen der zwei Blicke zeigen die Kanten oben dagegen wieder nach oben, und nach der Folge der Lektion 6 stehen die Ecken wieder wie vorher. Beides ist für jede Lage nachgerechnet, und aus allen 48 Lagen, die die zwei Blicke hinterlassen, endet der Weg am gelösten Würfel. Die Folgen des vollen Umfangs taugen für diesen Rückweg nicht, denn manche kippen Kanten oben, andere versetzen die Kanten unten vorn oder hinten.',
      vorstellung:
        'Allein die vier Ecken oben ansehen, die Kanten nicht. In zwei Blicken erst drehen, bis jede Ecke die Farbe von oben nach oben zeigt, dann setzen; im vollen Umfang beides mit einer Folge. Die Farbe von oben ist die Gegenfarbe der Unterseite der Blöcke.',
      aufgabe:
        'Die Übung legt eine Lage auf, in der beide Blöcke stehen und die vier Ecken oben noch nicht gelöst sind; die Kanten oben und die Kanten unten vorn und unten hinten liegen beliebig. Ein Fall zum Drehen ist gelungen, sobald jede der vier Ecken oben die Farbe von oben nach oben zeigt, einer zum Setzen, sobald die vier Ecken oben stehen, bis auf eine Drehung der oberen Ebene. Im vollen Umfang ist ein Fall gelungen, sobald beides zugleich gilt. Jedes Mal müssen am Ende auch die Blöcke wieder stehen; was die Kanten tun, spielt für das Urteil keine Rolle.\n\n' +
        'Gezählt wird, welcher Fall gelungen ist. Beherrscht ist die Stufe, sobald jeder der neun Fälle der zwei Blicke einmal gelungen ist, oder im vollen Umfang jeder seiner Fälle; welche noch fehlen, zeigt die Liste unter dem Text.',
      // Die Wahl des Umfangs, seit 4T-0328, nach dem Muster von ZZ. **Keine
      // Fallzahl im Wortlaut**: Sie rechnet `casesOf` aus dem Bestand.
      fassung: {
        reduced: 'Zwei Blicke: {anzahl} Fälle',
        full: 'Voller Umfang: {anzahl} Fälle',
      },
      fassungGewinn:
        'Im vollen Umfang dreht und setzt eine einzige Zugfolge die vier Ecken oben, wo die zwei Blicke erst drehen und dann setzen: ein Blick weniger je Würfel, an der Stelle, an der Roux sonst zweimal hinsieht. Dafür sind mehr Fälle zu lernen. Manche kennt, wer CFOP kann, denn auch dessen Folgen stellen die Blöcke am Ende wieder her; wo ein Fall eine Folge von dort oder aus den zwei Blicken trägt, sagt es seine Erklärung. Beide Umfänge bleiben offen, und der Wechsel kostet keinen Fortschritt.',
      rueckfall:
        'Dieser Fall ist noch nicht geübt. Die zwei Blicke lösen dieselbe Lage mit ihren eigenen Fällen: erst die Ecken drehen, dann setzen; umschalten lässt sich das unten bei «Der Umfang dieser Stufe».',
      ohneHinterlegtenFall:
        'Zu dieser Lage führt der geltende Umfang keine Zugfolge. Der volle Umfang deckt sie ab; umschalten lässt sich das unten bei «Der Umfang dieser Stufe».',
    },
    // Die zweite Stufe von Roux, seit 4T-0259. **Jede Aussage über die Wirkung
    // eines Zuges ist am Modell gemessen**, in 4T-0248 und 4T-0259: die Regel
    // der guten Kante, dass M und M2 an keiner Kante etwas ändern, und dass U
    // es nur bei um ein Viertel versetzter Scheibe tut.
    rouxLastSixEdges: {
      titel: 'Die letzten sechs Kanten',
      einstieg:
        'Diese Stufe beginnt, wo die erste aufhört: Beide Blöcke stehen, die Ecken oben auch. Offen sind sechs Kanten, die vier oben und die beiden unten vorn und unten hinten, dazu die mittlere Scheibe mit ihren Mitten. Gelöst wird das allein mit U und M, und mehr ist nicht nötig. Jede andere Drehung stört die Blöcke: R versetzt den rechten als Ganzes, L den linken, und D, F und B brechen beide.\n\n' +
        "Neu ist M. Es dreht die mittlere Scheibe zwischen links und rechts, in derselben Richtung wie L; die Kante oben vorn wandert dabei nach unten vorn. M' dreht zurück, M2 um eine halbe Drehung. Am Übungswürfel liegt M auf der Taste M, mit Umschalt und Alt wie bei den Seiten, und im Tastenfeld steht es als eigener Block. Steht die mittlere Scheibe nicht gerade, ist also die Mitte oben nicht gelb, ruhen Lösung und Hilfe, bis sie wieder gerade steht; die Übung dieser Stufe zählt trotzdem.",
      erklaerung:
        'Das Vorgehen hat drei Schritte, und es ist eine Denkweise und keine Liste von Lagen: zuerst alle sechs Kanten gut machen, dann die beiden Kanten oben links und oben rechts an ihren Platz bringen, zuletzt die vier Kanten der mittleren Scheibe und mit ihnen die Mitten.\n\n' +
        "Gut heißt eine Kante, wenn U und halbe Drehungen der mittleren Scheibe sie allein richtig herum an ihren Platz bringen können, schlecht, wenn es dazu eine Vierteldrehung M braucht. Steht die Scheibe um ein Viertel versetzt, gilt das für die Lage, nachdem M oder M' sie gerade oder halb gestellt hat; beide führen zum selben Urteil. Zu erkennen ist das an ihrem Feld in der Farbe von oben oder unten. Gemeint sind die Farben der Ober- und Unterseite, wie sie die Ecken oben nach oben und die Blöcke nach unten zeigen; die Mitte oben trägt sie nicht, wenn die Scheibe um ein Viertel versetzt steht. Oben links und oben rechts ist eine Kante gut, wenn dieses Feld nach oben oder unten zeigt. In der mittleren Scheibe ist sie gut, wenn es zur selben Achse zeigt wie die beiden Mitten in den Farben von oben und unten: nach oben oder unten, solange die Scheibe gerade oder halb gedreht steht, nach vorn oder hinten, wenn sie um ein Viertel versetzt steht. Schlechte Kanten gibt es immer in gerader Zahl, null, zwei, vier oder sechs.\n\n" +
        "Weder M noch M2 machen aus einer schlechten Kante eine gute, und U tut es nur, solange die Scheibe um ein Viertel versetzt steht: Dann wechselt eine Kante mit U zwischen der Scheibe und einer Seite oben, und dabei kann sich ändern, ob sie gut ist. Der erste Schritt nutzt genau das, in Durchgängen: die Scheibe mit M oder M' um ein Viertel versetzen, mit U schlechte Kanten tauschen und die Scheibe zurückstellen. Davor darf oben gedreht werden und die Scheibe halb, denn U und M2 ändern bei gerader oder halb gedrehter Scheibe nichts daran, welche Kanten gut sind. Steht die Scheibe um ein Viertel versetzt, wird sie zuerst mit M oder M' gerade oder halb gestellt, und erst dann wird hingesehen: Die Zahl der schlechten Kanten bleibt dabei gleich, ihre Plätze meist nicht. Die Zahl der schlechten sinkt nicht mit jedem Durchgang, und darum führt ein festes Bild: vier schlechte Kanten, drei oben und eine unten. Aus diesem Bild macht ein Durchgang alle gut, und welcher, sagt die Scheibe. Liegt die schlechte Kante unten vorn, wird oben gedreht, bis die gute oben hinten liegt, dann M' U M oder M' U' M; liegt sie unten hinten, bis die gute oben vorn liegt, dann M U M' oder M U' M'. Bei zwei schlechten Kanten führt ein fester Durchgang zu diesem Bild, hier stets mit U und nicht mit U'. Liegen beide oben, wird oben gedreht, bis sie vorn und rechts liegen, oder vorn und hinten, wenn sie einander gegenüberliegen, dann M U M'. Liegen beide unten, bringt M2 sie nach oben, einander gegenüber, und es geht weiter wie bei zwei Kanten oben. Liegt eine unten vorn, wird oben gedreht, bis die andere oben links liegt, dann M U M'; liegt eine unten hinten, bis die andere oben rechts liegt, dann M' U M. Bei vier in anderer Verteilung führt ebenfalls ein Durchgang zum Bild, oft nur einer mit U2 statt U, bei sechs zuerst einer zu zwei; welcher es ist, zeigt dort das Probieren, auch mit Drehen oben davor, denn führt einer nicht dorthin, nimmt seine Umkehrung ihn zurück. Liegen alle vier oben, führen allein Durchgänge mit U2 zum Bild, M U2 M' wie M' U2 M. Am Modell gerechnet gelingt jeder dieser Schritte aus jeder Lage.\n\n" +
        'Danach kommt keine gute Kante mehr durcheinander, solange U nur bei gerader oder halb gedrehter Scheibe fällt. Die Kanten oben links und oben rechts kommen an ihren Platz, zuletzt die vier der Scheibe; die Mitten stehen am Ende, wenn die Scheibe wieder gerade steht.',
      vorstellung:
        'Erst zählen, welche Kanten schlecht sind, dann drehen. Zuerst alle Kanten gut machen, dann die beiden Seitenkanten oben setzen, zuletzt die vier in der mittleren Scheibe.',
      aufgabe:
        'Die Übung legt eine Lage auf, in der beide Blöcke und die Ecken oben stehen; die sechs Kanten liegen beliebig, und die mittlere Scheibe steht oft versetzt. Gelungen ist eine Anwendung, sobald der Würfel gelöst ist. Jede dieser Lagen ist mit U und M lösbar, denn sie entsteht aus ihnen. Die Anwendung zählt auch, wenn der gelöste Würfel am Ende anders gehalten wird; Lösung und Hilfe ruhen dagegen, solange die Mitte oben nicht gelb ist.\n\n' +
        'Beherrscht ist die Stufe nach drei gelungenen Anwendungen, und der Stand steht unter dem Text. Am eigenen Würfel kommt man mit dieser Stufe und Bekanntem so zum Ende: die ersten beiden Schichten wie gewohnt, die Ecken oben mit den Folgen der Lektionen 7 und 8 ohne Rücksicht auf die Kanten, wie die erste Stufe es beschreibt: oben jeweils gedreht, bis genau eine oder alle vier Ecken stehen, und gelingt das in keiner Drehung, die Folge einmal in beliebiger Haltung und danach von vorn; dann die Kanten nach dieser Stufe.',
    },
    // Die dritte Stufe von Roux, seit 4T-0262. **Was über Züge gesagt wird,
    // folgt aus dem Bau der Schichten**: R, r, M und U enthalten keinen Stein
    // des linken Blocks, und jede Drehung einer Schicht trägt alle ihre Steine
    // außer der Mitte an andere Plätze. Bis 4T-0269 stand hier «der Schicht
    // links», und das war für U falsch: U trägt drei Steine dieser Schicht.
    rouxSecondBlock: {
      titel: 'Der zweite Block',
      einstieg:
        "Diese Stufe baut neben einem stehenden Block links unten den gleichen Block rechts unten, aus der Kante unten rechts, den beiden Ecken unten rechts und den beiden Kanten rechts in der Mittelschicht. Erlaubt sind allein R, r, M und U; r dreht die rechte Seite und die mittlere Scheibe zusammen. Einen eigenen Zug r gibt es weder im Tastenfeld noch auf der Tastatur: r ist dasselbe wie R und M' nacheinander, und so wird es am Übungswürfel gedreht. Die Taste R dreht auf der Tastatur allein die rechte Seite, mit Umschalt in der Gegenrichtung; ein r entsteht dort nicht.\n\n" +
        'Die Einschränkung ist der Kern der Stufe. Jede Drehung unten, vorn oder hinten bricht den linken Block, und jede Drehung links nimmt ihn als Ganzes von seinem Platz, die halbe ebenso wie die Vierteldrehung, denn jede dieser Schichten trägt Steine des Blocks, und jede Drehung einer Schicht trägt alle ihre Steine an andere Plätze. R, r, M und U enthalten keinen Stein des linken Blocks.',
      erklaerung:
        'Die Denkweise ist aus Lektion 4 bekannt und, wer CFOP kann, aus der dritten Stufe dort: Ecke und Kante werden oben zu einem Paar zusammengesetzt und gemeinsam an ihren Platz gebracht. Neu ist allein, wohin: neben einen Block statt in eine Lücke, und mit weniger erlaubten Zügen, allein R, r, M und U.\n\n' +
        'Zuerst kommt die Kante unten rechts an ihren Platz, wie eine Kante des Kreuzes, nur mit R, r, M und U. Zeigt ihr Feld in der Farbe der Unterseite dabei nach rechts oder, solange sie oben liegt, zur Seite, trägt ein Weg, der aus jeder dieser sieben Lagen gelingt: die Kante mit R und U so nach oben vorn legen, dass diese Farbe nach vorn zeigt, dann r U R2. Dann die beiden Paare, eines vorn, eines hinten. Ein Paar entsteht oben, mit U und R, und geht mit R oder r an seinen Platz. Steckt ein Stein in der mittleren Scheibe, holt eine Drehung der mittleren Scheibe ihn nach oben, ohne den linken Block zu berühren.\n\n' +
        'Gelernt wird hier keine Liste von Lagen, sondern dieser Gedanke. Wer ihn hat, löst auch eine Lage, die er nie gesehen hat.\n\n' +
        'Bis zur vierten Stufe entsteht der linke Block aus Bekanntem: die Kante unten links wie eine Kante des Kreuzes, die beiden Paare links wie in Lektion 4 oder der dritten Stufe von CFOP. Die Kanten unten vorn und unten hinten bleiben dabei liegen, sonst ist die mittlere Scheibe nicht mehr offen. Wer aus Gewohnheit das ganze Kreuz legt, für den schrumpft der zweite Block auf zwei Paare; das ist kein Fehler, aber nicht die Übung dieser Stufe.',
      vorstellung:
        'Das Paar aus Ecke und Kante, nur jetzt neben einem Block statt in einer Lücke. Erst die Kante unten rechts, dann die beiden Paare, und nur mit R, r, M und U.',
      aufgabe:
        'Die Übung legt eine Lage auf, in der der linke Block steht und alles andere durcheinander liegt, die mittlere Scheibe oft versetzt. Gelungen ist eine Anwendung, sobald beide Blöcke stehen, gleich wie die mittlere Scheibe dabei steht und wie die obere Ebene aussieht. Diese Prüfung ruht auch dann nicht, wenn die Mitte oben nicht gelb ist.\n\n' +
        'Beherrscht ist die Stufe nach drei gelungenen Anwendungen, und der Stand steht unter dem Text. Am eigenen Würfel kommt man damit zum Ende: den linken Block aus Bekanntem, den rechten nach dieser Stufe, die Ecken oben nach der ersten und die Kanten nach der zweiten.',
    },
    // Die erste Stufe von ZZ, seit 4T-0271. **Was über die Folgen gesagt wird,
    // ist gerechnet**, nach 13.4 des Didaktik-Konzepts: Keine Folge der drei
    // Blicke kippt netto eine Kante.
    zzLastLayer: {
      titel: 'Die letzte Schicht bei guten Kanten',
      einstieg:
        'Der Weg zu ZZ setzt das Anfängerverfahren voraus und sonst nichts; wer CFOP kann, bringt die Fälle dieser Stufe schon mit. Er beginnt oben, wie die Wege zu CFOP und Roux, mit der letzten Schicht. Bei ZZ kommt sie ohne das Orientieren der Kanten aus, denn ZZ macht alle Kanten schon im ersten Schritt gut; was das heißt, lehrt die nächste Stufe.\n\n' +
        'Diese Stufe ist die letzte Schicht in drei Blicken: die Ecken drehen, die Ecken setzen, die Kanten setzen. Die Kanten oben zeigen dabei schon nach oben.',
      erklaerung:
        'Sieben Fälle gibt es zum Drehen der Ecken, zwei zum Setzen der Ecken und vier zum Setzen der Kanten, dreizehn zusammen. Nach keiner ihrer Folgen ist eine Kante gekippt, auch wenn manche unterwegs Kanten kippen.\n\n' +
        'Wer CFOP kennt, kennt diese dreizehn Fälle schon: Es sind die der ersten Stufe dort ohne ihren ersten Blick, dazu die der zweiten, mit denselben Bildern und Folgen. Was dort gelungen ist, zählt hier mit. Wer CFOP nicht kennt, lernt sie hier; bis jeder Fall sitzt, tragen die Folgen der Lektionen 6, 7 und 8 als Rückfall, und zwar als ganze Kette in ihrer Reihenfolge, wie im Anfängerverfahren nach Lektion 5. Für einen einzelnen Blick dieser Stufe taugen sie nicht: Lektion 6 kann beim Drehen oben gesetzte Ecken versetzen, und Lektion 7 kennt bei beliebig liegenden Kanten nicht jede Lage der Ecken.\n\n' +
        'Am eigenen Würfel kommt man mit dieser Stufe allein so zum Ende: die ersten beiden Schichten wie gewohnt, die Kanten oben mit Lektion 5 nach oben gekippt, dann die letzte Schicht nach dieser Stufe.',
      vorstellung:
        'Drei Blicke nacheinander: welche Ecken zeigen nach oben, wer steht schon richtig, und was wandert wohin.',
      aufgabe:
        'Die Übung legt eine Lage auf, in der die ersten beiden Schichten stehen, alle Kanten gut sind und ein Fall eines der drei Blicke offen ist. Gelungen ist er, wenn sein Blick gelöst ist.\n\n' +
        'Gezählt wird nicht, wie oft geübt worden ist, sondern welcher Fall gelungen ist; Fälle, die bei CFOP schon gelungen sind, zählen hier mit. Beherrscht ist die Stufe, sobald jeder Fall einmal gelungen ist; welche noch fehlen, zeigt die Liste unter dem Text.',
      // Die Wahl des Umfangs, seit 4T-0298. **Keine Fallzahl im Wortlaut**, wie
      // bei CFOP: Sie rechnet `casesOf` aus dem Bestand. **Der Satz über den
      // Gewinn nennt die Blicke und keine Zahl von Schritten**, denn ob nach den
      // Ecken noch die Kanten zu setzen sind, hängt an der Lage.
      fassung: {
        reduced: 'Geführt: {anzahl} Fälle',
        full: 'Voller Umfang: {anzahl} Fälle',
      },
      fassungGewinn:
        'Im vollen Umfang setzt eine einzige Zugfolge die ganze Schicht, wo der geführte Umfang erst die Ecken und dann die Kanten setzt. Das Drehen der Ecken bleibt in beiden Umfängen derselbe Blick mit denselben sieben Fällen. Dafür sind mehr Fälle zu lernen; es sind die Fälle zum Setzen aus dem vollen Umfang von CFOP, und was dort gelungen ist, zählt hier mit. Beide Umfänge bleiben offen, und der Wechsel kostet keinen Fortschritt.',
      // Der Hinweis auf den Rückfall erscheint allein, wo der geführte Weg
      // einen anderen Fall führt, `rueckfallBraechteEtwas` in `main.js`; beim
      // Drehen der Ecken nie, denn dort sind beide Fälle derselbe.
      rueckfall:
        'Dieser Fall ist noch nicht geübt. Der geführte Umfang löst dieselbe Lage mit seinen eigenen Fällen: erst die Ecken setzen, dann, wo es noch nötig ist, die Kanten; umschalten lässt sich das unten bei «Der Umfang dieser Stufe».',
      ohneHinterlegtenFall:
        'Zu dieser Lage führt der geltende Umfang keine Zugfolge. Der volle Umfang deckt sie ab; umschalten lässt sich das unten bei «Der Umfang dieser Stufe».',
    },
    // Die vierte Stufe von Roux, seit 4T-0266. **Die Zahl der Züge ist
    // gemessen** mit `scripts/roux-block-zaehlen.mjs`: über alle 5 322 240
    // Lagen der fünf Steine höchstens neun, nach einer Verwürfelung im Mittel
    // rund sieben, für den Block unten links mit Weiß unten. **Weiß unten
    // steht im Text ausdrücklich**, seit 4T-0272: Die Übung nimmt jede Farbe
    // unten, und dort sind die Wege nicht länger; die Zahl gilt nur für den
    // festen Block, den das Skript misst.
    // Die zweite Stufe von ZZ, seit 4T-0280. **Jede Zahl ist gerechnet** mit
    // `scripts/zz-kanten-zaehlen.mjs`, die Regel zum Erkennen in
    // `test/core/zzEdges.test.js`; die Prüfung der Aussagen steht in
    // `test/lessons/zzLine.test.js`.
    zzEdgesAndLine: {
      titel: 'Kanten orientieren und die Linie legen',
      einstieg:
        'Diese Stufe ist der eigentlich neue Teil von ZZ. Bevor irgendein Block entsteht, werden alle zwölf Kanten gut gemacht, und dazu kommen die beiden Kanten unten vorn und unten hinten an ihren Platz. Diese beiden heißen die Linie.\n\n' +
        'Danach bleiben alle Kanten gut, solange vorn und hinten höchstens halb gedreht wird und die mittlere Scheibe M ebenso, für die der Übungswürfel eine eigene Taste hat, und genau das nutzt die nächste Stufe: Sie baut die Blöcke ohne Vierteldrehung vorn und hinten.',
      erklaerung:
        'Gut ist eine Kante bei ZZ, wenn sie ohne Vierteldrehung vorn oder hinten richtig herum an ihren Platz kommt, schlecht, wenn es dazu eine solche Vierteldrehung braucht. Von allen Drehungen der sechs Seiten kippen allein die Vierteldrehungen vorn und hinten eine Kante, und jede kippt genau die vier Kanten ihrer Seite. Halbe Drehungen vorn und hinten kippen keine, die Drehungen oben, unten, rechts und links ebenso wenig.\n\n' +
        'Wer Roux kennt, kennt die Frage schon. Dort heißt eine Kante gut, wenn sie ohne Vierteldrehung der mittleren Scheibe richtig herum an ihren Platz kommt. Die Frage ist dieselbe; neu ist die Achse, statt der mittleren Scheibe zwischen links und rechts jetzt die Seiten vorn und hinten. Anders ist auch, was die ausgeschlossene Drehung tut: Eine Vierteldrehung vorn oder hinten kippt genau die vier Kanten ihrer Seite. Das Merkmal von Roux taugt dabei weiter: In den Lagen der letzten sechs Kanten, bei gerade oder halb gedreht stehender Scheibe, urteilt es über jede Kante wie das Merkmal hier.\n\n' +
        'Zu erkennen ist eine schlechte Kante an ihrem Bezugsfeld, und manchmal braucht es dazu ihr zweites Feld. Bei den acht Kanten oben und unten ist das Bezugsfeld das Feld oben oder unten, bei den vier Kanten der Mittelschicht das Feld vorn oder hinten. Schlecht ist die Kante, wenn ihr Bezugsfeld die Farbe der Mitte links oder rechts zeigt, oder die Farbe der Mitte vorn oder hinten, während ihr anderes Feld die Farbe der Mitte oben oder unten zeigt; in jedem anderen Fall ist sie gut. Die Farben werden an den Mitten gelesen, so wie der Würfel gerade gehalten wird. Ein Beispiel am gelösten Würfel: Nach F zeigt die Kante oben vorn oben die Farbe der Mitte links und ist schlecht, wie die drei anderen Kanten vorn.\n\n' +
        'Das Vorgehen ist eine Denkweise und keine Liste von Lagen. Zuerst zählen, welche Kanten schlecht sind; es sind immer gerade viele, über alle Lagen gemittelt sechs. Dann schlechte Kanten mit Drehungen, die nichts kippen, auf die Seite vorn oder hinten bringen und dort mit einer Vierteldrehung kippen. Weil sie alle vier Kanten der Seite kippt, wird dort gut, was schlecht war, und schlecht, was gut war. Am meisten bringt sie bei vier schlechten Kanten auf der Seite, und bei zwei schlechten und zwei guten ändert sie an der Zahl nichts. Bei vier oder mehr schlechten Kanten bringt man deshalb vier davon zusammen auf dieselbe Seite, vorn oder hinten. Bei genau zwei geht es nicht in einem Zug, denn wie man sie auch legt, die Zahl sinkt nicht: Dann zuerst eine schlechte zusammen mit drei guten kippen, danach sind es vier. Am Modell gerechnet lässt sich beides aus jeder Lage einrichten. Zuletzt die Linie: die Kanten für unten vorn und unten hinten an ihren Platz, mit Drehungen, die nichts kippen, und mit halben Drehungen vorn und hinten.\n\n' +
        'Am Modell gerechnet genügen für gute Kanten aus jeder Lage höchstens sieben Drehungen der Seiten, über alle Lagen gemittelt rund viereinhalb, und für gute Kanten samt Linie höchstens neun, im Mittel rund sechs. Zählt man allein die Vierteldrehungen vorn und hinten, genügen für gute Kanten höchstens drei, über alle Lagen gemittelt knapp zwei. Das sind die kürzesten Wege; wer Kante für Kante vorgeht, braucht mehr.',
      vorstellung:
        'Erst die schlechten Kanten finden, dann sie auf die Seite vorn oder hinten bringen und dort mit einer Vierteldrehung kippen. Zuletzt die Linie unten.',
      aufgabe:
        'Die Übung legt einen verwürfelten Würfel auf. Gelungen ist eine Anwendung, sobald alle zwölf Kanten gut sind und die Kanten unten vorn und unten hinten an ihrem Platz liegen, gleich wie der Rest aussieht; gelesen wird an der Haltung, in der der Würfel gerade gehalten wird. Beherrscht ist die Stufe nach drei gelungenen Anwendungen, und der Stand steht unter dem Text.\n\n' +
        'Am eigenen Würfel kommt man mit dieser Stufe und Bekanntem so zum Ende: die ersten beiden Schichten wie gewohnt, die Kanten oben mit Lektion 5 nach oben gekippt, dann die letzte Schicht nach der ersten Stufe. Der Gewinn hält dabei noch nicht, und das gehört dazu: Die Folgen der Lektion 4 für die Mittelschicht kippen an jeder Stelle zwei Kanten, die der Lektion 3 für die Ecken der ersten Schicht ebenso, je Anwendung aber nur an zwei der vier Stellen. Erst die nächste Stufe baut die ersten beiden Schichten, ohne zu kippen.',
    },
    // Die dritte Stufe von ZZ, seit 4T-0286. **Was über Züge und Folgen gesagt
    // wird, rechnet `test/lessons/zzBlocks.test.js` nach.**
    zzBlocks: {
      titel: 'Die beiden Blöcke ohne Vierteldrehung vorn und hinten',
      einstieg:
        'Die letzte Stufe des Weges: Über der Linie entstehen links und rechts je ein Block, wie bei Roux, jeder aus der Kante unten an seiner Seite und zwei Paaren aus je einer Ecke unten und einer Kante der Mittelschicht. Gebaut wird allein mit R, L und U.\n\n' +
        'Danach steht der Würfel bis auf die letzte Schicht, mit zwölf guten Kanten, und die erste Stufe löst sie. Mit dieser Stufe wird vollständig nach ZZ gelöst.',
      erklaerung:
        'Die Einschränkung ist der Zweck der Stufe. Eine Vierteldrehung vorn oder hinten kippt die vier Kanten ihrer Seite und verdirbt damit die Arbeit der zweiten Stufe; wer aus Gewohnheit dorthin greift, merkt es erst in der letzten Schicht. R, L und U kippen keine Kante, und die Linie unten fassen sie nicht an.\n\n' +
        'Die Denkweise ist bekannt, aus Lektion 4, aus den Paaren der dritten Stufe von CFOP und aus den Blöcken von Roux: Ecke und Kante oben zusammenbringen und als Paar an ihren Platz drehen. Neu ist allein, welche Drehungen erlaubt sind. Wo bei CFOP eine Drehung der vorderen Seite ein Paar einsetzt, geht es hier über rechts oder links und oben.\n\n' +
        // Die vorgeführte Lage steht fest im Text, seit 4T-0287, nach dem
        // Vorbild der vierten Stufe von Roux. Verwürfelung, Weg und dass er der
        // kürzeste ist, rechnet `test/lessons/zzBlocks.test.js` nach.
        "Ein Beispiel, vom gelösten Würfel aus allein mit R, L und U verwürfelt: R2 L' U' R' U' R L U R' U2 R2 U L' U' L' U2. Für den Block links genügen dann sieben Züge, wieder allein aus R, L und U: R2 U2 R' U2 R' U2 L2. Kürzer geht es an dieser Lage mit diesen Zügen nicht, am Modell gerechnet. Danach entsteht der Block rechts, ohne den linken aufzubrechen, etwa mit R' U2 R U2 R' U R2 U2 R2, neun Zügen. Keiner der Züge dreht die vordere oder hintere Seite, und alle Kanten bleiben gut.\n\n" +
        'Für den Rest gilt die Regel nicht. Drei der sieben Folgen zum Drehen der Ecken in der ersten Stufe und beide zum Setzen der Ecken enthalten Vierteldrehungen vorn oder hinten, und keine von ihnen kippt am Ende eine Kante. Wer sie ausführt, verdirbt nichts.\n\n' +
        'Ob die Regel eingehalten wurde, sieht das Programm nicht; es prüft das Ergebnis. Gute Kanten und stehende Schichten erreicht auch, wer eine Vierteldrehung vorn später wieder aufhebt. Das Einhalten lernt, wer vor jedem Zug fragt, ob er die vordere oder hintere Seite dreht.',
      vorstellung:
        'Das Paar aus Ecke und Kante, nur ohne Drehung der vorderen oder hinteren Seite. Erst der Block links, dann der rechts, allein mit R, L und U.',
      aufgabe:
        'Die Übung legt eine Lage auf, in der alle Kanten gut sind und die Linie liegt; der Rest ist mit R, L und U durcheinandergebracht und deshalb mit ihnen lösbar. Gelungen ist eine Anwendung, sobald die ersten beiden Schichten stehen und alle Kanten gut sind, gelesen an der Haltung, in der der Würfel gerade gehalten wird. Beherrscht ist die Stufe nach drei gelungenen Anwendungen, und der Stand steht unter dem Text.\n\n' +
        'Am eigenen Würfel wird jetzt vollständig nach ZZ gelöst: zuerst die Kanten gut und die Linie nach der zweiten Stufe, dann die beiden Blöcke nach dieser, zuletzt die letzte Schicht nach der ersten.',
    },
    rouxPlannedBlock: {
      titel: 'Der erste Block, geplant',
      einstieg:
        'Bis hierher entsteht der linke Block aus Bekanntem, aus einer Kante wie beim Kreuz und zwei Paaren nacheinander. Diese Stufe baut ihn als Ganzes, in wenigen Zügen, die vor der ersten Drehung feststehen. Sie ist die letzte des Weges: Danach wird vollständig nach Roux gelöst.\n\n' +
        'Wer CFOP kann, kennt die Denkweise aus der vierten Stufe dort, dem geplanten Kreuz: erst sehen, dann drehen.',
      erklaerung:
        'Der Block besteht aus fünf Steinen: der Kante unten links, den beiden Ecken unten links und den beiden Kanten links in der Mittelschicht. Bevor die Hand sich bewegt, wird jeder dieser fünf Steine gesucht, und für jeden wird überlegt, wie er an seinen Platz kommt, ohne die schon geplanten wieder von ihrem Platz zu nehmen. Erst wenn der ganze Weg im Kopf steht, wird gedreht.\n\n' +
        'Hilfreich ist, mit dem zu beginnen, was schon zusammenpasst: Eine Kante, die neben ihrer Ecke liegt, ist ein halbes Paar, und zwei Steine, die mit einem Zug zusammenkommen, sparen einen Schritt. Anders als beim zweiten Block sind hier alle Seiten frei, denn noch steht nichts, das ein Zug brechen könnte.\n\n' +
        // Die vorgeführte Lage steht fest im Text, wie beim geplanten Kreuz von
        // CFOP, seit 4T-0267. Jede Angabe darin rechnet
        // `test/lessons/rouxPlannedBlock.test.js`
        // am Modell nach, auch dass kein kürzerer Weg als fünf Züge besteht.
        // **Die Steine heißen nach ihrem Platz und nicht nach ihren Farben**:
        // Der linke Block trägt Rot und Grün, und die alternative Palette zeigt
        // diese beiden nicht; die Regel steht über dem Zweig der Lektionen.
        "Ein Beispiel, verwürfelt mit L B2 L2 D' L' F' L' D2 R2 L2 B U2 L U' B2 R' B' D' L U2, mit Weiß unten. Die Kante für links hinten in der Mittelschicht steht schon an ihrem Platz. Die Kante für links vorn liegt unten links, auf dem Platz der Kante für unten links, und diese liegt unten vorn. Die Ecke für unten links vorn liegt unten rechts hinten und ist verdreht, die Ecke für unten links hinten liegt oben rechts vorn, mit Weiß nach oben.\n\n" +
        'Wer Stein für Stein sucht, sieht vier Aufgaben. Wer den Block als Ganzes betrachtet, plant fünf Züge: R, D2, R, F2, D. R bringt die Ecke für unten links vorn nach vorn und richtet ihr Weiß nach unten. D2 bewegt drei der fünf Steine zugleich: diese Ecke, die Kante für unten links und die Kante für links vorn. Das zweite R holt die Ecke für unten links hinten nach unten und stellt die Kante für links vorn in die Mittelschicht, F2 bringt sie an ihren Platz. Danach liegen die beiden Ecken und die Kante unten schon richtig zueinander, nur um ein Viertel versetzt, und das letzte D setzt alle drei zugleich an ihren Platz. Kürzer geht es an dieser Lage nicht.\n\n' +
        'Der Gewinn ist kein neues Bild auf dem Würfel, sondern Zeit und Züge. Am Ende steht derselbe Block wie bisher; geplant entsteht er nur schneller, weil der Weg dorthin nicht unterwegs gesucht wird. Am Modell gerechnet genügen für den Block unten links mit Weiß unten aus jeder Lage höchstens neun Drehungen der Seiten, nach einer Verwürfelung im Mittel rund sieben.\n\n' +
        'Ob geplant worden ist, sieht das Programm nicht; es prüft allein, ob der Block steht. Das Planen lernt, wer vor jedem Anlauf innehält und den Weg zuerst ansieht.',
      vorstellung:
        'Den ganzen Block betrachten, bevor die Hand sich bewegt. Fünf Steine suchen, ihren Weg planen, dann drehen.',
      aufgabe:
        'Die Übung legt einen verwürfelten Würfel auf. Gelungen ist eine Anwendung, sobald der linke Block steht, gleich wie der Rest aussieht und wie die mittlere Scheibe steht.\n\n' +
        'Beherrscht ist die Stufe nach drei gelungenen Anwendungen, und der Stand steht unter dem Text. Mit ihr ist der Weg zu Roux vollständig: den linken Block geplant, den rechten nach der dritten Stufe, die Ecken oben nach der ersten und die Kanten nach der zweiten.',
    },
  },

  // **Bausteine eines geteilten Falls, die ein Pfad selbst trägt**, seit
  // 4T-0270; welche, sagt `PATH_TEXTS` in `src/lessons/cases.js`. Der ganze
  // Baustein steht hier, nicht nur der abweichende Satz.
  fallImPfad: {
    zz: {
      cornersTwoUpFrontSplit: {
        erklaerung:
          'Nach der Folge zeigen alle vier oberen Ecken die Farbe der Oberseite nach oben, und die Ebene ist orientiert. Wo die Ecken dabei landen, sagt dieser Fall nicht zu; das ordnet das Setzen danach.\n\n' +
          'Drei der vier Kanten oben bewegen sich unterwegs, und danach stehen alle vier wie vorher; gute Kanten sind also wieder gut, und mehr verlangt ZZ an dieser Stelle nicht. Die Alternative daneben ist dieselbe Bewegung für die linke Hand, mit derselben Haltung.',
      },
    },
  },

  fall: {
    edgesAngle: {
      name: 'Der Winkel',
      bild:
        'Genau zwei der vier oberen Kanten zeigen die Farbe der Oberseite nach oben, und sie liegen nebeneinander. Lektion 5 nennt dieses Bild den Winkel.\n\n' +
        'Drehe die obere Ebene, bis die beiden Kanten, deren Farbe der Oberseite noch nicht nach oben zeigt, vorn und rechts liegen. Das ist dieselbe Haltung, die Lektion 5 von der anderen Seite beschreibt: Die beiden, deren Farbe der Oberseite schon nach oben zeigt, liegen dann hinten und links.',
      erklaerung:
        'Nach der Folge zeigen alle vier oberen Kanten die Farbe der Oberseite nach oben, und das Kreuz steht. Es ist nicht dieselbe Folge wie in Lektion 5; jene führt den Winkel erst in die Linie und braucht danach einen zweiten Durchgang.\n\n' +
        'Wo die Kanten dabei landen, sagt dieser Fall nicht zu, und über die Ecken oben ebenso wenig. Beides ordnen der nächste Blick und das Setzen danach. Die Alternative daneben greift dieselben zwei Seiten in anderer Reihenfolge. Bei diesem Fall steht die gespiegelte Fassung für die linke Hand nicht: Mit der linken Seite verlangt sie den Winkel hinten rechts statt hinten links und wäre damit keine Wahl der Hand, sondern eine zweite Ausrichtung.',
    },
    edgesLine: {
      name: 'Die Linie',
      bild:
        'Genau zwei der vier oberen Kanten zeigen die Farbe der Oberseite nach oben, und sie liegen einander gegenüber. Lektion 5 nennt dieses Bild die Linie.\n\n' +
        'Drehe die obere Ebene, bis die beiden Kanten, deren Farbe der Oberseite noch nicht nach oben zeigt, vorn und hinten liegen. Die Linie liegt dann quer vor dir, von links nach rechts. Längs liegend führt dieselbe Folge zurück zum Punkt.',
      erklaerung:
        'Es ist die Folge aus Lektion 5, unverändert und in derselben Haltung. Nach ihr zeigen alle vier oberen Kanten nach oben, und das Kreuz steht. Von den sechzehn Fällen, die die Stufen 1 und 2 geführt üben, ist dies einer von zweien, deren Folge der Anwender unverändert kennt; der andere ist «Ein gleichfarbiges Eckenpaar» mit der Folge aus Lektion 7.\n\n' +
        'Wo die Kanten dabei landen, sagt dieser Fall nicht zu, und über die Ecken oben ebenso wenig. Beides ordnen der nächste Blick und das Setzen danach. Die Alternative daneben ist dieselbe Bewegung für die linke Hand, und sie verlangt dieselbe Haltung.',
    },
    edgesDot: {
      name: 'Der Punkt',
      bild:
        'Keine der vier oberen Kanten zeigt die Farbe der Oberseite nach oben; sichtbar ist allein die Mitte. Lektion 5 nennt dieses Bild den Punkt.\n\n' +
        'Hier ist nichts auszurichten. Der Fall sieht aus jeder Haltung gleich aus, und die Folge wirkt aus jeder.',
      erklaerung:
        'Es sind zwei Folgen in einer: erst die der Linie, dann eine halbe Drehung der oberen Ebene, dann die des Winkels. Der erste Teil macht aus dem Punkt einen Winkel, die halbe Drehung legt ihn in die Haltung, die der zweite Teil verlangt, und dieser schließt das Kreuz. Eine dritte Folge ist für diesen Fall nicht zu lernen.\n\n' +
        'Eine eigene Folge ist zwei Züge kürzer, elf statt dreizehn, wäre aber eine dritte zum Lernen; im vollen Umfang ist sie die des Falls «Punkt, keine Ecke oben, zwei Paare seitlich». Kürzer als elf Züge geht es nicht: Bis zehn Züge sind alle Folgen durchgerechnet, und keine löst diesen Fall. Die halbe Drehung in der Mitte ist kein Schmuck, denn der zweite Teil ist die Umkehrung des ersten; ohne sie heben sich beide auf, und eine Vierteldrehung statt der halben hilft ebenso wenig. Die Alternative daneben ist dieselbe Bewegung für die linke Hand.',
    },
    cornersTwoUpFrontSplit: {
      name: 'Zwei Ecken vorn, die Farben zur Seite',
      bild:
        'Zwei der vier oberen Ecken zeigen die Farbe der Oberseite bereits nach oben, und sie liegen nebeneinander. Die beiden anderen zeigen ihre Oberfarbe an zwei einander gegenüberliegenden Seitenflächen.\n\n' +
        'Drehe die obere Ebene, bis die beiden fertigen Ecken vorn liegen. Vorn und hinten zeigt dann keine Seitenfläche die Farbe der Oberseite; liegen die fertigen Ecken hinten, ist es dasselbe Bild in der falschen Haltung.',
      erklaerung:
        'Nach der Folge zeigen alle vier oberen Ecken die Farbe der Oberseite nach oben, und die Ebene ist orientiert. Wo die Ecken dabei landen, sagt dieser Fall nicht zu; das ordnet das Setzen danach.\n\n' +
        'Drei der vier Kanten oben bewegen sich unterwegs, und danach stehen alle vier wie vorher; die Arbeit des ersten Blicks ist damit wieder vollständig. Die Alternative daneben ist dieselbe Bewegung für die linke Hand, mit derselben Haltung.',
    },
    cornersTwoUpFrontShared: {
      name: 'Zwei Ecken vorn, die Farben nach hinten',
      bild:
        'Zwei der vier oberen Ecken zeigen die Farbe der Oberseite bereits nach oben, und sie liegen nebeneinander. Die beiden anderen zeigen ihre Oberfarbe auf dieselbe Seitenfläche: Deren oberste Reihe trägt die Farbe der Oberseite gleich zweimal.\n\n' +
        'Drehe die obere Ebene, bis diese eine Seitenfläche hinten liegt. Die beiden fertigen Ecken liegen dann vorn, und drei der vier Seitenflächen zeigen oben keine Farbe der Oberseite.',
      erklaerung:
        'Nach der Folge zeigen alle vier oberen Ecken die Farbe der Oberseite nach oben, und die Ebene ist orientiert. Neun Züge sind es, und kürzer geht es nicht: Bis acht Züge sind alle Folgen durchgerechnet, und keine löst diesen Fall.\n\n' +
        'Drei der vier Kanten oben bewegen sich unterwegs, und danach stehen alle vier wie vorher. Die Folge greift drei Seiten, die obere nicht; das macht sie trotz ihrer Länge ruhig, und so ist es bei allen drei Fällen mit zwei Ecken oben. Die Alternative daneben ist dieselbe Bewegung für die linke Hand.',
    },
    cornersTwoUpDiagonal: {
      name: 'Zwei Ecken über Eck',
      bild:
        'Zwei der vier oberen Ecken zeigen die Farbe der Oberseite bereits nach oben, und sie liegen einander diagonal gegenüber. Die beiden anderen zeigen ihre Oberfarbe an zwei benachbarten Seitenflächen.\n\n' +
        'Drehe die obere Ebene, bis rechts und vorn keine Seitenfläche oben die Farbe der Oberseite zeigt. Die fertigen Ecken liegen dann vorn rechts und hinten links; liegt nur eine fertige Ecke vorn rechts, genügt das nicht, denn in der Hälfte dieser Haltungen trifft die Folge daneben.',
      erklaerung:
        'Nach der Folge zeigen alle vier oberen Ecken die Farbe der Oberseite nach oben, und die Ebene ist orientiert. Drei der vier Kanten oben bewegen sich unterwegs, und danach stehen alle vier wie vorher.\n\n' +
        'Bei diesem Fall steht die gespiegelte Fassung für die linke Hand nicht: Sie verlangt die fertigen Ecken in der anderen Diagonale und wäre damit keine Wahl der Hand, sondern eine zweite Ausrichtung. Die Alternative daneben greift dieselbe Haltung mit anderen Seiten.',
    },
    cornersOneUpFrontLeft: {
      name: 'Eine Ecke vorn links',
      bild:
        'Nur eine der vier oberen Ecken zeigt die Farbe der Oberseite nach oben. Genau eine Seitenfläche zeigt in ihrer obersten Reihe gar keine Oberfarbe, die drei anderen je eine. Mit dieser einen Seitenfläche vorn liegt die fertige Ecke vorn links.\n\n' +
        'Drehe die obere Ebene, bis diese eine Seitenfläche vorn liegt. Die fertige Ecke liegt dann vorn links. Liegt sie vorn rechts, ist es der gespiegelte Fall «Eine Ecke vorn rechts» und nicht dieser.',
      erklaerung:
        'Nach der Folge zeigen alle vier oberen Ecken die Farbe der Oberseite nach oben, und die Ebene ist orientiert. Sieben Züge, und kürzer geht es nicht. Die Folge kommt mit der linken und der oberen Seite aus.\n\n' +
        'Die Folge vertauscht die vier oberen Ecken, und drei der oberen Kanten wechseln ebenfalls den Platz. Im Anfängerverfahren wäre das ein Rückschritt, denn dort sind Ecken und Kanten oben zu diesem Zeitpunkt bereits gesetzt; hier ist noch nichts gesetzt, und das Setzen danach erledigt es. Bei diesem Fall steht die gespiegelte Fassung für die rechte Hand nicht, denn sie löst den Fall «Eine Ecke vorn rechts».',
    },
    cornersOneUpFrontRight: {
      name: 'Eine Ecke vorn rechts',
      bild:
        'Nur eine der vier oberen Ecken zeigt die Farbe der Oberseite nach oben. Genau eine Seitenfläche zeigt in ihrer obersten Reihe gar keine Oberfarbe, die drei anderen je eine. Mit dieser einen Seitenfläche vorn liegt die fertige Ecke vorn rechts.\n\n' +
        'Drehe die obere Ebene, bis diese eine Seitenfläche vorn liegt. Die fertige Ecke liegt dann vorn rechts. Liegt sie vorn links, ist es der gespiegelte Fall «Eine Ecke vorn links» und nicht dieser.',
      erklaerung:
        'Nach der Folge zeigen alle vier oberen Ecken die Farbe der Oberseite nach oben, und die Ebene ist orientiert. Sieben Züge, und kürzer geht es nicht. Die Folge kommt mit der rechten und der oberen Seite aus.\n\n' +
        'Die Folge vertauscht die vier oberen Ecken, und drei der oberen Kanten wechseln ebenfalls den Platz. Im Anfängerverfahren wäre das ein Rückschritt, denn dort sind Ecken und Kanten oben zu diesem Zeitpunkt bereits gesetzt; hier ist noch nichts gesetzt, und das Setzen danach erledigt es. Bei diesem Fall steht die gespiegelte Fassung für die linke Hand nicht, denn sie löst den Fall «Eine Ecke vorn links».',
    },
    cornersNoneUpBackPair: {
      name: 'Keine Ecke oben, das Paar hinten',
      bild:
        'Keine der vier oberen Ecken zeigt die Farbe der Oberseite nach oben. Genau eine Seitenfläche zeigt in ihrer obersten Reihe gar keine Oberfarbe, eine zeigt sie zweimal, die beiden anderen je einmal.\n\n' +
        'Drehe die obere Ebene, bis die Seitenfläche ohne Oberfarbe vorn liegt. Die mit den beiden Oberfarben liegt dann hinten.',
      erklaerung:
        'Nach der Folge zeigen alle vier oberen Ecken die Farbe der Oberseite nach oben, und die Ebene ist orientiert. Neun Züge, und kürzer geht es nicht.\n\n' +
        'Die Folge greift nur zwei Seiten und wechselt dabei mehrfach zwischen Viertel- und Halbdrehungen. Wo Ecken und Kanten oben danach liegen, sagt dieser Fall nicht zu; das ordnet das Setzen danach. Die Alternative daneben ist dieselbe Bewegung für die linke Hand, mit derselben Haltung.',
    },
    cornersNoneUpSidePairs: {
      name: 'Keine Ecke oben, zwei Paare seitlich',
      bild:
        'Keine der vier oberen Ecken zeigt die Farbe der Oberseite nach oben. Zwei einander gegenüberliegende Seitenflächen zeigen in ihrer obersten Reihe die Oberfarbe gleich zweimal, die beiden anderen gar nicht.\n\n' +
        'Drehe die obere Ebene, bis die beiden Seitenflächen ohne Oberfarbe vorn und hinten liegen. Welche von beiden vorn liegt, spielt keine Rolle: Der Fall sieht nach einer halben Drehung genau so aus wie zuvor.',
      erklaerung:
        'Nach der Folge zeigen alle vier oberen Ecken die Farbe der Oberseite nach oben, und die Ebene ist orientiert. Elf Züge, und kürzer geht es nicht: Bis zehn Züge sind alle Folgen durchgerechnet, und keine löst diesen Fall. Sie ist damit die längste Folge dieses Blicks, und wie drei andere greift sie nur zwei Seiten.\n\n' +
        'Danach steht jede der vier oberen Ecken an derselben Stelle wie vorher; die Folge hat sie nur gedreht. Unter den sieben Fällen dieses Blicks ist er damit der einzige, der die Ecken allein dreht, ohne eine einzige von ihnen zu versetzen. Drei der oberen Kanten haben dagegen den Platz gewechselt; der letzte Blick setzt sie. Die Alternative daneben ist dieselbe Bewegung für die linke Hand.',
    },
    cornersMatchedPair: {
      name: 'Ein gleichfarbiges Eckenpaar',
      bild:
        'Genau eine der vier Seitenflächen zeigt in ihrer obersten Reihe an beiden Ecken dieselbe Farbe. Die Wettkampfszene nennt dieses Paar headlights; hier heißt es das gleichfarbige Eckenpaar.\n\n' +
        'Drehe die obere Ebene, bis diese Seite vorn liegt, und wende die Folge erst dann an. Die Haltung gehört zum Fall: Dieselbe Folge trifft mit dem Paar an anderer Stelle eine andere Aufgabe.',
      erklaerung:
        'Die Folge bewegt drei Ecken der oberen Ebene im Ring; die vierte, hinten links, steht danach wieder an derselben Stelle. Nach der Folge zeigt jede der vier Seitenflächen ein gleichfarbiges Eckenpaar: Die Farbe, die vorher auf der Vorderseite an beiden Ecken der obersten Reihe stand, steht nun auf der rechten Seite an beiden Ecken der obersten Reihe. Zwischendurch werden die beiden Ecken von vorn getrennt. Drei der vier Kanten oben bewegen sich unterwegs, und danach stehen alle vier wie vorher.\n\n' +
        'Weil die Folge die Ecken nur zueinander ordnet, kann die obere Ebene danach als Ganzes versetzt sein. Ist sie es, bringt am Ende ein Zug der oberen Ebene die Ecken an die Farben der Mitten. Die Alternative daneben ist dieselbe Bewegung, gespiegelt für die linke Hand, und verlangt dieselbe Haltung: Bei ihr steht die Ecke hinten rechts danach wieder an derselben Stelle, und das Paar von vorn steht links.',
    },
    cornersNoMatchedPair: {
      name: 'Kein gleichfarbiges Eckenpaar',
      bild:
        'Keine der vier Seitenflächen zeigt in ihrer obersten Reihe an beiden Ecken dieselbe Farbe.\n\n' +
        'Hier ist nichts auszurichten. Der Fall sieht aus jeder Haltung gleich aus, und die Folge wirkt aus jeder.',
      erklaerung:
        'Es ist die Folge des gleichfarbigen Eckenpaars, zweimal angewandt, mit einer Vierteldrehung der oberen Ebene dazwischen. Nach dem ersten Durchgang steht das gleichfarbige Eckenpaar da, und der zweite Durchgang ist damit der bekannte Fall. Eine zweite Folge ist für diesen Fall nicht zu lernen.\n\n' +
        'Zusammen vertauschen die beiden Durchgänge die einander gegenüberliegenden Ecken vorn rechts und hinten links. Anders als beim ersten Fall haben die vier Kanten oben danach den Platz gewechselt; der nächste Blick setzt sie. Die Richtung der Vierteldrehung steht in der Zugfolge und ist bei der Fassung für die linke Hand die andere.',
    },
    // Die Ecken oben bei Roux, seit 4T-0236. Dieselben Fälle wie darüber, aber
    // eigene Texte: Die Bilder sehen allein die Eckfelder an, denn bei Roux
    // trägt auch eine ungedrehte Kante die Farbe von oben, und sie nennen die
    // Farbe von oben nach der Unterseite der Blöcke, nicht nach der Mitte.
    rouxCornersTwoUpFrontSplit: {
      name: 'Zwei Ecken vorn, die Farben zur Seite',
      bild:
        'Sieh allein auf die vier oberen Ecken; die Kanten dazwischen zählen hier nicht, gleich wie sie liegen. Die Farbe von oben ist die Gegenfarbe der Unterseite deiner beiden Blöcke, auch wenn die Mitte oben gerade eine andere zeigt. Zwei Ecken zeigen sie bereits nach oben, und sie liegen nebeneinander. Die beiden anderen zeigen sie an zwei einander gegenüberliegenden Seitenflächen.\n\n' +
        'Drehe die obere Ebene, bis die beiden fertigen Ecken vorn liegen. Vorn und hinten trägt dann kein Eckfeld der obersten Reihe die Farbe von oben; liegen die fertigen Ecken hinten, ist es dasselbe Bild in der falschen Haltung.',
      erklaerung:
        'Danach trägt jede der vier oberen Ecken die Farbe von oben auf der Oberseite. Wo sie dabei landen, ordnet der zweite Blick.\n\n' +
        'Es ist derselbe Fall wie bei CFOP, mit derselben Folge: Wer ihn dort gelernt hat, lernt hier nichts neu, sondern nur, die Kanten und die Mitte oben beim Hinsehen auszulassen. Nach der Folge stehen beide Blöcke wie vorher. Die Alternative daneben ist dieselbe Bewegung für die linke Hand, mit derselben Haltung.',
    },
    rouxCornersTwoUpFrontShared: {
      name: 'Zwei Ecken vorn, die Farben nach hinten',
      bild:
        'Sieh allein auf die vier oberen Ecken, und nimm als Farbe von oben die Gegenfarbe der Unterseite deiner Blöcke. Zwei Ecken zeigen sie bereits nach oben, und sie liegen nebeneinander. Die beiden anderen zeigen sie auf dieselbe Seitenfläche: Deren beide Eckfelder in der obersten Reihe tragen die Farbe von oben.\n\n' +
        'Drehe die obere Ebene, bis diese eine Seitenfläche hinten liegt. Die beiden fertigen Ecken liegen dann vorn, und an den drei übrigen Seitenflächen trägt kein Eckfeld der obersten Reihe die Farbe von oben.',
      erklaerung:
        'Danach trägt jede der vier oberen Ecken die Farbe von oben auf der Oberseite. Die Folge ist neun Züge lang und greift drei Seiten, ohne die obere zu drehen, was sie trotz ihrer Länge ruhig macht.\n\n' +
        'Es ist derselbe Fall wie bei CFOP, mit derselben Folge; neu ist allein das Bild. Nach der Folge stehen beide Blöcke wie vorher. Die Alternative daneben ist dieselbe Bewegung für die linke Hand.',
    },
    rouxCornersTwoUpDiagonal: {
      name: 'Zwei Ecken über Eck',
      bild:
        'Sieh allein auf die vier oberen Ecken, und nimm als Farbe von oben die Gegenfarbe der Unterseite deiner Blöcke. Zwei Ecken zeigen sie bereits nach oben, und sie liegen einander diagonal gegenüber. Die beiden anderen zeigen sie an zwei benachbarten Seitenflächen.\n\n' +
        'Drehe die obere Ebene, bis rechts und vorn kein Eckfeld der obersten Reihe die Farbe von oben trägt. Die fertigen Ecken liegen dann vorn rechts und hinten links; liegt nur eine fertige Ecke vorn rechts, genügt das nicht, denn in der Hälfte dieser Haltungen trifft die Folge daneben.',
      erklaerung:
        'Danach trägt jede der vier oberen Ecken die Farbe von oben auf der Oberseite, und beide Blöcke stehen wieder.\n\n' +
        'Es ist derselbe Fall wie bei CFOP, mit derselben Folge. Bei diesem Fall steht die gespiegelte Fassung für die linke Hand nicht: Sie verlangt die fertigen Ecken in der anderen Diagonale und wäre damit keine Wahl der Hand, sondern eine zweite Ausrichtung. Die Alternative daneben greift dieselbe Haltung mit der linken statt der rechten Seite.',
    },
    rouxCornersOneUpFrontLeft: {
      name: 'Eine Ecke vorn links',
      bild:
        'Sieh allein auf die vier oberen Ecken, und nimm als Farbe von oben die Gegenfarbe der Unterseite deiner Blöcke. Nur eine Ecke zeigt sie nach oben. Genau eine Seitenfläche trägt an den Eckfeldern ihrer obersten Reihe gar keine Farbe von oben, die drei anderen je eine. Mit dieser einen Seitenfläche vorn liegt die fertige Ecke vorn links.\n\n' +
        'Drehe die obere Ebene, bis diese eine Seitenfläche vorn liegt. Die fertige Ecke liegt dann vorn links. Liegt sie vorn rechts, ist es der gespiegelte Fall «Eine Ecke vorn rechts» und nicht dieser.',
      erklaerung:
        'Danach trägt jede der vier oberen Ecken die Farbe von oben auf der Oberseite. Die Folge versetzt alle vier oberen Ecken dabei; an ihren Platz bringt sie der zweite Blick. Die Folge kommt mit der linken und der oberen Seite aus.\n\n' +
        'Es ist derselbe Fall wie bei CFOP, mit derselben Folge. Nach der Folge stehen beide Blöcke wie vorher. Bei diesem Fall steht die gespiegelte Fassung für die rechte Hand nicht, denn sie löst den Fall «Eine Ecke vorn rechts».',
    },
    rouxCornersOneUpFrontRight: {
      name: 'Eine Ecke vorn rechts',
      bild:
        'Sieh allein auf die vier oberen Ecken, und nimm als Farbe von oben die Gegenfarbe der Unterseite deiner Blöcke. Nur eine Ecke zeigt sie nach oben. Genau eine Seitenfläche trägt an den Eckfeldern ihrer obersten Reihe gar keine Farbe von oben, die drei anderen je eine. Mit dieser einen Seitenfläche vorn liegt die fertige Ecke vorn rechts.\n\n' +
        'Drehe die obere Ebene, bis diese eine Seitenfläche vorn liegt. Die fertige Ecke liegt dann vorn rechts. Liegt sie vorn links, ist es der gespiegelte Fall «Eine Ecke vorn links» und nicht dieser.',
      erklaerung:
        'Danach trägt jede der vier oberen Ecken die Farbe von oben auf der Oberseite. Die Folge versetzt alle vier oberen Ecken dabei; an ihren Platz bringt sie der zweite Blick. Die Folge kommt mit der rechten und der oberen Seite aus.\n\n' +
        'Es ist derselbe Fall wie bei CFOP, mit derselben Folge. Nach der Folge stehen beide Blöcke wie vorher. Bei diesem Fall steht die gespiegelte Fassung für die linke Hand nicht, denn sie löst den Fall «Eine Ecke vorn links».',
    },
    rouxCornersNoneUpBackPair: {
      name: 'Keine Ecke oben, das Paar hinten',
      bild:
        'Sieh allein auf die vier oberen Ecken, und nimm als Farbe von oben die Gegenfarbe der Unterseite deiner Blöcke. Keine Ecke zeigt sie nach oben. An den Eckfeldern der obersten Reihe trägt genau eine Seitenfläche sie gar nicht, eine zweimal, die beiden anderen je einmal.\n\n' +
        'Drehe die obere Ebene, bis die Seitenfläche ohne die Farbe von oben vorn liegt. Die Seitenfläche, die sie zweimal trägt, liegt dann hinten.',
      erklaerung:
        'Danach trägt jede der vier oberen Ecken die Farbe von oben auf der Oberseite. Die Folge greift nur zwei Seiten und wechselt dabei mehrfach zwischen Viertel- und Halbdrehungen.\n\n' +
        'Es ist derselbe Fall wie bei CFOP, mit derselben Folge. Nach der Folge stehen beide Blöcke wie vorher; wo die Ecken am Ende liegen, ordnet der zweite Blick. Die Alternative daneben ist dieselbe Bewegung für die linke Hand, mit derselben Haltung.',
    },
    rouxCornersNoneUpSidePairs: {
      name: 'Keine Ecke oben, zwei Paare seitlich',
      bild:
        'Sieh allein auf die vier oberen Ecken, und nimm als Farbe von oben die Gegenfarbe der Unterseite deiner Blöcke. Keine Ecke zeigt sie nach oben. Zwei einander gegenüberliegende Seitenflächen tragen sie an beiden Eckfeldern ihrer obersten Reihe, die beiden anderen an keinem.\n\n' +
        'Drehe die obere Ebene, bis die beiden Seitenflächen ohne die Farbe von oben vorn und hinten liegen. Welche von beiden vorn liegt, spielt keine Rolle: Der Fall sieht nach einer halben Drehung genau so aus wie zuvor.',
      erklaerung:
        'Danach trägt jede der vier oberen Ecken die Farbe von oben auf der Oberseite und steht an derselben Stelle wie vorher; die Folge hat sie nur gedreht.\n\n' +
        'Es ist derselbe Fall wie bei CFOP, mit derselben Folge, und mit elf Zügen die längste dieses Blicks. Nach der Folge stehen beide Blöcke wie vorher. Die Alternative daneben ist dieselbe Bewegung für die linke Hand.',
    },
    rouxCornersMatchedPair: {
      name: 'Ein gleichfarbiges Eckenpaar',
      bild:
        'Sieh allein auf die vier oberen Ecken; die Kanten dazwischen zählen hier nicht, auch wenn ihre Farbe zufällig passt. Genau eine der vier Seitenflächen zeigt an den beiden Eckfeldern ihrer obersten Reihe dieselbe Farbe. Die Wettkampfszene nennt dieses Paar headlights; hier heißt es das gleichfarbige Eckenpaar.\n\n' +
        'Drehe die obere Ebene, bis diese Seite vorn liegt, und wende die Folge erst dann an. Die Haltung gehört zum Fall: Dieselbe Folge trifft mit dem Paar an anderer Stelle eine andere Aufgabe.',
      erklaerung:
        'Die Folge bewegt drei Ecken der oberen Ebene im Ring; die vierte, hinten links, steht danach wieder an derselben Stelle. Nach der Folge zeigt jede der vier Seitenflächen ein gleichfarbiges Eckenpaar: Die Farbe, die vorher vorn an beiden Eckfeldern der obersten Reihe stand, steht nun rechts an beiden Eckfeldern der obersten Reihe. Unterwegs werden die beiden Ecken von vorn getrennt. Weil die Folge die Ecken nur zueinander ordnet, kann die obere Ebene danach als Ganzes versetzt sein; ist sie es, bringt am Ende ein Zug der oberen Ebene die Ecken an die Farben der Blöcke.\n\n' +
        'Es ist derselbe Fall wie bei CFOP, mit derselben Folge. Nach der Folge stehen beide Blöcke wie vorher. Die Alternative daneben ist dieselbe Bewegung, gespiegelt für die linke Hand, und verlangt dieselbe Haltung: Bei ihr steht die Ecke hinten rechts danach wieder an derselben Stelle, und das Paar von vorn steht links.',
    },
    rouxCornersNoMatchedPair: {
      name: 'Kein gleichfarbiges Eckenpaar',
      bild:
        'Sieh allein auf die vier oberen Ecken. Keine der vier Seitenflächen zeigt an den beiden Eckfeldern ihrer obersten Reihe dieselbe Farbe.\n\n' +
        'Hier ist nichts auszurichten. Der Fall sieht aus jeder Haltung gleich aus, und die Folge wirkt aus jeder.',
      erklaerung:
        'Es ist die Folge des gleichfarbigen Eckenpaars, zweimal angewandt, mit einer Vierteldrehung der oberen Ebene dazwischen. Nach dem ersten Durchgang steht das gleichfarbige Eckenpaar da, und der zweite Durchgang ist damit der bekannte Fall. Zusammen vertauschen sie die einander gegenüberliegenden Ecken vorn rechts und hinten links.\n\n' +
        'Es ist derselbe Fall wie bei CFOP, mit derselben Folge. Nach der Folge stehen beide Blöcke wie vorher. Die Richtung der Vierteldrehung steht in der Zugfolge und ist bei der Fassung für die linke Hand die andere.',
    },
    // Die Ecken in einem Blick, seit 4T-0320. **Das Bild beginnt wie bei den
    // zwei Blicken mit der Farbe von oben an den Blöcken**, denn auch hier liegt
    // die mittlere Scheibe oft versetzt; die Kanten bleiben ausgelassen.
    rouxCornersAllUpMatchedPair: {
      name: 'Alle Ecken oben, ein gleichfarbiges Eckenpaar',
      bild:
        'Sieh allein auf die vier oberen Ecken; die Kanten dazwischen zählen hier nicht, gleich wie sie liegen. Die Farbe von oben ist die Gegenfarbe der Unterseite deiner beiden Blöcke, auch wenn die Mitte oben gerade eine andere zeigt. Alle vier Ecken zeigen sie bereits nach oben. Genau eine der vier Seitenflächen zeigt an den beiden Eckfeldern ihrer obersten Reihe dieselbe Farbe, das gleichfarbige Eckenpaar.\n\n' +
        'Drehe die obere Ebene, bis dieses Paar vorn liegt, und wende die Folge erst dann an.',
      erklaerung:
        'Die Folge bewegt drei Ecken der oberen Ebene im Ring; die vierte, hinten links, steht danach wieder an derselben Stelle, und auch die Kanten oben sind wie vorher. Nach der Folge zeigt jede der vier Seitenflächen ein gleichfarbiges Eckenpaar: Die Farbe, die vorher vorn an beiden Eckfeldern der obersten Reihe stand, steht nun rechts an beiden Eckfeldern der obersten Reihe. Unterwegs werden die beiden Ecken von vorn getrennt. Ist die obere Ebene danach als Ganzes versetzt, bringt am Ende ein Zug der oberen Ebene die Ecken an die Farben der Blöcke.\n\n' +
        'Es ist dieselbe Folge wie beim gleichfarbigen Eckenpaar der zwei Blicke: Wer sie dort gelernt hat, lernt hier nichts neu. Nach der Folge stehen beide Blöcke wie vorher. Die Alternative daneben ist dieselbe Bewegung, gespiegelt für die linke Hand, und verlangt dieselbe Haltung: Bei ihr steht die Ecke hinten rechts danach wieder an derselben Stelle, und das Paar von vorn steht links.',
    },
    rouxCornersAllUpNoMatchedPair: {
      name: 'Alle Ecken oben, kein gleichfarbiges Eckenpaar',
      bild:
        'Sieh allein auf die vier oberen Ecken, und nimm als Farbe von oben die Gegenfarbe der Unterseite deiner Blöcke. Alle vier Ecken zeigen sie bereits nach oben. Keine der vier Seitenflächen zeigt an den beiden Eckfeldern ihrer obersten Reihe dieselbe Farbe.\n\n' +
        'Hier ist nichts auszurichten. Der Fall sieht aus jeder Haltung gleich aus, und die Folge wirkt aus jeder.',
      erklaerung:
        'Die Folge besteht aus halben Drehungen vorn, oben und rechts und zwei Vierteldrehungen oben. Sie vertauscht die beiden vorderen Ecken miteinander und die beiden hinteren miteinander; zusammen mit einem Zug der oberen Ebene am Ende ist das der Tausch zweier gegenüberliegender Ecken, den der Fall verlangt. Fünf der sechs Kanten, die bei Roux noch offen sind, wechseln dabei den Platz, auch die unten vorn; die Stufe «Die letzten sechs Kanten» ordnet sie.\n\n' +
        'In zwei Blicken braucht dieser Fall die Folge des gleichfarbigen Eckenpaars zweimal, zusammen neunzehn Züge; hier sind es elf. Nach der Folge stehen beide Blöcke wie vorher. Die Alternative daneben ist dieselbe Zugfolge mit R und F vertauscht; auch sie tauscht die beiden vorderen Ecken miteinander und die beiden hinteren miteinander und wirkt aus jeder Haltung.',
    },
    // Die Gruppe `0012`, seit 4T-0321. **Alle sechs Fälle unterscheiden sich
    // an den Eckfeldern vorn und hinten, aus derselben Haltung**; so liest der
    // Anwender sie einheitlich. Seit 4T-0713 nennt das Merkmal im ersten
    // Absatz diese Haltung, und das Ausrichten steht im zweiten, wie in jedem
    // Bild: Das Training zeigt den ersten als Merkmal und den zweiten als
    // Ausrichtung.
    rouxCornersTwoUpFrontSplitPairFront: {
      name: 'Zwei Ecken vorn, Farben zur Seite, Paar vorn',
      bild:
        'Sieh allein auf die vier oberen Ecken; die Kanten dazwischen zählen hier nicht, gleich wie sie liegen. Die Farbe von oben ist die Gegenfarbe der Unterseite deiner Blöcke. Zwei Ecken zeigen sie bereits nach oben, und sie liegen nebeneinander; die beiden anderen zeigen sie an zwei einander gegenüberliegenden Seitenflächen. Mit den beiden fertigen Ecken vorn tragen die beiden Eckfelder der obersten Reihe vorn dieselbe Farbe, hinten zwei Farben, die am gelösten Würfel einander gegenüberliegen.\n\n' +
        'Drehe die obere Ebene, bis die beiden fertigen Ecken vorn liegen.',
      erklaerung:
        'Die Folge dreht die beiden hinteren Ecken an Ort und Stelle nach oben, und die beiden vorderen stehen danach wie vorher. Fünf der sechs Kanten, die bei Roux noch offen sind, wechseln dabei den Platz, auch die unten vorn; die Stufe «Die letzten sechs Kanten» ordnet sie.\n\n' +
        'In zwei Blicken folgt hier auf das Drehen noch das Setzen; in einem Blick ist es eine Folge. Nach der Folge stehen beide Blöcke wie vorher. Die Alternative daneben löst denselben Fall auf anderem Weg, aus derselben Haltung. Sie versetzt alle vier Ecken oben, von den sechs offenen Kanten aber nur drei, die oben rechts, oben links und oben hinten; die übrigen drei, oben vorn, unten vorn und unten hinten, stehen danach je an derselben Stelle wie vorher.',
    },
    rouxCornersTwoUpFrontSplitPairsBoth: {
      name: 'Zwei Ecken vorn, Farben zur Seite, Paar vorn und hinten',
      bild:
        'Sieh allein auf die vier oberen Ecken, und nimm als Farbe von oben die Gegenfarbe der Unterseite deiner Blöcke. Zwei Ecken zeigen sie bereits nach oben, und sie liegen nebeneinander; die beiden anderen zeigen sie an zwei einander gegenüberliegenden Seitenflächen. Mit den beiden fertigen Ecken vorn tragen die beiden Eckfelder der obersten Reihe vorn dieselbe Farbe, und hinten ebenso.\n\n' +
        'Drehe die obere Ebene, bis die beiden fertigen Ecken vorn liegen.',
      erklaerung:
        'Die Folge führt alle vier Ecken im Ring. Die vorderen stehen danach hinten und zeigen dort nach oben, die hinteren drehen sich auf dem Weg nach vorn nach oben. Fünf der sechs offenen Kanten wechseln dabei den Platz, auch die unten hinten; die Stufe «Die letzten sechs Kanten» ordnet sie.\n\n' +
        'In zwei Blicken folgt hier auf das Drehen noch das Setzen; in einem Blick ist es eine Folge. Nach der Folge stehen beide Blöcke wie vorher. Die Alternative daneben ist dieselbe Bewegung für die andere Hand, mit derselben Haltung.',
    },
    rouxCornersTwoUpFrontSplitPairBack: {
      name: 'Zwei Ecken vorn, Farben zur Seite, Paar hinten',
      bild:
        'Sieh allein auf die vier oberen Ecken, und nimm als Farbe von oben die Gegenfarbe der Unterseite deiner Blöcke. Zwei Ecken zeigen sie bereits nach oben, und sie liegen nebeneinander; die beiden anderen zeigen sie an zwei einander gegenüberliegenden Seitenflächen. Mit den beiden fertigen Ecken vorn tragen die beiden Eckfelder der obersten Reihe vorn zwei Farben, die am gelösten Würfel einander gegenüberliegen, hinten dieselbe Farbe.\n\n' +
        'Drehe die obere Ebene, bis die beiden fertigen Ecken vorn liegen.',
      erklaerung:
        'Die Folge versetzt alle vier oberen Ecken und dreht dabei die beiden, die zur Seite zeigen, nach oben. Sie beginnt und endet mit halben Drehungen vorn und rechts, die die Blöcke kurz öffnen und wieder schließen.\n\n' +
        'In zwei Blicken folgt hier auf das Drehen noch das Setzen; in einem Blick ist es eine Folge. Nach der Folge stehen beide Blöcke wie vorher. Die Alternative daneben ist dieselbe Bewegung für die andere Hand, mit derselben Haltung.',
    },
    rouxCornersTwoUpFrontSplitOppositeBoth: {
      name: 'Zwei Ecken vorn, Farben zur Seite, vorn und hinten Gegenfarben',
      bild:
        'Sieh allein auf die vier oberen Ecken, und nimm als Farbe von oben die Gegenfarbe der Unterseite deiner Blöcke. Zwei Ecken zeigen sie bereits nach oben, und sie liegen nebeneinander; die beiden anderen zeigen sie an zwei einander gegenüberliegenden Seitenflächen. Mit den beiden fertigen Ecken vorn tragen die beiden Eckfelder der obersten Reihe vorn zwei Farben, die am gelösten Würfel einander gegenüberliegen, und hinten ebenso.\n\n' +
        'Drehe die obere Ebene, bis die beiden fertigen Ecken vorn liegen.',
      erklaerung:
        'Die Folge greift allein vorn, rechts und oben, in neun Zügen. Sie stellt die beiden Ecken, die zur Seite zeigen, nach oben und ordnet zugleich alle vier, bis auf einen Zug der oberen Ebene.\n\n' +
        'In zwei Blicken folgt hier auf das Drehen noch das Setzen; in einem Blick ist es eine Folge. Nach der Folge stehen beide Blöcke wie vorher. Die Alternative daneben löst denselben Fall mit Zügen vorn und halben Drehungen links und rechts, aus derselben Haltung.',
    },
    rouxCornersTwoUpFrontSplitCrossLeft: {
      name: 'Zwei Ecken vorn, Farben zur Seite, über Kreuz von vorn links',
      bild:
        'Sieh allein auf die vier oberen Ecken, und nimm als Farbe von oben die Gegenfarbe der Unterseite deiner Blöcke. Zwei Ecken zeigen sie bereits nach oben, und sie liegen nebeneinander; die beiden anderen zeigen sie an zwei einander gegenüberliegenden Seitenflächen. Mit den beiden fertigen Ecken vorn tragen die beiden Eckfelder der obersten Reihe vorn zwei Farben benachbarter Seiten, und hinten ebenso. Über Kreuz verglichen: Das vordere Feld der Ecke vorn links hat dieselbe Farbe wie das hintere Feld der Ecke hinten rechts. Hat stattdessen das vordere Feld der Ecke vorn rechts dieselbe Farbe wie das hintere Feld der Ecke hinten links, liegt der Spiegelfall vor.\n\n' +
        'Drehe die obere Ebene, bis die beiden fertigen Ecken vorn liegen.',
      erklaerung:
        'Es ist die Fassung für die linke Hand der Folge, mit der die zwei Blicke dieses Bild drehen, mit derselben Haltung; dort steht sie als Alternative. Liegt dieser Fall vor, stellt sie die Ecken nicht nur nach oben, sondern zugleich in die richtige Reihenfolge, bis auf einen Zug der oberen Ebene; das Setzen danach entfällt. Wer bei den zwei Blicken die Fassung für die linke Hand gelernt hat, lernt hier nichts neu; wer dort nur die Hauptfolge kann, lernt hier ihr Spiegelbild.\n\n' +
        'Nach der Folge stehen beide Blöcke wie vorher. Die Alternative daneben stammt aus dem vollen Umfang von CFOP und wirkt aus derselben Haltung.',
    },
    rouxCornersTwoUpFrontSplitCrossRight: {
      name: 'Zwei Ecken vorn, Farben zur Seite, über Kreuz von vorn rechts',
      bild:
        'Sieh allein auf die vier oberen Ecken, und nimm als Farbe von oben die Gegenfarbe der Unterseite deiner Blöcke. Zwei Ecken zeigen sie bereits nach oben, und sie liegen nebeneinander; die beiden anderen zeigen sie an zwei einander gegenüberliegenden Seitenflächen. Mit den beiden fertigen Ecken vorn tragen die beiden Eckfelder der obersten Reihe vorn zwei Farben benachbarter Seiten, und hinten ebenso. Über Kreuz verglichen: Das vordere Feld der Ecke vorn rechts hat dieselbe Farbe wie das hintere Feld der Ecke hinten links. Hat stattdessen das vordere Feld der Ecke vorn links dieselbe Farbe wie das hintere Feld der Ecke hinten rechts, liegt der Spiegelfall vor.\n\n' +
        'Drehe die obere Ebene, bis die beiden fertigen Ecken vorn liegen.',
      erklaerung:
        'Es ist die Folge, mit der die zwei Blicke dieses Bild drehen, mit derselben Haltung. Liegt dieser Fall vor, stellt sie die Ecken nicht nur nach oben, sondern zugleich in die richtige Reihenfolge, bis auf einen Zug der oberen Ebene; das Setzen danach entfällt. Wer die zwei Blicke kann, lernt hier nichts neu, sondern nur, diesen Fall zu erkennen.\n\n' +
        'Nach der Folge stehen beide Blöcke wie vorher. Die Alternative daneben stammt aus dem vollen Umfang von CFOP und wirkt aus derselben Haltung.',
    },
    // Die Gruppe `0021`, seit 4T-0322: ausgerichtet an der Seite, deren beide
    // Eckfelder die Farbe von oben tragen; unterschieden an den drei übrigen.
    rouxCornersTwoUpFrontSharedPairFront: {
      name: 'Zwei Ecken vorn, Farben nach hinten, Paar vorn',
      bild:
        'Sieh allein auf die vier oberen Ecken; die Kanten dazwischen zählen hier nicht, gleich wie sie liegen. Die Farbe von oben ist die Gegenfarbe der Unterseite deiner Blöcke. Zwei Ecken zeigen sie bereits nach oben, und sie liegen nebeneinander. Die beiden anderen zeigen sie auf dieselbe Seitenfläche: Deren beide Eckfelder in der obersten Reihe tragen die Farbe von oben. Mit dieser Seite hinten tragen die beiden Eckfelder der obersten Reihe vorn dieselbe Farbe, rechts und links je zwei Farben benachbarter Seiten.\n\n' +
        'Drehe die obere Ebene, bis diese Seite hinten liegt.',
      erklaerung:
        'Die Folge tauscht die beiden vorderen Ecken gegen die beiden hinteren und dreht dabei die hinteren nach oben. Im vollen Umfang von CFOP steht sie als Alternative bei «Winkel hinten links, zwei Ecken vorn, die Farben nach hinten»; wer dort die Hauptfolge gelernt hat, lernt hier eine neue.\n\n' +
        'In zwei Blicken folgt hier auf das Drehen noch das Setzen; in einem Blick ist es eine Folge. Nach der Folge stehen beide Blöcke wie vorher. Die Alternative daneben greift allein rechts, vorn und oben, gleich lang und aus derselben Haltung.',
    },
    rouxCornersTwoUpFrontSharedPairFrontOppositeSides: {
      name: 'Zwei Ecken vorn, Farben nach hinten, Paar vorn, Gegenfarben seitlich',
      bild:
        'Sieh allein auf die vier oberen Ecken, und nimm als Farbe von oben die Gegenfarbe der Unterseite deiner Blöcke. Zwei Ecken zeigen sie bereits nach oben, und sie liegen nebeneinander. Die beiden anderen zeigen sie auf dieselbe Seitenfläche: Deren beide Eckfelder in der obersten Reihe tragen die Farbe von oben. Mit dieser Seite hinten tragen die beiden Eckfelder der obersten Reihe vorn dieselbe Farbe, rechts und links je zwei Farben, die am gelösten Würfel einander gegenüberliegen.\n\n' +
        'Drehe die obere Ebene, bis diese Seite hinten liegt.',
      erklaerung:
        'Die Folge dreht die Ecke hinten links an Ort und Stelle nach oben und führt die drei übrigen im Ring, in zehn Zügen allein vorn, rechts und oben.\n\n' +
        'In zwei Blicken folgt hier auf das Drehen noch das Setzen; in einem Blick ist es eine Folge. Nach der Folge stehen beide Blöcke wie vorher. Die Alternative daneben stammt aus dem vollen Umfang von CFOP, ist zwei Züge länger und wirkt aus derselben Haltung.',
    },
    rouxCornersTwoUpFrontSharedOppositeFront: {
      name: 'Zwei Ecken vorn, Farben nach hinten, Gegenfarben vorn',
      bild:
        'Sieh allein auf die vier oberen Ecken, und nimm als Farbe von oben die Gegenfarbe der Unterseite deiner Blöcke. Zwei Ecken zeigen sie bereits nach oben, und sie liegen nebeneinander. Die beiden anderen zeigen sie auf dieselbe Seitenfläche: Deren beide Eckfelder in der obersten Reihe tragen die Farbe von oben. Mit dieser Seite hinten tragen die beiden Eckfelder der obersten Reihe vorn zwei Farben, die am gelösten Würfel einander gegenüberliegen, rechts und links je zwei Farben benachbarter Seiten.\n\n' +
        'Drehe die obere Ebene, bis diese Seite hinten liegt.',
      erklaerung:
        "Sechs Züge, die kürzeste Folge, die im vollen Umfang dieser Stufe steht: ein Rahmen aus R' und R um F' U' F U. Danach zeigen alle vier Ecken nach oben und stehen richtig zueinander, bis auf einen Zug der oberen Ebene. Die Folge aus Lektion 5, die die Kanten oben nach oben kippt, hat ebenfalls sechs Züge und löst diesen Fall ebenso, mit U' davor und U danach.\n\n" +
        'In zwei Blicken folgt hier auf das Drehen noch das Setzen; in einem Blick ist es eine Folge. Nach der Folge stehen beide Blöcke wie vorher. Die Alternative daneben stammt aus dem vollen Umfang von CFOP und wirkt aus derselben Haltung.',
    },
    rouxCornersTwoUpFrontSharedOppositeAll: {
      name: 'Zwei Ecken vorn, Farben nach hinten, überall Gegenfarben',
      bild:
        'Sieh allein auf die vier oberen Ecken, und nimm als Farbe von oben die Gegenfarbe der Unterseite deiner Blöcke. Zwei Ecken zeigen sie bereits nach oben, und sie liegen nebeneinander. Die beiden anderen zeigen sie auf dieselbe Seitenfläche: Deren beide Eckfelder in der obersten Reihe tragen die Farbe von oben. Mit dieser Seite hinten tragen die beiden Eckfelder der obersten Reihe vorn, rechts und links je zwei Farben, die am gelösten Würfel einander gegenüberliegen.\n\n' +
        'Drehe die obere Ebene, bis diese Seite hinten liegt.',
      erklaerung:
        'Es ist die Folge, mit der die zwei Blicke dieses Bild drehen, mit derselben Haltung. Liegt dieser Fall vor, stellt sie die Ecken nicht nur nach oben, sondern zugleich in die richtige Reihenfolge, bis auf einen Zug der oberen Ebene; das Setzen danach entfällt. Wer die zwei Blicke kann, lernt hier nichts neu, sondern nur, diesen Fall zu erkennen.\n\n' +
        'Nach der Folge stehen beide Blöcke wie vorher. Die Alternative daneben ist dieselbe Bewegung für die linke Hand, wie bei den zwei Blicken, und löst denselben Fall aus derselben Haltung.',
    },
    rouxCornersTwoUpFrontSharedCrossRight: {
      name: 'Zwei Ecken vorn, Farben nach hinten, über Kreuz rechts',
      bild:
        'Sieh allein auf die vier oberen Ecken, und nimm als Farbe von oben die Gegenfarbe der Unterseite deiner Blöcke. Zwei Ecken zeigen sie bereits nach oben, und sie liegen nebeneinander. Die beiden anderen zeigen sie auf dieselbe Seitenfläche: Deren beide Eckfelder in der obersten Reihe tragen die Farbe von oben. Mit dieser Seite hinten tragen die beiden Eckfelder der obersten Reihe vorn, rechts und links je zwei Farben benachbarter Seiten. Über Kreuz verglichen: Das vordere Feld der Ecke vorn rechts hat dieselbe Farbe wie das rechte Feld der Ecke hinten rechts. Hat stattdessen das vordere Feld der Ecke vorn links dieselbe Farbe wie das linke Feld der Ecke hinten links, liegt der Spiegelfall vor.\n\n' +
        'Drehe die obere Ebene, bis diese Seite hinten liegt.',
      erklaerung:
        'Die Folge führt drei Ecken im Ring, und die Ecke vorn rechts steht danach wie vorher; die beiden hinteren drehen sich dabei nach oben.\n\n' +
        "In zwei Blicken folgt hier auf das Drehen noch das Setzen; in einem Blick ist es eine Folge. Nach der Folge stehen beide Blöcke wie vorher. Die Alternative daneben ist ein Rahmen aus L und L' um eine Folge, die allein vorn, rechts und oben greift; sie wirkt aus derselben Haltung.",
    },
    rouxCornersTwoUpFrontSharedCrossLeft: {
      name: 'Zwei Ecken vorn, Farben nach hinten, über Kreuz links',
      bild:
        'Sieh allein auf die vier oberen Ecken, und nimm als Farbe von oben die Gegenfarbe der Unterseite deiner Blöcke. Zwei Ecken zeigen sie bereits nach oben, und sie liegen nebeneinander. Die beiden anderen zeigen sie auf dieselbe Seitenfläche: Deren beide Eckfelder in der obersten Reihe tragen die Farbe von oben. Mit dieser Seite hinten tragen die beiden Eckfelder der obersten Reihe vorn, rechts und links je zwei Farben benachbarter Seiten. Über Kreuz verglichen: Das vordere Feld der Ecke vorn links hat dieselbe Farbe wie das linke Feld der Ecke hinten links. Hat stattdessen das vordere Feld der Ecke vorn rechts dieselbe Farbe wie das rechte Feld der Ecke hinten rechts, liegt der Spiegelfall vor.\n\n' +
        'Drehe die obere Ebene, bis diese Seite hinten liegt.',
      erklaerung:
        'Die Folge führt drei Ecken im Ring, und die Ecke vorn links steht danach wie vorher; die beiden hinteren drehen sich dabei nach oben.\n\n' +
        "In zwei Blicken folgt hier auf das Drehen noch das Setzen; in einem Blick ist es eine Folge. Nach der Folge stehen beide Blöcke wie vorher. Die Alternative daneben ist ein Rahmen aus R' und R um eine Folge, die allein vorn, links und oben greift; sie wirkt aus derselben Haltung.",
    },
    // Die Gruppe `0102`, seit 4T-0323: zwei Ecken über Eck, ausgerichtet wie bei
    // den zwei Blicken; unterschieden vorn, rechts und an einem Kreuzmerkmal.
    rouxCornersTwoUpDiagonalNeighboursFarRight: {
      name: 'Zwei Ecken über Eck, Nachbarfarben, über Kreuz Gegenfarben',
      bild:
        'Sieh allein auf die vier oberen Ecken; die Kanten dazwischen zählen hier nicht, gleich wie sie liegen. Die Farbe von oben ist die Gegenfarbe der Unterseite deiner Blöcke. Zwei Ecken zeigen sie bereits nach oben, und sie liegen einander diagonal gegenüber. In der Haltung, in der rechts und vorn kein Eckfeld der obersten Reihe die Farbe von oben zeigt, tragen die beiden Eckfelder der obersten Reihe vorn zwei Farben benachbarter Seiten, rechts ebenso. Über Kreuz verglichen: Das vordere Feld der Ecke vorn rechts und das rechte Feld der Ecke hinten rechts tragen zwei Farben, die am gelösten Würfel einander gegenüberliegen.\n\n' +
        'Drehe die obere Ebene, bis rechts und vorn kein Eckfeld der obersten Reihe die Farbe von oben trägt; die fertigen Ecken liegen dann vorn rechts und hinten links.',
      erklaerung:
        'Die Folge führt alle vier Ecken im Ring und stellt dabei die beiden, die zur Seite zeigen, nach oben.\n\n' +
        'In zwei Blicken folgt hier auf das Drehen noch das Setzen; in einem Blick ist es eine Folge. Nach der Folge stehen beide Blöcke wie vorher. Die Alternative daneben ist gleich lang und wirkt aus derselben Haltung.',
    },
    rouxCornersTwoUpDiagonalNeighboursSameRight: {
      name: 'Zwei Ecken über Eck, Nachbarfarben, über Kreuz gleiche Farben',
      bild:
        'Sieh allein auf die vier oberen Ecken, und nimm als Farbe von oben die Gegenfarbe der Unterseite deiner Blöcke. Zwei Ecken zeigen sie bereits nach oben, und sie liegen einander diagonal gegenüber. In der Haltung, in der rechts und vorn kein Eckfeld der obersten Reihe die Farbe von oben zeigt, tragen die beiden Eckfelder der obersten Reihe vorn zwei Farben benachbarter Seiten, rechts ebenso. Über Kreuz verglichen: Das vordere Feld der Ecke vorn rechts hat dieselbe Farbe wie das rechte Feld der Ecke hinten rechts.\n\n' +
        'Drehe die obere Ebene, bis rechts und vorn kein Eckfeld der obersten Reihe die Farbe von oben trägt; die fertigen Ecken liegen dann vorn rechts und hinten links.',
      erklaerung:
        'Die Folge tauscht die beiden rechten Ecken miteinander und die beiden linken miteinander und stellt dabei die beiden, die zur Seite zeigen, nach oben.\n\n' +
        'In zwei Blicken folgt hier auf das Drehen noch das Setzen; in einem Blick ist es eine Folge. Nach der Folge stehen beide Blöcke wie vorher. Die Alternative daneben ist einen Zug länger und wirkt aus derselben Haltung.',
    },
    rouxCornersTwoUpDiagonalOppositeRightFar: {
      name: 'Zwei Ecken über Eck, rechts Gegenfarben, über Kreuz Gegenfarben',
      bild:
        'Sieh allein auf die vier oberen Ecken, und nimm als Farbe von oben die Gegenfarbe der Unterseite deiner Blöcke. Zwei Ecken zeigen sie bereits nach oben, und sie liegen einander diagonal gegenüber. In der Haltung, in der rechts und vorn kein Eckfeld der obersten Reihe die Farbe von oben zeigt, tragen die beiden Eckfelder der obersten Reihe vorn zwei Farben benachbarter Seiten, rechts zwei, die am gelösten Würfel einander gegenüberliegen. Über Kreuz verglichen: Das vordere Feld der Ecke vorn links und das rechte Feld der Ecke hinten rechts tragen ebenfalls zwei gegenüberliegende Farben.\n\n' +
        'Drehe die obere Ebene, bis rechts und vorn kein Eckfeld der obersten Reihe die Farbe von oben trägt; die fertigen Ecken liegen dann vorn rechts und hinten links.',
      erklaerung:
        'Die Folge führt drei Ecken im Ring, und die Ecke vorn rechts steht danach wie vorher.\n\n' +
        'In zwei Blicken folgt hier auf das Drehen noch das Setzen; in einem Blick ist es eine Folge. Nach der Folge stehen beide Blöcke wie vorher. Die Alternative daneben ist einen Zug länger und wirkt aus derselben Haltung.',
    },
    rouxCornersTwoUpDiagonalOppositeRightSame: {
      name: 'Zwei Ecken über Eck, rechts Gegenfarben, über Kreuz gleiche Farben',
      bild:
        'Sieh allein auf die vier oberen Ecken, und nimm als Farbe von oben die Gegenfarbe der Unterseite deiner Blöcke. Zwei Ecken zeigen sie bereits nach oben, und sie liegen einander diagonal gegenüber. In der Haltung, in der rechts und vorn kein Eckfeld der obersten Reihe die Farbe von oben zeigt, tragen die beiden Eckfelder der obersten Reihe vorn zwei Farben benachbarter Seiten, rechts zwei, die am gelösten Würfel einander gegenüberliegen. Über Kreuz verglichen: Das vordere Feld der Ecke vorn links hat dieselbe Farbe wie das rechte Feld der Ecke hinten rechts.\n\n' +
        'Drehe die obere Ebene, bis rechts und vorn kein Eckfeld der obersten Reihe die Farbe von oben trägt; die fertigen Ecken liegen dann vorn rechts und hinten links.',
      erklaerung:
        'Sieben Züge, allein vorn, oben und rechts. Die Folge führt alle vier Ecken im Ring und stellt dabei die beiden, die zur Seite zeigen, nach oben.\n\n' +
        'Die Alternative daneben ist die Folge, mit der die zwei Blicke dieses Bild drehen; liegt dieser Fall vor, ordnet sie die Ecken zugleich, bis auf einen Zug der oberen Ebene, und das Setzen danach entfällt. Wer die zwei Blicke kann, hat diesen Fall also schon. Nach jeder der beiden Folgen stehen die Blöcke wie vorher, und jede wirkt aus derselben Haltung.',
    },
    rouxCornersTwoUpDiagonalOppositeFrontSame: {
      name: 'Zwei Ecken über Eck, vorn Gegenfarben, über Kreuz gleiche Farben',
      bild:
        'Sieh allein auf die vier oberen Ecken, und nimm als Farbe von oben die Gegenfarbe der Unterseite deiner Blöcke. Zwei Ecken zeigen sie bereits nach oben, und sie liegen einander diagonal gegenüber. In der Haltung, in der rechts und vorn kein Eckfeld der obersten Reihe die Farbe von oben zeigt, tragen die beiden Eckfelder der obersten Reihe vorn zwei Farben, die am gelösten Würfel einander gegenüberliegen, rechts zwei Farben benachbarter Seiten. Über Kreuz verglichen: Das vordere Feld der Ecke vorn links hat dieselbe Farbe wie das rechte Feld der Ecke hinten rechts.\n\n' +
        'Drehe die obere Ebene, bis rechts und vorn kein Eckfeld der obersten Reihe die Farbe von oben trägt; die fertigen Ecken liegen dann vorn rechts und hinten links.',
      erklaerung:
        'Die Folge führt drei Ecken im Ring, und die Ecke hinten links steht danach wie vorher.\n\n' +
        'In zwei Blicken folgt hier auf das Drehen noch das Setzen; in einem Blick ist es eine Folge. Nach der Folge stehen beide Blöcke wie vorher. Die Alternative daneben stammt aus dem vollen Umfang von CFOP, ist drei Züge länger und wirkt aus derselben Haltung.',
    },
    rouxCornersTwoUpDiagonalOppositeFrontFar: {
      name: 'Zwei Ecken über Eck, vorn Gegenfarben, über Kreuz Gegenfarben',
      bild:
        'Sieh allein auf die vier oberen Ecken, und nimm als Farbe von oben die Gegenfarbe der Unterseite deiner Blöcke. Zwei Ecken zeigen sie bereits nach oben, und sie liegen einander diagonal gegenüber. In der Haltung, in der rechts und vorn kein Eckfeld der obersten Reihe die Farbe von oben zeigt, tragen die beiden Eckfelder der obersten Reihe vorn zwei Farben, die am gelösten Würfel einander gegenüberliegen, rechts zwei Farben benachbarter Seiten. Über Kreuz verglichen: Das vordere Feld der Ecke vorn links und das rechte Feld der Ecke hinten rechts tragen ebenfalls zwei gegenüberliegende Farben.\n\n' +
        'Drehe die obere Ebene, bis rechts und vorn kein Eckfeld der obersten Reihe die Farbe von oben trägt; die fertigen Ecken liegen dann vorn rechts und hinten links.',
      erklaerung:
        "Die Folge ist ein Rahmen aus B' und B um eine Folge allein vorn, rechts und oben. Sie führt drei Ecken im Ring, und die Ecke vorn rechts steht danach wie vorher.\n\n" +
        "In zwei Blicken folgt hier auf das Drehen noch das Setzen; in einem Blick ist es eine Folge. Die kürzeste Folge, die die Suche über die Seiten oben, rechts, vorn, links und hinten für diesen Fall findet, hat neun Züge, verlangt aber eine andere Haltung; hier steht eine mit zehn, damit die ganze Gruppe aus derselben Haltung gelesen wird. Nach der Folge stehen beide Blöcke wie vorher. Die Alternative daneben ist ebenfalls ein Rahmen aus B' und B, aus derselben Haltung.",
    },
    // Die Gruppe `0111`, seit 4T-0324: eine Ecke vorn links, unterschieden an
    // einem Bezugsfeld der fertigen Ecke gegen zwei Felder der hinteren Ecken.
    rouxCornersOneUpFrontLeftSameNeighbour: {
      name: 'Eine Ecke vorn links, an den hinteren Ecken gleiche Farbe und Nachbarfarbe',
      bild:
        'Sieh allein auf die vier oberen Ecken; die Kanten dazwischen zählen hier nicht, gleich wie sie liegen. Die Farbe von oben ist die Gegenfarbe der Unterseite deiner Blöcke. Nur eine Ecke zeigt sie nach oben. Genau eine Seitenfläche trägt an den Eckfeldern ihrer obersten Reihe gar keine Farbe von oben, die drei anderen je eine. Mit dieser Seitenfläche vorn liegt die fertige Ecke vorn links. Nimm die Farbe, die die fertige Ecke auf der linken Seitenfläche zeigt, als Bezugsfarbe. Das hintere Feld der Ecke hinten links trägt die Bezugsfarbe selbst, das rechte Feld der Ecke hinten rechts eine Farbe, die der Bezugsfarbe am gelösten Würfel benachbart ist.\n\n' +
        'Drehe die obere Ebene, bis diese Seitenfläche vorn liegt; die fertige Ecke liegt dann vorn links.',
      erklaerung:
        'Es ist die Folge, mit der die zwei Blicke dieses Bild drehen, mit derselben Haltung. Liegt dieser Fall vor, stellt sie die Ecken nicht nur nach oben, sondern zugleich in die richtige Reihenfolge, bis auf einen Zug der oberen Ebene; das Setzen danach entfällt. Wer die zwei Blicke kann, lernt hier nichts neu, sondern nur, diesen Fall zu erkennen.\n\n' +
        'Nach der Folge stehen beide Blöcke wie vorher. Die Alternative daneben steht bei den zwei Blicken ebenfalls bei diesem Bild und löst diesen Fall aus derselben Haltung.',
    },
    rouxCornersOneUpFrontLeftSameOpposite: {
      name: 'Eine Ecke vorn links, an den hinteren Ecken gleiche Farbe und Gegenfarbe',
      bild:
        'Sieh allein auf die vier oberen Ecken, und nimm als Farbe von oben die Gegenfarbe der Unterseite deiner Blöcke. Nur eine Ecke zeigt sie nach oben. Genau eine Seitenfläche trägt an den Eckfeldern ihrer obersten Reihe gar keine Farbe von oben, die drei anderen je eine. Mit dieser Seitenfläche vorn liegt die fertige Ecke vorn links. Nimm die Farbe, die die fertige Ecke auf der linken Seitenfläche zeigt, als Bezugsfarbe. Das hintere Feld der Ecke hinten links trägt die Bezugsfarbe selbst, das rechte Feld der Ecke hinten rechts die Gegenfarbe der Bezugsfarbe.\n\n' +
        'Drehe die obere Ebene, bis diese Seitenfläche vorn liegt; die fertige Ecke liegt dann vorn links.',
      erklaerung:
        'Die Folge dreht die Ecke vorn rechts an Ort und Stelle nach oben und führt die drei übrigen im Ring.\n\n' +
        'In zwei Blicken folgt hier auf das Drehen noch das Setzen; in einem Blick ist es eine Folge. Nach der Folge stehen beide Blöcke wie vorher. Die Alternative daneben stammt aus dem vollen Umfang von CFOP, ist zwei Züge länger und wirkt aus derselben Haltung.',
    },
    rouxCornersOneUpFrontLeftNeighbourSame: {
      name: 'Eine Ecke vorn links, an den hinteren Ecken Nachbarfarbe und gleiche Farbe',
      bild:
        'Sieh allein auf die vier oberen Ecken, und nimm als Farbe von oben die Gegenfarbe der Unterseite deiner Blöcke. Nur eine Ecke zeigt sie nach oben. Genau eine Seitenfläche trägt an den Eckfeldern ihrer obersten Reihe gar keine Farbe von oben, die drei anderen je eine. Mit dieser Seitenfläche vorn liegt die fertige Ecke vorn links. Nimm die Farbe, die die fertige Ecke auf der linken Seitenfläche zeigt, als Bezugsfarbe. Das hintere Feld der Ecke hinten links trägt eine Farbe, die der Bezugsfarbe am gelösten Würfel benachbart ist, das rechte Feld der Ecke hinten rechts die Bezugsfarbe selbst.\n\n' +
        'Drehe die obere Ebene, bis diese Seitenfläche vorn liegt; die fertige Ecke liegt dann vorn links.',
      erklaerung:
        'Die Folge dreht die Ecke hinten rechts an Ort und Stelle nach oben und führt die drei übrigen im Ring.\n\n' +
        'In zwei Blicken folgt hier auf das Drehen noch das Setzen; in einem Blick ist es eine Folge. Nach der Folge stehen beide Blöcke wie vorher. Die Alternative daneben stammt aus dem vollen Umfang von CFOP, ist drei Züge länger und wirkt aus derselben Haltung.',
    },
    rouxCornersOneUpFrontLeftOppositeSame: {
      name: 'Eine Ecke vorn links, an den hinteren Ecken Gegenfarbe und gleiche Farbe',
      bild:
        'Sieh allein auf die vier oberen Ecken, und nimm als Farbe von oben die Gegenfarbe der Unterseite deiner Blöcke. Nur eine Ecke zeigt sie nach oben. Genau eine Seitenfläche trägt an den Eckfeldern ihrer obersten Reihe gar keine Farbe von oben, die drei anderen je eine. Mit dieser Seitenfläche vorn liegt die fertige Ecke vorn links. Nimm die Farbe, die die fertige Ecke auf der linken Seitenfläche zeigt, als Bezugsfarbe. Das hintere Feld der Ecke hinten links trägt die Gegenfarbe der Bezugsfarbe, das rechte Feld der Ecke hinten rechts die Bezugsfarbe selbst.\n\n' +
        'Drehe die obere Ebene, bis diese Seitenfläche vorn liegt; die fertige Ecke liegt dann vorn links.',
      erklaerung:
        'Die Folge führt die drei übrigen Ecken im Ring und dreht sie dabei nach oben; die fertige Ecke vorn links steht danach wie vorher.\n\n' +
        'In zwei Blicken folgt hier auf das Drehen noch das Setzen; in einem Blick ist es eine Folge. Nach der Folge stehen beide Blöcke wie vorher. Die Alternative daneben stammt aus dem vollen Umfang von CFOP, ist einen Zug länger und wirkt aus derselben Haltung.',
    },
    rouxCornersOneUpFrontLeftNeighbourOpposite: {
      name: 'Eine Ecke vorn links, an den hinteren Ecken Nachbarfarbe und Gegenfarbe',
      bild:
        'Sieh allein auf die vier oberen Ecken, und nimm als Farbe von oben die Gegenfarbe der Unterseite deiner Blöcke. Nur eine Ecke zeigt sie nach oben. Genau eine Seitenfläche trägt an den Eckfeldern ihrer obersten Reihe gar keine Farbe von oben, die drei anderen je eine. Mit dieser Seitenfläche vorn liegt die fertige Ecke vorn links. Nimm die Farbe, die die fertige Ecke auf der linken Seitenfläche zeigt, als Bezugsfarbe. Das hintere Feld der Ecke hinten links trägt eine Farbe, die der Bezugsfarbe am gelösten Würfel benachbart ist, das rechte Feld der Ecke hinten rechts die Gegenfarbe der Bezugsfarbe.\n\n' +
        'Drehe die obere Ebene, bis diese Seitenfläche vorn liegt; die fertige Ecke liegt dann vorn links.',
      erklaerung:
        'Sieben Züge. Alle vier Ecken wechseln dabei ihren Platz, und die drei, die zur Seite zeigen, drehen sich nach oben.\n\n' +
        'In zwei Blicken folgt hier auf das Drehen noch das Setzen; in einem Blick ist es eine Folge. Nach der Folge stehen beide Blöcke wie vorher. Die Alternative daneben stammt aus dem vollen Umfang von CFOP, ist drei Züge länger und wirkt aus derselben Haltung.',
    },
    rouxCornersOneUpFrontLeftOppositeNeighbour: {
      name: 'Eine Ecke vorn links, an den hinteren Ecken Gegenfarbe und Nachbarfarbe',
      bild:
        'Sieh allein auf die vier oberen Ecken, und nimm als Farbe von oben die Gegenfarbe der Unterseite deiner Blöcke. Nur eine Ecke zeigt sie nach oben. Genau eine Seitenfläche trägt an den Eckfeldern ihrer obersten Reihe gar keine Farbe von oben, die drei anderen je eine. Mit dieser Seitenfläche vorn liegt die fertige Ecke vorn links. Nimm die Farbe, die die fertige Ecke auf der linken Seitenfläche zeigt, als Bezugsfarbe. Das hintere Feld der Ecke hinten links trägt die Gegenfarbe der Bezugsfarbe, das rechte Feld der Ecke hinten rechts eine Farbe, die der Bezugsfarbe am gelösten Würfel benachbart ist.\n\n' +
        'Drehe die obere Ebene, bis diese Seitenfläche vorn liegt; die fertige Ecke liegt dann vorn links.',
      erklaerung:
        'Im vollen Umfang von CFOP steht die Folge als Alternative bei «Winkel hinten rechts, eine Ecke vorn links»; wer dort die Hauptfolge gelernt hat, lernt hier eine neue. Alle vier Ecken wechseln dabei ihren Platz, und die drei, die zur Seite zeigen, drehen sich nach oben.\n\n' +
        'In zwei Blicken folgt hier auf das Drehen noch das Setzen; in einem Blick ist es eine Folge. Nach der Folge stehen beide Blöcke wie vorher. Die Alternative daneben ist gleich lang und wirkt aus derselben Haltung.',
    },
    // Die Gruppe `0222`, seit 4T-0325: das Spiegelbild der Gruppe davor.
    rouxCornersOneUpFrontRightSameNeighbour: {
      name: 'Eine Ecke vorn rechts, an den hinteren Ecken gleiche Farbe und Nachbarfarbe',
      bild:
        'Sieh allein auf die vier oberen Ecken; die Kanten dazwischen zählen hier nicht, gleich wie sie liegen. Die Farbe von oben ist die Gegenfarbe der Unterseite deiner Blöcke. Nur eine Ecke zeigt sie nach oben. Genau eine Seitenfläche trägt an den Eckfeldern ihrer obersten Reihe gar keine Farbe von oben, die drei anderen je eine. Mit dieser Seitenfläche vorn liegt die fertige Ecke vorn rechts. Nimm die Farbe, die die fertige Ecke auf der rechten Seitenfläche zeigt, als Bezugsfarbe. Das hintere Feld der Ecke hinten rechts trägt die Bezugsfarbe selbst, das linke Feld der Ecke hinten links eine Farbe, die der Bezugsfarbe am gelösten Würfel benachbart ist.\n\n' +
        'Drehe die obere Ebene, bis diese Seitenfläche vorn liegt; die fertige Ecke liegt dann vorn rechts.',
      erklaerung:
        'Es ist die Folge, mit der die zwei Blicke dieses Bild drehen, mit derselben Haltung. Liegt dieser Fall vor, stellt sie die Ecken nicht nur nach oben, sondern zugleich in die richtige Reihenfolge, bis auf einen Zug der oberen Ebene; das Setzen danach entfällt. Wer die zwei Blicke kann, lernt hier nichts neu, sondern nur, diesen Fall zu erkennen.\n\n' +
        'Nach der Folge stehen beide Blöcke wie vorher. Die Alternative daneben steht bei den zwei Blicken ebenfalls bei diesem Bild und löst diesen Fall aus derselben Haltung.',
    },
    rouxCornersOneUpFrontRightNeighbourSame: {
      name: 'Eine Ecke vorn rechts, an den hinteren Ecken Nachbarfarbe und gleiche Farbe',
      bild:
        'Sieh allein auf die vier oberen Ecken, und nimm als Farbe von oben die Gegenfarbe der Unterseite deiner Blöcke. Nur eine Ecke zeigt sie nach oben. Genau eine Seitenfläche trägt an den Eckfeldern ihrer obersten Reihe gar keine Farbe von oben, die drei anderen je eine. Mit dieser Seitenfläche vorn liegt die fertige Ecke vorn rechts. Nimm die Farbe, die die fertige Ecke auf der rechten Seitenfläche zeigt, als Bezugsfarbe. Das hintere Feld der Ecke hinten rechts trägt eine Farbe, die der Bezugsfarbe am gelösten Würfel benachbart ist, das linke Feld der Ecke hinten links die Bezugsfarbe selbst.\n\n' +
        'Drehe die obere Ebene, bis diese Seitenfläche vorn liegt; die fertige Ecke liegt dann vorn rechts.',
      erklaerung:
        'Die Folge dreht die Ecke hinten links an Ort und Stelle nach oben und führt die drei übrigen im Ring.\n\n' +
        'In zwei Blicken folgt hier auf das Drehen noch das Setzen; in einem Blick ist es eine Folge. Nach der Folge stehen beide Blöcke wie vorher. Die Alternative daneben stammt aus dem vollen Umfang von CFOP, ist drei Züge länger und wirkt aus derselben Haltung.',
    },
    rouxCornersOneUpFrontRightSameOpposite: {
      name: 'Eine Ecke vorn rechts, an den hinteren Ecken gleiche Farbe und Gegenfarbe',
      bild:
        'Sieh allein auf die vier oberen Ecken, und nimm als Farbe von oben die Gegenfarbe der Unterseite deiner Blöcke. Nur eine Ecke zeigt sie nach oben. Genau eine Seitenfläche trägt an den Eckfeldern ihrer obersten Reihe gar keine Farbe von oben, die drei anderen je eine. Mit dieser Seitenfläche vorn liegt die fertige Ecke vorn rechts. Nimm die Farbe, die die fertige Ecke auf der rechten Seitenfläche zeigt, als Bezugsfarbe. Das hintere Feld der Ecke hinten rechts trägt die Bezugsfarbe selbst, das linke Feld der Ecke hinten links die Gegenfarbe der Bezugsfarbe.\n\n' +
        'Drehe die obere Ebene, bis diese Seitenfläche vorn liegt; die fertige Ecke liegt dann vorn rechts.',
      erklaerung:
        'Die Folge dreht die Ecke vorn links an Ort und Stelle nach oben und führt die drei übrigen im Ring.\n\n' +
        'In zwei Blicken folgt hier auf das Drehen noch das Setzen; in einem Blick ist es eine Folge. Nach der Folge stehen beide Blöcke wie vorher. Die Alternative daneben stammt aus dem vollen Umfang von CFOP, ist zwei Züge länger und wirkt aus derselben Haltung.',
    },
    rouxCornersOneUpFrontRightNeighbourOpposite: {
      name: 'Eine Ecke vorn rechts, an den hinteren Ecken Nachbarfarbe und Gegenfarbe',
      bild:
        'Sieh allein auf die vier oberen Ecken, und nimm als Farbe von oben die Gegenfarbe der Unterseite deiner Blöcke. Nur eine Ecke zeigt sie nach oben. Genau eine Seitenfläche trägt an den Eckfeldern ihrer obersten Reihe gar keine Farbe von oben, die drei anderen je eine. Mit dieser Seitenfläche vorn liegt die fertige Ecke vorn rechts. Nimm die Farbe, die die fertige Ecke auf der rechten Seitenfläche zeigt, als Bezugsfarbe. Das hintere Feld der Ecke hinten rechts trägt eine Farbe, die der Bezugsfarbe am gelösten Würfel benachbart ist, das linke Feld der Ecke hinten links die Gegenfarbe der Bezugsfarbe.\n\n' +
        'Drehe die obere Ebene, bis diese Seitenfläche vorn liegt; die fertige Ecke liegt dann vorn rechts.',
      erklaerung:
        'Sieben Züge. Alle vier Ecken wechseln dabei ihren Platz, und die drei, die zur Seite zeigen, drehen sich nach oben.\n\n' +
        'In zwei Blicken folgt hier auf das Drehen noch das Setzen; in einem Blick ist es eine Folge. Nach der Folge stehen beide Blöcke wie vorher. Die Alternative daneben stammt aus dem vollen Umfang von CFOP, ist drei Züge länger und wirkt aus derselben Haltung.',
    },
    rouxCornersOneUpFrontRightOppositeSame: {
      name: 'Eine Ecke vorn rechts, an den hinteren Ecken Gegenfarbe und gleiche Farbe',
      bild:
        'Sieh allein auf die vier oberen Ecken, und nimm als Farbe von oben die Gegenfarbe der Unterseite deiner Blöcke. Nur eine Ecke zeigt sie nach oben. Genau eine Seitenfläche trägt an den Eckfeldern ihrer obersten Reihe gar keine Farbe von oben, die drei anderen je eine. Mit dieser Seitenfläche vorn liegt die fertige Ecke vorn rechts. Nimm die Farbe, die die fertige Ecke auf der rechten Seitenfläche zeigt, als Bezugsfarbe. Das hintere Feld der Ecke hinten rechts trägt die Gegenfarbe der Bezugsfarbe, das linke Feld der Ecke hinten links die Bezugsfarbe selbst.\n\n' +
        'Drehe die obere Ebene, bis diese Seitenfläche vorn liegt; die fertige Ecke liegt dann vorn rechts.',
      erklaerung:
        'Die Folge führt die drei übrigen Ecken im Ring und dreht sie dabei nach oben; die fertige Ecke vorn rechts steht danach wie vorher.\n\n' +
        'In zwei Blicken folgt hier auf das Drehen noch das Setzen; in einem Blick ist es eine Folge. Nach der Folge stehen beide Blöcke wie vorher. Die Alternative daneben stammt aus dem vollen Umfang von CFOP, ist einen Zug länger und wirkt aus derselben Haltung.',
    },
    rouxCornersOneUpFrontRightOppositeNeighbour: {
      name: 'Eine Ecke vorn rechts, an den hinteren Ecken Gegenfarbe und Nachbarfarbe',
      bild:
        'Sieh allein auf die vier oberen Ecken, und nimm als Farbe von oben die Gegenfarbe der Unterseite deiner Blöcke. Nur eine Ecke zeigt sie nach oben. Genau eine Seitenfläche trägt an den Eckfeldern ihrer obersten Reihe gar keine Farbe von oben, die drei anderen je eine. Mit dieser Seitenfläche vorn liegt die fertige Ecke vorn rechts. Nimm die Farbe, die die fertige Ecke auf der rechten Seitenfläche zeigt, als Bezugsfarbe. Das hintere Feld der Ecke hinten rechts trägt die Gegenfarbe der Bezugsfarbe, das linke Feld der Ecke hinten links eine Farbe, die der Bezugsfarbe am gelösten Würfel benachbart ist.\n\n' +
        'Drehe die obere Ebene, bis diese Seitenfläche vorn liegt; die fertige Ecke liegt dann vorn rechts.',
      erklaerung:
        'Im vollen Umfang von CFOP steht die Folge als Alternative bei «Winkel hinten links, eine Ecke vorn rechts»; wer dort die Hauptfolge gelernt hat, lernt hier eine neue. Alle vier Ecken wechseln dabei ihren Platz, und die drei, die zur Seite zeigen, drehen sich nach oben.\n\n' +
        'In zwei Blicken folgt hier auf das Drehen noch das Setzen; in einem Blick ist es eine Folge. Nach der Folge stehen beide Blöcke wie vorher. Die Alternative daneben ist gleich lang und wirkt aus derselben Haltung.',
    },
    // Die Gruppe `1122`, seit 4T-0326: keine Ecke oben, das Paar hinten.
    rouxCornersNoneUpBackPairOppositeNeighbour: {
      name: 'Keine Ecke oben, Paar hinten, vorn Gegenfarben, über Kreuz Nachbarfarben',
      bild:
        'Sieh allein auf die vier oberen Ecken; die Kanten dazwischen zählen hier nicht, gleich wie sie liegen. Die Farbe von oben ist die Gegenfarbe der Unterseite deiner Blöcke. Keine Ecke zeigt sie nach oben. An den Eckfeldern der obersten Reihe trägt genau eine Seitenfläche sie gar nicht, eine zweimal, die beiden anderen je einmal. Mit der Seitenfläche ohne die Farbe von oben vorn tragen die beiden Eckfelder der obersten Reihe vorn zwei Farben, die am gelösten Würfel einander gegenüberliegen. Über Kreuz verglichen: Das vordere Feld der Ecke vorn rechts und das linke Feld der Ecke hinten links tragen zwei Farben benachbarter Seiten.\n\n' +
        'Drehe die obere Ebene, bis die Seitenfläche ohne die Farbe von oben vorn liegt; die Seitenfläche, die sie zweimal trägt, liegt dann hinten.',
      erklaerung:
        'Es ist die Folge, mit der die zwei Blicke dieses Bild drehen, mit derselben Haltung. Liegt dieser Fall vor, stellt sie die Ecken nicht nur nach oben, sondern zugleich in die richtige Reihenfolge, bis auf einen Zug der oberen Ebene; das Setzen danach entfällt. Wer die zwei Blicke kann, lernt hier nichts neu, sondern nur, diesen Fall zu erkennen.\n\n' +
        'Nach der Folge stehen beide Blöcke wie vorher. Die Alternative daneben steht bei den zwei Blicken ebenfalls bei diesem Bild und löst diesen Fall aus derselben Haltung.',
    },
    rouxCornersNoneUpBackPairOppositeSame: {
      name: 'Keine Ecke oben, Paar hinten, vorn Gegenfarben, über Kreuz gleiche Farben',
      bild:
        'Sieh allein auf die vier oberen Ecken, und nimm als Farbe von oben die Gegenfarbe der Unterseite deiner Blöcke. Keine Ecke zeigt sie nach oben. An den Eckfeldern der obersten Reihe trägt genau eine Seitenfläche sie gar nicht, eine zweimal, die beiden anderen je einmal. Mit der Seitenfläche ohne die Farbe von oben vorn tragen die beiden Eckfelder der obersten Reihe vorn zwei Farben, die am gelösten Würfel einander gegenüberliegen. Über Kreuz verglichen: Das vordere Feld der Ecke vorn rechts hat dieselbe Farbe wie das linke Feld der Ecke hinten links.\n\n' +
        'Drehe die obere Ebene, bis die Seitenfläche ohne die Farbe von oben vorn liegt; die Seitenfläche, die sie zweimal trägt, liegt dann hinten.',
      erklaerung:
        'Die Folge dreht die Ecke hinten rechts an Ort und Stelle und führt die drei übrigen im Ring; dabei drehen sich alle vier nach oben.\n\n' +
        'In zwei Blicken folgt hier auf das Drehen noch das Setzen; in einem Blick ist es eine Folge. Nach der Folge stehen beide Blöcke wie vorher. Die Alternative daneben ist dieselbe Bewegung für die andere Hand, mit derselben Haltung; bei ihr dreht sich die Ecke hinten links an Ort und Stelle.',
    },
    rouxCornersNoneUpBackPairNeighbourOpposite: {
      name: 'Keine Ecke oben, Paar hinten, vorn Nachbarfarben, über Kreuz Gegenfarben',
      bild:
        'Sieh allein auf die vier oberen Ecken, und nimm als Farbe von oben die Gegenfarbe der Unterseite deiner Blöcke. Keine Ecke zeigt sie nach oben. An den Eckfeldern der obersten Reihe trägt genau eine Seitenfläche sie gar nicht, eine zweimal, die beiden anderen je einmal. Mit der Seitenfläche ohne die Farbe von oben vorn tragen die beiden Eckfelder der obersten Reihe vorn zwei Farben benachbarter Seiten. Über Kreuz verglichen: Das vordere Feld der Ecke vorn rechts und das linke Feld der Ecke hinten links tragen zwei Farben, die am gelösten Würfel einander gegenüberliegen.\n\n' +
        'Drehe die obere Ebene, bis die Seitenfläche ohne die Farbe von oben vorn liegt; die Seitenfläche, die sie zweimal trägt, liegt dann hinten.',
      erklaerung:
        'Die Folge dreht die Ecke vorn links an Ort und Stelle und führt die drei übrigen im Ring; dabei drehen sich alle vier nach oben.\n\n' +
        'In zwei Blicken folgt hier auf das Drehen noch das Setzen; in einem Blick ist es eine Folge. Nach der Folge stehen beide Blöcke wie vorher. Die Alternative daneben ist gleich lang und wirkt aus derselben Haltung.',
    },
    rouxCornersNoneUpBackPairNeighbourSame: {
      name: 'Keine Ecke oben, Paar hinten, vorn Nachbarfarben, über Kreuz gleiche Farben',
      bild:
        'Sieh allein auf die vier oberen Ecken, und nimm als Farbe von oben die Gegenfarbe der Unterseite deiner Blöcke. Keine Ecke zeigt sie nach oben. An den Eckfeldern der obersten Reihe trägt genau eine Seitenfläche sie gar nicht, eine zweimal, die beiden anderen je einmal. Mit der Seitenfläche ohne die Farbe von oben vorn tragen die beiden Eckfelder der obersten Reihe vorn zwei Farben benachbarter Seiten. Über Kreuz verglichen: Das vordere Feld der Ecke vorn rechts hat dieselbe Farbe wie das linke Feld der Ecke hinten links.\n\n' +
        'Drehe die obere Ebene, bis die Seitenfläche ohne die Farbe von oben vorn liegt; die Seitenfläche, die sie zweimal trägt, liegt dann hinten.',
      erklaerung:
        'Die Folge dreht die Ecke vorn rechts an Ort und Stelle und führt die drei übrigen im Ring; dabei drehen sich alle vier nach oben. Sie greift allein vorn, oben und rechts.\n\n' +
        'In zwei Blicken folgt hier auf das Drehen noch das Setzen; in einem Blick ist es eine Folge. Nach der Folge stehen beide Blöcke wie vorher. Die Alternative daneben greift ebenso allein rechts, vorn und oben, ist gleich lang und wirkt aus derselben Haltung.',
    },
    rouxCornersNoneUpBackPairSameOpposite: {
      name: 'Keine Ecke oben, Paar hinten, vorn gleiche Farben, über Kreuz Gegenfarben',
      bild:
        'Sieh allein auf die vier oberen Ecken, und nimm als Farbe von oben die Gegenfarbe der Unterseite deiner Blöcke. Keine Ecke zeigt sie nach oben. An den Eckfeldern der obersten Reihe trägt genau eine Seitenfläche sie gar nicht, eine zweimal, die beiden anderen je einmal. Mit der Seitenfläche ohne die Farbe von oben vorn tragen die beiden Eckfelder der obersten Reihe vorn dieselbe Farbe. Über Kreuz verglichen: Das vordere Feld der Ecke vorn rechts und das linke Feld der Ecke hinten links tragen zwei Farben, die am gelösten Würfel einander gegenüberliegen.\n\n' +
        'Drehe die obere Ebene, bis die Seitenfläche ohne die Farbe von oben vorn liegt; die Seitenfläche, die sie zweimal trägt, liegt dann hinten.',
      erklaerung:
        'Die Folge dreht die Ecke vorn links an Ort und Stelle und führt die drei übrigen im Ring; dabei drehen sich alle vier nach oben. Sie stammt aus dem vollen Umfang von CFOP; wer ihn kennt, lernt hier keine neue.\n\n' +
        'In zwei Blicken folgt hier auf das Drehen noch das Setzen; in einem Blick ist es eine Folge. Nach der Folge stehen beide Blöcke wie vorher. Die Alternative daneben ist dieselbe Bewegung für die linke Hand, ebenfalls aus dem vollen Umfang von CFOP, mit derselben Haltung; bei ihr dreht sich die Ecke vorn rechts an Ort und Stelle.',
    },
    rouxCornersNoneUpBackPairSameNeighbour: {
      name: 'Keine Ecke oben, Paar hinten, vorn gleiche Farben, über Kreuz Nachbarfarben',
      bild:
        'Sieh allein auf die vier oberen Ecken, und nimm als Farbe von oben die Gegenfarbe der Unterseite deiner Blöcke. Keine Ecke zeigt sie nach oben. An den Eckfeldern der obersten Reihe trägt genau eine Seitenfläche sie gar nicht, eine zweimal, die beiden anderen je einmal. Mit der Seitenfläche ohne die Farbe von oben vorn tragen die beiden Eckfelder der obersten Reihe vorn dieselbe Farbe. Über Kreuz verglichen: Das vordere Feld der Ecke vorn rechts und das linke Feld der Ecke hinten links tragen zwei Farben benachbarter Seiten.\n\n' +
        'Drehe die obere Ebene, bis die Seitenfläche ohne die Farbe von oben vorn liegt; die Seitenfläche, die sie zweimal trägt, liegt dann hinten.',
      erklaerung:
        'Die Folge tauscht die beiden rechten Ecken miteinander und die beiden linken miteinander; dabei drehen sich alle vier nach oben. Sie stammt aus dem vollen Umfang von CFOP; wer ihn kennt, lernt hier keine neue.\n\n' +
        'In zwei Blicken folgt hier auf das Drehen noch das Setzen; in einem Blick ist es eine Folge. Nach der Folge stehen beide Blöcke wie vorher. Die Alternative daneben ist dieselbe Bewegung für die linke Hand, ebenfalls aus dem vollen Umfang von CFOP, mit derselben Haltung.',
    },
    // Die Gruppe `1212`, seit 4T-0327: keine Ecke oben, zwei Paare seitlich.
    // Zwei Bilder nennen, welche der beiden Haltungen gemeint ist.
    rouxCornersNoneUpSidePairsOppositeBoth: {
      name: 'Keine Ecke oben, zwei Paare seitlich, vorn und hinten Gegenfarben',
      bild:
        'Sieh allein auf die vier oberen Ecken; die Kanten dazwischen zählen hier nicht, gleich wie sie liegen. Die Farbe von oben ist die Gegenfarbe der Unterseite deiner Blöcke. Keine Ecke zeigt sie nach oben. Zwei einander gegenüberliegende Seitenflächen tragen sie an beiden Eckfeldern ihrer obersten Reihe, die beiden anderen an keinem. Mit den beiden Seitenflächen ohne die Farbe von oben vorn und hinten tragen die beiden Eckfelder der obersten Reihe vorn zwei Farben, die am gelösten Würfel einander gegenüberliegen, und hinten ebenso.\n\n' +
        'Drehe die obere Ebene, bis die beiden Seitenflächen ohne die Farbe von oben vorn und hinten liegen. Welche Seite vorn liegt, spielt hier keine Rolle; die Folge wirkt aus beiden Haltungen.',
      erklaerung:
        'Neun Züge, allein Vierteldrehungen vorn und halbe Drehungen oben. Die Folge führt alle vier Ecken im Ring und dreht sie dabei nach oben.\n\n' +
        'Die Alternative daneben ist die Folge, mit der die zwei Blicke dieses Bild drehen; liegt dieser Fall vor, ordnet sie die Ecken zugleich, bis auf einen Zug der oberen Ebene, und das Setzen danach entfällt. Sie ist zwei Züge länger. Nach jeder der beiden Folgen stehen die Blöcke wie vorher, und jede wirkt aus beiden Haltungen.',
    },
    rouxCornersNoneUpSidePairsPairBack: {
      name: 'Keine Ecke oben, zwei Paare seitlich, gleiche Farben hinten',
      bild:
        'Sieh allein auf die vier oberen Ecken, und nimm als Farbe von oben die Gegenfarbe der Unterseite deiner Blöcke. Keine Ecke zeigt sie nach oben. Zwei einander gegenüberliegende Seitenflächen tragen sie an beiden Eckfeldern ihrer obersten Reihe, die beiden anderen an keinem. An einer der beiden Seitenflächen ohne die Farbe von oben tragen die beiden Eckfelder der obersten Reihe dieselbe Farbe, an der anderen zwei Farben, die am gelösten Würfel einander gegenüberliegen.\n\n' +
        'Drehe die obere Ebene, bis die beiden Seitenflächen ohne die Farbe von oben vorn und hinten liegen. Die mit derselben Farbe gehört nach hinten; liegt sie vorn, drehe die obere Ebene halb.',
      erklaerung:
        'Die Folge dreht die Ecke hinten links an Ort und Stelle und führt die drei übrigen im Ring; dabei drehen sich alle vier nach oben. Sie stammt aus dem vollen Umfang von CFOP; wer ihn kennt, lernt hier keine neue.\n\n' +
        'In zwei Blicken folgt hier auf das Drehen noch das Setzen; in einem Blick ist es eine Folge. Nach der Folge stehen beide Blöcke wie vorher. Die Alternative daneben stammt ebenfalls aus dem vollen Umfang von CFOP, ist gleich lang und wirkt aus derselben Haltung.',
    },
    rouxCornersNoneUpSidePairsNeighbourBoth: {
      name: 'Keine Ecke oben, zwei Paare seitlich, vorn und hinten Nachbarfarben',
      bild:
        'Sieh allein auf die vier oberen Ecken, und nimm als Farbe von oben die Gegenfarbe der Unterseite deiner Blöcke. Keine Ecke zeigt sie nach oben. Zwei einander gegenüberliegende Seitenflächen tragen sie an beiden Eckfeldern ihrer obersten Reihe, die beiden anderen an keinem. Mit den beiden Seitenflächen ohne die Farbe von oben vorn und hinten tragen die beiden Eckfelder der obersten Reihe vorn zwei Farben benachbarter Seiten, und hinten ebenso.\n\n' +
        'Drehe die obere Ebene, bis die beiden Seitenflächen ohne die Farbe von oben vorn und hinten liegen. Von den beiden Haltungen gilt die, in der das vordere Feld der Ecke vorn rechts dieselbe Farbe trägt wie das hintere Feld der Ecke hinten rechts; ist es nicht so, drehe die obere Ebene halb.',
      erklaerung:
        'Die Folge dreht die Ecke hinten links an Ort und Stelle und führt die drei übrigen im Ring; dabei drehen sich alle vier nach oben.\n\n' +
        'In zwei Blicken folgt hier auf das Drehen noch das Setzen; in einem Blick ist es eine Folge. Nach der Folge stehen beide Blöcke wie vorher. Die Alternative daneben stammt aus dem vollen Umfang von CFOP, ist einen Zug länger und wirkt aus derselben Haltung.',
    },
    rouxCornersNoneUpSidePairsPairsBoth: {
      name: 'Keine Ecke oben, zwei Paare seitlich, vorn und hinten gleiche Farben',
      bild:
        'Sieh allein auf die vier oberen Ecken, und nimm als Farbe von oben die Gegenfarbe der Unterseite deiner Blöcke. Keine Ecke zeigt sie nach oben. Zwei einander gegenüberliegende Seitenflächen tragen sie an beiden Eckfeldern ihrer obersten Reihe, die beiden anderen an keinem. Mit den beiden Seitenflächen ohne die Farbe von oben vorn und hinten tragen die beiden Eckfelder der obersten Reihe vorn dieselbe Farbe, und hinten ebenso.\n\n' +
        'Drehe die obere Ebene, bis die beiden Seitenflächen ohne die Farbe von oben vorn und hinten liegen. Welche Seite vorn liegt, spielt hier keine Rolle; die Folge wirkt aus beiden Haltungen.',
      erklaerung:
        'Die Folge tauscht die beiden vorderen Ecken miteinander und die beiden hinteren miteinander; dabei drehen sich alle vier nach oben.\n\n' +
        'In zwei Blicken folgt hier auf das Drehen noch das Setzen; in einem Blick ist es eine Folge. Nach der Folge stehen beide Blöcke wie vorher. Die Alternative daneben ist dieselbe Bewegung für die linke Hand und wirkt ebenso aus beiden Haltungen.',
    },
    edgesCycleClockwise: {
      name: 'Drei Kanten wandern im Uhrzeigersinn',
      bild:
        'Genau eine der vier Seitenflächen zeigt in ihrer obersten Reihe drei gleiche Farben, also eine durchgehende Linie. Deren Kante passt bereits zu ihren beiden Ecken. Mit dieser Seite vorn zeigt die hintere Kante die Farbe der rechten Seite. Zeigt sie stattdessen die Farbe der linken, liegt der andere Fall vor, in dem drei Kanten wandern. Die Farbe einer Seite wird dabei an ihren beiden Eckfeldern oben gelesen und nicht an der Mitte, denn die obere Ebene steht nicht immer passend zu den Mitten.\n\n' +
        'Drehe die obere Ebene, bis die Seite mit der durchgehenden Linie vorn liegt.',
      erklaerung:
        'Die Folge schiebt drei Kanten im Uhrzeigersinn weiter: die hintere nach rechts, die rechte an der vorderen vorbei nach links, die linke nach hinten. Die vordere passt schon zu ihren beiden Ecken und steht danach wieder an derselben Stelle. Alle vier Ecken oben bewegen sich unterwegs, und danach stehen sie wie vorher.\n\n' +
        'Weil die Folge die Kanten nur zueinander ordnet, kann die obere Ebene danach als Ganzes versetzt sein. Ist sie es, bringt am Ende ein Zug der oberen Ebene sie zurecht. Daneben stehen zwei Alternativen: eine Folge für die linke Hand, die Spiegelung der Folge für die Gegenrichtung, und eine kürzere mit neun Zügen, die dafür vier Seiten greift und zweimal die rechte und die linke Seite zugleich dreht, jedes Mal beide im Raum in dieselbe Richtung.',
    },
    edgesCycleCounterClockwise: {
      name: 'Drei Kanten wandern gegen den Uhrzeigersinn',
      bild:
        'Genau eine der vier Seitenflächen zeigt in ihrer obersten Reihe drei gleiche Farben, also eine durchgehende Linie. Deren Kante passt bereits zu ihren beiden Ecken. Mit dieser Seite vorn zeigt die hintere Kante die Farbe der linken Seite. Zeigt sie stattdessen die Farbe der rechten, liegt der andere Fall vor, in dem drei Kanten wandern. Die Farbe einer Seite wird dabei an ihren beiden Eckfeldern oben gelesen und nicht an der Mitte, denn die obere Ebene steht nicht immer passend zu den Mitten.\n\n' +
        'Drehe die obere Ebene, bis die Seite mit der durchgehenden Linie vorn liegt.',
      erklaerung:
        'Die Folge schiebt drei Kanten gegen den Uhrzeigersinn weiter: die linke an der vorderen vorbei nach rechts, die hintere nach links, die rechte nach hinten. Die vordere passt schon zu ihren beiden Ecken und steht danach wieder an derselben Stelle. Alle vier Ecken oben bewegen sich unterwegs, und danach stehen sie wie vorher.\n\n' +
        'Sie ist die Umkehrung der Folge für die Gegenrichtung, und beide sind gleich lang. Weil die Folge die Kanten nur zueinander ordnet, kann die obere Ebene danach als Ganzes versetzt sein. Ist sie es, bringt am Ende ein Zug der oberen Ebene sie zurecht. Daneben stehen zwei Alternativen: eine Folge für die linke Hand, die Spiegelung der Folge für die Gegenrichtung, und eine kürzere mit neun Zügen, die dafür vier Seiten greift und zweimal die rechte und die linke Seite zugleich dreht, jedes Mal beide im Raum in dieselbe Richtung.',
    },
    edgesSwapNeighbours: {
      name: 'Zwei benachbarte Kantenpaare',
      bild:
        'Keine Seitenfläche zeigt eine durchgehende Linie, keine Kante steht also schon. Jede von ihnen zeigt die Farbe einer ihrer beiden Nachbarseiten.\n\n' +
        'Zwei einander gegenüberliegende Seitenflächen tragen eine Kante, die, von außen auf die Fläche gesehen, nach links gehört. Drehe die obere Ebene, bis eine davon vorn liegt: Die vordere Kante gehört dann nach links. Die Farbe einer Seite wird dabei an ihren beiden Eckfeldern oben gelesen und nicht an der Mitte, denn die obere Ebene steht nicht immer passend zu den Mitten.',
      erklaerung:
        'Die Folge tauscht zwei Paare benachbarter Kanten, die vordere mit der linken und die rechte mit der hinteren. Alle vier Ecken oben bewegen sich unterwegs, und danach stehen sie wie vorher.\n\n' +
        'Weil die Folge die Kanten nur zueinander ordnet, kann die obere Ebene danach als Ganzes versetzt sein. Ist sie es, bringt am Ende ein Zug der oberen Ebene sie zurecht. Zwölf Züge sind es, und kürzer geht es nicht: Bis elf Züge sind alle Folgen durchgerechnet, und keine löst diesen Fall. Die Alternative daneben ist eine eigene Folge für die linke Hand.',
    },
    edgesSwapOpposite: {
      name: 'Zwei gegenüberliegende Kantenpaare',
      bild:
        'Keine Seitenfläche zeigt eine durchgehende Linie, keine Kante steht also schon. Jede von ihnen zeigt die Farbe der gegenüberliegenden Seite. Die Farbe einer Seite wird dabei an ihren beiden Eckfeldern oben gelesen und nicht an der Mitte, denn die obere Ebene steht nicht immer passend zu den Mitten.\n\n' +
        'Hier ist nichts auszurichten. Der Fall sieht aus jeder Haltung gleich aus, und die Folge wirkt aus jeder.',
      erklaerung:
        'Die Folge tauscht die vordere Kante mit der hinteren und die linke mit der rechten. Alle vier Ecken oben bewegen sich unterwegs, und danach stehen sie wie vorher.\n\n' +
        'Weil die Folge die Kanten nur zueinander ordnet, kann die obere Ebene danach als Ganzes versetzt sein. Ist sie es, bringt am Ende ein Zug der oberen Ebene sie zurecht. Für diesen Fall gibt es auch eine Folge mit neun Zügen. Sie dreht die untere Schicht, und die Ecken oben verlieren dabei ihren Platz; deshalb steht sie hier nicht. Die Alternative daneben ist eine eigene Folge für die linke Hand.',
    },
    matchedPairEdgesAlong: {
      name: 'Ein Eckenpaar, die Kanten stehen dazu',
      bild:
        'Genau eine der vier Seitenflächen zeigt in ihrer obersten Reihe an beiden Ecken dieselbe Farbe, das gleichfarbige Eckenpaar. Mit dieser Seite vorn liegt die Kante in der Farbe des Eckenpaars vorn, die in der Gegenfarbe liegt links.\n\n' +
        'Drehe die obere Ebene, bis diese Seite vorn liegt.',
      erklaerung:
        'Gemessen an der oberen linken Ecke ihrer Fläche, von außen auf die Fläche gesehen, an der hinteren Fläche also an der Ecke hinten rechts, steht jede Kante bereits richtig; allein die Ecken sind noch zu setzen. Elf Züge, und die Folge greift nur die rechte, die hintere und die obere Seite.\n\n' +
        'Die Folge versetzt drei der oberen Ecken und drei der oberen Kanten. Danach steht jede Kante, gemessen wie im Absatz davor, so richtig wie vorher. Die Alternative daneben verlangt dieselbe Haltung und greift statt der rechten die linke Seite; sie liegt damit der linken Hand näher.',
    },
    matchedPairCycleCounterClockwiseRight: {
      name: 'Ein Eckenpaar, Ringtausch gegen den Uhrzeigersinn um rechts',
      bild:
        'Genau eine der vier Seitenflächen zeigt in ihrer obersten Reihe an beiden Ecken dieselbe Farbe, das gleichfarbige Eckenpaar. Mit dieser Seite vorn liegt die Kante in der Farbe des Eckenpaars links, die in der Gegenfarbe liegt hinten.\n\n' +
        'Drehe die obere Ebene, bis diese Seite vorn liegt.',
      erklaerung:
        'Gemessen an der oberen linken Ecke ihrer Fläche, von außen auf die Fläche gesehen, an der hinteren Fläche also an der Ecke hinten rechts, steht die rechte Kante bereits richtig. Von den drei anderen gehört jede an die Fläche, an der die obere linke Ecke die Farbe der Kante zeigt: die hintere nach links, die linke nach vorn und die vordere an der rechten vorbei nach hinten. Dreizehn Züge.\n\n' +
        'Die Folge versetzt drei der oberen Ecken und drei der oberen Kanten, darunter die rechte; danach steht links neben ihr, von außen gesehen, dieselbe Ecke wie vorher. Die Alternative daneben verlangt dieselbe Haltung und greift statt der rechten und der hinteren die linke und die vordere Seite. Die Ziele im Absatz davor sind an den Ecken gemessen, und bei jeder Folge wechseln auch Ecken den Platz. Wechselt die Ecke, die an der genannten Fläche oben links die Farbe der Kante zeigt, den Platz, kommt die Kante an einer anderen Fläche als der genannten an. Das gilt auch für die Kante, die schon richtig steht.',
    },
    matchedPairCycleClockwiseRight: {
      name: 'Ein Eckenpaar, Ringtausch im Uhrzeigersinn um rechts',
      bild:
        'Genau eine der vier Seitenflächen zeigt in ihrer obersten Reihe an beiden Ecken dieselbe Farbe, das gleichfarbige Eckenpaar. Mit dieser Seite vorn liegt die Kante in der Farbe des Eckenpaars hinten, die in der Gegenfarbe liegt vorn.\n\n' +
        'Drehe die obere Ebene, bis diese Seite vorn liegt.',
      erklaerung:
        'Gemessen an der oberen linken Ecke ihrer Fläche, von außen auf die Fläche gesehen, an der hinteren Fläche also an der Ecke hinten rechts, steht die rechte Kante bereits richtig. Von den drei anderen gehört jede an die Fläche, an der die obere linke Ecke die Farbe der Kante zeigt: die vordere nach links, die linke nach hinten und die hintere an der rechten vorbei nach vorn. Vierzehn Züge, und damit ist dieser Ringtausch einer der längsten dieses Blicks.\n\n' +
        'Was die Folge sonst noch bewegt, sagt dieser Fall nicht im Einzelnen zu: Zu diesem Zeitpunkt sind Ecken und Kanten oben beide noch zu setzen, und die Folge fasst beide an. Die Alternative daneben verlangt dieselbe Haltung und greift statt der vorderen die hintere Seite. Die Ziele im Absatz davor sind an den Ecken gemessen, und bei jeder Folge wechseln auch Ecken den Platz. Wechselt die Ecke, die an der genannten Fläche oben links die Farbe der Kante zeigt, den Platz, kommt die Kante an einer anderen Fläche als der genannten an. Das gilt auch für die Kante, die schon richtig steht.',
    },
    matchedPairSwapNeighboursRight: {
      name: 'Ein Eckenpaar, vordere und rechte Kante getauscht',
      bild:
        'Wie beim gespiegelten Fall «Ein Eckenpaar, Ringtausch gegen den Uhrzeigersinn um rechts» liegt an genau einer Seitenfläche ein gleichfarbiges Eckenpaar. Mit dieser Seite vorn liegt die Kante in der Farbe des Eckenpaars rechts, die in der Gegenfarbe hinten.\n\n' +
        'Drehe die obere Ebene, bis diese Seite vorn liegt.',
      erklaerung:
        'Gemessen an der oberen linken Ecke ihrer Fläche, von außen auf die Fläche gesehen, an der hinteren Fläche also an der Ecke hinten rechts, steht keine Kante richtig. Jede gehört an die Fläche, an der die obere linke Ecke die Farbe der Kante zeigt: die vordere nach rechts und die rechte nach vorn, die hintere nach links und die linke nach hinten. Dreizehn Züge.\n\n' +
        'Es ist der gespiegelte Fall zum Ringtausch gegen den Uhrzeigersinn um rechts: Wer dessen Folge kennt, spiegelt sie und hat die Bewegung. Die Folge versetzt drei der oberen Ecken und drei der oberen Kanten. Die Ziele im Absatz davor sind an den Ecken gemessen, und bei jeder Folge wechseln auch Ecken den Platz. Wechselt die Ecke, die an der genannten Fläche oben links die Farbe der Kante zeigt, den Platz, kommt die Kante an einer anderen Fläche als der genannten an.',
    },
    matchedPairCycleClockwiseLeft: {
      name: 'Ein Eckenpaar, Ringtausch im Uhrzeigersinn um links',
      bild:
        'Genau eine der vier Seitenflächen zeigt in ihrer obersten Reihe an beiden Ecken dieselbe Farbe, das gleichfarbige Eckenpaar. Mit dieser Seite vorn liegt die Kante in der Farbe des Eckenpaars rechts, die in der Gegenfarbe liegt links.\n\n' +
        'Drehe die obere Ebene, bis diese Seite vorn liegt.',
      erklaerung:
        'Gemessen an der oberen linken Ecke ihrer Fläche, von außen auf die Fläche gesehen, an der hinteren Fläche also an der Ecke hinten rechts, steht die linke Kante bereits richtig. Von den drei anderen gehört jede an die Fläche, an der die obere linke Ecke die Farbe der Kante zeigt: die hintere nach rechts, die rechte nach vorn und die vordere an der linken vorbei nach hinten. Die Ecke hinten links passt schon zu ihren beiden Kanten: Links und hinten zeigen Ecke und Kante in der obersten Reihe dieselbe Farbe. Elf Züge, und die Folge greift nur die rechte, die hintere und die obere Seite.\n\n' +
        'Die Folge tauscht die beiden hinteren Ecken, und am Würfel rücken dabei alle vier Kanten oben je eine Stelle im Uhrzeigersinn weiter, auch die linke. Die Ecke von hinten links steht danach hinten rechts, und ihre beiden Kanten stehen neben ihr: die linke hinten, die hintere rechts. Die vordere kommt links an und nicht hinten, weil auch die Ecke, an der sie gemessen wird, den Platz wechselt: Die Ecke hinten rechts steht danach hinten links, von außen gesehen oben links an der linken Fläche. Die Alternative daneben verlangt dieselbe Haltung und greift statt der rechten die linke Seite.',
    },
    matchedPairCycleClockwiseBack: {
      name: 'Ein Eckenpaar, Ringtausch im Uhrzeigersinn um hinten',
      bild:
        'Genau eine der vier Seitenflächen zeigt in ihrer obersten Reihe an beiden Ecken dieselbe Farbe, das gleichfarbige Eckenpaar. Mit dieser Seite vorn liegt die Kante in der Farbe des Eckenpaars rechts, die in der Gegenfarbe liegt vorn.\n\n' +
        'Drehe die obere Ebene, bis diese Seite vorn liegt.',
      erklaerung:
        'Gemessen an der oberen linken Ecke ihrer Fläche, von außen auf die Fläche gesehen, an der hinteren Fläche also an der Ecke hinten rechts, steht die hintere Kante bereits richtig. Von den drei anderen gehört jede an die Fläche, an der die obere linke Ecke die Farbe der Kante zeigt: die rechte nach vorn, die vordere nach links und die linke an der hinteren vorbei nach rechts. Vierzehn Züge.\n\n' +
        'Die Folge versetzt drei der oberen Ecken und die drei anderen Kanten. Die Alternative daneben verlangt dieselbe Haltung und greift statt der vorderen die hintere Seite; sie versetzt auch die hintere Kante, zusammen mit ihrer linken Ecke, und die rechte steht danach an derselben Stelle wie vorher. Die Ziele im Absatz davor sind an den Ecken gemessen, und bei jeder Folge wechseln auch Ecken den Platz. Wechselt die Ecke, die an der genannten Fläche oben links die Farbe der Kante zeigt, den Platz, kommt die Kante an einer anderen Fläche als der genannten an. Das gilt auch für die Kante, die schon richtig steht.',
    },
    matchedPairCycleCounterClockwiseLeft: {
      name: 'Ein Eckenpaar, Ringtausch gegen den Uhrzeigersinn um links',
      bild:
        'Genau eine der vier Seitenflächen zeigt in ihrer obersten Reihe an beiden Ecken dieselbe Farbe, das gleichfarbige Eckenpaar. Mit dieser Seite vorn liegt die Kante in der Farbe des Eckenpaars hinten, die in der Gegenfarbe liegt links.\n\n' +
        'Drehe die obere Ebene, bis diese Seite vorn liegt.',
      erklaerung:
        'Gemessen an der oberen linken Ecke ihrer Fläche, von außen auf die Fläche gesehen, an der hinteren Fläche also an der Ecke hinten rechts, steht die linke Kante bereits richtig. Von den drei anderen gehört jede an die Fläche, an der die obere linke Ecke die Farbe der Kante zeigt: die vordere nach rechts, die rechte nach hinten und die hintere an der linken vorbei nach vorn. Vierzehn Züge.\n\n' +
        'Was die Folge sonst noch bewegt, sagt dieser Fall nicht im Einzelnen zu: Zu diesem Zeitpunkt sind Ecken und Kanten oben beide noch zu setzen, und die Folge fasst beide an. Die Alternative daneben verlangt dieselbe Haltung und greift statt der vorderen die hintere Seite. Die Ziele im Absatz davor sind an den Ecken gemessen, und bei jeder Folge wechseln auch Ecken den Platz. Wechselt die Ecke, die an der genannten Fläche oben links die Farbe der Kante zeigt, den Platz, kommt die Kante an einer anderen Fläche als der genannten an. Das gilt auch für die Kante, die schon richtig steht.',
    },
    matchedPairCycleCounterClockwiseFront: {
      name: 'Ein Eckenpaar, Ringtausch gegen den Uhrzeigersinn um vorn',
      bild:
        'Genau eine der vier Seitenflächen zeigt in ihrer obersten Reihe an beiden Ecken dieselbe Farbe, das gleichfarbige Eckenpaar. Mit dieser Seite vorn liegt die Kante in der Farbe des Eckenpaars vorn, die in der Gegenfarbe liegt hinten.\n\n' +
        'Drehe die obere Ebene, bis diese Seite vorn liegt.',
      erklaerung:
        'Gemessen an der oberen linken Ecke ihrer Fläche, von außen auf die Fläche gesehen, an der hinteren Fläche also an der Ecke hinten rechts, steht die vordere Kante bereits richtig. Von den drei anderen gehört jede an die Fläche, an der die obere linke Ecke die Farbe der Kante zeigt: die rechte nach hinten, die hintere nach links und die linke an der vorderen vorbei nach rechts. Vierzehn Züge.\n\n' +
        'Die Folge versetzt drei der oberen Ecken, und die vier Kanten oben wechseln ebenfalls den Platz, auch die vordere, die schon richtig stand; danach steht jede richtig zu ihren beiden Ecken. Die Alternative daneben verlangt dieselbe Haltung und greift statt der vorderen die hintere Seite.',
    },
    matchedPairSwapNeighboursLeft: {
      name: 'Ein Eckenpaar, vordere und linke Kante getauscht',
      bild:
        'Wie beim gespiegelten Fall «Ein Eckenpaar, Ringtausch im Uhrzeigersinn um hinten» liegt an genau einer Seitenfläche ein gleichfarbiges Eckenpaar. Mit dieser Seite vorn liegt die Kante in der Farbe des Eckenpaars links, die in der Gegenfarbe vorn.\n\n' +
        'Drehe die obere Ebene, bis diese Seite vorn liegt.',
      erklaerung:
        'Gemessen an der oberen linken Ecke ihrer Fläche, von außen auf die Fläche gesehen, an der hinteren Fläche also an der Ecke hinten rechts, steht keine Kante richtig. Jede gehört an die Fläche, an der die obere linke Ecke die Farbe der Kante zeigt: die vordere nach links und die linke nach vorn, die hintere nach rechts und die rechte nach hinten. Vierzehn Züge.\n\n' +
        'Es ist der gespiegelte Fall zum Ringtausch im Uhrzeigersinn um hinten: Wer dessen Folge kennt, spiegelt sie und hat die Bewegung. Was die Folge sonst noch bewegt, sagt dieser Fall nicht im Einzelnen zu. Die Ziele im Absatz davor sind an den Ecken gemessen, und bei jeder Folge wechseln auch Ecken den Platz. Wechselt die Ecke, die an der genannten Fläche oben links die Farbe der Kante zeigt, den Platz, kommt die Kante an einer anderen Fläche als der genannten an.',
    },
    matchedPairCycleCounterClockwiseBack: {
      name: 'Ein Eckenpaar, Ringtausch gegen den Uhrzeigersinn um hinten',
      bild:
        'Wie beim gespiegelten Fall «Ein Eckenpaar, Ringtausch im Uhrzeigersinn um links» liegt an genau einer Seitenfläche ein gleichfarbiges Eckenpaar. Mit dieser Seite vorn liegt die Kante in der Farbe des Eckenpaars links, die in der Gegenfarbe rechts.\n\n' +
        'Drehe die obere Ebene, bis diese Seite vorn liegt.',
      erklaerung:
        'Gemessen an der oberen linken Ecke ihrer Fläche, von außen auf die Fläche gesehen, an der hinteren Fläche also an der Ecke hinten rechts, steht die hintere Kante bereits richtig. Von den drei anderen gehört jede an die Fläche, an der die obere linke Ecke die Farbe der Kante zeigt: die linke nach vorn, die vordere nach rechts und die rechte an der hinteren vorbei nach links. Die Ecke hinten rechts passt schon zu ihren beiden Kanten: Hinten und rechts zeigen Ecke und Kante in der obersten Reihe dieselbe Farbe. Elf Züge, und damit ist dieser Ringtausch einer der kürzesten dieses Blicks.\n\n' +
        'Es ist der gespiegelte Fall zum Ringtausch im Uhrzeigersinn um links. Die Folge tauscht die beiden hinteren Ecken, und am Würfel rücken dabei alle vier Kanten oben je eine Stelle gegen den Uhrzeigersinn weiter, auch die hintere. Die Ecke von hinten rechts steht danach hinten links, und ihre beiden Kanten stehen neben ihr: die hintere links, die rechte hinten. Die rechte kommt hinten an und nicht links, weil auch die Ecke, an der sie gemessen wird, den Platz wechselt: Die Ecke hinten links steht danach hinten rechts, von außen gesehen oben links an der hinteren Fläche.',
    },
    matchedPairCycleClockwiseFront: {
      name: 'Ein Eckenpaar, Ringtausch im Uhrzeigersinn um vorn',
      bild:
        'Wie beim gespiegelten Fall «Ein Eckenpaar, die Kanten stehen dazu» liegt an genau einer Seitenfläche ein gleichfarbiges Eckenpaar. Mit dieser Seite vorn liegt die Kante in der Farbe des Eckenpaars vorn, die in der Gegenfarbe rechts.\n\n' +
        'Drehe die obere Ebene, bis diese Seite vorn liegt.',
      erklaerung:
        'Gemessen an der oberen linken Ecke ihrer Fläche, von außen auf die Fläche gesehen, an der hinteren Fläche also an der Ecke hinten rechts, steht die vordere Kante bereits richtig. Von den drei anderen gehört jede an die Fläche, an der die obere linke Ecke die Farbe der Kante zeigt: die linke nach hinten, die hintere nach rechts und die rechte an der vorderen vorbei nach links. Elf Züge.\n\n' +
        'Es ist der gespiegelte Fall zu dem, bei dem die Kanten schon zu den Ecken stehen. Die Folge versetzt drei der oberen Ecken und drei der oberen Kanten, darunter die vordere; danach steht links neben ihr, von außen gesehen, dieselbe Ecke wie vorher. Die Ziele im Absatz davor sind an den Ecken gemessen, und bei jeder Folge wechseln auch Ecken den Platz. Wechselt die Ecke, die an der genannten Fläche oben links die Farbe der Kante zeigt, den Platz, kommt die Kante an einer anderen Fläche als der genannten an. Das gilt auch für die Kante, die schon richtig steht.',
    },
    matchedPairSwapOpposite: {
      name: 'Ein Eckenpaar, gegenüberliegende Kanten getauscht',
      bild:
        'Wie beim gespiegelten Fall «Ein Eckenpaar, Ringtausch gegen den Uhrzeigersinn um links» liegt an genau einer Seitenfläche ein gleichfarbiges Eckenpaar. Mit dieser Seite vorn liegt die Kante in der Farbe des Eckenpaars hinten, die in der Gegenfarbe rechts.\n\n' +
        'Drehe die obere Ebene, bis diese Seite vorn liegt.',
      erklaerung:
        'Gemessen an der oberen linken Ecke ihrer Fläche, von außen auf die Fläche gesehen, an der hinteren Fläche also an der Ecke hinten rechts, steht keine Kante richtig. Jede gehört an die Fläche, an der die obere linke Ecke die Farbe der Kante zeigt: die vordere nach hinten und die hintere nach vorn, die linke nach rechts und die rechte nach links. Vierzehn Züge.\n\n' +
        'Es ist der gespiegelte Fall zum Ringtausch gegen den Uhrzeigersinn um links. Die Folge versetzt drei der oberen Ecken und drei der oberen Kanten. Die Ziele im Absatz davor sind an den Ecken gemessen, und bei jeder Folge wechseln auch Ecken den Platz. Wechselt die Ecke, die an der genannten Fläche oben links die Farbe der Kante zeigt, den Platz, kommt die Kante an einer anderen Fläche als der genannten an.',
    },
    noMatchedPairCycleCounterClockwise: {
      name: 'Kein Eckenpaar, Ringtausch gegen den Uhrzeigersinn',
      bild:
        'Keine der vier Seitenflächen zeigt in ihrer obersten Reihe an beiden Ecken dieselbe Farbe. Vergleiche stattdessen an jeder Seitenfläche die obere Kante mit der oberen linken Ecke derselben Fläche, von außen auf die Fläche gesehen, an der hinteren Fläche also mit der Ecke hinten rechts. An genau einer Fläche zeigen beide dieselbe Farbe. Mit dieser Fläche vorn weicht die rechte Kante um eine Vierteldrehung von ihrer linken Ecke ab, die linke um zwei. Gezählt wird von der Mitte in der Farbe der Ecke bis zur Mitte in der Farbe der Kante, im Uhrzeigersinn von oben gesehen.\n\n' +
        'Drehe die obere Ebene, bis diese Fläche vorn liegt.',
      erklaerung:
        'Gemessen an der oberen linken Ecke ihrer Fläche, von außen auf die Fläche gesehen, an der hinteren Fläche also an der Ecke hinten rechts, steht die vordere Kante bereits richtig. Von den drei anderen gehört jede an die Fläche, an der die obere linke Ecke die Farbe der Kante zeigt: die rechte nach hinten, die hintere nach links und die linke an der vorderen vorbei nach rechts. Vierzehn Züge.\n\n' +
        'Was die Folge sonst noch bewegt, sagt dieser Fall nicht im Einzelnen zu: Zu diesem Zeitpunkt sind Ecken und Kanten oben beide noch zu setzen, und die Folge fasst beide an. Die Alternative daneben verlangt dieselbe Haltung und greift eine Seite mehr. Die Ziele im Absatz davor sind an den Ecken gemessen, und bei jeder Folge wechseln auch Ecken den Platz. Wechselt die Ecke, die an der genannten Fläche oben links die Farbe der Kante zeigt, den Platz, kommt die Kante an einer anderen Fläche als der genannten an. Das gilt auch für die Kante, die schon richtig steht.',
    },
    noMatchedPairCycleClockwise: {
      name: 'Kein Eckenpaar, Ringtausch im Uhrzeigersinn',
      bild:
        'Keine der vier Seitenflächen zeigt in ihrer obersten Reihe an beiden Ecken dieselbe Farbe. Vergleiche stattdessen an jeder Seitenfläche die obere Kante mit der oberen linken Ecke derselben Fläche, von außen auf die Fläche gesehen, an der hinteren Fläche also mit der Ecke hinten rechts. An genau einer Fläche zeigen beide dieselbe Farbe. Mit dieser Fläche vorn weicht die rechte Kante um zwei Vierteldrehungen von ihrer linken Ecke ab, die linke um drei. Gezählt wird von der Mitte in der Farbe der Ecke bis zur Mitte in der Farbe der Kante, im Uhrzeigersinn von oben gesehen.\n\n' +
        'Drehe die obere Ebene, bis diese Fläche vorn liegt.',
      erklaerung:
        'Gemessen an der oberen linken Ecke ihrer Fläche, von außen auf die Fläche gesehen, an der hinteren Fläche also an der Ecke hinten rechts, steht die vordere Kante bereits richtig. Von den drei anderen gehört jede an die Fläche, an der die obere linke Ecke die Farbe der Kante zeigt: die linke nach hinten, die hintere nach rechts und die rechte an der vorderen vorbei nach links. Dreizehn Züge.\n\n' +
        'Was die Folge sonst noch bewegt, sagt dieser Fall nicht im Einzelnen zu: Zu diesem Zeitpunkt sind Ecken und Kanten oben beide noch zu setzen, und die Folge fasst beide an. Die Alternative daneben verlangt dieselbe Haltung und greift eine Seite mehr. Die Ziele im Absatz davor sind an den Ecken gemessen, und bei jeder Folge wechseln auch Ecken den Platz. Wechselt die Ecke, die an der genannten Fläche oben links die Farbe der Kante zeigt, den Platz, kommt die Kante an einer anderen Fläche als der genannten an. Das gilt auch für die Kante, die schon richtig steht.',
    },
    noMatchedPairEdgesAlong: {
      name: 'Kein Eckenpaar, die Kanten stehen dazu',
      bild:
        'Keine der vier Seitenflächen zeigt in ihrer obersten Reihe an beiden Ecken dieselbe Farbe. Vergleiche stattdessen an jeder Seitenfläche die obere Kante mit der oberen linken Ecke derselben Fläche, von außen auf die Fläche gesehen, an der hinteren Fläche also mit der Ecke hinten rechts. An allen vier Flächen zeigen beide dieselbe Farbe.\n\n' +
        'Hier ist nichts auszurichten: Der Fall sieht aus jeder Haltung gleich aus, und die Folge wirkt aus jeder.',
      erklaerung:
        'Gemessen an der oberen linken Ecke ihrer Fläche, von außen auf die Fläche gesehen, an der hinteren Fläche also an der Ecke hinten rechts, steht jede Kante bereits richtig; allein die Ecken sind noch zu setzen. In zwei der vier Drehungen der oberen Ebene stehen zwei einander gegenüberliegende Ecken schon an ihrem Platz, in den beiden anderen keine. Dreizehn Züge.\n\n' +
        'Die Folge vertauscht die vier oberen Ecken, und die vier Kanten oben wechseln ebenfalls den Platz; danach steht jede wieder neben der Ecke, zu der sie passt, und richtig zu ihr. Die Alternative daneben verlangt dieselbe Haltung und greift statt der vorderen die hintere Seite.',
    },
    noMatchedPairSwapNeighbours: {
      name: 'Kein Eckenpaar, benachbarte Kanten getauscht',
      bild:
        'Keine der vier Seitenflächen zeigt in ihrer obersten Reihe an beiden Ecken dieselbe Farbe. Vergleiche stattdessen an jeder Seitenfläche die obere Kante mit der oberen linken Ecke derselben Fläche, von außen auf die Fläche gesehen, an der hinteren Fläche also mit der Ecke hinten rechts. An keiner Fläche zeigen beide dieselbe Farbe: Zwei einander gegenüberliegende Kanten weichen in die eine Richtung ab, die beiden anderen in die andere.\n\n' +
        'Drehe die obere Ebene, bis die vordere Kante dieselbe Farbe zeigt wie die obere linke Ecke der rechten Fläche; das gelingt aus zwei Haltungen, und welche von ihnen, spielt keine Rolle.',
      erklaerung:
        'Gemessen an der oberen linken Ecke ihrer Fläche, von außen auf die Fläche gesehen, an der hinteren Fläche also an der Ecke hinten rechts, steht keine Kante richtig. Jede gehört an die Fläche, an der die obere linke Ecke die Farbe der Kante zeigt: die vordere nach rechts und die rechte nach vorn, die hintere nach links und die linke nach hinten. Vierzehn Züge.\n\n' +
        'Die Folge vertauscht die vier oberen Ecken, und die vier Kanten oben wechseln ebenfalls den Platz. Die Alternative daneben verlangt dieselbe Haltung und greift statt der vorderen die hintere Seite. Die Ziele im Absatz davor sind an den Ecken gemessen, und bei jeder Folge wechseln auch Ecken den Platz. Wechselt die Ecke, die an der genannten Fläche oben links die Farbe der Kante zeigt, den Platz, kommt die Kante an einer anderen Fläche als der genannten an.',
    },
    noMatchedPairSwapOpposite: {
      name: 'Kein Eckenpaar, gegenüberliegende Kanten getauscht',
      bild:
        'Keine der vier Seitenflächen zeigt an beiden oberen Ecken dieselbe Farbe, und keine obere Kante zeigt die Farbe der oberen linken Ecke ihrer Fläche, von außen auf die Fläche gesehen, an der hinteren Fläche also der Ecke hinten rechts; jede weicht um zwei Vierteldrehungen ab.\n\n' +
        'Hier ist nichts auszurichten. Der Fall sieht aus jeder Haltung gleich aus, und die Folge wirkt aus jeder.',
      erklaerung:
        'Gemessen an der oberen linken Ecke ihrer Fläche, von außen auf die Fläche gesehen, an der hinteren Fläche also an der Ecke hinten rechts, steht keine Kante richtig. Jede gehört an die Fläche, an der die obere linke Ecke die Farbe der Kante zeigt: die vordere nach hinten und die hintere nach vorn, die linke nach rechts und die rechte nach links. Dreizehn Züge.\n\n' +
        'Es ist der gespiegelte Fall zu dem, bei dem die Kanten schon zu den Ecken stehen. Die Folge vertauscht die vier oberen Ecken, und die vier Kanten oben wechseln ebenfalls den Platz. Die Ziele im Absatz davor sind an den Ecken gemessen, und bei jeder Folge wechseln auch Ecken den Platz. Wechselt die Ecke, die an der genannten Fläche oben links die Farbe der Kante zeigt, den Platz, kommt die Kante an einer anderen Fläche als der genannten an.',
    },
    crossTwoUpFrontSplit: {
      name: 'Kreuz, zwei Ecken vorn, die Farben zur Seite',
      bild:
        'Alle vier oberen Kanten zeigen die Farbe der Oberseite nach oben; das Kreuz steht bereits. Zwei der vier oberen Ecken zeigen sie ebenfalls schon nach oben, und sie liegen nebeneinander; die beiden anderen zeigen ihre Oberfarbe an zwei einander gegenüberliegenden Seitenflächen.\n\n' +
        'Drehe die obere Ebene, bis die beiden fertigen Ecken vorn liegen. Vorn und hinten zeigt dann keine Seitenfläche die Farbe der Oberseite; liegen die fertigen Ecken hinten, ist es dasselbe Bild in der falschen Haltung.',
      erklaerung:
        'Es ist dieselbe Folge wie beim Fall «Zwei Ecken vorn, die Farben zur Seite» des geführten Umfangs. Wer sie dort gelernt hat, wendet sie hier unverändert an; steht das Kreuz bereits, bleibt von der ganzen Orientierung nur noch das Drehen der Ecken übrig.\n\n' +
        'Nach der Folge zeigen alle vier oberen Ecken nach oben, und die Ebene ist in einer einzigen Anwendung orientiert. Drei der vier Kanten oben bewegen sich unterwegs, und danach stehen alle vier wie vorher; das Kreuz ist also wieder ganz. Die Alternative daneben ist dieselbe Bewegung für die linke Hand.',
    },
    crossTwoUpFrontShared: {
      name: 'Kreuz, zwei Ecken vorn, die Farben nach hinten',
      bild:
        'Alle vier oberen Kanten zeigen die Farbe der Oberseite nach oben; das Kreuz steht bereits. Zwei der vier oberen Ecken zeigen sie ebenfalls schon nach oben, und sie liegen nebeneinander; die beiden anderen zeigen ihre Oberfarbe auf dieselbe Seitenfläche, deren oberste Reihe die Farbe damit zweimal trägt.\n\n' +
        'Drehe die obere Ebene, bis diese eine Seitenfläche hinten liegt. Die beiden fertigen Ecken liegen dann vorn, und drei der vier Seitenflächen zeigen oben keine Farbe der Oberseite.',
      erklaerung:
        'Es ist dieselbe Folge wie beim Fall «Zwei Ecken vorn, die Farben nach hinten» des geführten Umfangs. Wer sie dort gelernt hat, wendet sie hier unverändert an; steht das Kreuz bereits, bleibt von der ganzen Orientierung nur noch das Drehen der Ecken übrig.\n\n' +
        'Drei der vier Kanten oben bewegen sich unterwegs, und danach stehen alle vier wie vorher; das Kreuz ist also wieder ganz. Neun Züge, und kürzer geht es nicht. Die Alternative daneben ist dieselbe Bewegung für die linke Hand.',
    },
    crossTwoUpDiagonal: {
      name: 'Kreuz, zwei Ecken über Eck',
      bild:
        'Alle vier oberen Kanten zeigen die Farbe der Oberseite nach oben; das Kreuz steht bereits. Zwei der vier oberen Ecken zeigen sie ebenfalls schon nach oben, und sie liegen einander diagonal gegenüber; die beiden anderen zeigen ihre Oberfarbe an zwei benachbarten Seitenflächen.\n\n' +
        'Drehe die obere Ebene, bis rechts und vorn keine Seitenfläche oben die Farbe der Oberseite zeigt. Die fertigen Ecken liegen dann vorn rechts und hinten links; liegt nur eine fertige Ecke vorn rechts, genügt das nicht, denn in der Hälfte dieser Haltungen trifft die Folge daneben.',
      erklaerung:
        'Es ist dieselbe Folge wie beim Fall «Zwei Ecken über Eck» des geführten Umfangs. Wer sie dort gelernt hat, wendet sie hier unverändert an; steht das Kreuz bereits, bleibt von der ganzen Orientierung nur noch das Drehen der Ecken übrig.\n\n' +
        'Drei der vier Kanten oben bewegen sich unterwegs, und danach stehen alle vier wie vorher; das Kreuz ist also wieder ganz. Bei diesem Fall steht die gespiegelte Fassung für die linke Hand nicht: Sie verlangt die fertigen Ecken in der anderen Diagonale. Die Alternative daneben greift dieselbe Haltung mit anderen Seiten.',
    },
    crossOneUpFrontLeft: {
      name: 'Kreuz, eine Ecke vorn links',
      bild:
        'Alle vier oberen Kanten zeigen die Farbe der Oberseite nach oben; das Kreuz steht bereits. Nur eine der vier oberen Ecken zeigt sie ebenfalls nach oben, und genau eine Seitenfläche zeigt in ihrer obersten Reihe gar keine Oberfarbe, die drei anderen je eine. Mit dieser einen Seitenfläche vorn liegt die fertige Ecke vorn links.\n\n' +
        'Drehe die obere Ebene, bis diese eine Seitenfläche vorn liegt. Die fertige Ecke liegt dann vorn links. Liegt sie vorn rechts, ist es der gespiegelte Fall «Kreuz, eine Ecke vorn rechts» und nicht dieser.',
      erklaerung:
        'Es ist dieselbe Folge wie beim Fall «Eine Ecke vorn links» des geführten Umfangs. Wer sie dort gelernt hat, wendet sie hier unverändert an; steht das Kreuz bereits, bleibt von der ganzen Orientierung nur noch das Drehen der Ecken übrig. Sieben Züge, und die Folge kommt mit der linken und der oberen Seite aus.\n\n' +
        'Die Folge vertauscht die vier oberen Ecken, und drei der oberen Kanten wechseln ebenfalls den Platz. Am Ende ist keine Kante gekippt, das Kreuz ist also wieder ganz, und wo die Steine liegen, ordnet das Setzen. Bei diesem Fall steht die gespiegelte Fassung für die rechte Hand nicht, denn sie löst den Fall «Kreuz, eine Ecke vorn rechts».',
    },
    crossOneUpFrontRight: {
      name: 'Kreuz, eine Ecke vorn rechts',
      bild:
        'Alle vier oberen Kanten zeigen die Farbe der Oberseite nach oben; das Kreuz steht bereits. Nur eine der vier oberen Ecken zeigt sie ebenfalls nach oben, und genau eine Seitenfläche zeigt in ihrer obersten Reihe gar keine Oberfarbe, die drei anderen je eine. Mit dieser einen Seitenfläche vorn liegt die fertige Ecke vorn rechts.\n\n' +
        'Drehe die obere Ebene, bis diese eine Seitenfläche vorn liegt. Die fertige Ecke liegt dann vorn rechts. Liegt sie vorn links, ist es der gespiegelte Fall «Kreuz, eine Ecke vorn links» und nicht dieser.',
      erklaerung:
        'Es ist der gespiegelte Fall zu dem mit der fertigen Ecke vorn links, und es ist dieselbe Folge wie beim Fall «Eine Ecke vorn rechts» des geführten Umfangs. Sieben Züge, und die Folge kommt mit der rechten und der oberen Seite aus.\n\n' +
        'Die Folge vertauscht die vier oberen Ecken, und drei der oberen Kanten wechseln ebenfalls den Platz. Am Ende ist keine Kante gekippt, das Kreuz ist also wieder ganz.',
    },
    crossNoneUpBackPair: {
      name: 'Kreuz, keine Ecke oben, das Paar hinten',
      bild:
        'Alle vier oberen Kanten zeigen die Farbe der Oberseite nach oben; das Kreuz steht bereits. Keine der vier oberen Ecken zeigt sie nach oben. Genau eine Seitenfläche zeigt in ihrer obersten Reihe gar keine Oberfarbe, eine zeigt sie zweimal, die beiden anderen je einmal.\n\n' +
        'Drehe die obere Ebene, bis die Seitenfläche ohne Oberfarbe vorn liegt. Die mit den beiden Oberfarben liegt dann hinten.',
      erklaerung:
        'Es ist dieselbe Folge wie beim Fall «Keine Ecke oben, das Paar hinten» des geführten Umfangs. Wer sie dort gelernt hat, wendet sie hier unverändert an; steht das Kreuz bereits, bleibt von der ganzen Orientierung nur noch das Drehen der Ecken übrig.\n\n' +
        'Neun Züge, und sie greift nur zwei Seiten. Wo Ecken und Kanten oben danach liegen, sagt dieser Fall nicht zu; das ordnet das Setzen. Die Alternative daneben ist dieselbe Bewegung für die linke Hand.',
    },
    crossNoneUpSidePairs: {
      name: 'Kreuz, keine Ecke oben, zwei Paare seitlich',
      bild:
        'Alle vier oberen Kanten zeigen die Farbe der Oberseite nach oben; das Kreuz steht bereits. Keine der vier oberen Ecken zeigt sie nach oben. Zwei einander gegenüberliegende Seitenflächen zeigen in ihrer obersten Reihe die Oberfarbe gleich zweimal, die beiden anderen gar nicht.\n\n' +
        'Drehe die obere Ebene, bis die beiden Seitenflächen ohne Oberfarbe vorn und hinten liegen. Welche von beiden vorn liegt, spielt keine Rolle: Der Fall sieht nach einer halben Drehung genau so aus wie zuvor.',
      erklaerung:
        'Es ist dieselbe Folge wie beim Fall «Keine Ecke oben, zwei Paare seitlich» des geführten Umfangs. Elf Züge, und sie ist damit die längste dieser sieben; wie drei andere greift sie nur zwei Seiten.\n\n' +
        'Danach steht jede der vier oberen Ecken an derselben Stelle wie vorher; die Folge hat sie nur gedreht. Drei der oberen Kanten haben dagegen den Platz gewechselt, gekippt ist jedoch keine, und das Kreuz ist wieder ganz. Die Alternative daneben ist dieselbe Bewegung für die linke Hand.',
    },
    lineAllUp: {
      name: 'Linie, alle vier Ecken oben',
      bild:
        'Genau zwei der vier oberen Kanten zeigen die Farbe der Oberseite nach oben, und sie liegen einander gegenüber; Lektion 5 nennt dieses Bild die Linie. Alle vier oberen Ecken zeigen die Farbe dagegen bereits nach oben. Zwei einander gegenüberliegende Seitenflächen tragen in ihrer obersten Reihe genau ein Feld in der Farbe der Oberseite, nämlich an ihrer Kante; die beiden anderen tragen dort keines.\n\n' +
        'Drehe die obere Ebene, bis die beiden Kanten, deren Farbe der Oberseite noch nicht nach oben zeigt, vorn und hinten liegen. Die Linie liegt dann quer vor dir, von links nach rechts. Welche der beiden vorn liegt, ist gleichgültig: Der Fall sieht nach einer halben Drehung gleich aus, und die Folge wirkt aus beiden Haltungen.',
      erklaerung:
        'Zwölf Züge über die vordere, die rechte und die obere Seite. Es ist einer der drei Fälle, bei denen allein die Kanten zu kippen sind, und die Folge aus Lektion 5 kommt dafür nicht in Frage: Sie verdrehte zwei der vier Ecken, die hier bereits nach oben zeigen.\n\n' +
        'Die vier oberen Ecken zeigen vor und nach der Folge nach oben, aber drei von ihnen liegen danach an einem anderen Platz; die vier Kanten oben wechseln ebenfalls den Platz. Über alle Seiten gäbe es sie mit zehn Zügen, dann aber über vier Seiten statt über drei. Die Alternative daneben greift dieselbe Haltung mit der linken Hand.',
    },
    lineTwoUpFrontSplitCrosswise: {
      name: 'Linie quer, zwei Ecken vorn, die Farben zur Seite',
      bild:
        'Genau zwei der vier oberen Kanten zeigen die Farbe der Oberseite nach oben, und sie liegen einander gegenüber; Lektion 5 nennt dieses Bild die Linie. Zwei der vier oberen Ecken zeigen die Farbe bereits nach oben, und sie liegen nebeneinander; die beiden anderen zeigen ihre Oberfarbe an zwei einander gegenüberliegenden Seitenflächen. Mit den beiden fertigen Ecken vorn liegt die Linie quer vor dir, von links nach rechts.\n\n' +
        'Drehe die obere Ebene, bis die beiden fertigen Ecken vorn liegen. Die Linie liegt dann quer vor dir, von links nach rechts, und jede der vier Seitenflächen trägt oben genau ein Feld in der Farbe der Oberseite. Liegen die fertigen Ecken hinten, ist es dasselbe Bild in der falschen Haltung.',
      erklaerung:
        'Elf Züge über die vordere, die rechte und die obere Seite. Es ist ein Zug mehr als die kürzeste, die es für diesen Fall gibt, und dafür bleibt die Hand bei drei Seiten statt vier. Der Fall «Linie längs, zwei Ecken vorn, die Farben zur Seite» zeigt dasselbe Eckenbild mit längs liegender Linie und verlangt eine andere Folge; die Richtung der Linie ist hier also kein Beiwerk, sondern das Unterscheidungsmerkmal.\n\n' +
        'Die Folge kippt die beiden Kanten und dreht die beiden Ecken, deren Farbe der Oberseite noch nicht nach oben zeigt, in einem Durchgang; die vier Kanten oben wechseln dabei den Platz. Die Alternative daneben ist dieselbe Bewegung für die linke Hand.',
    },
    lineTwoUpFrontShared: {
      name: 'Linie quer, zwei Ecken vorn, die Farben nach hinten',
      bild:
        'Genau zwei der vier oberen Kanten zeigen die Farbe der Oberseite nach oben, und sie liegen einander gegenüber; Lektion 5 nennt dieses Bild die Linie. Zwei der vier oberen Ecken zeigen die Farbe bereits nach oben, und sie liegen nebeneinander; die beiden anderen zeigen ihre Oberfarbe auf dieselbe Seitenfläche, und weil auch deren Kante sie zur Seite zeigt, trägt ihre oberste Reihe die Farbe dreimal.\n\n' +
        'Drehe die obere Ebene, bis diese eine Seitenfläche hinten liegt. Die beiden fertigen Ecken liegen dann vorn, und die Linie liegt quer vor dir, von links nach rechts.',
      erklaerung:
        'Acht Züge über die hintere, die rechte und die obere Seite. Nur neun der siebenundfünfzig Folgen dieses Blicks sind kürzer, und sie arbeitet hinten statt vorn: Die Seitenfläche, deren oberste Reihe die Farbe dreimal trägt, ist die, an der die Folge ansetzt.\n\n' +
        'Die Folge versetzt alle vier oberen Ecken und drei der oberen Kanten. Die Alternative daneben ist dieselbe Bewegung für die linke Hand.',
    },
    lineTwoUpDiagonalFrontRight: {
      name: 'Linie quer, zwei Ecken über Eck ab vorn rechts',
      bild:
        'Genau zwei der vier oberen Kanten zeigen die Farbe der Oberseite nach oben, und sie liegen einander gegenüber; Lektion 5 nennt dieses Bild die Linie. Zwei der vier oberen Ecken zeigen die Farbe bereits nach oben, und sie liegen einander diagonal gegenüber; die beiden anderen zeigen ihre Oberfarbe an zwei benachbarten Seitenflächen. Genau eine Seitenfläche trägt in ihrer obersten Reihe kein Feld in der Farbe der Oberseite; mit ihr rechts liegen die fertigen Ecken vorn rechts und hinten links.\n\n' +
        'Drehe die obere Ebene, bis die Linie quer vor dir liegt, von links nach rechts, und rechts die oberste Reihe kein einziges Feld in der Farbe der Oberseite trägt. Die fertigen Ecken liegen dann vorn rechts und hinten links; liegt nur eine fertige Ecke vorn rechts, genügt das nicht, denn in der Hälfte dieser Haltungen trifft die Folge daneben. Liegt eine fertige Ecke vorn links, ist es der gespiegelte Fall «Linie quer, zwei Ecken über Eck ab vorn links» und nicht dieser.',
      erklaerung:
        'Neun Züge über die vordere, die rechte und die obere Seite. Die rechte Hand greift; den gespiegelten Fall «Linie quer, zwei Ecken über Eck ab vorn links» löst die gespiegelte Folge.\n\n' +
        'Über die Kanten und die Ecken sagt dieser Fall nichts zu, was über seine Pflicht hinausginge; wo sie danach liegen, ordnet das Setzen. Die Alternative daneben greift dieselbe Haltung mit der linken Hand, gehalten von zwei Zügen der rechten.',
    },
    lineOneUpFrontLeftLengthwise: {
      name: 'Linie längs, eine Ecke vorn links',
      bild:
        'Genau zwei der vier oberen Kanten zeigen die Farbe der Oberseite nach oben, und sie liegen einander gegenüber; Lektion 5 nennt dieses Bild die Linie. Nur eine der vier oberen Ecken zeigt die Farbe ebenfalls nach oben, und genau eine Seitenfläche zeigt in ihrer obersten Reihe gar keine Oberfarbe. Mit dieser einen Seitenfläche vorn liegt die fertige Ecke vorn links.\n\n' +
        'Drehe die obere Ebene, bis diese eine Seitenfläche vorn liegt. Die fertige Ecke liegt dann vorn links, und die Linie liegt längs vor dir, von vorn nach hinten. Liegt die fertige Ecke vorn rechts, ist es der gespiegelte Fall und nicht dieser.',
      erklaerung:
        'Zehn Züge über die vordere, die rechte und die obere Seite, und es ist zugleich die kürzeste Folge, die es für diesen Fall überhaupt gibt.\n\n' +
        'Über die Kanten und die Ecken sagt dieser Fall nichts zu, was über seine Pflicht hinausginge; wo sie danach liegen, ordnet das Setzen. Die Alternative daneben greift dieselbe Haltung mit der linken Hand.',
    },
    lineTwoUpFrontSplitLengthwise: {
      name: 'Linie längs, zwei Ecken vorn, die Farben zur Seite',
      bild:
        'Genau zwei der vier oberen Kanten zeigen die Farbe der Oberseite nach oben, und sie liegen einander gegenüber; Lektion 5 nennt dieses Bild die Linie. Zwei der vier oberen Ecken zeigen die Farbe bereits nach oben, und sie liegen nebeneinander; die beiden anderen zeigen ihre Oberfarbe an zwei einander gegenüberliegenden Seitenflächen. Mit den beiden fertigen Ecken vorn liegt die Linie längs vor dir, von vorn nach hinten.\n\n' +
        'Drehe die obere Ebene, bis die beiden fertigen Ecken vorn liegen. Die Linie liegt dann längs vor dir, von vorn nach hinten. Rechts und links trägt die oberste Reihe je zwei Felder in der Farbe der Oberseite, vorn und hinten kein einziges. Liegen die fertigen Ecken hinten, ist es dasselbe Bild in der falschen Haltung.',
      erklaerung:
        'Acht Züge über die vordere, die rechte und die obere Seite. Es ist dasselbe Eckenbild wie bei «Linie quer, zwei Ecken vorn, die Farben zur Seite», und trotzdem eine andere Folge: Die Linie liegt hier längs, und was die Folge zu kippen hat, liegt damit an anderen Seiten.\n\n' +
        'Nach der Folge haben drei der oberen Kanten den Platz gewechselt. Die Alternative daneben ist dieselbe Bewegung für die linke Hand.',
    },
    lineTwoUpRightShared: {
      name: 'Linie quer, zwei Ecken rechts, die Farben nach links',
      bild:
        'Genau zwei der vier oberen Kanten zeigen die Farbe der Oberseite nach oben, und sie liegen einander gegenüber; Lektion 5 nennt dieses Bild die Linie. Zwei der vier oberen Ecken zeigen die Farbe bereits nach oben, und sie liegen nebeneinander; die beiden anderen zeigen ihre Oberfarbe auf dieselbe Seitenfläche, deren oberste Reihe die Farbe damit zweimal trägt.\n\n' +
        'Drehe die obere Ebene, bis diese eine Seitenfläche links liegt. Die beiden fertigen Ecken liegen dann rechts nebeneinander, und die Linie liegt quer vor dir, von links nach rechts.',
      erklaerung:
        'Sechs Züge über die vordere, die rechte und die obere Seite, und damit gleichauf mit zwei Fällen des Winkels die kürzeste Folge des ganzen vollen Umfangs. Unter den Fällen dieser Gruppe mit zwei nebeneinanderliegenden fertigen Ecken ist er der einzige, bei dem diese nicht vorn liegen; der geführte Umfang kennt denselben Eckenfall mit den Ecken vorn, hier lässt die Linie das nicht zu.\n\n' +
        'Die Folge versetzt alle vier oberen Ecken und drei der oberen Kanten. Die Alternative daneben ist eine zweite Folge derselben Haltung über die hintere statt die vordere Seite; auch sie liegt der rechten Hand, denn eine linkshändige Folge verlangte hier die gespiegelte Haltung mit den fertigen Ecken links.',
    },
    lineOneUpFrontRightCrosswise: {
      name: 'Linie quer, eine Ecke vorn rechts',
      bild:
        'Genau zwei der vier oberen Kanten zeigen die Farbe der Oberseite nach oben, und sie liegen einander gegenüber; Lektion 5 nennt dieses Bild die Linie. Nur eine der vier oberen Ecken zeigt die Farbe ebenfalls nach oben, und genau eine Seitenfläche zeigt in ihrer obersten Reihe die Oberfarbe zweimal, die drei anderen je einmal. Mit der Seitenfläche mit den beiden Oberfarben hinten liegt die fertige Ecke vorn rechts.\n\n' +
        'Drehe die obere Ebene, bis die Seitenfläche mit den beiden Oberfarben hinten liegt. Die fertige Ecke liegt dann vorn rechts, und die Linie liegt quer vor dir, von links nach rechts. Liegt die fertige Ecke vorn links, ist es der gespiegelte Fall «Linie quer, eine Ecke vorn links» und nicht dieser.',
      erklaerung:
        'Elf Züge über die vordere, die rechte und die obere Seite. Es ist ein Zug mehr als die kürzeste, die es für diesen Fall gibt, und dafür bleibt die Hand bei drei Seiten statt vier.\n\n' +
        'Über die Kanten und die Ecken sagt dieser Fall nichts zu, was über seine Pflicht hinausginge; wo sie danach liegen, ordnet das Setzen. Die Alternative daneben ist eine dieser kürzesten Folgen: zehn Züge aus derselben Haltung über die linke, die hintere, die rechte und die obere Seite.',
    },
    lineOneUpFrontLeftCrosswise: {
      name: 'Linie quer, eine Ecke vorn links',
      bild:
        'Genau zwei der vier oberen Kanten zeigen die Farbe der Oberseite nach oben, und sie liegen einander gegenüber; Lektion 5 nennt dieses Bild die Linie. Nur eine der vier oberen Ecken zeigt die Farbe ebenfalls nach oben, und genau eine Seitenfläche zeigt in ihrer obersten Reihe die Oberfarbe zweimal, die drei anderen je einmal. Mit der Seitenfläche mit den beiden Oberfarben hinten liegt die fertige Ecke vorn links.\n\n' +
        'Drehe die obere Ebene, bis die Seitenfläche mit den beiden Oberfarben hinten liegt. Die fertige Ecke liegt dann vorn links, und die Linie liegt quer vor dir, von links nach rechts. Liegt die fertige Ecke vorn rechts, ist es der gespiegelte Fall «Linie quer, eine Ecke vorn rechts» und nicht dieser.',
      erklaerung:
        'Es ist der gespiegelte Fall zu «Linie quer, eine Ecke vorn rechts», und die Folge ist dessen Spiegelung: Wer sie dort gelernt hat, führt hier dieselbe Bewegung mit der linken Hand aus. Elf Züge über die vordere, die linke und die obere Seite.\n\n' +
        'Die Alternative daneben ist ebenso die Spiegelung der Alternative von dort.',
    },
    lineTwoUpDiagonalFrontLeft: {
      name: 'Linie quer, zwei Ecken über Eck ab vorn links',
      bild:
        'Genau zwei der vier oberen Kanten zeigen die Farbe der Oberseite nach oben, und sie liegen einander gegenüber; Lektion 5 nennt dieses Bild die Linie. Zwei der vier oberen Ecken zeigen die Farbe bereits nach oben, und sie liegen einander diagonal gegenüber; die beiden anderen zeigen ihre Oberfarbe an zwei benachbarten Seitenflächen. Genau eine Seitenfläche trägt in ihrer obersten Reihe kein Feld in der Farbe der Oberseite; mit ihr links liegen die fertigen Ecken vorn links und hinten rechts.\n\n' +
        'Drehe die obere Ebene, bis die Linie quer vor dir liegt, von links nach rechts, und links die oberste Reihe kein einziges Feld in der Farbe der Oberseite trägt. Die fertigen Ecken liegen dann vorn links und hinten rechts; liegt nur eine fertige Ecke vorn links, genügt das nicht, denn in der Hälfte dieser Haltungen trifft die Folge daneben. Liegt eine fertige Ecke vorn rechts, ist es der gespiegelte Fall «Linie quer, zwei Ecken über Eck ab vorn rechts» und nicht dieser.',
      erklaerung:
        'Es ist der gespiegelte Fall zu «Linie quer, zwei Ecken über Eck ab vorn rechts», und die Folge ist dessen Spiegelung: Wer sie dort gelernt hat, führt hier dieselbe Bewegung mit der linken Hand aus. Neun Züge über die linke, die vordere und die obere Seite.\n\n' +
        'Die Alternative daneben ist ebenso die Spiegelung der Alternative von dort.',
    },
    lineNoneUpBackPairLengthwise: {
      name: 'Linie längs, keine Ecke oben, das Paar hinten',
      bild:
        'Genau zwei der vier oberen Kanten zeigen die Farbe der Oberseite nach oben, und sie liegen einander gegenüber; Lektion 5 nennt dieses Bild die Linie. Keine der vier oberen Ecken zeigt die Farbe nach oben, und genau eine Seitenfläche zeigt in ihrer obersten Reihe gar keine Oberfarbe.\n\n' +
        'Drehe die obere Ebene, bis diese eine Seitenfläche vorn liegt. Die Linie liegt dann längs vor dir, von vorn nach hinten. Das Paar im Namen sind die beiden Ecken hinten, die ihre Oberfarbe beide nach hinten zeigen.',
      erklaerung:
        'Zehn Züge über die rechte, die hintere und die obere Seite. Sie arbeitet hinten statt vorn, denn dort liegen die beiden Ecken, deren Oberfarbe auf dieselbe Seitenfläche zeigt.\n\n' +
        'Danach steht jede der vier oberen Ecken an derselben Stelle wie vorher; die Folge hat sie nur gedreht. Drei der oberen Kanten haben dagegen den Platz gewechselt. Die Alternative daneben ist dieselbe Bewegung für die linke Hand.',
    },
    lineNoneUpSidePairsCrosswise: {
      name: 'Linie quer, keine Ecke oben, zwei Paare seitlich',
      bild:
        'Genau zwei der vier oberen Kanten zeigen die Farbe der Oberseite nach oben, und sie liegen einander gegenüber; Lektion 5 nennt dieses Bild die Linie. Keine der vier oberen Ecken zeigt die Farbe nach oben. Zwei einander gegenüberliegende Seitenflächen zeigen in ihrer obersten Reihe die Oberfarbe zweimal, die beiden anderen je einmal.\n\n' +
        'Drehe die obere Ebene, bis die beiden Seitenflächen mit je einer Oberfarbe vorn und hinten liegen. Die Linie liegt dann quer vor dir, von links nach rechts. Welche der beiden vorn liegt, spielt keine Rolle: Der Fall sieht nach einer halben Drehung genau so aus wie zuvor. Die beiden Paare im Namen sind die Ecken rechts und die Ecken links: Rechts zeigen beide ihre Oberfarbe nach rechts, links beide nach links.',
      erklaerung:
        'Zwölf Züge über die vordere, die rechte und die obere Seite, und damit gleichauf mit «Linie, alle vier Ecken oben» die längste Folge dieses Kantenbildes.\n\n' +
        'Die Folge kippt die beiden Kanten, deren Farbe der Oberseite noch nicht nach oben zeigt, und dreht die vier Ecken nach oben; aus der Linie wird das Kreuz, und drei der oberen Kanten haben danach den Platz gewechselt. Wo die vier oberen Ecken liegen, ordnet das Setzen. Die Alternative daneben ist dieselbe Bewegung für die linke Hand.',
    },
    lineNoneUpBackPairCrosswise: {
      name: 'Linie quer, keine Ecke oben, das Paar hinten',
      bild:
        'Genau zwei der vier oberen Kanten zeigen die Farbe der Oberseite nach oben, und sie liegen einander gegenüber; Lektion 5 nennt dieses Bild die Linie. Keine der vier oberen Ecken zeigt die Farbe nach oben, und genau eine Seitenfläche zeigt in ihrer obersten Reihe die Oberfarbe gleich dreimal.\n\n' +
        'Drehe die obere Ebene, bis diese eine Seitenfläche hinten liegt. Die Linie liegt dann quer vor dir, von links nach rechts. Das Paar im Namen sind die beiden Ecken hinten: Sie zeigen ihre Oberfarbe beide nach hinten, und die Kante dazwischen tut es auch.',
      erklaerung:
        'Zehn Züge über die vordere, die rechte und die obere Seite, und sie beginnt mit denselben vier Zügen wie die Folge von «Linie quer, zwei Ecken rechts, die Farben nach links», eine der drei kürzesten des ganzen vollen Umfangs.\n\n' +
        'Die Folge vertauscht die vier oberen Ecken. Wie die oberen Kanten danach liegen, sagt dieser Fall nicht zu; das ordnet das Setzen. Die Alternative daneben ist dieselbe Bewegung für die linke Hand.',
    },
    lineOneUpFrontRightLengthwise: {
      name: 'Linie längs, eine Ecke vorn rechts',
      bild:
        'Genau zwei der vier oberen Kanten zeigen die Farbe der Oberseite nach oben, und sie liegen einander gegenüber; Lektion 5 nennt dieses Bild die Linie. Nur eine der vier oberen Ecken zeigt die Farbe ebenfalls nach oben, und genau eine Seitenfläche zeigt in ihrer obersten Reihe gar keine Oberfarbe. Mit dieser einen Seitenfläche vorn liegt die fertige Ecke vorn rechts.\n\n' +
        'Drehe die obere Ebene, bis diese eine Seitenfläche vorn liegt. Die fertige Ecke liegt dann vorn rechts, und die Linie liegt längs vor dir, von vorn nach hinten. Liegt die fertige Ecke vorn links, ist es der gespiegelte Fall und nicht dieser.',
      erklaerung:
        'Es ist der gespiegelte Fall zu «Linie längs, eine Ecke vorn links», und die Folge ist dessen Spiegelung: Wer sie dort gelernt hat, führt hier dieselbe Bewegung mit der linken Hand aus. Zehn Züge über die vordere, die linke und die obere Seite.\n\n' +
        'Die Alternative daneben ist ebenso die Spiegelung der Alternative von dort.',
    },
    lineNoneUpSidePairsLengthwise: {
      name: 'Linie längs, keine Ecke oben, zwei Paare seitlich',
      bild:
        'Genau zwei der vier oberen Kanten zeigen die Farbe der Oberseite nach oben, und sie liegen einander gegenüber; Lektion 5 nennt dieses Bild die Linie. Keine der vier oberen Ecken zeigt die Farbe nach oben. Zwei einander gegenüberliegende Seitenflächen zeigen in ihrer obersten Reihe die Oberfarbe gleich dreimal, die beiden anderen gar nicht.\n\n' +
        'Drehe die obere Ebene, bis die beiden Seitenflächen ohne Oberfarbe vorn und hinten liegen. Die Linie liegt dann längs vor dir, von vorn nach hinten. Welche der beiden vorn liegt, spielt keine Rolle: Der Fall sieht nach einer halben Drehung genau so aus wie zuvor. Die beiden Paare im Namen sind die Ecken rechts und die Ecken links: Rechts zeigen beide ihre Oberfarbe nach rechts, links beide nach links, und auf beiden Seiten tut es auch die Kante dazwischen.',
      erklaerung:
        'Elf Züge über die vordere, die rechte und die obere Seite.\n\n' +
        'Die Folge kippt die beiden Kanten, deren Farbe der Oberseite noch nicht nach oben zeigt, und dreht die vier Ecken nach oben; aus der Linie wird das Kreuz, und drei der oberen Kanten haben danach den Platz gewechselt. Wo die vier oberen Ecken liegen, ordnet das Setzen. Die Alternative daneben ist dieselbe Bewegung für die linke Hand.',
    },
    dotAllUp: {
      name: 'Punkt, alle vier Ecken oben',
      bild:
        'Keine der vier oberen Kanten zeigt die Farbe der Oberseite nach oben; vom Kreuz ist oben allein die Mitte zu sehen, und Lektion 5 nennt dieses Bild den Punkt. Alle vier oberen Ecken zeigen die Farbe dagegen bereits nach oben. Jede der vier Seitenflächen trägt in ihrer obersten Reihe genau einmal die Farbe der Oberseite, nämlich an ihrer Kante.\n\n' +
        'Hier ist nichts auszurichten. Der Fall sieht aus jeder Haltung gleich aus, und die Folge wirkt aus jeder.',
      erklaerung:
        'Es ist der einzige dieser acht Fälle, bei dem allein die Kanten zu kippen sind. Die Folge des Punktes aus dem geführten Umfang führt hier nicht in einem Blick zum Ziel: Sie kippt die Kanten und verdreht dabei die Ecken, und die zeigen hier bereits nach oben.\n\n' +
        'Dreizehn Züge, und sie kommt mit drei Seiten aus. Folgen mit zwölf Zügen gibt es auch, das Programm führt keine: Die mit den wenigsten Seiten greifen vier und drehen zweimal zwei gegenüberliegende Seiten zugleich, jedes Mal im Raum gegeneinander. Die Folge mit dreizehn Zügen versetzt alle vier oberen Ecken, und die vier Kanten oben wechseln ebenfalls den Platz; wo die Steine danach liegen, ordnet das Setzen. Die Alternative daneben ist dieselbe Bewegung für die linke Hand.',
    },
    dotTwoUpFrontSplit: {
      name: 'Punkt, zwei Ecken vorn, die Farben zur Seite',
      bild:
        'Keine der vier oberen Kanten zeigt die Farbe der Oberseite nach oben; vom Kreuz ist oben allein die Mitte zu sehen, und Lektion 5 nennt dieses Bild den Punkt. Zwei der vier oberen Ecken zeigen die Farbe bereits nach oben, und sie liegen nebeneinander; die beiden anderen zeigen ihre Oberfarbe an zwei einander gegenüberliegenden Seitenflächen.\n\n' +
        'Drehe die obere Ebene, bis die beiden fertigen Ecken vorn liegen. Rechts und links trägt die oberste Reihe dann zweimal die Farbe der Oberseite, vorn und hinten nur einmal, nämlich an der Kante. Liegen die fertigen Ecken hinten, ist es dasselbe Bild in der falschen Haltung.',
      erklaerung:
        'Elf Züge über die rechte, die hintere und die obere Seite. Sie kippt die vier Kanten und dreht die beiden hinteren Ecken in einem Durchgang; ein zweiter ist für diesen Fall nicht zu lernen.\n\n' +
        'Nach der Folge haben drei der oberen Kanten den Platz gewechselt; wo die Steine liegen, ordnet das Setzen. Die Alternative daneben ist dieselbe Bewegung für die linke Hand.',
    },
    dotTwoUpFrontShared: {
      name: 'Punkt, zwei Ecken vorn, die Farben nach hinten',
      bild:
        'Keine der vier oberen Kanten zeigt die Farbe der Oberseite nach oben; vom Kreuz ist oben allein die Mitte zu sehen, und Lektion 5 nennt dieses Bild den Punkt. Zwei der vier oberen Ecken zeigen die Farbe bereits nach oben, und sie liegen nebeneinander; die beiden anderen zeigen ihre Oberfarbe auf dieselbe Seitenfläche.\n\n' +
        'Drehe die obere Ebene, bis diese eine Seitenfläche hinten liegt. Ihre oberste Reihe trägt dann dreimal die Farbe der Oberseite, die drei anderen je einmal.',
      erklaerung:
        'Zwölf Züge über die vordere, die rechte und die obere Seite, und damit einer mehr als bei den meisten der acht Fälle mit dem Punkt. Folgen mit elf Zügen gibt es auch aus derselben Haltung, sie greifen aber mindestens vier Seiten statt drei; aus drei Seiten ohne die untere ist zwölf das Kürzeste.\n\n' +
        'Was die Folge mit den Ecken und Kanten oben anstellt, sagt dieser Fall nicht zu; das ordnet das Setzen. Die Alternative daneben ist dieselbe Bewegung für die linke Hand.',
    },
    dotTwoUpDiagonal: {
      name: 'Punkt, zwei Ecken über Eck',
      bild:
        'Keine der vier oberen Kanten zeigt die Farbe der Oberseite nach oben; vom Kreuz ist oben allein die Mitte zu sehen, und Lektion 5 nennt dieses Bild den Punkt. Zwei der vier oberen Ecken zeigen die Farbe bereits nach oben, und sie liegen einander diagonal gegenüber; die beiden anderen zeigen ihre Oberfarbe an zwei benachbarten Seitenflächen.\n\n' +
        'Drehe die obere Ebene, bis die oberste Reihe hinten und links zweimal die Farbe der Oberseite trägt und vorn und rechts nur einmal. Die fertigen Ecken liegen dann vorn rechts und hinten links; liegt nur eine fertige Ecke vorn rechts, genügt das nicht, denn in der Hälfte dieser Haltungen trifft die Folge daneben.',
      erklaerung:
        'Elf Züge über die rechte, die hintere und die obere Seite. Die gespiegelte Fassung steht hier nicht als Alternative: Sie verlangt die fertigen Ecken in der anderen Diagonale.\n\n' +
        'Nach der Folge haben drei der oberen Kanten den Platz gewechselt; wo die Steine liegen, ordnet das Setzen. Die Alternative daneben greift dieselbe Haltung mit der linken und der vorderen Seite.',
    },
    dotOneUpFrontLeft: {
      name: 'Punkt, eine Ecke vorn links',
      bild:
        'Keine der vier oberen Kanten zeigt die Farbe der Oberseite nach oben; vom Kreuz ist oben allein die Mitte zu sehen, und Lektion 5 nennt dieses Bild den Punkt. Nur eine der vier oberen Ecken zeigt die Farbe bereits nach oben, und genau eine Seitenfläche trägt die Farbe der Oberseite in ihrer obersten Reihe nur an ihrer Kante; die drei anderen tragen sie zusätzlich an einer Ecke. Mit dieser einen Seitenfläche vorn liegt die fertige Ecke vorn links.\n\n' +
        'Drehe die obere Ebene, bis diese eine Seitenfläche vorn liegt. Die fertige Ecke liegt dann vorn links. Liegt sie vorn rechts, ist es der gespiegelte Fall «Punkt, eine Ecke vorn rechts» und nicht dieser.',
      erklaerung:
        'Elf Züge über die linke, die hintere und die obere Seite. Hier greift die linke Hand; den gespiegelten Fall «Punkt, eine Ecke vorn rechts» löst die gespiegelte Folge.\n\n' +
        "Die Folge versetzt alle vier oberen Ecken, und die vier Kanten oben wechseln ebenfalls den Platz. Die Alternative daneben greift dieselbe Haltung mit der rechten Hand; die Spiegelung dieser Folge ist sie nicht, denn die löst den gespiegelten Fall. Die Alternative unterscheidet sich von der Folge des gespiegelten Falls in einem einzigen Zug, dem sechsten: B' statt B.",
    },
    dotOneUpFrontRight: {
      name: 'Punkt, eine Ecke vorn rechts',
      bild:
        'Keine der vier oberen Kanten zeigt die Farbe der Oberseite nach oben; vom Kreuz ist oben allein die Mitte zu sehen, und Lektion 5 nennt dieses Bild den Punkt. Nur eine der vier oberen Ecken zeigt die Farbe bereits nach oben, und genau eine Seitenfläche trägt die Farbe der Oberseite in ihrer obersten Reihe nur an ihrer Kante; die drei anderen tragen sie zusätzlich an einer Ecke. Mit dieser einen Seitenfläche vorn liegt die fertige Ecke vorn rechts.\n\n' +
        'Drehe die obere Ebene, bis diese eine Seitenfläche vorn liegt. Die fertige Ecke liegt dann vorn rechts. Liegt sie vorn links, ist es der gespiegelte Fall «Punkt, eine Ecke vorn links» und nicht dieser.',
      erklaerung:
        'Es ist der gespiegelte Fall zu dem mit der fertigen Ecke vorn links, und die Folge ist dessen Spiegelung: Wer sie dort gelernt hat, führt hier dieselbe Bewegung mit der rechten Hand aus. Elf Züge über die rechte, die hintere und die obere Seite.\n\n' +
        'Die Folge versetzt alle vier oberen Ecken, und die vier Kanten oben wechseln ebenfalls den Platz. Die Alternative daneben ist ebenso die Spiegelung der Alternative von dort.',
    },
    dotNoneUpBackPair: {
      name: 'Punkt, keine Ecke oben, das Paar hinten',
      bild:
        'Keine der vier oberen Kanten zeigt die Farbe der Oberseite nach oben; vom Kreuz ist oben allein die Mitte zu sehen, und Lektion 5 nennt dieses Bild den Punkt. Auch keine der vier oberen Ecken zeigt die Farbe nach oben. Genau eine Seitenfläche trägt die Farbe der Oberseite in ihrer obersten Reihe nur an ihrer Kante, eine zusätzlich an beiden Ecken, die beiden anderen zusätzlich an einer.\n\n' +
        'Drehe die obere Ebene, bis die Seitenfläche, die die Farbe auch an beiden Ecken trägt, hinten liegt. Vorn liegt dann die, die sie allein an ihrer Kante trägt. Das Paar im Namen sind die beiden Ecken hinten: Sie zeigen ihre Oberfarbe beide nach hinten, und die Kante dazwischen tut es auch.',
      erklaerung:
        'Elf Züge über die rechte, die hintere und die obere Seite; kürzer geht es aus keiner Haltung.\n\n' +
        'Nach der Folge haben die vier Kanten oben den Platz gewechselt; wo Ecken und Kanten liegen, ordnet das Setzen. Die Alternative daneben ist dieselbe Bewegung für die linke Hand.',
    },
    dotNoneUpSidePairs: {
      name: 'Punkt, keine Ecke oben, zwei Paare seitlich',
      bild:
        'Keine der vier oberen Kanten zeigt die Farbe der Oberseite nach oben; vom Kreuz ist oben allein die Mitte zu sehen, und Lektion 5 nennt dieses Bild den Punkt. Auch keine der vier oberen Ecken zeigt die Farbe nach oben. Zwei einander gegenüberliegende Seitenflächen tragen in ihrer obersten Reihe dreimal die Farbe der Oberseite, die beiden anderen nur einmal, nämlich an ihrer Kante.\n\n' +
        'Drehe die obere Ebene, bis die beiden Seitenflächen, die die Farbe der Oberseite nur an ihrer Kante tragen, vorn und hinten liegen. Die beiden, die sie dreimal tragen, liegen dann links und rechts. Welche von beiden vorn liegt, spielt keine Rolle: Der Fall sieht nach einer halben Drehung genau so aus wie zuvor. Die beiden Paare im Namen sind die Ecken rechts und die Ecken links: Rechts zeigen beide ihre Oberfarbe nach rechts, links beide nach links, und auf beiden Seiten tut es auch die Kante dazwischen.',
      erklaerung:
        'Elf Züge über die rechte, die vordere und die obere Seite. Weil der Fall nach einer halben Drehung gleich aussieht, kommt er halb so oft vor wie sechs der übrigen sieben; der Fall mit allen vier Ecken oben sieht nach jeder Drehung gleich aus und kommt nur ein Viertel so oft vor.\n\n' +
        'Nach der Folge haben die vier Kanten oben den Platz gewechselt; wo die Steine liegen, ordnet das Setzen. Die Alternative daneben greift dieselbe Haltung mit der hinteren statt der vorderen Seite.',
    },
    angleAllUp: {
      name: 'Winkel, alle vier Ecken oben',
      bild:
        'Genau zwei der vier oberen Kanten zeigen die Farbe der Oberseite nach oben, und sie liegen nebeneinander; Lektion 5 nennt dieses Bild den Winkel. Alle vier oberen Ecken zeigen die Farbe bereits nach oben, und deshalb trägt keine Seitenfläche an ihren Ecken auch nur ein Feld in der Oberfarbe.\n\n' +
        'Drehe die obere Ebene, bis die beiden Kanten, deren Farbe der Oberseite noch nicht nach oben zeigt, vorn und rechts liegen. Genau diese beiden Seitenflächen tragen dann in ihrer obersten Reihe je ein einziges Feld in der Farbe der Oberseite, links und hinten keines.',
      erklaerung:
        'Neun Züge über die hintere, die rechte und die vordere Seite. Es ist der dritte und letzte Fall, bei dem allein die Kanten zu kippen sind, und wie die beiden anderen braucht er eine eigene Folge: Die Folge des Kantenkippens aus Lektion 5 verdrehte hier die Ecken, die bereits nach oben zeigen.\n\n' +
        'Nach der Folge dieses Falls haben drei der oberen Kanten den Platz gewechselt. Die Alternative daneben greift mit der linken Hand und nimmt dafür zwei Züge mehr.',
    },
    angleTwoUpBackSplitRight: {
      name: 'Winkel hinten links, zwei Ecken hinten, die Farben zur Seite',
      bild:
        'Genau zwei der vier oberen Kanten zeigen die Farbe der Oberseite nach oben, und sie liegen nebeneinander; Lektion 5 nennt dieses Bild den Winkel. Zwei der vier oberen Ecken zeigen die Farbe bereits nach oben, und sie liegen nebeneinander; die beiden anderen zeigen ihre Oberfarbe voneinander weg, jede auf die Seitenfläche, die sie nicht mit der anderen teilt. Die Ecke zwischen den beiden Kanten, deren Farbe der Oberseite noch nicht nach oben zeigt, ist eine der beiden verdrehten. Mit diesen beiden Kanten vorn und rechts liegen die beiden fertigen Ecken hinten.\n\n' +
        'Drehe die obere Ebene, bis die beiden Kanten, deren Farbe der Oberseite noch nicht nach oben zeigt, vorn und rechts liegen. Die beiden fertigen Ecken liegen dann hinten, rechts trägt die oberste Reihe zwei Felder in der Farbe der Oberseite und hinten kein einziges. Liegt dann eine fertige Ecke vorn links, ist es der gespiegelte Fall «Winkel hinten rechts, zwei Ecken hinten, die Farben zur Seite» und nicht dieser.',
      erklaerung:
        'Neun Züge über die hintere, die rechte und die obere Seite, und es ist zugleich die kürzeste Folge, die es für diesen Fall überhaupt gibt.\n\n' +
        'Über die Kanten und die Ecken sagt dieser Fall nichts zu, was über seine Pflicht hinausginge; wo sie danach liegen, ordnet das Setzen. Die Alternative daneben greift dieselbe Haltung mit der linken Hand.',
    },
    angleTwoUpRightSharedLeft: {
      name: 'Winkel hinten rechts, zwei Ecken rechts, die Farben nach links',
      bild:
        'Genau zwei der vier oberen Kanten zeigen die Farbe der Oberseite nach oben, und sie liegen nebeneinander; Lektion 5 nennt dieses Bild den Winkel. Zwei der vier oberen Ecken zeigen die Farbe bereits nach oben, und sie liegen nebeneinander; die beiden anderen zeigen ihre Oberfarbe auf dieselbe Seitenfläche, und weil auch deren Kante sie zur Seite zeigt, trägt ihre oberste Reihe die Farbe dreimal. Die Ecke zwischen den beiden Kanten, deren Farbe der Oberseite noch nicht nach oben zeigt, ist eine der beiden verdrehten. Mit der Seitenfläche mit den drei Feldern links liegen diese beiden Kanten vorn und links.\n\n' +
        'Drehe die obere Ebene, bis diese eine Seitenfläche links liegt. Die beiden fertigen Ecken liegen dann rechts nebeneinander, und die beiden Kanten, deren Farbe der Oberseite noch nicht nach oben zeigt, liegen vorn und links.',
      erklaerung:
        'Sechs Züge über die vordere, die linke und die obere Seite, und damit gleichauf mit dem gespiegelten Fall die kürzeste Folge dieses Kantenbildes. Sie ist die Spiegelung der Folge von «Der Winkel» im geführten Umfang, und sie leistet hier mehr als dort: Sie dreht die Ecken gleich mit nach oben.\n\n' +
        'Die Folge versetzt alle vier oberen Ecken, und drei der oberen Kanten wechseln ebenfalls den Platz. Die Alternative daneben greift dieselbe Haltung mit der rechten Hand und nimmt dafür zwei Züge mehr.',
    },
    angleTwoUpDiagonalFrontLeftLeft: {
      name: 'Winkel hinten rechts, zwei Ecken über Eck ab vorn links',
      bild:
        'Genau zwei der vier oberen Kanten zeigen die Farbe der Oberseite nach oben, und sie liegen nebeneinander; Lektion 5 nennt dieses Bild den Winkel. Zwei der vier oberen Ecken zeigen die Farbe bereits nach oben, und sie liegen einander diagonal gegenüber; die beiden anderen zeigen ihre Oberfarbe an zwei benachbarten Seitenflächen. Jede der vier Seitenflächen trägt oben genau ein Feld in der Farbe der Oberseite, und die Ecke zwischen den beiden Kanten, deren Farbe der Oberseite noch nicht nach oben zeigt, ist eine der beiden fertigen.\n\n' +
        'Drehe die obere Ebene, bis die beiden Kanten, deren Farbe der Oberseite noch nicht nach oben zeigt, vorn und links liegen. Eine der beiden fertigen Ecken liegt dann vorn links, die andere hinten rechts.',
      erklaerung:
        'Neun Züge über die hintere, die rechte und die obere Seite, und es ist zugleich die kürzeste Folge, die es für diesen Fall überhaupt gibt. Sie arbeitet hinten rechts, auf der Seite des Winkels, denn dort liegt die zweite fertige Ecke.\n\n' +
        'Die Folge versetzt alle vier oberen Ecken, und drei der oberen Kanten wechseln ebenfalls den Platz. Die Alternative daneben greift dieselbe Haltung mit der linken Hand und nimmt dafür einen Zug mehr.',
    },
    angleOneUpBackLeftRight: {
      name: 'Winkel hinten links, eine Ecke hinten links',
      bild:
        'Genau zwei der vier oberen Kanten zeigen die Farbe der Oberseite nach oben, und sie liegen nebeneinander; Lektion 5 nennt dieses Bild den Winkel. Nur eine der vier oberen Ecken zeigt die Farbe ebenfalls nach oben. Von den vier Seitenflächen zeigt eine in ihrer obersten Reihe gar kein Feld in der Farbe der Oberseite, die daneben genau eines, und die beiden übrigen je zwei. Die fertige Ecke liegt zwischen den beiden erstgenannten. Mit der Seitenfläche mit dem einen Feld hinten liegt die leere Seitenfläche links.\n\n' +
        'Drehe die obere Ebene, bis die Seitenfläche mit dem einen Feld hinten liegt. Die leere Seitenfläche liegt dann links, die fertige Ecke hinten links, und die beiden Kanten, deren Farbe der Oberseite noch nicht nach oben zeigt, liegen vorn und rechts. Liegt die leere Seitenfläche rechts, ist es der gespiegelte Fall «Winkel hinten rechts, eine Ecke hinten rechts» und nicht dieser.',
      erklaerung:
        'Sieben Züge über die hintere, die vordere und die rechte Seite, und es ist zugleich die kürzeste Folge, die es für diesen Fall überhaupt gibt.\n\n' +
        'Die Folge versetzt alle vier oberen Ecken. Die Alternative daneben greift dieselbe Haltung mit der linken Hand und nimmt dafür einen Zug mehr.',
    },
    angleTwoUpBackSplitLeft: {
      name: 'Winkel hinten rechts, zwei Ecken hinten, die Farben zur Seite',
      bild:
        'Genau zwei der vier oberen Kanten zeigen die Farbe der Oberseite nach oben, und sie liegen nebeneinander; Lektion 5 nennt dieses Bild den Winkel. Zwei der vier oberen Ecken zeigen die Farbe bereits nach oben, und sie liegen nebeneinander; die beiden anderen zeigen ihre Oberfarbe voneinander weg, jede auf die Seitenfläche, die sie nicht mit der anderen teilt. Die Ecke zwischen den beiden Kanten, deren Farbe der Oberseite noch nicht nach oben zeigt, ist eine der beiden verdrehten. Mit diesen beiden Kanten vorn und links liegen die beiden fertigen Ecken hinten.\n\n' +
        'Drehe die obere Ebene, bis die beiden Kanten, deren Farbe der Oberseite noch nicht nach oben zeigt, vorn und links liegen. Die beiden fertigen Ecken liegen dann hinten, links trägt die oberste Reihe zwei Felder in der Farbe der Oberseite und hinten kein einziges. Liegt dann eine fertige Ecke vorn rechts, ist es der gespiegelte Fall «Winkel hinten links, zwei Ecken hinten, die Farben zur Seite» und nicht dieser.',
      erklaerung:
        'Es ist der gespiegelte Fall zu «Winkel hinten links, zwei Ecken hinten, die Farben zur Seite», und die Folge ist dessen Spiegelung: Wer sie dort gelernt hat, führt hier dieselbe Bewegung mit der linken Hand aus. Neun Züge über die hintere, die linke und die obere Seite.\n\n' +
        'Die Alternative daneben ist ebenso die Spiegelung der Alternative von dort.',
    },
    angleTwoUpDiagonalFrontRightRight: {
      name: 'Winkel hinten links, zwei Ecken über Eck ab vorn rechts',
      bild:
        'Genau zwei der vier oberen Kanten zeigen die Farbe der Oberseite nach oben, und sie liegen nebeneinander; Lektion 5 nennt dieses Bild den Winkel. Zwei der vier oberen Ecken zeigen die Farbe bereits nach oben, und sie liegen einander diagonal gegenüber; die beiden anderen zeigen ihre Oberfarbe an zwei benachbarten Seitenflächen. Die Ecke zwischen den beiden Kanten, deren Farbe der Oberseite noch nicht nach oben zeigt, ist eine der beiden fertigen, und zwei benachbarte Seitenflächen tragen in ihrer obersten Reihe je zwei Felder in der Farbe der Oberseite, die beiden anderen kein einziges.\n\n' +
        'Drehe die obere Ebene, bis die beiden Kanten, deren Farbe der Oberseite noch nicht nach oben zeigt, vorn und rechts liegen. Vorn und rechts trägt die oberste Reihe dann je zwei Felder in der Farbe der Oberseite, links und hinten kein einziges.',
      erklaerung:
        'Acht Züge über die vordere, die rechte und die obere Seite.\n\n' +
        'Nach der Folge haben drei der oberen Kanten den Platz gewechselt. Die Alternative daneben greift dieselbe Haltung mit der linken Hand und nimmt dafür einen Zug mehr.',
    },
    angleTwoUpLeftSharedRight: {
      name: 'Winkel hinten links, zwei Ecken links, die Farben nach rechts',
      bild:
        'Genau zwei der vier oberen Kanten zeigen die Farbe der Oberseite nach oben, und sie liegen nebeneinander; Lektion 5 nennt dieses Bild den Winkel. Zwei der vier oberen Ecken zeigen die Farbe bereits nach oben, und sie liegen nebeneinander; die beiden anderen zeigen ihre Oberfarbe auf dieselbe Seitenfläche, und weil auch deren Kante sie zur Seite zeigt, trägt ihre oberste Reihe die Farbe dreimal. Die Ecke zwischen den beiden Kanten, deren Farbe der Oberseite noch nicht nach oben zeigt, ist eine der beiden verdrehten. Mit der Seitenfläche mit den drei Feldern rechts liegen diese beiden Kanten vorn und rechts.\n\n' +
        'Drehe die obere Ebene, bis diese eine Seitenfläche rechts liegt. Die beiden fertigen Ecken liegen dann links nebeneinander, und die beiden Kanten, deren Farbe der Oberseite noch nicht nach oben zeigt, liegen vorn und rechts.',
      erklaerung:
        'Es ist der gespiegelte Fall zu «Winkel hinten rechts, zwei Ecken rechts, die Farben nach links», und die Folge ist dessen Spiegelung. Sie ist zugleich genau die Folge von «Der Winkel» im geführten Umfang: Wer sie von dort kennt, kann sie hier unverändert anwenden und dreht die Ecken gleich mit nach oben. Sechs Züge über die vordere, die rechte und die obere Seite.\n\n' +
        'Die Folge versetzt alle vier oberen Ecken, und drei der oberen Kanten wechseln ebenfalls den Platz. Die Alternative daneben ist die Spiegelung der Alternative beim gespiegelten Fall.',
    },
    angleOneUpBackRightLeft: {
      name: 'Winkel hinten rechts, eine Ecke hinten rechts',
      bild:
        'Genau zwei der vier oberen Kanten zeigen die Farbe der Oberseite nach oben, und sie liegen nebeneinander; Lektion 5 nennt dieses Bild den Winkel. Nur eine der vier oberen Ecken zeigt die Farbe ebenfalls nach oben. Von den vier Seitenflächen zeigt eine in ihrer obersten Reihe gar kein Feld in der Farbe der Oberseite, die daneben genau eines, und die beiden übrigen je zwei. Die fertige Ecke liegt zwischen den beiden erstgenannten. Mit der Seitenfläche mit dem einen Feld hinten liegt die leere Seitenfläche rechts.\n\n' +
        'Drehe die obere Ebene, bis die Seitenfläche mit dem einen Feld hinten liegt. Die leere Seitenfläche liegt dann rechts, die fertige Ecke hinten rechts, und die beiden Kanten, deren Farbe der Oberseite noch nicht nach oben zeigt, liegen vorn und links. Liegt die leere Seitenfläche links, ist es der gespiegelte Fall «Winkel hinten links, eine Ecke hinten links» und nicht dieser.',
      erklaerung:
        'Es ist der gespiegelte Fall zu «Winkel hinten links, eine Ecke hinten links», und die Folge ist dessen Spiegelung: Wer sie dort gelernt hat, führt hier dieselbe Bewegung mit der linken Hand aus. Sieben Züge über die hintere, die vordere und die linke Seite.\n\n' +
        'Die Folge versetzt alle vier oberen Ecken auch hier. Die Alternative daneben ist ebenso die Spiegelung der Alternative von dort.',
    },
    angleTwoUpFrontSharedLeft: {
      name: 'Winkel hinten rechts, zwei Ecken vorn, die Farben nach hinten',
      bild:
        'Genau zwei der vier oberen Kanten zeigen die Farbe der Oberseite nach oben, und sie liegen nebeneinander; Lektion 5 nennt dieses Bild den Winkel. Zwei der vier oberen Ecken zeigen die Farbe bereits nach oben, und sie liegen nebeneinander; die beiden anderen zeigen ihre Oberfarbe auf dieselbe Seitenfläche. Die Ecke zwischen den beiden Kanten, deren Farbe der Oberseite noch nicht nach oben zeigt, ist eine der beiden fertigen. Mit diesen beiden Kanten vorn und links liegen die beiden fertigen Ecken vorn.\n\n' +
        'Drehe die obere Ebene, bis die beiden Kanten, deren Farbe der Oberseite noch nicht nach oben zeigt, vorn und links liegen. Die beiden fertigen Ecken liegen dann vorn, und hinten trägt die oberste Reihe zwei Felder in der Farbe der Oberseite, rechts kein einziges. Liegt dann eine fertige Ecke hinten links, ist es der gespiegelte Fall «Winkel hinten links, zwei Ecken vorn, die Farben nach hinten» und nicht dieser.',
      erklaerung:
        'Elf Züge über die vordere, die rechte und die obere Seite. Aus drei Seiten ohne die untere ist es die kürzeste Folge für diesen Fall; eine mit zehn Zügen gibt es, auch aus derselben Haltung, sie greift aber vier Seiten samt der unteren. Gleichauf mit der Folge des gespiegelten Falls ist sie die längste der dreizehn Folgen des Winkels mit zwei oder vier Ecken oben; den Zug mehr kostet der Verzicht auf die untere Seite.\n\n' +
        'Über die Kanten und die Ecken sagt dieser Fall nichts zu, was über seine Pflicht hinausginge; wo sie danach liegen, ordnet das Setzen. Die Alternative daneben greift dieselbe Haltung mit der linken Hand, gleich lang.',
    },
    angleOneUpBackRightRight: {
      name: 'Winkel hinten links, eine Ecke hinten rechts',
      bild:
        'Genau zwei der vier oberen Kanten zeigen die Farbe der Oberseite nach oben, und sie liegen nebeneinander; Lektion 5 nennt dieses Bild den Winkel. Nur eine der vier oberen Ecken zeigt die Farbe ebenfalls nach oben. Von den vier Seitenflächen zeigt eine in ihrer obersten Reihe gar kein Feld in der Farbe der Oberseite, die daneben genau eines, und die beiden übrigen je zwei. Die fertige Ecke liegt an der leeren Seitenfläche, und zwar an dem Ende, das von der mit dem einen Feld weg zeigt. Mit der leeren Seitenfläche hinten liegt die fertige Ecke hinten rechts.\n\n' +
        'Drehe die obere Ebene, bis die leere Seitenfläche hinten liegt. Die Seitenfläche mit dem einen Feld liegt dann links, die fertige Ecke hinten rechts, und die beiden Kanten, deren Farbe der Oberseite noch nicht nach oben zeigt, liegen vorn und rechts. Liegt die fertige Ecke hinten links, ist es der gespiegelte Fall «Winkel hinten rechts, eine Ecke hinten links» und nicht dieser.',
      erklaerung:
        'Sieben Züge über die hintere, die vordere und die rechte Seite, und es ist zugleich die kürzeste Folge, die es für diesen Fall überhaupt gibt.\n\n' +
        'Nach der Folge haben drei der oberen Kanten den Platz gewechselt. Die Alternative daneben greift dieselbe Haltung mit der linken Hand und nimmt dafür drei Züge mehr.',
    },
    angleTwoUpDiagonalFrontRightLeft: {
      name: 'Winkel hinten rechts, zwei Ecken über Eck ab vorn rechts',
      bild:
        'Genau zwei der vier oberen Kanten zeigen die Farbe der Oberseite nach oben, und sie liegen nebeneinander; Lektion 5 nennt dieses Bild den Winkel. Zwei der vier oberen Ecken zeigen die Farbe bereits nach oben, und sie liegen einander diagonal gegenüber; die beiden anderen zeigen ihre Oberfarbe an zwei benachbarten Seitenflächen. Die Ecke zwischen den beiden Kanten, deren Farbe der Oberseite noch nicht nach oben zeigt, ist eine der beiden verdrehten. Mit diesen beiden Kanten vorn und links trägt die rechte Seitenfläche in ihrer obersten Reihe kein Feld in der Farbe der Oberseite.\n\n' +
        'Drehe die obere Ebene, bis die beiden Kanten, deren Farbe der Oberseite noch nicht nach oben zeigt, vorn und links liegen. Eine der beiden fertigen Ecken liegt dann vorn rechts, die andere hinten links, und rechts trägt die oberste Reihe kein einziges Feld in der Farbe der Oberseite. Trägt dann die oberste Reihe hinten kein Feld in der Farbe der Oberseite, ist es der gespiegelte Fall «Winkel hinten links, zwei Ecken über Eck ab vorn links» und nicht dieser.',
      erklaerung:
        'Zehn Züge über die vordere, die rechte und die obere Seite, und es ist zugleich die kürzeste Folge, die es für diesen Fall überhaupt gibt.\n\n' +
        'Die Folge versetzt alle vier oberen Ecken, und die vier Kanten oben wechseln ebenfalls den Platz. Die Alternative daneben greift dieselbe Haltung mit der linken Hand, gleich lang.',
    },
    angleOneUpFrontLeftLeft: {
      name: 'Winkel hinten rechts, eine Ecke vorn links',
      bild:
        'Genau zwei der vier oberen Kanten zeigen die Farbe der Oberseite nach oben, und sie liegen nebeneinander; Lektion 5 nennt dieses Bild den Winkel. Nur eine der vier oberen Ecken zeigt die Farbe ebenfalls nach oben. Keine Seitenfläche bleibt in ihrer obersten Reihe ganz ohne die Farbe der Oberseite: Eine trägt sie allein in der Mitte, eine zweite zweimal, die beiden übrigen je einmal an einer Ecke. Mit der Seitenfläche vorn, die die Farbe allein in der Mitte trägt, liegen die mit den beiden Feldern links und die fertige Ecke vorn links.\n\n' +
        'Drehe die obere Ebene, bis die Seitenfläche mit dem einzelnen Feld in der Mitte vorn liegt. Die Seitenfläche mit den beiden Feldern liegt dann links, die fertige Ecke vorn links, und die beiden Kanten, deren Farbe der Oberseite noch nicht nach oben zeigt, liegen vorn und links. Liegt die fertige Ecke vorn rechts, ist es der Fall «Winkel hinten rechts, eine Ecke vorn rechts» und nicht dieser.',
      erklaerung:
        'Zehn Züge über die vordere, die linke und die obere Seite, und es ist zugleich die kürzeste Folge, die es für diesen Fall überhaupt gibt.\n\n' +
        'Über die Kanten und die Ecken sagt dieser Fall nichts zu, was über seine Pflicht hinausginge; wo sie danach liegen, ordnet das Setzen. Die Alternative daneben greift dieselbe Haltung mit der rechten Hand und nimmt dafür einen Zug mehr.',
    },
    angleOneUpFrontLeftRight: {
      name: 'Winkel hinten links, eine Ecke vorn links',
      bild:
        'Genau zwei der vier oberen Kanten zeigen die Farbe der Oberseite nach oben, und sie liegen nebeneinander; Lektion 5 nennt dieses Bild den Winkel. Nur eine der vier oberen Ecken zeigt die Farbe ebenfalls nach oben. Keine Seitenfläche bleibt in ihrer obersten Reihe ganz ohne die Farbe der Oberseite: Eine trägt sie allein in der Mitte, eine zweite zweimal, die beiden übrigen je einmal an einer Ecke. Mit der Seitenfläche vorn, die die Farbe allein in der Mitte trägt, liegen die mit den beiden Feldern rechts und die fertige Ecke vorn links.\n\n' +
        'Drehe die obere Ebene, bis die Seitenfläche mit dem einzelnen Feld in der Mitte vorn liegt. Die Seitenfläche mit den beiden Feldern liegt dann rechts, die fertige Ecke vorn links, und die beiden Kanten, deren Farbe der Oberseite noch nicht nach oben zeigt, liegen vorn und rechts. Liegt die fertige Ecke vorn rechts, ist es der Fall «Winkel hinten links, eine Ecke vorn rechts» und nicht dieser.',
      erklaerung:
        'Elf Züge über die vordere, die linke und die obere Seite, und es ist zugleich die kürzeste Folge, die es für diesen Fall überhaupt gibt. Sie ist, gleichauf mit der Folge des gespiegelten Falls, die längste der acht Folgen des Winkels mit einer Ecke oben.\n\n' +
        'Danach steht jede der vier oberen Ecken an derselben Stelle wie vorher. Die Alternative daneben greift dieselbe Haltung mit der rechten Hand, nimmt dafür einen Zug mehr und arbeitet über die hintere Seite statt über die obere.',
    },
    angleNoneUpBackPairLeft: {
      name: 'Winkel hinten rechts, keine Ecke oben, das Paar hinten',
      bild:
        'Genau zwei der vier oberen Kanten zeigen die Farbe der Oberseite nach oben, und sie liegen nebeneinander; Lektion 5 nennt dieses Bild den Winkel. Keine der vier oberen Ecken zeigt die Farbe nach oben. Von den vier Seitenflächen zeigen zwei in ihrer obersten Reihe je zwei Felder in der Farbe der Oberseite und zwei je eines; die beiden mit den zwei Feldern grenzen aneinander. Mit den beiden Seitenflächen mit je zwei Feldern hinten und links liegen die beiden Kanten, deren Farbe der Oberseite noch nicht nach oben zeigt, vorn und links.\n\n' +
        'Drehe die obere Ebene, bis die beiden Seitenflächen mit je zwei Feldern hinten und links liegen. Die beiden Kanten, deren Farbe der Oberseite noch nicht nach oben zeigt, liegen dann vorn und links. Liegen sie rechts und hinten, ist es der gespiegelte Fall «Winkel hinten links, keine Ecke oben, das Paar hinten» und nicht dieser. Das Paar im Namen sind die beiden Ecken hinten, die ihre Oberfarbe beide nach hinten zeigen.',
      erklaerung:
        'Zehn Züge über die linke, die vordere und die obere Seite, und es ist zugleich die kürzeste Folge, die es für diesen Fall überhaupt gibt.\n\n' +
        'Nach der Folge haben drei der oberen Kanten den Platz gewechselt. Die Alternative daneben greift dieselbe Haltung mit der rechten Hand und nimmt dafür zwei Züge mehr.',
    },
    angleTwoUpFrontSplitRight: {
      name: 'Winkel hinten links, zwei Ecken vorn, die Farben zur Seite',
      bild:
        'Genau zwei der vier oberen Kanten zeigen die Farbe der Oberseite nach oben, und sie liegen nebeneinander; Lektion 5 nennt dieses Bild den Winkel. Zwei der vier oberen Ecken zeigen die Farbe bereits nach oben, und sie liegen nebeneinander; die beiden anderen zeigen ihre Oberfarbe voneinander weg, jede auf die Seitenfläche, die sie nicht mit der anderen teilt. Die Ecke zwischen den beiden Kanten, deren Farbe der Oberseite noch nicht nach oben zeigt, ist eine der beiden fertigen. Mit diesen beiden Kanten vorn und rechts liegen die beiden fertigen Ecken vorn.\n\n' +
        'Drehe die obere Ebene, bis die beiden Kanten, deren Farbe der Oberseite noch nicht nach oben zeigt, vorn und rechts liegen. Die beiden fertigen Ecken liegen dann vorn, rechts trägt die oberste Reihe zwei Felder in der Farbe der Oberseite und hinten kein einziges. Liegt dann eine fertige Ecke hinten rechts, ist es der gespiegelte Fall «Winkel hinten rechts, zwei Ecken vorn, die Farben zur Seite» und nicht dieser.',
      erklaerung:
        'Zehn Züge über die vordere, die linke und die obere Seite. Hier greift die linke Hand: Die Folge arbeitet auf der Seite, auf der der Winkel liegt, also links.\n\n' +
        'Die Folge versetzt alle vier oberen Ecken, und die vier Kanten oben wechseln ebenfalls den Platz. Die Alternative daneben greift dieselbe Haltung mit der rechten Hand und nimmt dafür einen Zug mehr.',
    },
    angleNoneUpSidePairsRight: {
      name: 'Winkel hinten links, keine Ecke oben, zwei Paare seitlich',
      bild:
        'Genau zwei der vier oberen Kanten zeigen die Farbe der Oberseite nach oben, und sie liegen nebeneinander; Lektion 5 nennt dieses Bild den Winkel. Keine der vier oberen Ecken zeigt die Farbe nach oben. Von den vier Seitenflächen zeigt eine in ihrer obersten Reihe drei Felder in der Farbe der Oberseite, eine zwei, eine eines und eine gar keines; die mit den drei Feldern und die leere grenzen aneinander. Mit der Seitenfläche mit den drei Feldern rechts liegt die leere hinten.\n\n' +
        'Drehe die obere Ebene, bis die Seitenfläche mit den drei Feldern rechts liegt. Die leere liegt dann hinten, die mit den zwei Feldern links, und die beiden Kanten, deren Farbe der Oberseite noch nicht nach oben zeigt, liegen vorn und rechts. Die beiden Paare im Namen sind die Ecken rechts und die Ecken links: Rechts zeigen beide ihre Oberfarbe nach rechts, links beide nach links, und rechts tut es auch die Kante dazwischen.',
      erklaerung:
        'Elf Züge über die hintere, die rechte und die obere Seite. Aus drei Seiten ohne die untere ist es die kürzeste Folge für diesen Fall; mit einer vierten Seite reichen zehn Züge, aus derselben Haltung.\n\n' +
        'Nach der Folge haben drei der oberen Kanten den Platz gewechselt. Die Alternative daneben greift dieselbe Haltung mit der linken Hand und nimmt dafür einen Zug mehr.',
    },
    angleNoneUpFrontPairRight: {
      name: 'Winkel hinten links, keine Ecke oben, das Paar vorn',
      bild:
        'Genau zwei der vier oberen Kanten zeigen die Farbe der Oberseite nach oben, und sie liegen nebeneinander; Lektion 5 nennt dieses Bild den Winkel. Keine der vier oberen Ecken zeigt die Farbe nach oben. Von den vier Seitenflächen zeigt eine in ihrer obersten Reihe drei Felder in der Farbe der Oberseite, eine zwei, eine eines und eine gar keines; die mit den drei Feldern und die leere liegen einander gegenüber. Mit der Seitenfläche mit den drei Feldern vorn liegt die mit den zwei Feldern rechts.\n\n' +
        'Drehe die obere Ebene, bis die Seitenfläche mit den drei Feldern vorn liegt. Die leere liegt dann hinten, die mit den zwei Feldern rechts, und die beiden Kanten, deren Farbe der Oberseite noch nicht nach oben zeigt, liegen vorn und rechts. Das Paar im Namen sind die beiden Ecken vorn: Sie zeigen ihre Oberfarbe beide nach vorn, und die Kante dazwischen tut es auch.',
      erklaerung:
        'Neun Züge über die vordere, die rechte und die obere Seite, und es ist zugleich die kürzeste Folge, die es für diesen Fall überhaupt gibt. Sie ist mit ihrem Spiegelbild die kürzeste der sechs Folgen des Winkels ohne Ecke oben.\n\n' +
        'Die Folge versetzt alle vier oberen Ecken und drei der oberen Kanten. Die Alternative daneben greift dieselbe Haltung mit der linken Hand und ist genauso lang.',
    },
    angleTwoUpFrontSplitLeft: {
      name: 'Winkel hinten rechts, zwei Ecken vorn, die Farben zur Seite',
      bild:
        'Genau zwei der vier oberen Kanten zeigen die Farbe der Oberseite nach oben, und sie liegen nebeneinander; Lektion 5 nennt dieses Bild den Winkel. Zwei der vier oberen Ecken zeigen die Farbe bereits nach oben, und sie liegen nebeneinander; die beiden anderen zeigen ihre Oberfarbe voneinander weg, jede auf die Seitenfläche, die sie nicht mit der anderen teilt. Die Ecke zwischen den beiden Kanten, deren Farbe der Oberseite noch nicht nach oben zeigt, ist eine der beiden fertigen. Mit diesen beiden Kanten vorn und links liegen die beiden fertigen Ecken vorn.\n\n' +
        'Drehe die obere Ebene, bis die beiden Kanten, deren Farbe der Oberseite noch nicht nach oben zeigt, vorn und links liegen. Die beiden fertigen Ecken liegen dann vorn, links trägt die oberste Reihe zwei Felder in der Farbe der Oberseite und hinten kein einziges. Liegt dann eine fertige Ecke hinten links, ist es der gespiegelte Fall «Winkel hinten links, zwei Ecken vorn, die Farben zur Seite» und nicht dieser.',
      erklaerung:
        'Es ist der gespiegelte Fall zu «Winkel hinten links, zwei Ecken vorn, die Farben zur Seite», und die Folge ist dessen Spiegelung: Wer sie dort gelernt hat, führt hier dieselbe Bewegung mit der rechten Hand aus. Zehn Züge über die vordere, die rechte und die obere Seite.\n\n' +
        'Die Folge versetzt alle vier oberen Ecken, und die vier Kanten oben wechseln ebenfalls den Platz, wie beim gespiegelten Fall. Die Alternative daneben ist ebenso die Spiegelung der Alternative von dort.',
    },
    angleTwoUpDiagonalFrontLeftRight: {
      name: 'Winkel hinten links, zwei Ecken über Eck ab vorn links',
      bild:
        'Genau zwei der vier oberen Kanten zeigen die Farbe der Oberseite nach oben, und sie liegen nebeneinander; Lektion 5 nennt dieses Bild den Winkel. Zwei der vier oberen Ecken zeigen die Farbe bereits nach oben, und sie liegen einander diagonal gegenüber; die beiden anderen zeigen ihre Oberfarbe an zwei benachbarten Seitenflächen. Die Ecke zwischen den beiden Kanten, deren Farbe der Oberseite noch nicht nach oben zeigt, ist eine der beiden verdrehten. Mit diesen beiden Kanten vorn und rechts trägt die linke Seitenfläche in ihrer obersten Reihe kein Feld in der Farbe der Oberseite.\n\n' +
        'Drehe die obere Ebene, bis die beiden Kanten, deren Farbe der Oberseite noch nicht nach oben zeigt, vorn und rechts liegen. Eine der beiden fertigen Ecken liegt dann vorn links, die andere hinten rechts, und links trägt die oberste Reihe kein einziges Feld in der Farbe der Oberseite. Trägt dann die oberste Reihe hinten kein Feld in der Farbe der Oberseite, ist es der gespiegelte Fall «Winkel hinten rechts, zwei Ecken über Eck ab vorn rechts» und nicht dieser.',
      erklaerung:
        'Es ist der gespiegelte Fall zu «Winkel hinten rechts, zwei Ecken über Eck ab vorn rechts», und die Folge ist dessen Spiegelung: Wer sie dort gelernt hat, führt hier dieselbe Bewegung mit der linken Hand aus. Zehn Züge über die vordere, die linke und die obere Seite.\n\n' +
        'Die Folge versetzt alle vier oberen Ecken, und die vier Kanten oben wechseln ebenfalls den Platz, wie beim gespiegelten Fall. Die Alternative daneben ist ebenso die Spiegelung der Alternative von dort.',
    },
    angleOneUpFrontRightLeft: {
      name: 'Winkel hinten rechts, eine Ecke vorn rechts',
      bild:
        'Genau zwei der vier oberen Kanten zeigen die Farbe der Oberseite nach oben, und sie liegen nebeneinander; Lektion 5 nennt dieses Bild den Winkel. Nur eine der vier oberen Ecken zeigt die Farbe ebenfalls nach oben. Keine Seitenfläche bleibt in ihrer obersten Reihe ganz ohne die Farbe der Oberseite: Eine trägt sie allein in der Mitte, eine zweite zweimal, die beiden übrigen je einmal an einer Ecke. Mit der Seitenfläche vorn, die die Farbe allein in der Mitte trägt, liegen die mit den beiden Feldern links und die fertige Ecke vorn rechts.\n\n' +
        'Drehe die obere Ebene, bis die Seitenfläche mit dem einzelnen Feld in der Mitte vorn liegt. Die Seitenfläche mit den beiden Feldern liegt dann links, die fertige Ecke vorn rechts, und die beiden Kanten, deren Farbe der Oberseite noch nicht nach oben zeigt, liegen vorn und links. Liegt die fertige Ecke vorn links, ist es der Fall «Winkel hinten rechts, eine Ecke vorn links» und nicht dieser.',
      erklaerung:
        'Es ist der gespiegelte Fall zu «Winkel hinten links, eine Ecke vorn links», und die Folge ist dessen Spiegelung: Wer sie dort gelernt hat, führt hier dieselbe Bewegung mit der rechten Hand aus. Elf Züge über die vordere, die rechte und die obere Seite.\n\n' +
        'Auch hier steht danach jede der vier oberen Ecken an derselben Stelle wie vorher. Die Alternative daneben ist ebenso die Spiegelung der Alternative von dort.',
    },
    angleTwoUpFrontSharedRight: {
      name: 'Winkel hinten links, zwei Ecken vorn, die Farben nach hinten',
      bild:
        'Genau zwei der vier oberen Kanten zeigen die Farbe der Oberseite nach oben, und sie liegen nebeneinander; Lektion 5 nennt dieses Bild den Winkel. Zwei der vier oberen Ecken zeigen die Farbe bereits nach oben, und sie liegen nebeneinander; die beiden anderen zeigen ihre Oberfarbe auf dieselbe Seitenfläche. Die Ecke zwischen den beiden Kanten, deren Farbe der Oberseite noch nicht nach oben zeigt, ist eine der beiden fertigen. Mit diesen beiden Kanten vorn und rechts liegen die beiden fertigen Ecken vorn.\n\n' +
        'Drehe die obere Ebene, bis die beiden Kanten, deren Farbe der Oberseite noch nicht nach oben zeigt, vorn und rechts liegen. Die beiden fertigen Ecken liegen dann vorn, und hinten trägt die oberste Reihe zwei Felder in der Farbe der Oberseite, links kein einziges. Liegt dann eine fertige Ecke hinten rechts, ist es der gespiegelte Fall «Winkel hinten rechts, zwei Ecken vorn, die Farben nach hinten» und nicht dieser.',
      erklaerung:
        'Es ist der gespiegelte Fall zu «Winkel hinten rechts, zwei Ecken vorn, die Farben nach hinten», und die Folge ist dessen Spiegelung: Wer sie dort gelernt hat, führt hier dieselbe Bewegung mit der linken Hand aus. Elf Züge über die vordere, die linke und die obere Seite.\n\n' +
        'Die Alternative daneben ist ebenso die Spiegelung der Alternative von dort.',
    },
    angleNoneUpBackPairRight: {
      name: 'Winkel hinten links, keine Ecke oben, das Paar hinten',
      bild:
        'Genau zwei der vier oberen Kanten zeigen die Farbe der Oberseite nach oben, und sie liegen nebeneinander; Lektion 5 nennt dieses Bild den Winkel. Keine der vier oberen Ecken zeigt die Farbe nach oben. Von den vier Seitenflächen zeigen zwei in ihrer obersten Reihe je zwei Felder in der Farbe der Oberseite und zwei je eines; die beiden mit den zwei Feldern grenzen aneinander. Mit den beiden Seitenflächen mit je zwei Feldern hinten und rechts liegen die beiden Kanten, deren Farbe der Oberseite noch nicht nach oben zeigt, vorn und rechts.\n\n' +
        'Drehe die obere Ebene, bis die beiden Seitenflächen mit je zwei Feldern hinten und rechts liegen. Die beiden Kanten, deren Farbe der Oberseite noch nicht nach oben zeigt, liegen dann vorn und rechts. Liegen sie links und hinten, ist es der gespiegelte Fall «Winkel hinten rechts, keine Ecke oben, das Paar hinten» und nicht dieser. Das Paar im Namen sind die beiden Ecken hinten, die ihre Oberfarbe beide nach hinten zeigen.',
      erklaerung:
        'Es ist der gespiegelte Fall zu «Winkel hinten rechts, keine Ecke oben, das Paar hinten», und die Folge ist dessen Spiegelung: Wer sie dort gelernt hat, führt hier dieselbe Bewegung mit der rechten Hand aus. Zehn Züge über die rechte, die vordere und die obere Seite.\n\n' +
        'Auch hier wechseln drei der oberen Kanten den Platz. Die Alternative daneben ist ebenso die Spiegelung der Alternative von dort und nimmt zwei Züge mehr.',
    },
    angleNoneUpSidePairsLeft: {
      name: 'Winkel hinten rechts, keine Ecke oben, zwei Paare seitlich',
      bild:
        'Genau zwei der vier oberen Kanten zeigen die Farbe der Oberseite nach oben, und sie liegen nebeneinander; Lektion 5 nennt dieses Bild den Winkel. Keine der vier oberen Ecken zeigt die Farbe nach oben. Von den vier Seitenflächen zeigt eine in ihrer obersten Reihe drei Felder in der Farbe der Oberseite, eine zwei, eine eines und eine gar keines; die mit den drei Feldern und die leere grenzen aneinander. Mit der Seitenfläche mit den drei Feldern links liegt die leere hinten.\n\n' +
        'Drehe die obere Ebene, bis die Seitenfläche mit den drei Feldern links liegt. Die leere liegt dann hinten, die mit den zwei Feldern rechts, und die beiden Kanten, deren Farbe der Oberseite noch nicht nach oben zeigt, liegen vorn und links. Die beiden Paare im Namen sind die Ecken rechts und die Ecken links: Rechts zeigen beide ihre Oberfarbe nach rechts, links beide nach links, und links tut es auch die Kante dazwischen.',
      erklaerung:
        'Es ist der gespiegelte Fall zu «Winkel hinten links, keine Ecke oben, zwei Paare seitlich», und die Folge ist dessen Spiegelung: Wer sie dort gelernt hat, führt hier dieselbe Bewegung mit der linken Hand aus. Elf Züge über die hintere, die linke und die obere Seite.\n\n' +
        'Auch hier wechseln drei der oberen Kanten den Platz. Die Alternative daneben ist ebenso die Spiegelung der Alternative von dort und nimmt einen Zug mehr.',
    },
    angleOneUpFrontRightRight: {
      name: 'Winkel hinten links, eine Ecke vorn rechts',
      bild:
        'Genau zwei der vier oberen Kanten zeigen die Farbe der Oberseite nach oben, und sie liegen nebeneinander; Lektion 5 nennt dieses Bild den Winkel. Nur eine der vier oberen Ecken zeigt die Farbe ebenfalls nach oben. Keine Seitenfläche bleibt in ihrer obersten Reihe ganz ohne die Farbe der Oberseite: Eine trägt sie allein in der Mitte, eine zweite zweimal, die beiden übrigen je einmal an einer Ecke. Mit der Seitenfläche vorn, die die Farbe allein in der Mitte trägt, liegen die mit den beiden Feldern rechts und die fertige Ecke vorn rechts.\n\n' +
        'Drehe die obere Ebene, bis die Seitenfläche mit dem einzelnen Feld in der Mitte vorn liegt. Die Seitenfläche mit den beiden Feldern liegt dann rechts, die fertige Ecke vorn rechts, und die beiden Kanten, deren Farbe der Oberseite noch nicht nach oben zeigt, liegen vorn und rechts. Liegt die fertige Ecke vorn links, ist es der Fall «Winkel hinten links, eine Ecke vorn links» und nicht dieser.',
      erklaerung:
        'Es ist der gespiegelte Fall zu «Winkel hinten rechts, eine Ecke vorn links», und die Folge ist dessen Spiegelung: Wer sie dort gelernt hat, führt hier dieselbe Bewegung mit der rechten Hand aus. Zehn Züge über die vordere, die rechte und die obere Seite.\n\n' +
        'Die Alternative daneben ist ebenso die Spiegelung der Alternative von dort.',
    },
    angleNoneUpFrontPairLeft: {
      name: 'Winkel hinten rechts, keine Ecke oben, das Paar vorn',
      bild:
        'Genau zwei der vier oberen Kanten zeigen die Farbe der Oberseite nach oben, und sie liegen nebeneinander; Lektion 5 nennt dieses Bild den Winkel. Keine der vier oberen Ecken zeigt die Farbe nach oben. Von den vier Seitenflächen zeigt eine in ihrer obersten Reihe drei Felder in der Farbe der Oberseite, eine zwei, eine eines und eine gar keines; die mit den drei Feldern und die leere liegen einander gegenüber. Mit der Seitenfläche mit den drei Feldern vorn liegt die mit den zwei Feldern links.\n\n' +
        'Drehe die obere Ebene, bis die Seitenfläche mit den drei Feldern vorn liegt. Die leere liegt dann hinten, die mit den zwei Feldern links, und die beiden Kanten, deren Farbe der Oberseite noch nicht nach oben zeigt, liegen vorn und links. Das Paar im Namen sind die beiden Ecken vorn: Sie zeigen ihre Oberfarbe beide nach vorn, und die Kante dazwischen tut es auch.',
      erklaerung:
        'Es ist der gespiegelte Fall zu «Winkel hinten links, keine Ecke oben, das Paar vorn», und die Folge ist dessen Spiegelung: Wer sie dort gelernt hat, führt hier dieselbe Bewegung mit der linken Hand aus. Neun Züge über die vordere, die linke und die obere Seite.\n\n' +
        'Die Folge versetzt alle vier oberen Ecken und drei der oberen Kanten auch hier. Die Alternative daneben ist ebenso die Spiegelung der Alternative von dort und ist genauso lang.',
    },
    angleOneUpBackLeftLeft: {
      name: 'Winkel hinten rechts, eine Ecke hinten links',
      bild:
        'Genau zwei der vier oberen Kanten zeigen die Farbe der Oberseite nach oben, und sie liegen nebeneinander; Lektion 5 nennt dieses Bild den Winkel. Nur eine der vier oberen Ecken zeigt die Farbe ebenfalls nach oben. Von den vier Seitenflächen zeigt eine in ihrer obersten Reihe gar kein Feld in der Farbe der Oberseite, die daneben genau eines, und die beiden übrigen je zwei. Die fertige Ecke liegt an der leeren Seitenfläche, und zwar an dem Ende, das von der mit dem einen Feld weg zeigt. Mit der leeren Seitenfläche hinten liegt die fertige Ecke hinten links.\n\n' +
        'Drehe die obere Ebene, bis die leere Seitenfläche hinten liegt. Die Seitenfläche mit dem einen Feld liegt dann rechts, die fertige Ecke hinten links, und die beiden Kanten, deren Farbe der Oberseite noch nicht nach oben zeigt, liegen vorn und links. Liegt die fertige Ecke hinten rechts, ist es der gespiegelte Fall «Winkel hinten links, eine Ecke hinten rechts» und nicht dieser.',
      erklaerung:
        'Es ist der gespiegelte Fall zu «Winkel hinten links, eine Ecke hinten rechts», und die Folge ist dessen Spiegelung: Wer sie dort gelernt hat, führt hier dieselbe Bewegung mit der linken Hand aus. Sieben Züge über die hintere, die vordere und die linke Seite.\n\n' +
        'Auch hier wechseln drei der oberen Kanten den Platz. Die Alternative daneben ist ebenso die Spiegelung der Alternative von dort.',
    },
    cornerRightEdgeRightUp: {
      name: 'Ecke nach rechts, Kante rechts, Farbe oben',
      bild:
        'Beide Steine des Paares liegen in der oberen Ebene. Drehst du die Ecke über ihre Lücke, so zeigt die Farbe der Unterseite an der rechten Seitenfläche und weder nach oben noch nach vorn. Die Kante liegt dann unmittelbar daneben, oben rechts, und die Farbe, die im Platz nach vorn gehört, zeigt bei ihr nach oben.\n\n' +
        'Gearbeitet wird aus einer anderen Stellung als der, in der du den Fall erkennst: Drehe die obere Ebene weiter, bis die Ecke oben hinten rechts liegt, also eine Vierteldrehung hinter ihrer Lücke.',
      erklaerung:
        'Das Paar liegt beisammen und steht doch falsch zueinander: Die Ecke schaut zur Seite, die Kante kehrt ihre vordere Farbe nach oben. In dieser Stellung geht es nicht in einem Griff hinein.\n\n' +
        'Die Folge greift deshalb zweimal zur rechten Seite. Der erste Griff richtet das Paar her, der zweite legt es ein; sieben Züge über die rechte Seite und die obere Ebene, und die Hand bleibt die ganze Zeit an derselben Stelle.\n\n' +
        'Ohne den Fall gingst du den Weg des Anfängerverfahrens: erst die Ecke allein einsetzen, dann die Kante mit der Folge nachschieben, die die Lektion über die zweite Schicht lehrt. Mit dem Löser des Programms gezählt sind das 11 bis 12 Züge statt 7 bis 8; der Fall spart dir die Züge und das Überlegen.',
    },
    cornerRightEdgeRightSide: {
      name: 'Ecke nach rechts, Kante rechts, Farbe zur Seite',
      bild:
        'Beide Steine des Paares liegen in der oberen Ebene. Drehst du die Ecke über ihre Lücke, so zeigt die Farbe der Unterseite an der rechten Seitenfläche. Die Kante liegt unmittelbar daneben, oben rechts, und die Farbe, die im Platz nach vorn gehört, zeigt bei ihr nicht nach oben, sondern an die Seitenfläche.\n\n' +
        'Aus genau dieser Stellung wird gearbeitet: Die Ecke steht über ihrer Lücke, und die obere Ebene wird nicht weitergedreht.',
      erklaerung:
        'Ecke und Kante liegen nebeneinander, und beide zeigen ihre Farben an dieselbe Seitenfläche. Das sieht nach einem fertigen Paar aus und ist keines: Die beiden Farben gehören an verschiedene Seiten der Lücke.\n\n' +
        'Die Folge nimmt die beiden deshalb zuerst auseinander. Der Griff zur rechten Seite schickt die Ecke nach unten und wieder hoch, der Griff zur Vorderseite legt danach das gerichtete Paar ein; sieben Züge, und beide Hände sind beteiligt.\n\n' +
        'Ohne den Fall setzt du die Ecke zuerst allein ein und schiebst die Kante hinterher nach. Der Fall macht daraus einen einzigen Durchgang.',
    },
    cornerRightEdgeFrontUp: {
      name: 'Ecke nach rechts, Kante vorn, Farbe oben',
      bild:
        'Beide Steine des Paares liegen in der oberen Ebene. Drehst du die Ecke über ihre Lücke, so zeigt die Farbe der Unterseite an der rechten Seitenfläche. Die Kante liegt oben vorn, also an der anderen Seite der Lücke, und die Farbe, die im Platz nach vorn gehört, zeigt bei ihr nach oben.\n\n' +
        'Gearbeitet wird aus einer anderen Stellung: Drehe die obere Ebene weiter, bis die Ecke oben vorn links liegt, also eine Vierteldrehung vor ihrer Lücke.',
      erklaerung:
        'Ecke und Kante liegen zu beiden Seiten der Lücke, und keiner der beiden Steine steht so, dass er ohne Vorbereitung hineinginge. Die Folge nimmt sich deshalb erst die Kante vor und legt danach das Paar ein.\n\n' +
        'Der Griff zur Vorderseite richtet die Kante her, der Griff zur rechten Seite legt ein; sieben Züge, beide Hände beteiligt, und nur eine halbe Drehung darin. Die Alternative daneben ist neun Züge lang und trägt drei halbe Drehungen; sie ist ein zweiter Weg und keine zweite Hand.\n\n' +
        'Ohne den Fall bringst du erst die Ecke unter und holst die Kante danach nach. Was der Fall dir abnimmt, ist die Frage, in welcher Reihenfolge, und Züge dazu: mit dem Löser des Programms gezählt 19 bis 20 Züge statt 7 bis 8.',
    },
    cornerRightEdgeFrontSide: {
      name: 'Ecke nach rechts, Kante vorn, Farbe zur Seite',
      bild:
        'Beide Steine des Paares liegen in der oberen Ebene. Drehst du die Ecke über ihre Lücke, so zeigt die Farbe der Unterseite an der rechten Seitenfläche. Die Kante liegt oben vorn, und die Farbe, die im Platz nach vorn gehört, zeigt bei ihr nicht nach oben, sondern an die Seitenfläche.\n\n' +
        'Gearbeitet wird aus einer anderen Stellung: Drehe die obere Ebene weiter, bis die Ecke oben hinten rechts liegt. Das Paar steht dann fertig beisammen, und die Kante folgt der Ecke.',
      erklaerung:
        'Mit drei Zügen ist das einer der vier kürzesten Fälle der Stufe. Ecke und Kante stehen bereits richtig zueinander, sie müssen nur noch gemeinsam hinein. Die Vorderseite geht auf, die obere Ebene bringt das Paar nach, die Vorderseite geht zu.\n\n' +
        'Seine Folge ist der Griff zur Vorderseite, einer der beiden, aus denen sich die Folgen aller übrigen Fälle dieser Gruppe zusammensetzen; der andere ist der zur rechten Seite. Wer ihn sicher kann, erkennt ihn in den längeren Folgen wieder. Die Alternative daneben braucht sechs Züge und beginnt an der rechten Seite; sie steht da, weil dieselbe Bewegung mit der anderen Hand hier nicht zu haben ist.\n\n' +
        'Ohne den Fall ist es hier nicht länger: Wer die Ecke nach dem Anfängerverfahren einsetzt, setzt an dieser Lage die Kante gleich mit ein; mit dem Löser des Programms gezählt sind es auf beiden Wegen 3 bis 4 Züge.',
    },
    cornerRightEdgeLeftUp: {
      name: 'Ecke nach rechts, Kante links, Farbe oben',
      bild:
        'Beide Steine des Paares liegen in der oberen Ebene. Drehst du die Ecke über ihre Lücke, so zeigt die Farbe der Unterseite an der rechten Seitenfläche. Die Kante liegt der Ecke schräg gegenüber, oben links, und die Farbe, die im Platz nach vorn gehört, zeigt bei ihr nach oben.\n\n' +
        'Gearbeitet wird aus einer anderen Stellung: Drehe die obere Ebene weiter, bis die Ecke oben hinten rechts liegt.',
      erklaerung:
        'Es ist derselbe Weg wie beim Fall «Ecke nach rechts, Kante rechts, Farbe oben»: zweimal derselbe Griff zur rechten Seite, dazwischen eine Drehung der oberen Ebene. Wer jenen kann, führt hier dieselbe Bewegung mit anderen Drehungen dazwischen aus.\n\n' +
        'Der Unterschied liegt allein darin, wo die Kante wartet. Sieben Züge, die Hand bleibt an der rechten Seite.\n\n' +
        'Ohne den Fall setzt du die Ecke zuerst allein ein und schiebst die Kante danach nach; mit dem Löser des Programms gezählt 11 bis 12 Züge statt 7 bis 8.',
    },
    cornerRightEdgeLeftSide: {
      name: 'Ecke nach rechts, Kante links, Farbe zur Seite',
      bild:
        'Beide Steine des Paares liegen in der oberen Ebene. Drehst du die Ecke über ihre Lücke, so zeigt die Farbe der Unterseite an der rechten Seitenfläche. Die Kante liegt der Ecke schräg gegenüber, oben links, und die Farbe, die im Platz nach vorn gehört, zeigt bei ihr an die Seitenfläche.\n\n' +
        'Gearbeitet wird aus einer anderen Stellung: Drehe die obere Ebene weiter, bis die Ecke oben vorn links liegt, also eine Vierteldrehung vor ihrer Lücke.',
      erklaerung:
        'Die beiden Steine stehen weit auseinander, und die Kante zeigt ihre Farbe zur falschen Seite. Die Folge greift deshalb zweimal zur Vorderseite: Der erste Griff bringt die Kante in die richtige Kippung, der zweite legt das Paar ein.\n\n' +
        'Sieben Züge über die Vorderseite und die obere Ebene, ganz ohne die rechte Seite. Das ist die linke Hand dieses Blicks; eine Fassung für die rechte gibt es bei diesem Fall nicht, und die Alternative daneben ist deshalb ein zweiter Weg und keine zweite Hand.\n\n' +
        'Ohne den Fall bräuchtest du auch hier zwei Anläufe, und der zweite wäre erst nach dem ersten zu erkennen.',
    },
    cornerRightEdgeBackUp: {
      name: 'Ecke nach rechts, Kante hinten, Farbe oben',
      bild:
        'Beide Steine des Paares liegen in der oberen Ebene. Drehst du die Ecke über ihre Lücke, so zeigt die Farbe der Unterseite an der rechten Seitenfläche. Die Kante liegt der Ecke schräg gegenüber, oben hinten, und die Farbe, die im Platz nach vorn gehört, zeigt bei ihr nach oben.\n\n' +
        'Aus genau dieser Stellung wird gearbeitet: Die Ecke steht über ihrer Lücke, und die obere Ebene wird nicht weitergedreht.',
      erklaerung:
        'Drei Züge, und es ist der Griff, den jeder zuerst lernt: Die rechte Seite geht auf, die obere Ebene bringt das Paar nach, die rechte Seite geht zu. Ecke und Kante fahren dabei gemeinsam hinunter.\n\n' +
        'Er ist ebenfalls der Griff zur rechten Seite, nur dreht die obere Ebene dazwischen in die andere Richtung. Die Alternative daneben braucht sieben Züge und greift dieselbe Seite; sie ist ein zweiter Weg und nicht dieselbe Bewegung für die andere Hand, denn welche Hand das Paar einlegt, entscheidet bei dieser Stufe der Fall und nicht du.\n\n' +
        'Ohne den Fall setzt du die Ecke zuerst allein ein und schiebst die Kante danach mit der Folge aus der Lektion über die zweite Schicht nach; zwei Anläufe statt eines.',
    },
    cornerRightEdgeBackSide: {
      name: 'Ecke nach rechts, Kante hinten, Farbe zur Seite',
      bild:
        'Beide Steine des Paares liegen in der oberen Ebene. Drehst du die Ecke über ihre Lücke, so zeigt die Farbe der Unterseite an der rechten Seitenfläche. Die Kante liegt der Ecke schräg gegenüber, oben hinten, und die Farbe, die im Platz nach vorn gehört, zeigt bei ihr an die Seitenfläche.\n\n' +
        'Gearbeitet wird aus einer anderen Stellung: Drehe die obere Ebene weiter, bis die Ecke oben vorn links liegt.',
      erklaerung:
        'Es ist derselbe Weg wie beim Fall «Ecke nach rechts, Kante links, Farbe zur Seite»: zweimal derselbe Griff zur Vorderseite, dazwischen eine Drehung der oberen Ebene. Wer jenen kann, führt hier dieselbe Bewegung mit anderen Drehungen dazwischen aus.\n\n' +
        'Der Unterschied liegt allein darin, wo die Kante wartet. Sieben Züge über die Vorderseite und die obere Ebene.\n\n' +
        'Ohne den Fall setzt du die Ecke zuerst allein ein und schiebst die Kante danach nach; mit dem Löser des Programms gezählt 11 bis 12 Züge statt 7 bis 8.',
    },
    cornerFrontEdgeRightUp: {
      name: 'Ecke nach vorn, Kante rechts, Farbe oben',
      bild:
        'Beide Steine des Paares liegen in der oberen Ebene. Drehst du die Ecke über ihre Lücke, so zeigt die Farbe der Unterseite an der vorderen Seitenfläche und weder nach oben noch nach rechts. Die Kante liegt oben rechts, und die Farbe, die im Platz nach vorn gehört, zeigt bei ihr nach oben.\n\n' +
        'Gearbeitet wird aus einer anderen Stellung als der, in der du den Fall erkennst: Drehe die obere Ebene weiter, bis die Ecke oben vorn links liegt, also eine Vierteldrehung vor ihrer Lücke.',
      erklaerung:
        'Drei Züge, und mehr braucht dieser Fall nicht: Die rechte Seite geht auf, die obere Ebene bringt das Paar nach, die rechte Seite geht zu. Ecke und Kante fahren dabei gemeinsam hinunter.\n\n' +
        'Seine Folge ist der Griff zur rechten Seite, einer der beiden, aus denen sich die Folgen aller übrigen Fälle dieser Gruppe zusammensetzen; der andere ist der zur Vorderseite. Wer ihn sicher kann, erkennt ihn in den längeren Folgen wieder. Die Alternative daneben braucht sechs Züge und beginnt an der Vorderseite; sie ist ein zweiter Weg und nicht dieselbe Bewegung für die andere Hand, denn welche Hand das Paar einlegt, entscheidet bei dieser Stufe der Fall und nicht du.\n\n' +
        'Ohne den Fall setzt du die Ecke zuerst allein ein und schiebst die Kante danach mit der Folge aus der Lektion über die zweite Schicht nach; zwei Anläufe statt eines.',
    },
    cornerFrontEdgeRightSide: {
      name: 'Ecke nach vorn, Kante rechts, Farbe zur Seite',
      bild:
        'Beide Steine des Paares liegen in der oberen Ebene. Drehst du die Ecke über ihre Lücke, so zeigt die Farbe der Unterseite an der vorderen Seitenfläche. Die Kante liegt unmittelbar daneben, oben rechts, und die Farbe, die im Platz nach vorn gehört, zeigt bei ihr nicht nach oben, sondern an die Seitenfläche.\n\n' +
        'Gearbeitet wird aus einer anderen Stellung: Drehe die obere Ebene weiter, bis die Ecke oben hinten rechts liegt, also eine Vierteldrehung hinter ihrer Lücke.',
      erklaerung:
        'Ecke und Kante liegen nebeneinander und stehen doch falsch zueinander: Die Ecke kehrt die Farbe der Unterseite nach vorn, die Kante ihre vordere zur Seite. In dieser Stellung geht das Paar nicht in einem Griff hinein.\n\n' +
        'Die Folge nimmt deshalb beide Seiten. Der Griff zur rechten Seite richtet das Paar her, der Griff zur Vorderseite legt es ein; sieben Züge und darin nur eine halbe Drehung, beide Hände beteiligt.\n\n' +
        'Ohne den Fall setzt du die Ecke zuerst allein ein und holst die Kante hinterher nach. Mit dem Löser des Programms gezählt sind das 12 bis 13 Züge statt 7 bis 8; der Fall spart dir die Züge und das Überlegen, in welcher Reihenfolge.',
    },
    cornerFrontEdgeFrontUp: {
      name: 'Ecke nach vorn, Kante vorn, Farbe oben',
      bild:
        'Beide Steine des Paares liegen in der oberen Ebene. Drehst du die Ecke über ihre Lücke, so zeigt die Farbe der Unterseite an der vorderen Seitenfläche. Die Kante liegt oben vorn, also an der anderen Seite der Lücke, und die Farbe, die im Platz nach vorn gehört, zeigt bei ihr nach oben.\n\n' +
        'Aus genau dieser Stellung wird gearbeitet: Die Ecke steht über ihrer Lücke, und die obere Ebene wird nicht weitergedreht.',
      erklaerung:
        'Ecke und Kante liegen zu beiden Seiten der Lücke, und keiner der beiden Steine steht so, dass er ohne Vorbereitung hineinginge.\n\n' +
        'Die Folge beginnt deshalb an der Vorderseite und richtet die Kante her, und erst der zweite Griff zur rechten Seite legt das Paar ein; sieben Züge mit einer halben Drehung darin. Die Alternative daneben ist neun Züge lang und kommt ohne jede halbe Drehung aus.\n\n' +
        'Ohne den Fall bringst du erst die Ecke unter und holst die Kante danach nach. Was der Fall dir abnimmt, ist die Frage, welcher der beiden Steine zuerst an die Reihe kommt, und Züge dazu: mit dem Löser des Programms gezählt 12 bis 13 Züge statt 7 bis 8.',
    },
    cornerFrontEdgeFrontSide: {
      name: 'Ecke nach vorn, Kante vorn, Farbe zur Seite',
      bild:
        'Beide Steine des Paares liegen in der oberen Ebene. Drehst du die Ecke über ihre Lücke, so zeigt die Farbe der Unterseite an der vorderen Seitenfläche. Die Kante liegt oben vorn, und die Farbe, die im Platz nach vorn gehört, zeigt bei ihr an dieselbe Seitenfläche wie an der Ecke die Farbe der Unterseite.\n\n' +
        'Gearbeitet wird aus einer anderen Stellung: Drehe die obere Ebene weiter, bis die Ecke oben vorn links liegt, also eine Vierteldrehung vor ihrer Lücke.',
      erklaerung:
        'Beide Steine kehren ihre Farbe derselben Seitenfläche zu. Das sieht nach einem fertigen Paar aus und ist keines: Die beiden Farben gehören an verschiedene Seiten der Lücke.\n\n' +
        'Die Folge greift deshalb zweimal zur Vorderseite. Der erste Griff nimmt die beiden auseinander, der zweite legt sie gerichtet ein; sieben Züge ganz ohne die rechte Seite und ohne eine einzige halbe Drehung. Das ist die linke Hand dieses Blicks, und eine Fassung für die rechte gibt es bei diesem Fall nicht.\n\n' +
        'Ohne den Fall bräuchtest du zwei Anläufe, und der zweite wäre erst nach dem ersten zu erkennen.',
    },
    cornerFrontEdgeLeftUp: {
      name: 'Ecke nach vorn, Kante links, Farbe oben',
      bild:
        'Beide Steine des Paares liegen in der oberen Ebene. Drehst du die Ecke über ihre Lücke, so zeigt die Farbe der Unterseite an der vorderen Seitenfläche. Die Kante liegt der Ecke schräg gegenüber, oben links, und die Farbe, die im Platz nach vorn gehört, zeigt bei ihr nach oben.\n\n' +
        'Gearbeitet wird aus einer anderen Stellung: Drehe die obere Ebene weiter, bis die Ecke oben hinten rechts liegt.',
      erklaerung:
        'Die beiden Steine stehen weit auseinander, und die Ecke steht dazu verkehrt. Die Folge greift deshalb zweimal denselben Griff zur rechten Seite: Der erste dreht die Ecke zurecht, der zweite legt das Paar ein.\n\n' +
        'Sieben Züge über die rechte Seite und die obere Ebene, die Hand bleibt die ganze Zeit an derselben Stelle. Zwei der Drehungen sind halbe, und das ist der Preis dafür, dass die Folge ohne die Vorderseite auskommt.\n\n' +
        'Ohne den Fall setzt du die Ecke zuerst allein ein und schiebst die Kante danach nach; der Fall macht daraus einen einzigen Durchgang.',
    },
    cornerFrontEdgeLeftSide: {
      name: 'Ecke nach vorn, Kante links, Farbe zur Seite',
      bild:
        'Beide Steine des Paares liegen in der oberen Ebene. Drehst du die Ecke über ihre Lücke, so zeigt die Farbe der Unterseite an der vorderen Seitenfläche. Die Kante liegt der Ecke schräg gegenüber, oben links, und die Farbe, die im Platz nach vorn gehört, zeigt bei ihr an die Seitenfläche.\n\n' +
        'Aus genau dieser Stellung wird gearbeitet: Die Ecke steht über ihrer Lücke, und die obere Ebene wird nicht weitergedreht.',
      erklaerung:
        'Drei Züge, und es ist der Griff der linken Hand: Die Vorderseite geht auf, die obere Ebene bringt das Paar nach, die Vorderseite geht zu. Ecke und Kante fahren dabei gemeinsam hinunter.\n\n' +
        'Er ist ebenfalls der Griff zur Vorderseite, nur dreht die obere Ebene dazwischen in die andere Richtung. Die Alternative daneben braucht sieben Züge und greift dieselbe Seite; sie ist ein zweiter Weg und keine zweite Hand.\n\n' +
        'Ohne den Fall ist es hier kaum länger: Wer die Ecke nach dem Anfängerverfahren einsetzt, setzt an dieser Lage die Kante gleich mit ein; mit dem Löser des Programms gezählt 4 bis 5 Züge statt 3 bis 4.',
    },
    cornerFrontEdgeBackUp: {
      name: 'Ecke nach vorn, Kante hinten, Farbe oben',
      bild:
        'Beide Steine des Paares liegen in der oberen Ebene. Drehst du die Ecke über ihre Lücke, so zeigt die Farbe der Unterseite an der vorderen Seitenfläche. Die Kante liegt der Ecke schräg gegenüber, oben hinten, und die Farbe, die im Platz nach vorn gehört, zeigt bei ihr nach oben.\n\n' +
        'Gearbeitet wird aus einer anderen Stellung: Drehe die obere Ebene weiter, bis die Ecke oben hinten rechts liegt.',
      erklaerung:
        'Es ist derselbe Weg wie beim Fall «Ecke nach vorn, Kante links, Farbe oben»: zweimal derselbe Griff zur rechten Seite, dazwischen eine Drehung der oberen Ebene. Wer jenen kann, führt hier dieselbe Bewegung mit anderen Drehungen dazwischen aus.\n\n' +
        'Der Unterschied liegt allein darin, wo die Kante wartet. Sieben Züge, und es ist nur eine halbe Drehung darin statt zweier.\n\n' +
        'Ohne den Fall setzt du die Ecke zuerst allein ein und schiebst die Kante danach nach; mit dem Löser des Programms gezählt 11 bis 12 Züge statt 7 bis 8.',
    },
    cornerFrontEdgeBackSide: {
      name: 'Ecke nach vorn, Kante hinten, Farbe zur Seite',
      bild:
        'Beide Steine des Paares liegen in der oberen Ebene. Drehst du die Ecke über ihre Lücke, so zeigt die Farbe der Unterseite an der vorderen Seitenfläche. Die Kante liegt der Ecke schräg gegenüber, oben hinten, und die Farbe, die im Platz nach vorn gehört, zeigt bei ihr an die Seitenfläche.\n\n' +
        'Gearbeitet wird aus einer anderen Stellung: Drehe die obere Ebene weiter, bis die Ecke oben hinten rechts liegt.',
      erklaerung:
        'Es ist derselbe Weg wie beim Fall «Ecke nach vorn, Kante rechts, Farbe zur Seite»: erst der Griff zur rechten Seite, der das Paar herrichtet, dann der Griff zur Vorderseite, der es einlegt.\n\n' +
        'Der Unterschied liegt allein darin, wo die Kante wartet. Sieben Züge, und diese Fassung kommt ohne jede halbe Drehung aus.\n\n' +
        'Ohne den Fall setzt du die Ecke zuerst allein ein und schiebst die Kante danach nach; mit dem Löser des Programms gezählt 12 bis 13 Züge statt 7 bis 8.',
    },
    cornerUpEdgeRightUp: {
      name: 'Ecke nach oben, Kante rechts, Farbe oben',
      bild:
        'Beide Steine des Paares liegen in der oberen Ebene. Drehst du die Ecke über ihre Lücke, so zeigt die Farbe der Unterseite nach oben und an keiner der beiden Seitenflächen. Die Kante liegt unmittelbar daneben, oben rechts, und die Farbe, die im Platz nach vorn gehört, zeigt bei ihr ebenfalls nach oben.\n\n' +
        'Aus genau dieser Stellung wird gearbeitet: Die Ecke steht über ihrer Lücke, und die obere Ebene wird nicht weitergedreht.',
      erklaerung:
        'Die Ecke schaut mit der Farbe der Unterseite nach oben, und das ist die unbequemste Lage, die sie haben kann: Sie muss sich drehen, bevor sie hineinpasst, und die Kante wartet daneben.\n\n' +
        'Die Folge greift deshalb zweimal denselben Griff zur rechten Seite. Der erste dreht die Ecke, der zweite legt das Paar ein; sieben Züge, die Hand bleibt an derselben Stelle, und nur eine der Drehungen ist eine halbe.\n\n' +
        'Ohne den Fall setzt du die Ecke zuerst allein ein und schiebst die Kante danach mit der Folge aus der Lektion über die zweite Schicht nach; zwei Anläufe statt eines.',
    },
    cornerUpEdgeRightSide: {
      name: 'Ecke nach oben, Kante rechts, Farbe zur Seite',
      bild:
        'Beide Steine des Paares liegen in der oberen Ebene. Drehst du die Ecke über ihre Lücke, so zeigt die Farbe der Unterseite nach oben. Die Kante liegt oben rechts, und die Farbe, die im Platz nach vorn gehört, zeigt bei ihr nicht nach oben, sondern an die Seitenfläche.\n\n' +
        'Gearbeitet wird aus einer anderen Stellung: Drehe die obere Ebene weiter, bis die Ecke oben hinten links liegt, also ihrer Lücke gegenüber.',
      erklaerung:
        'Es ist einer der beiden schwersten Fälle dieser Stufe, und der Grund steht in der Folge selbst: Sie lässt sich nicht in die vier Griffe zerlegen, die du kennst. Sie beginnt und endet mit einer halben Drehung der Vorderseite und schiebt das Paar dazwischen zurecht.\n\n' +
        'Sieben Züge, alle über die Vorderseite und die obere Ebene, drei davon halbe Drehungen. Es gibt auch hier einen Weg aus bekannten Griffen, doch er braucht neun Züge und eine andere Stellung; die kürzere Folge ist den fremden Griff wert.\n\n' +
        'Ohne den Fall bringst du erst die Ecke unter und holst die Kante danach nach. Mit dem Löser des Programms gezählt sind das 20 bis 21 Züge statt 7 bis 8; ähnlich viel sparen alle Fälle, bei denen die Ecke nach oben schaut.',
    },
    cornerUpEdgeFrontUp: {
      name: 'Ecke nach oben, Kante vorn, Farbe oben',
      bild:
        'Beide Steine des Paares liegen in der oberen Ebene. Drehst du die Ecke über ihre Lücke, so zeigt die Farbe der Unterseite nach oben. Die Kante liegt oben vorn, also an der anderen Seite der Lücke, und die Farbe, die im Platz nach vorn gehört, zeigt bei ihr ebenfalls nach oben.\n\n' +
        'Gearbeitet wird aus einer anderen Stellung: Drehe die obere Ebene weiter, bis die Ecke oben hinten links liegt, also ihrer Lücke gegenüber.',
      erklaerung:
        'Es ist das Gegenstück zum Fall «Ecke nach oben, Kante rechts, Farbe zur Seite», nur an der rechten Seite statt an der Vorderseite, und es ist der zweite Fall, dessen Folge sich nicht in die bekannten Griffe zerlegen lässt.\n\n' +
        'Sieben Züge über die rechte Seite und die obere Ebene, davon drei halbe Drehungen. Auch hier gäbe es einen Weg aus bekannten Griffen mit neun Zügen und anderer Stellung; die kürzere Folge steht vorn.\n\n' +
        'Ohne den Fall setzt du die Ecke zuerst allein und schiebst die Kante hinterher nach. Was der Fall dir abnimmt, ist der zweite Anlauf, und Züge dazu: mit dem Löser des Programms gezählt 20 bis 21 Züge statt 7 bis 8.',
    },
    cornerUpEdgeFrontSide: {
      name: 'Ecke nach oben, Kante vorn, Farbe zur Seite',
      bild:
        'Beide Steine des Paares liegen in der oberen Ebene. Drehst du die Ecke über ihre Lücke, so zeigt die Farbe der Unterseite nach oben. Die Kante liegt oben vorn, und die Farbe, die im Platz nach vorn gehört, zeigt bei ihr nicht nach oben, sondern an die Seitenfläche.\n\n' +
        'Aus genau dieser Stellung wird gearbeitet: Die Ecke steht über ihrer Lücke, und die obere Ebene wird nicht weitergedreht.',
      erklaerung:
        'Die Ecke schaut nach oben, die Kante kehrt ihre vordere Farbe zur Seite: Beide stehen falsch, und keiner der beiden geht ohne Vorbereitung hinein.\n\n' +
        'Die Folge greift deshalb zweimal denselben Griff zur Vorderseite. Der erste richtet her, der zweite legt ein; sieben Züge ganz ohne die rechte Seite, und nur eine der Drehungen ist eine halbe. Das ist die linke Hand dieses Blicks.\n\n' +
        'Ohne den Fall bräuchtest du zwei Anläufe, und der zweite wäre erst nach dem ersten zu erkennen.',
    },
    cornerUpEdgeLeftUp: {
      name: 'Ecke nach oben, Kante links, Farbe oben',
      bild:
        'Beide Steine des Paares liegen in der oberen Ebene. Drehst du die Ecke über ihre Lücke, so zeigt die Farbe der Unterseite nach oben. Die Kante liegt der Ecke schräg gegenüber, oben links, und die Farbe, die im Platz nach vorn gehört, zeigt bei ihr ebenfalls nach oben.\n\n' +
        'Gearbeitet wird aus einer anderen Stellung: Drehe die obere Ebene weiter, bis die Ecke oben hinten links liegt.',
      erklaerung:
        'Mit sechs Zügen ist er, zusammen mit einem zweiten, der kürzeste Fall dieser Gruppe, und er liest sich als zwei bekannte Griffe hintereinander: Der Griff zur Vorderseite bringt die Kante an ihren Platz, der Griff zur rechten Seite legt das Paar ein.\n\n' +
        'Sechs Züge, beide Hände beteiligt, und keine einzige halbe Drehung darin. Die Alternative daneben ist gleich lang und greift zuerst rechts; sie ist ein zweiter Weg und keine zweite Hand.\n\n' +
        'Ohne den Fall gingst du den Weg des Anfängerverfahrens in zwei Anläufen, erst die Ecke, dann die Kante; mit dem Löser des Programms gezählt 20 bis 21 Züge statt 6 bis 7. Der Fall zieht beides zusammen.',
    },
    cornerUpEdgeLeftSide: {
      name: 'Ecke nach oben, Kante links, Farbe zur Seite',
      bild:
        'Beide Steine des Paares liegen in der oberen Ebene. Drehst du die Ecke über ihre Lücke, so zeigt die Farbe der Unterseite nach oben. Die Kante liegt der Ecke schräg gegenüber, oben links, und die Farbe, die im Platz nach vorn gehört, zeigt bei ihr an die Seitenfläche.\n\n' +
        'Gearbeitet wird aus einer anderen Stellung: Drehe die obere Ebene weiter, bis die Ecke oben hinten rechts liegt.',
      erklaerung:
        'Es ist derselbe Weg wie beim Fall «Ecke nach oben, Kante vorn, Farbe zur Seite»: zweimal derselbe Griff zur Vorderseite, dazwischen eine Drehung der oberen Ebene. Der Unterschied liegt allein darin, wo die Kante wartet.\n\n' +
        'Sieben Züge. Die Alternative daneben ist einen Zug kürzer, verlangt dafür aber einen Griff, den diese Stufe nicht lehrt; wer die sechs Züge lieber nimmt, findet sie dort.\n\n' +
        'Ohne den Fall bringst du erst die Ecke unter und holst die Kante danach nach; mit dem Löser des Programms gezählt 19 bis 20 Züge statt 7 bis 8.',
    },
    cornerUpEdgeBackUp: {
      name: 'Ecke nach oben, Kante hinten, Farbe oben',
      bild:
        'Beide Steine des Paares liegen in der oberen Ebene. Drehst du die Ecke über ihre Lücke, so zeigt die Farbe der Unterseite nach oben. Die Kante liegt der Ecke schräg gegenüber, oben hinten, und die Farbe, die im Platz nach vorn gehört, zeigt bei ihr ebenfalls nach oben.\n\n' +
        'Gearbeitet wird aus einer anderen Stellung: Drehe die obere Ebene weiter, bis die Ecke oben vorn links liegt, also eine Vierteldrehung vor ihrer Lücke.',
      erklaerung:
        'Es ist derselbe Weg wie beim Fall «Ecke nach oben, Kante rechts, Farbe oben»: zweimal derselbe Griff zur rechten Seite, dazwischen eine Drehung der oberen Ebene. Der Unterschied liegt allein darin, wo die Kante wartet.\n\n' +
        'Sieben Züge, die Hand bleibt an der rechten Seite. Die Alternative daneben ist einen Zug kürzer und verlangt dafür einen Griff, den diese Stufe nicht lehrt.\n\n' +
        'Ohne den Fall bringst du erst die Ecke unter und holst die Kante danach nach; mit dem Löser des Programms gezählt 19 bis 20 Züge statt 7 bis 8.',
    },
    cornerUpEdgeBackSide: {
      name: 'Ecke nach oben, Kante hinten, Farbe zur Seite',
      bild:
        'Beide Steine des Paares liegen in der oberen Ebene. Drehst du die Ecke über ihre Lücke, so zeigt die Farbe der Unterseite nach oben. Die Kante liegt der Ecke schräg gegenüber, oben hinten, und die Farbe, die im Platz nach vorn gehört, zeigt bei ihr an die Seitenfläche.\n\n' +
        'Gearbeitet wird aus einer anderen Stellung: Drehe die obere Ebene weiter, bis die Ecke oben hinten links liegt.',
      erklaerung:
        'Auch dieser Fall liest sich als zwei bekannte Griffe hintereinander, nur in der anderen Reihenfolge als der Fall mit der Kante links: Der Griff zur rechten Seite geht voran, der Griff zur Vorderseite legt ein.\n\n' +
        'Sechs Züge, beide Hände beteiligt, keine halbe Drehung. Damit ist er zusammen mit jenem der kürzeste Fall dieser Gruppe; unter sechs Zügen geht hier keiner.\n\n' +
        'Ohne den Fall wären es auch hier zwei Anläufe. Wer die Gruppe zu Ende gelernt hat, kennt für jede Lage des Paares oben die eine Folge, die Ecke und Kante gemeinsam hinunterbringt.',
    },
  },
};
