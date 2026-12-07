# Number Rush Duell 1.9.1
1. Vor dem Update laufende Duelle beenden. Browserdaten nicht löschen.
2. Supabase: SQL Editor, neue Abfrage, separate Datenbank Teil 4 ausführen. Teil 1–3 bleiben unverändert. Erwartete Funktionen: nr_leaderboard191 und nr_career191.
3. Alle zehn Dateien dieses ZIP ins bestehende GitHub-Repository hochladen und ersetzen. Beide Handys neu laden.
4. Hauptmenü: Statistik synchronisieren; Rangliste > Globale Rangliste. Standard: Spielpunkte, dann exakte Siegquote, dann Spielanzahl.
5. SP werden aus vorhandenen eindeutigen Ergebnissen berechnet: Mensch 10, Computer/Altbestand 5, Unentschieden 2, Niederlage 0. Bestätigte Online-Duelle haben bei gleicher Match-ID Vorrang. Keine zusätzliche Punktebuchung beim Synchronisieren. Filter zeigen Punkte des jeweiligen Modus. Elo unverändert. Nicht gespeicherte Spiele können nicht rekonstruiert werden. Lokale Ergebnisse sind selbst gemeldet.
6. Glaskugel: vor Spezial-/Anti-Auswahl befragen, ca. 1,8 Sekunden Animation, zufällige kaufbare Waffe/Schutz aus Inventar zu Duellbeginn; ohne Treffer kein Verbrauch. Teleskop auch lokal vor Konterauswahl. Beide zusammen möglich. Anzeige privat im normalen Spielablauf, keine kryptografische Geheimhaltung gegenüber manipulierten Clients.
7. Karriere: 12 Ränge, Emoji-Abzeichen, Fortschrittsanzeige und Rangaufstiegshinweis mit Sound im Hauptmenü. Globale Punkte werden nach Synchronisierung geladen. Kein eigenes neues Comic-Artwork.
8. Tests: JS-Syntax und ZIP-Integrität; kein Live-Supabase- oder Zwei-Handy-Test. Teste lokale und entfernte Glaskugel (beide Rollen, leeres Inventar, Teleskop-Kombination), Altstatistik, wiederholte Synchronisierung und Rangaufstieg.
