# Number Rush Duell 1.8.1 – Online-Beta
Alle Dateien aus diesem ZIP ins bisherige GitHub-Pages-Repository hochladen. Beide Geräte müssen 1.8.1 verwenden. Die beiden bereits ausgeführten SQL-Migrationen nicht erneut ausführen.

Im Hauptmenü ein Profil auswählen und „Global teilnehmen“ bestätigen. Danach Online-Verbindung prüfen. Ranglistenduell auf beiden Geräten im Multiplayer-Menü aktivieren. Host erstellt Raum, Gast gibt Code ein. Am Ende müssen beide „Ergebnis online bestätigen“ drücken. Bei pending erneut prüfen. Rangliste und Online-Duelle im Hauptmenü öffnen.

Die Rangliste verwendet die vorhandenen Supabase-RPCs. Keine geheimen Schlüssel im Paket. Projekt-URL und Publishable Key wurden aus Screenshots übertragen; bei Auth-Fehler bitte exakt aus Supabase kopieren und in online.js ersetzen. Lokale Profile und Rekorde bleiben erhalten. Online-Identität hängt an Browser-Sitzung; keine Wiederherstellung bei Löschen der Browserdaten. Globale Minispielrekorde noch nicht integriert. Keine vollständige serverseitige Spielvalidierung; abgesprochene Ergebnisse bleiben möglich. Vor öffentlicher Freigabe CAPTCHA, Datenschutz, Löschfunktion und Missbrauchsschutz ergänzen. Keine Live-Tests durchgeführt.

Update: Ranglistenduelle: Nachschub fest alle 4 Runden. Freundschaftsduelle: Standard 4, bestehende gespeicherte Einstellungen bleiben erhalten.
