import { Message } from "discord.js";
import config from "../../config/bot.ts";

export default function calculateXP(message: Message): bigint {
  const leveling = config.leveling;

  const baseMultiplier = leveling.baseMultiplier;
  const messageLength = message.content?.length ?? 0;

  const memberRoles = message.member?.roles.cache;
  if (!memberRoles) {
    return BigInt(Math.floor(baseMultiplier * messageLength));
  }

  let roleMultiplier = 1;

  for (const role of memberRoles.values()) {
    const multiplier = leveling.rolesMultiplier.get(role.id);
    if (multiplier !== undefined) {
      roleMultiplier *= multiplier;
    }
  }

  const xp = baseMultiplier * roleMultiplier * messageLength + 2;

  if (xp > config.leveling.maxXPPerMsg)
    return BigInt(config.leveling.maxXPPerMsg);

  return BigInt(Math.floor(xp));
}

export function totalXpForLevel(level: number, baseMultiplier: number = 15): number {
  if (level <= 0) return 0;

  return baseMultiplier * level * level;
}

export function xpToLevel(xp: number, baseMultiplier: number = 15): number {
  if (xp <= 0) return 0;

  return Math.floor(Math.sqrt(xp / baseMultiplier));
}

export function levelToXp(level: number, baseMultiplier: number = 15): number {
  if (level <= 0) return 0;

  return baseMultiplier * level * level;
}
