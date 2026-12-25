/* ============================================================
   NACHRICHTEN – HIER BEARBEITEST DU ALLES

   Jede Person hat einen geheimen Code (6 Zeichen, ohne Namen).
   Der Code steht im Link auf dem Tag:
     https://jibby-design.github.io/glueckskekse/?k=CODE

   Pro Code: Nachrichten nach Monat (Jahr-Monat, z. B. 2027-03).
   Die Seite zeigt automatisch die Nachricht des aktuellen Monats.
   Gibt es für den Monat noch keine, wird die zuletzt vorhandene gezeigt.
   ============================================================ */

const PERSONEN = {
  "k7x2m9": {
    nachrichten: {
      "2026-12": "Ein Abend voller Lachen und gutem Essen wartet auf dich. Das Beste daran: Es muss nicht perfekt sein. Guten Rutsch!",
      "2027-01": "Du hast mehr Talent, als du dir zutraust. Probier etwas aus, das du dich bisher nie getraut hast.",
      "2027-02": "Wer jedes Detail sieht, sieht auch, wie viel er schon geschafft hat. Heute darfst du darauf anstoßen.",
      "2027-03": "Wie in jeder guten Rom-Com: Ausgerechnet wenn du loslässt, fügt sich alles zusammen."
    }
  },
  "r2d6t5": {
    nachrichten: {
      "2026-12": "Ein ruhiger Abend mit guter Musik und einem Film, in dem es ordentlich knallt, wartet auf dich.",
      "2027-01": "Du baust aus Holz, Humor und Geduld ein Zuhause. Dieses Fundament hält auch die anstrengendsten Tage aus.",
      "2027-02": "Der beste Fang kommt nicht mit Eile, sondern mit Ruhe. Auch für harte Wochen gilt: Leine raus, durchatmen.",
      "2027-03": "Dein nächster Dad-Witz rettet die Stimmung. Alle werden stöhnen, und alle werden lachen."
    }
  },
  "r3e4t6": {
    nachrichten: {
      "2026-12": "Du bist ehrlich, hartnäckig und besser, als du ahnst. Eine seltene Mischung, die weit kommt.",
      "2027-01": "Bald schaffst du etwas, das du dir selbst nicht zugetraut hättest. Staune ruhig laut.",
      "2027-02": "Sturheit ist nur Stärke ohne Ziel. Gib ihr eins, und du wirst unaufhaltsam.",
      "2027-03": "Dein neues Lebensjahr bringt ein Level, das du noch nicht kennst. Du bist längst bereit dafür."
    }
  },
  "d0s17j": {
    nachrichten: {
      "2026-12": "Du malst die Welt in Farben, die andere erst sehen, wenn du sie ihnen zeigst. Das ist ein Geschenk.",
      "2027-01": "Ein neues Gericht, ein neuer Ort, ein neuer Pinselstrich: Das Jahr beginnt mit einer köstlichen Überraschung.",
      "2027-02": "Ein gelber Schmetterling kündigt an: Dein neues Lebensjahr wird bunt, mutig und voller Farbe.",
      "2027-03": "Die ruhigste Hand malt das stärkste Bild. Du hast sie. Setz den nächsten Strich."
    }
  },
  "x5v8b2": {
    nachrichten: {
      "2026-12": "Du hast ein Auge für Schönes und ein Herz für Menschen. Beides macht dich unverwechselbar.",
      "2027-01": "Das Leben ist kein Buffet, bei dem man alles probieren muss. Dein Teller ist genau richtig gefüllt.",
      "2027-02": "Bald erwartet dich ein Land voller neuer Düfte, Farben und Klänge. Dein Mut hat dir den Platz gesichert.",
      "2027-03": "Du wirst Orte sehen, die du bisher nur aus Animes kennst. Und du wirst merken: Du verpasst nichts."
    }
  },
  "k9m4n6": {
    nachrichten: {
      "2026-12": "Du hörst zu wie niemand sonst und bleibst dabei ehrlich. Menschen wie du sind selten und kostbar.",
      "2027-01": "Hoffnung ist wie ein Weg beim Wandern: Du siehst ihn erst, wenn du losgehst. Geh den ersten Schritt.",
      "2027-02": "Eine Geschichte, die du schreibst oder träumst, wird mehr Menschen berühren, als du ahnst.",
      "2027-03": "Beim nächsten Kartenspiel ist dir das Glück hold. Oder du lernst Verlieren. Beides macht stark."
    }
  },
  "p3m5x2": {
    nachrichten: {
      "2026-12": "Du bist leise wie eine Maus und frech wie ein Papagei. Die Welt braucht genau diese Mischung.",
      "2027-01": "Wer in seinem eigenen Tempo geht, kommt nie zu spät. Dein Weg ist richtig, auch ohne Karte.",
      "2027-02": "Eine Idee, die du für verrückt hältst, entpuppt sich als dein bestes Projekt. Zeichne sie auf.",
      "2027-03": "Dein Stil sagt mehr als tausend Worte. Zeig ihn laut, du musst dich für niemanden verbiegen."
    }
  },
  "a9s4h1": {
    nachrichten: {
      "2026-12": "Du weißt immer, was zu sagen ist, und gibst immer dein Bestes. Das ist mehr als genug.",
      "2027-01": "Ein Wiedersehen mit lautem Lachen und alten Geschichten rückt näher. Manche Freundschaften warten einfach.",
      "2027-02": "Alte Wege führen zurück, wenn man sie gemeinsam geht. Auf dem Feld wie auf der Tanzfläche.",
      "2027-03": "Nicht genug? Du hast Hände, die basteln, Beine, die laufen, und ein Herz, das hilft. Reicht locker."
    }
  },
  "s3t1c5": {
    nachrichten: {
      "2026-12": "Du bist ein Sonnenschein mit Köpfchen: wählerisch bei Menschen, großzügig mit Herzlichkeit.",
      "2027-01": "Bald hältst du ein Buch in der Hand, das dich nicht mehr loslässt. Du wirst es mit jemandem teilen.",
      "2027-02": "Wahre Freundschaft braucht keine Uhr. Du bist so vermisst und so geliebt, wie du es verdienst.",
      "2027-03": "Eine lange Umarmung ist unterwegs zu dir. Sie macht alle Monate ohne Nachricht wieder gut."
    }
  },
  "q7d6w8": {
    nachrichten: {
      "2026-12": "Du bist leise und doch stark, sanft und doch ausdauernd. So jemand schafft jeden Berg.",
      "2027-01": "Eine Fahrt ins Blaue bringt dir bald genau das, was du brauchst: Weite im Kopf.",
      "2027-02": "Mut heißt nicht, laut zu sein. Mut ist, nach einer Pause wieder aufzustehen, und das kannst du.",
      "2027-03": "Ein Gipfel wartet auf dich, und die Aussicht gehört nur dir. Nimm dir die Zeit, die du brauchst."
    }
  },
  "f9v5g7": {
    nachrichten: {
      "2026-12": "Sturheit ist bei uns kein Fehler, sondern ein Erbstück. Danke für das gute Stück, das beste Weihnachtsgeschenk. Frohe Weihnachten!",
      "2027-01": "Neue Wege entlang der Küste und Wind im Gesicht warten auf euch. Das Rad ist schon ungeduldig. Frohes Neues!",
      "2027-02": "Wer stolz ist, trägt die Familie im Herzen. Wer gemeinsam radelt, bleibt jung.",
      "2027-03": "Mit eurem Elan wird der Radweg an der Küste bald zu kurz. Plant schon mal die Verlängerung. Rückenwind inklusive."
    }
  },
  "y1z8n3": {
    nachrichten: {
      "2026-12": "Eure Reiseplanung hat Meilensteine, Puffer und am Ende immer einen Passaschok. Der steht ganz oben im Projektplan. Frohe Weihnachten!",
      "2027-01": "Das neue Jahr beginnt mit Schachmatt für die Langeweile. Eure Eröffnung: ein Lachen und ein Reisepass mit freien Seiten. Frohes Neues!",
      "2027-02": "Statistisch lacht in eurer Familie immer jemand. Die Stichprobe ist klein, das Ergebnis eindeutig.",
      "2027-03": "Drei Kinder, drei Meinungen, ein Eis: Das nennt man Familienrat mit Zuckerzusatz.",
      "2027-04": "Im Schach regiert der König. Am Pommesteller regiert, wer den Ketchup hat. Das wisst ihr längst."
    }
  },
  "u0l5i4": {
    nachrichten: {
      "2026-12": "Bei euch lacht einer laut, einer trocken und zwei kichern. Zusammen ergibt das den besten Soundtrack der Familie. Frohe Weihnachten!",
      "2027-01": "Bald steht ein Abenteuer an, bei dem der Hund vorneweg läuft und alle anderen so tun, als hätten sie es geplant. Frohes Neues!",
      "2027-02": "Euer Hund hält die Familie für ein Rudel. Er hat recht, ihr seid das beste Rudel weit und breit.",
      "2027-03": "Trockener Humor, wache Töchter, ein Hund mit Meinung: Bei euch ist Fernsehen überflüssig.",
      "2027-04": "Wenn ihr sagt: „Nur eine Runde!“, meint ihr mindestens drei. Das ist keine Sucht, das ist Leidenschaft."
    }
  },
  "b6fk9v": {
    nachrichten: {
      "2026-12": "Der Weihnachtsmann hat Rentiere, ihr habt Ausdauer. Beim Wettlauf zum Gabentisch hätte er keine Chance. Frohe Weihnachten!",
      "2027-01": "Gute Vorsätze? Habt ihr längst erledigt. Das neue Jahr bekommt von euch direkt ein Aufwärmprogramm. Frohes Neues!"
    }
  }
};

/* Wird gezeigt, wenn der Link keinen oder einen falschen Code enthält */
const STANDARD = {
  nachrichten: {
    "2026-12": "Schön, dass du da bist. Der nächste Monat gehört dir."
  }
};
