import * as sqlite from "sqlite";
import config from "../../config/bot.ts";

const db = new sqlite.DB("data.db");

db.execute(`
  CREATE TABLE IF NOT EXISTS members (
    user_id TEXT PRIMARY KEY,
    xp INTEGER NOT NULL DEFAULT 0,
    voice_time INTEGER NOT NULL DEFAULT 0,
    created_at INTEGER NOT NULL,
    updated_at INTEGER NOT NULL
  );
`);

db.execute(`
  CREATE TABLE IF NOT EXISTS economy (
    user_id TEXT PRIMARY KEY,
    wallet DECIMAL NOT NULL DEFAULT 0,
    bank DECIMAL NOT NULL DEFAULT 0,
    last_work INTEGER NOT NULL DEFAULT 0,
    last_crime INTEGER NOT NULL DEFAULT 0,
    last_gamble INTEGER NOT NULL DEFAULT 0
  );
`);

db.execute(`
  CREATE TABLE IF NOT EXISTS user_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id TEXT,
    item_id TEXT,
    bought_at INTEGER NOT NULL
  );
`);

db.execute(`
  CREATE TABLE IF NOT EXISTS warns (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id TEXT,
    reason TEXT,
    warned_at INTEGER
  );
`);

export function CreateUser(userId: string): void {
  const now = Math.floor(Date.now() / 1000);
  db.query(
    `INSERT OR IGNORE INTO members (user_id, created_at, updated_at)
    VALUES (:userId, :now, :now);`,
    { userId, now },
  );
  db.query(
    `INSERT OR IGNORE INTO economy (user_id)
    VALUES (:userId);`,
    { userId },
  );
}

export function AddXP(userId: string, xp: bigint) {
  const now = Math.floor(Date.now() / 1000);
  const cooldown = config.leveling.cooldown;

  db.query(
    `UPDATE members
     SET xp = xp + :xp,
         updated_at = :now
     WHERE user_id = :userId
       AND updated_at <= :now - :cooldown;`,
    { userId, xp, now, cooldown },
  );
}

export function SetXP(userId: string, xp: bigint) {
  const now = Math.floor(Date.now() / 1000);
  db.query(
    `UPDATE members
    SET xp = :xp, updated_at = :now
    WHERE user_id = :userId;`,
    { userId, xp, now },
  );
}

export function GetXP(userId: string): bigint {
  return db.query<[bigint]>(
    `SELECT xp FROM members
    WHERE user_id = :userId;`,
    { userId },
  )[0][0];
}

export function GetTopXP(page: number = 0) {
  return db.query<[string, bigint]>(
    `SELECT user_id, xp FROM members
    ORDER BY xp DESC
    LIMIT :page, 10;`,
    { page: (page - 1) * 10 },
  );
}

export function AddMoney2Wallet(
  userId: string,
  amount: number,
  reason: "work" | "crime" | "rob" | "gamble" | "other",
): number {
  const now = Math.floor(Date.now() / 1000);

  switch (reason) {
    case "work": {
      const cooldown = config.economy.workCooldown;

      // pobierz aktualny cooldown
      const row = db.queryEntries<{
        last_work: number;
      }>(
        `SELECT last_work
         FROM economy
         WHERE user_id = :userId`,
        { userId },
      )[0];

      if (!row) return -1; // użytkownik nie istnieje

      const nextWorkTime = row.last_work + cooldown;

      // cooldown jeszcze trwa
      if (now < nextWorkTime) {
        return nextWorkTime;
      }

      // dodaj kasę
      db.query(
        `UPDATE economy
         SET wallet = wallet + :amount,
             last_work = :now
         WHERE user_id = :userId`,
        { userId, amount, now },
      );

      return 0;
    }
    case "crime": {
      const cooldown = config.economy.crimeCooldown;

      // pobierz aktualny cooldown
      const row = db.queryEntries<{
        last_crime: number;
      }>(
        `SELECT last_crime
         FROM economy
         WHERE user_id = :userId`,
        { userId },
      )[0];

      if (!row) return -1; // użytkownik nie istnieje

      const nextWorkTime = row.last_crime + cooldown;

      // cooldown jeszcze trwa
      if (now < nextWorkTime) {
        return nextWorkTime;
      }

      // dodaj kasę
      db.query(
        `UPDATE economy
         SET wallet = wallet + :amount,
             last_crime = :now
         WHERE user_id = :userId`,
        { userId, amount, now },
      );

      return 0;
    }
    case "gamble": {
      const cooldown = config.economy.gambleCooldown;

      // pobierz aktualny cooldown
      const row = db.queryEntries<{
        last_gamble: number;
      }>(
        `SELECT last_gamble
         FROM economy
         WHERE user_id = :userId`,
        { userId },
      )[0];

      if (!row) return -1; // użytkownik nie istnieje

      const nextWorkTime = row.last_gamble + cooldown;

      // cooldown jeszcze trwa
      if (now < nextWorkTime) {
        return nextWorkTime;
      }

      // dodaj kasę
      db.query(
        `UPDATE economy
         SET wallet = wallet + :amount,
             last_gamble = :now
         WHERE user_id = :userId`,
        { userId, amount, now },
      );

      return 0;
    }
    case "other": {
      db.query(
        `UPDATE economy
         SET wallet = wallet + :amount
         WHERE user_id = :userId`,
        { userId, amount },
      );

      return 0;
    }

    default:
      return -1;
  }
}

export function AddMoney2Bank(
  userId: string,
  amount: number,
  reason: "work" | "crime" | "rob" | "gamble" | "other",
): number {
  const now = Math.floor(Date.now() / 1000);

  switch (reason) {
    case "work": {
      const cooldown = config.economy.workCooldown;

      // pobierz aktualny cooldown
      const row = db.queryEntries<{
        last_work: number;
      }>(
        `SELECT last_work
         FROM economy
         WHERE user_id = :userId`,
        { userId },
      )[0];

      if (!row) return -1; // użytkownik nie istnieje

      const nextWorkTime = row.last_work + cooldown;

      // cooldown jeszcze trwa
      if (now < nextWorkTime) {
        return nextWorkTime;
      }

      // dodaj kasę
      db.query(
        `UPDATE economy
         SET bank = bank + :amount,
             last_work = :now
         WHERE user_id = :userId`,
        { userId, amount, now },
      );

      return 0;
    }
    case "crime": {
      const cooldown = config.economy.crimeCooldown;

      // pobierz aktualny cooldown
      const row = db.queryEntries<{
        last_crime: number;
      }>(
        `SELECT last_crime
         FROM economy
         WHERE user_id = :userId`,
        { userId },
      )[0];

      if (!row) return -1; // użytkownik nie istnieje

      const nextWorkTime = row.last_crime + cooldown;

      // cooldown jeszcze trwa
      if (now < nextWorkTime) {
        return nextWorkTime;
      }

      // dodaj kasę
      db.query(
        `UPDATE economy
         SET bank = bank + :amount,
             last_crime = :now
         WHERE user_id = :userId`,
        { userId, amount, now },
      );

      return 0;
    }
    case "gamble": {
      const cooldown = config.economy.gambleCooldown;

      // pobierz aktualny cooldown
      const row = db.queryEntries<{
        last_gamble: number;
      }>(
        `SELECT last_gamble
         FROM economy
         WHERE user_id = :userId`,
        { userId },
      )[0];

      if (!row) return -1; // użytkownik nie istnieje

      const nextWorkTime = row.last_gamble + cooldown;

      // cooldown jeszcze trwa
      if (now < nextWorkTime) {
        return nextWorkTime;
      }

      // dodaj kasę
      db.query(
        `UPDATE economy
         SET bank = bank + :amount,
             last_gamble = :now
         WHERE user_id = :userId`,
        { userId, amount, now },
      );

      return 0;
    }
    case "other": {
      db.query(
        `UPDATE economy
         SET bank = bank + :amount
         WHERE user_id = :userId`,
        { userId, amount },
      );

      return 0;
    }

    default:
      return -1;
  }
}

export function SetMoney(
  userId: string,
  amount: number,
  where: "wallet" | "bank",
) {
  if (where == "wallet") {
    db.query(
      `UPDATE economy
         SET wallet = :amount
         WHERE user_id = :userId`,
      { userId, amount },
    );
  } else if (where == "bank") {
    db.query(
      `UPDATE economy
         SET bank = :amount
         WHERE user_id = :userId`,
      { userId, amount },
    );
  }

  return 0;
}

export function GetMoney(userId: string) {
  return db.queryEntries<{ wallet: number; bank: number }>(
    `SELECT wallet, bank FROM economy
    WHERE user_id = :userId;`,
    { userId },
  )[0];
}

export function GetTopMoney(page: number = 0) {
  return db.query<[string, bigint, bigint]>(
    `SELECT user_id, wallet, bank FROM economy
    ORDER BY (wallet + bank) DESC
    LIMIT :page, 10;`,
    { page: (page - 1) * 10 },
  );
}

export function BuyItem(userId: string, itemId: string) {
  const now = Math.floor(Date.now() / 1000);
  db.query(
    `INSERT INTO user_items (user_id, item_id, bought_at)
    VALUES (:userId, :itemId, :now);`,
    { userId, itemId, now },
  );
}

export function GiveItem(userId: string, newUserId: string, itemId: string) {
  const row = db.query<[number, number]>(
    `SELECT id, bought_at FROM user_items WHERE user_id = :userId AND item_id = :itemId LIMIT 1;`,
    { itemId, userId },
  );

  if (row.length < 1) return false;

  db.query(`DELETE FROM user_items WHERE id = :id`, { id: row[0][0] });

  db.query(
    `INSERT INTO user_items (user_id, item_id, bought_at)
    VALUES (:userId, :itemId, :now);`,
    { userId: newUserId, itemId, now: row[0][1] },
  );

  return true;
}

export function UseItem(userId: string, itemId: string): boolean {
  const row = db.query<[number]>(
    `SELECT id FROM user_items WHERE user_id = :userId AND item_id = :itemId LIMIT 1;`,
    { itemId, userId },
  );

  if (row.length < 1) return false;

  db.query(`DELETE FROM user_items WHERE id = :id`, { id: row[0][0] });

  return true;
}

export function GetInventory(userId: string): string[][] {
  const row = db.query<[string]>(
    `SELECT item_id FROM user_items WHERE user_id = :userId;`,
    { userId },
  );

  return row;
}

export function WarnList(
  userId: string,
): { id: number; user_id: string; reason: string; warned_at: number }[] {
  const rows = db.queryEntries<{
    id: number;
    user_id: string;
    reason: string;
    warned_at: number;
  }>(`SELECT * FROM warns WHERE user_id = :userId;`, { userId });

  return rows;
}

export function WarnUser(userId: string, reason?: string) {
  const now = Math.floor(Date.now() / 1000);
  db.query(
    `INSERT INTO warns (user_id, reason, warned_at)
    VALUES (:userId, :reason, :now)`,
    { userId, reason: reason ?? "Brak", now },
  );
}

export function resetTable(table: string) {
  db.query(`DELETE FROM ${table}`);
}
