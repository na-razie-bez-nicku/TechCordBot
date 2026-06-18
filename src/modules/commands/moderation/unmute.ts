import { EmbedBuilder, Message, PermissionFlagsBits } from "discord.js";
import Command from "../../../core/types/Command.ts";
import canManage from "../../../core/utils/canManage.ts";

export default <Command> {
  name: "unmute",
  aliases: ["untimeout"],
  description: "Usuwa przerwę z użytkownika",
  allowedPerms: PermissionFlagsBits.MuteMembers |
    PermissionFlagsBits.Administrator,
  execute: async function (message: Message, ...args: string[]) {
    if (args.length < 1) {
      return await message.reply("Błąd. Nie podano użytkownika!");
    }

    let user = args[0];

    const match = user.match(/^<@!?(\d+)>$/);

    if (match) {
      user = match[1];
    }

    const guild = message.guild;
    if (guild) {
      let reason = args.splice(1).join(" ");
      if (reason == "") reason = "Brak";
      const member = await guild.members.fetch(user);

      if (!member) {
        return await message.reply("Błąd. Użytkownika nie ma na serwerze!");
      } else if (canManage(message.member!, member)) {
        await member.timeout(null, reason);
      } else {
        return await message.reply("Brak permisji!");
      }

      const embed = new EmbedBuilder()
        .setColor("Green")
        .setTitle("Unmute")
        .setFields([
          { name: "Użytkownik", value: `<@${user}>`, inline: true },
          {
            name: "Moderator",
            value: `<@${message.author.id}>`,
            inline: false,
          },
          { name: "Powód", value: reason, inline: true },
        ]);

      return await message.reply({ embeds: [embed] });
    }
  },
};
