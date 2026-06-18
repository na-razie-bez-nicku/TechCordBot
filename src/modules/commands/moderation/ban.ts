import { EmbedBuilder, Message, PermissionFlagsBits } from "discord.js";
import Command from "../../../core/types/Command.ts";
import canManage from "../../../core/utils/canManage.ts";

export default <Command>{
  name: "ban",
  aliases: ["nie-wracaj"],
  description: "Banuje użytkownika **permamentnie**",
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
      const member = await guild.members.cache.get(user);

      if (!member) {
        await guild.bans.create(user);
      } else if (canManage(message.member!, member)) {
        const embed = new EmbedBuilder()
          // .setAuthor({
          //   name: message.author.tag,
          //   iconURL: message.author.avatar ?? undefined,
          // })
          .setColor("Red")
          .setTitle("Masz BANA!")
          .setFields([
            {
              name: "Moderator",
              value: `<@${message.author.id}>`,
              inline: false,
            },
            { name: "Powód", value: reason },
          ]);

        await (await member.createDM())?.send({ embeds: [embed] });

        await member.ban({ reason });
      } else {
        return await message.reply("Brak permisji!");
      }

      const embed = new EmbedBuilder()
        // .setAuthor({
        //   name: message.author.tag,
        //   iconURL: message.author.avatar ?? undefined,
        // })
        .setColor("Red")
        .setTitle("BAN")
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
