# Zauberwuerfel-Trainer

Interaktives Lernprogramm für den Zauberwürfel (3×3×3). Läuft vollständig im
Browser, ohne Installation, ohne Netzverbindung, ohne Konto.

> **Stand:** Release 3 ist veröffentlicht, Fassung 3.55.0.
> **[Programm öffnen](https://matthiasscg.github.io/Zauberwuerfel-Trainer/)**

## Was das Programm kann

**Lernen.** Ein geführter Pfad in zehn Lektionen, von den Bauteilen des Würfels
bis zum selbstständig gelösten Würfel. Gedacht für erwachsene
Einsteiger ohne Vorkenntnisse, ohne vorausgesetztes Wissen und ohne bloßes
Auswendiglernen von Zugfolgen.

**Weiterkommen.** Danach führen drei Wege zu einem schnelleren Verfahren: CFOP
und Roux in je vier Stufen, ZZ in drei. Eine Gegenüberstellung zeigt, worin sie
sich unterscheiden, und drei Fragen helfen bei der Wahl. Dazu kommen ein
Training zum Erkennen und Lösen der typischen Lagen, der sogenannten Fälle, und
eine Zeitnahme mit Inspektionszeit und Verlauf. Jeder Fall lässt sich auch
einzeln auflegen und üben.

**Lösen.** Das Programm nimmt den Zustand eines verdrehten Würfels auf und zeigt
den Weg zurück in den gelösten Zustand. Wahlweise als Lernlösung, bei der jeder
Schritt benannt und begründet wird, oder als Kurzlösung mit wenigen
Zügen.

Übertragen wird der Zustand von Hand über das flache Würfelnetz, Feldchen für
Feldchen. Die Erkennung aus Fotos der sechs Seiten kommt in einer späteren
Ausbaustufe dazu.

Die Oberfläche gibt es auf Deutsch und auf Englisch.

## Ausbaustufen

| Fassung | Inhalt |
| ------- | ------------------------------------------------- |
| 1       | Anfängerverfahren Schicht für Schicht, Löser, dreidimensionale Ansicht, Einstellungen, Eingabe über das Würfelnetz |
| 2       | CFOP, also Cross, F2L, OLL, PLL, dazu Inspektionszeit und Stoppuhr |
| 3       | Roux und ZZ, dazu ein Vergleich der Verfahren und eine Entscheidungshilfe |
| 4       | geplant: Zustandserfassung aus Fotos |

## Technik

Eine einzelne HTML-Datei ohne externe Abhängigkeiten. Keine Fremdbibliothek,
kein Aufruf nach außen, keine Datenübertragung. Fortschritt, Einstellungen und
gemessene Zeiten bleiben im Browser und lassen sich als Datei sichern.

Der Quellcode liegt in `src/` in seiner modularen Entwicklungsform. Die
ausgelieferte Einzeldatei entsteht daraus durch einen Zusammenführungsschritt
und steht hier als [index.html](index.html). Wer sie herunterlädt, kann sie
ohne Netzverbindung im Browser öffnen; sie lädt nichts nach.

Die Suche nach der kurzen Lösung läuft in einem nebenläufigen Strang, damit die
Oberfläche währenddessen bedienbar bleibt. Wo der Browser das nicht zulässt, rechnet das
Programm stückweise im Hauptstrang weiter.

## Lizenz

MIT, siehe [LICENSE](LICENSE). Der Code darf genutzt, verändert, weitergegeben
und auch kommerziell verwendet werden, solange der Lizenztext mit dem
Urheberhinweis erhalten bleibt. Eine Gewährleistung ist ausgeschlossen.
