/* ======================================================================
   KLASSEN-ACADEMIES – welche Klasse welche Missionen sieht
   Link für die Klasse:  https://mr-lenfers.github.io/academy/?k=CODE
   (QR-Codes und Links stehen in der Lehrkraft-Übersicht „Meine Academies“: /academy-klassen/)

   - Der CODE hat absichtlich einen schwer zu erratenden Zusatz (z. B. 11a-7k3m),
     damit Lernende nicht einfach die Academy einer anderen Klasse aufrufen.
   - Wer einmal über den Klassen-Link kam, landet auf diesem Gerät immer wieder in seiner Klassen-Academy
     (auch über die Zurück-Knöpfe der Escape Rooms).
   - Missionen werden über ihre Adresse (href aus missionen.js) freigegeben. Die Lehrkraft kann sie später
     in „Meine Academies“ per Auswahlmenü / ✕ ändern – das wird im Google-Script gespeichert.
   - Optional  bild: "GI-3"  (nur mit neuem Design): festes Kachelbild aus /galaxie-v2/assets/academy-….webp
   - Neue Klasse: einfach einen weiteren Eintrag anlegen. Code nachträglich ändern = alter Link geht nicht mehr.
   Nur Klassennamen, keine Namen von Lernenden.
   ====================================================================== */
window.ACA_KLASSEN = {
  "gi26-8ax6": {
    name: "GI26", stufe: "Englisch",
    missionen: [
      "/communication-training/", "/job-interview-escape/", "/christmas-carol/",
      "/engineering-lab/", "/tense-quest/", "/simple-past-quest/",
      "/academy/listening/", "/academy/vokabeln/", "/vokabel-duell/",
    ],
  },
  "tt26-d498": {
    name: "TT26", stufe: "Deutsch/Kommunikation",
    /* Noch keine Deutsch-Missionen – neue Deutsch-Seiten für Lernende hier eintragen
       (oder in „Meine Academies“ per Auswahlmenü freischalten). */
    missionen: [],
  },
};
