import { EmbedBuilder, Message, PermissionFlagsBits } from "discord.js";
import Command from "../../../core/types/Command.ts";
import canManage from "../../../core/utils/canManage.ts";
import { formatTime, parseTime } from "../../../core/utils/parseTime.ts";

export default <Command>{
  name: "mute",
  aliases: ["zamknij-sie", "zamilcz", "niepierdol", "timeout"],
  description: "Wysyła użytkownika na przerwę",
  allowedPerms:
    PermissionFlagsBits.MuteMembers | PermissionFlagsBits.Administrator,
  execute: async function (message: Message, ...args: string[]) {
    if (args.length < 1) {
      return await message.reply("Błąd. Nie podano użytkownika!");
    }

    if (args.length < 2) {
      return await message.reply("Błąd. Nie podano czasu!");
    }

    let user = args[0];

    const time = parseTime(args[1]);

    if (time > 2419200)
      return await message.reply("Błąd. Maksymalny czas to 1 tydzień!");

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
        const embed = new EmbedBuilder()
          // .setAuthor({
          //   name: message.author.tag,
          //   iconURL: message.author.avatar ?? undefined,
          // })
          .setColor("Red")
          .setTitle("Ktoś ci dał kłótkę na usta!")
          .setFields([
            {
              name: "Moderator",
              value: `<@${message.author.id}>`,
              inline: false,
            },
            { name: "Powód", value: reason, inline: true },
            { name: "Czas trwania", value: formatTime(time) },
          ]);

        await (await member.createDM())?.send({ embeds: [embed] });

        await member.timeout(time * 1000, reason);
      } else {
        return await message.reply("Brak permisji!");
      }

      const embed = new EmbedBuilder()
        // .setAuthor({
        //   name: message.author.tag,
        //   iconURL: message.author.avatar ?? undefined,
        // })
        .setColor("Red")
        .setTitle("Mute")
        .setFields([
          { name: "Użytkownik", value: `<@${user}>`, inline: true },
          {
            name: "Moderator",
            value: `<@${message.author.id}>`,
            inline: false,
          },
          { name: "Powód", value: reason, inline: true },
          { name: "Czas trwania", value: formatTime(time) },
        ]);

      return await message.reply({ embeds: [embed] });
    }
  },
};
