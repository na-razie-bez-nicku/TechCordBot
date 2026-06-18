import type { GuildMember } from "discord.js";

export default function canManage(
  firstMember: GuildMember,
  secondMember: GuildMember,
): boolean {
  return (
    firstMember.roles.highest.position > secondMember.roles.highest.position
  );
}