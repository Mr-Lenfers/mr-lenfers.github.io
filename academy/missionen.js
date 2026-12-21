/* ======================================================================
   MISSIONEN der Lerngalaxie Academy – nur Seiten für Lernende!
   Wird von der Academy UND von „Meine Academies“ (Lehrkraft-Übersicht) gelesen.
   Neue Seite: { icon, title, info, href, lv:["10","11","13"], tags:[...], isNew }
   lv: "10" = Klasse 9/10 · "11" = Klasse 11 · "13" = Klasse 12/13 & Abi · "all" = alle
   Welche Klasse welche Missionen sieht, steht in klassen.js.
   ====================================================================== */
window.ACA_SECTIONS = [
  { id: "uebungen", title: "⭐ Übungsseiten", intro: "Übungsseiten von Herrn Lenfers – in deinem Tempo, mit Tipps, Erklärungen und Abzeichen.", items: [
    { icon: "✉️", title: "Communication Training Centre", info: "E-Mails, persönliche Briefe, Bewerbungen und Telefonate auf Englisch üben – in drei Stufen.", href: "/communication-training/", lv: ["11", "all"], tags: ["Englisch", "3 Stufen", "Spickzettel"] },
  ]},
  { id: "escape", title: "🔐 Escape Rooms", intro: "Spielt im Team gegen die Zeit – Rätsel lösen, Codes knacken, Englisch nebenbei.", items: [
    { icon: "💼", title: "HIRED! – The Interview Escape", info: "Fit fürs Vorstellungsgespräch – im Team: Stellenanzeige, Anschreiben, Small Talk, Stärken und die STAR-Methode.", href: "/job-interview-escape/", lv: ["11", "all"], tags: ["Job Interview", "45 Minuten"] },
    { icon: "🎄", title: "The Christmas Carol Quest", info: "Rettet Weihnachten mit den drei Geistern – Weihnachten rund um die Welt.", href: "/christmas-carol/", lv: ["10", "11", "13", "all"], tags: ["Weihnachten", "B1", "ca. 60 Minuten"] },
    { icon: "🐉", title: "Slay the Dragon", info: "Kurzgeschichte „The Dragon“: zusammenfassen und charakterisieren.", href: "/slay-the-dragon/", lv: ["11"], tags: ["Short Story", "60 Minuten", "mit KI-Feedback"] },
    { icon: "🐉", title: "Slay the Dragon Part 2", info: "Teil 2: die Kurzgeschichte analysieren – startet mit dem Code deiner Lehrkraft.", href: "/short-story-lab/", lv: ["11"], tags: ["Short Story", "Code nötig", "mit KI-Feedback"] },
    { icon: "🌱", title: "Doom Loop", info: "Sachtextanalyse: Wie kommt man raus aus dem Klima-Fatalismus?", href: "/doom-loop/", lv: ["13"], tags: ["Textanalyse", "60–90 Minuten", "mit KI-Feedback"] },
    { icon: "🖼", title: "What’s Yours Is Mine", info: "Kunst, Instagram und 100.000-Dollar-Selfies – Textanalyse im Kunstbetrieb.", href: "/whats-yours-is-mine/", lv: ["13"], tags: ["Textanalyse", "LK", "mit KI-Feedback"] },
  ]},
  { id: "grammatik", title: "📚 Grammatik", intro: "Erklärungen, Spickzettel und Übungen – in deinem Tempo, so oft du willst.", items: [
    { icon: "⚽", title: "Simple Past Quest", info: "Regelmäßig, unregelmäßig, Verneinung & Fragen.", href: "/simple-past-quest/", lv: ["10"], tags: ["Klasse 9/10", "Spickzettel"] },
    { icon: "⏳", title: "Tense Quest", info: "Alle Zeiten bis Klasse 10 – Arcade mit Detektiv-Fällen & Boss-Kampf.", href: "/tense-quest/", lv: ["10"], tags: ["alle Zeiten", "Arcade"] },
    { icon: "⚙️", title: "Engineering Grammar Lab", info: "Alle Zeiten & Strukturen mit Technik-Themen.", href: "/engineering-lab/", lv: ["13", "all"], tags: ["Berufskolleg", "Spickzettel"] },
  ]},
  { id: "abi", title: "🎓 Abi-Training", intro: "Trainiere die Aufgaben, die im Abi drankommen – mit Tipps, Formulierungshilfen und KI-Rückmeldung.", items: [
    { icon: "📰", title: "Text Analysis Trainer", info: "These, Stilmittel, PEEL-Absätze und komplette Analysen üben – mit Rückmeldung.", href: "/academy/textanalyse/", lv: ["11", "13"], tags: ["Analysis", "mit KI-Feedback"],isNew: true},
    { icon: "🖼️", title: "Cartoon Analysis Trainer", info: "Describe – analyse – evaluate: 12 Übungs-Cartoons in 4 Themen Schritt für Schritt knacken.", href: "/academy/cartoon/", lv: ["11", "13"], tags: ["Cartoon", "mit KI-Feedback"],isNew: true},
    { icon: "🥋", title: "Operator Dojo", info: "Abi-Operatoren trainieren: Lernkarten, Anforderungsbereiche, Fehler finden.", href: "/operatoren-dojo/", lv: ["11", "13"], tags: ["Gürtel-System"] },
  ]},
  { id: "skills", title: "🎧 Hören & Wörter", intro: "Hörverstehen trainieren, Vokabeln allein üben und im Duell festigen.", items: [
    { icon: "🎧", title: "Listening Studio", info: "Erstelle dir deinen eigenen Hörtext – Thema und Niveau wählst du selbst. Mit Aufgaben und Lösung.", href: "/academy/listening/", lv: ["10", "11", "13", "all"], tags: ["A2–C1", "mit KI"],isNew: true},
    { icon: "🛰️", title: "Vocab Voyager", info: "Vokabeln allein trainieren wie in einer Sprach-App: kurze Lektionen, schlaue Wiederholung und ein Vokabeltest mit Note – auch mit eigenen Themen.", href: "/academy/vokabeln/", lv: ["10", "11", "13", "all"], tags: ["allein üben", "Vokabeltest", "eigene Themen"],isNew: true},
    { icon: "🥊", title: "Word Fighters", info: "Vokabel-Duell zu zweit an einem iPad – wer zuerst richtig tippt, trifft.", href: "/vokabel-duell/", lv: ["10", "11", "13", "all"], tags: ["zu zweit", "mit Sound"] },
  ]},
];
