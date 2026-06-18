import { GuildEmoji, Message } from "discord.js";
import cmds from "../registry/cmds.ts";

export default async function handleCommand(message: Message) {
  const args = message.content.split(" ");
  if (!message.content.startsWith(",")) {
    args.shift();
  } else args[0] = args[0].substring(1);
  if (args.length < 1) return;

  const cmd = args.shift()?.toLowerCase();

  const command = cmds.find((c) => c.name == cmd || c.aliases.includes(cmd!));

  if (!command) {
    if (!message) return;
    return await message.react("❌");
  }

  const member = await message.member?.fetch();

  if (!member) return;

  if (command?.allowedUsers) {
    if (!command?.allowedUsers?.includes(message.author.id)) {
      return message.reply("Brak permisji!");
    }
  }

  if (command?.allowedRoles && member) {
    const hasRole = member.roles.cache.some((role) =>
      command.allowedRoles!.includes(role.id)
    );

    if (!hasRole) {
      return message.reply("Brak permisji!");
    }
  }

  if (command?.allowedPerms) {
    if (!member?.permissions.has(command?.allowedPerms, true)) {
      return message.reply("Brak permisji!");
    }
  }

  try {
    await command?.execute(message, ...args);
  } catch (err) {
    console.error(err);
    await message.reply("Wystąpił błąd podczas wykonywania tej komendy");
  }
}
