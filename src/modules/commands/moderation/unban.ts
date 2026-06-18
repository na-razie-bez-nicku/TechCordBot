import { EmbedBuilder, Message, PermissionFlagsBits } from "discord.js";
import Command from "../../../core/types/Command.ts";

export default <Command>{
  name: "unban",
  aliases: ["odbanuj", "wracaj-plz"],
  description: "Odbanowywuje użytkownika",
  allowedPerms:
    PermissionFlagsBits.BanMembers | PermissionFlagsBits.Administrator,
  execute: async function (message: Message, ...args: string[]) {
    if (args.length < 1) {
      return await message.reply("Błąd. nie podano użytkownika!");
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
      guild.bans.remove(user, reason);

      const embed = new EmbedBuilder()
        // .setAuthor({
        //   name: message.author.tag,
        //   iconURL: message.author.avatar ?? undefined,
        // })
        .setColor("Green")
        .setTitle("Unban")
        .setFields([
          { name: "Użytkownik", value: `<@${user}>`, inline: true },
          {
            name: "Moderator",
            value: `<@${message.author.id}>`,
            inline: false,
          },
          { name: "Powód", value: reason },
        ]);

      return await message.reply({ embeds: [embed] });
    }
  },
};
