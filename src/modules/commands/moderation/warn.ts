import { EmbedBuilder, Message, PermissionFlagsBits } from "discord.js";
import Command from "../../../core/types/Command.ts";
import canManage from "../../../core/utils/canManage.ts";
import { WarnList, WarnUser } from "../../services/DB.ts";
import Penalty from "../../../core/types/Penalty.ts";
import config from "../../../config/bot.ts";

function getPenalty(
  map: Map<number, Penalty>,
  warnCounts: number,
): Penalty | undefined {
  let result: Penalty | undefined;

  for (const [count, penalty] of map) {
    if (count > warnCounts) {
      break;
    }

    result = penalty;
  }

  return result;
}

export default <Command> {
  name: "warn",
  aliases: [],
  description: "Ostrzega użytkownika",
  allowedPerms: PermissionFlagsBits.ModerateMembers |
    PermissionFlagsBits.Administrator,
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
      const member = await guild.members.fetch(user);

      if (canManage(message.member!, member)) {
        const embed = new EmbedBuilder()
          // .setAuthor({
          //   name: message.author.tag,
          //   iconURL: message.author.avatar ?? undefined,
          // })
          .setColor("Red")
          .setTitle("Ktoś cię ostrzegł!")
          .setFields([
            {
              name: "Moderator",
              value: `<@${message.author.id}>`,
              inline: false,
            },
            { name: "Powód", value: reason },
          ]);

        await (await member.createDM())?.send({ embeds: [embed] });

        WarnUser(user, reason);
      } else {
        return await message.reply("Brak permisji!");
      }

      const embed = new EmbedBuilder()
        // .setAuthor({
        //   name: message.author.tag,
        //   iconURL: message.author.avatar ?? undefined,
        // })
        .setColor("Red")
        .setTitle("Warn")
        .setFields([
          { name: "Użytkownik", value: `<@${user}>`, inline: true },
          {
            name: "Moderator",
            value: `<@${message.author.id}>`,
            inline: false,
          },
          { name: "Powód", value: reason },
        ]);

      // const penalty = getPenalty(
      //   config.warnPenalties,
      //   WarnList(message.author.id).length,
      // );

      const penalty = config.warnPenalties.get(
        WarnList(user).length,
      );

      console.log(penalty);
      console.log(WarnList(user).length);

      if (penalty) {
        switch (penalty.action) {
          case "mute":
            await member.timeout(
              penalty.duration! * 1000,
              "AutoMod: Próg ostrzeżeń osiągnięty",
            );
            break;
          case "kick":
            await member.kick(
              "AutoMod: Próg ostrzeżeń osiągnięty",
            );
            break;
          case "ban":
            await member.ban({ reason: "AutoMod: Próg ostrzeżeń osiągnięty" });
            break;
        }
      }

      return await message.reply({ embeds: [embed] });
    }
  },
};
