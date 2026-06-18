export function parseTime(input: string): number {
  const match = input
    .trim()
    .toLowerCase()
    .match(/^(\d+)\s*([a-z]*)$/);

  if (!match) {
    throw new Error("Nieprawidłowy format czasu");
  }

  const value = Number(match[1]);
  const unit = match[2];

  const units: Record<string, number> = {
    s: 1,
    sec: 1,
    secs: 1,

    m: 60,
    min: 60,
    mins: 60,

    h: 60 * 60,
    d: 60 * 60 * 24,
    w: 60 * 60 * 24 * 7,
    y: 60 * 60 * 24 * 365,
  };

  // domyślnie minuty
  if (unit === "") {
    return value * 60;
  }

  if (!(unit in units)) {
    throw new Error(`Nieznana jednostka: ${unit}`);
  }

  return value * units[unit];
}

export function formatTime(seconds: number): string {
    if (seconds <= 0) {
        return "0 sekund";
    }

    const units = [
        {
            names: ["rok", "lata", "lat"],
            value: 60 * 60 * 24 * 365
        },
        {
            names: ["tydzień", "tygodnie", "tygodni"],
            value: 60 * 60 * 24 * 7
        },
        {
            names: ["dzień", "dni", "dni"],
            value: 60 * 60 * 24
        },
        {
            names: ["godzina", "godziny", "godzin"],
            value: 60 * 60
        },
        {
            names: ["minuta", "minuty", "minut"],
            value: 60
        },
        {
            names: ["sekunda", "sekundy", "sekund"],
            value: 1
        }
    ];

    function plural(
        value: number,
        [one, few, many]: [string, string, string]
    ): string {
        if (value === 1) {
            return one;
        }

        if (
            value % 10 >= 2 &&
            value % 10 <= 4 &&
            !(value % 100 >= 12 && value % 100 <= 14)
        ) {
            return few;
        }

        return many;
    }

    const parts: string[] = [];

    for (const unit of units) {
        const amount = Math.floor(seconds / unit.value);

        if (amount > 0) {
            parts.push(`${amount} ${plural(amount, unit.names as [string, string, string])}`);
            seconds %= unit.value;
        }
    }

    return parts.join(" ");
}
