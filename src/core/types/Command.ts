import { Message, PermissionResolvable, PermissionsBitField } from "discord.js";

export default interface Command {
  name: string;
  aliases: string[];
  description: string;
  allowedPerms?: PermissionResolvable;
  allowedRoles?: string[] | undefined;
  allowedUsers?: string[] | undefined;
  execute: (message: Message, ...args: string[]) => void;
}
