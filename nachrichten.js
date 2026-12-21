/* ============================================================
  Jede Person bekommt einen geheimen Code (6 Zeichen, ohne
   Namen, z. B. k7x2m9). Der Code steht im Link auf dem Tag:
     https://DEIN-NAME.github.io/glueckskeks/?k=k7x2m9

   Pro Code: Nachrichten nach Monat (Jahr-Monat, z. B. 2027-03).
   Die Seite zeigt automatisch die Nachricht des aktuellen
   Monats. Gibt es für den Monat noch keine, wird die zuletzt
   vorhandene gezeigt.

   Neue Person: einen Block kopieren und den Code ändern.
   Achtung: Komma nach jedem Eintrag, außer nach dem letzten.
   Texte immer in "Anführungszeichen" schreiben.
   ============================================================ */

const PERSONEN = {
  k7x2m9: {
    nachrichten: {
      "2026-12":
        "Etwas Kleines, das du heute tust, wird dich im neuen Jahr überraschen.",
      "2027-01":
        "Ein leerer Kalender ist ein guter Anfang. Du musst ihn nicht sofort füllen.",
      "2027-02": "Jemand denkt gerade an dich und lächelt dabei.",
    },
  },
  p4w8c3: {
    nachrichten: {
      "2026-12": "Die beste Idee des Monats kommt dir beim Spazierengehen.",
      "2027-01":
        "Was du ausprobierst, muss nicht perfekt sein. Es darf nur anfangen.",
      "2027-02": "Ein gutes Gespräch wartet auf dich, du musst nur anrufen.",
    },
  },
  r2d6t5: {
    nachrichten: {
      "2026-12":
        "Gönn dir diese Woche eine Pause, die sich nicht nach Pflicht anfühlt.",
      "2027-01": "Du bist weiter, als du denkst.",
      "2027-02": "Das, worauf du wartest, ist schon unterwegs.",
    },
  },
  r2d6t6: {
    nachrichten: {
      "2026-12":
        "Gönn dir diese Woche eine Pause, die sich nicht nach Pflicht anfühlt.",
      "2027-01": "Du bist weiter, als du denkst.",
      "2027-02": "Das, worauf du wartest, ist schon unterwegs.",
    },
  },
  r2d6t7: {
    nachrichten: {
      "2026-12":
        "Gönn dir diese Woche eine Pause, die sich nicht nach Pflicht anfühlt.",
      "2027-01": "Du bist weiter, als du denkst.",
      "2027-02": "Das, worauf du wartest, ist schon unterwegs.",
    },
  },
};

/* Wird gezeigt, wenn der Link keinen oder einen falschen Code enthält */
const STANDARD = {
  nachrichten: {
    "2026-12": "Schön, dass du da bist. Der nächste Monat gehört dir.",
  },
};
