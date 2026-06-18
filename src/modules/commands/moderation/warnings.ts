import { EmbedBuilder, Message, PermissionFlagsBits } from "discord.js";
import Command from "../../../core/types/Command.ts";
import { WarnList } from "../../services/DB.ts";

export default <Command> {
  name: "warnings",
  aliases: ["warns", "warnlist"],
  description: "Wyświetla listę warnów podanego użytkownika",
  allowedPerms: PermissionFlagsBits.ModerateMembers |
    PermissionFlagsBits.Administrator,
  execute: function (message: Message, ...args: string[]) {
    let user = args[0];

    const match = user.match(/^<@!?(\d+)>$/);

    if (match) {
      user = match[1];
    }

    const warns = WarnList(user);

    const embed = new EmbedBuilder()
      .setTimestamp()
      .setTitle(
        "Ostrzeżenia użytkownika",
      ).setDescription("Oto zawinienia tego użytkownika");

    for (const warn of warns) {
      embed.addFields({
        name: `#${warn.id} - ${warn.reason}`,
        value: `Kiedy: <t:${warn.warned_at}>`,
      });
    }

    message.reply({ embeds: [embed] });
  },
};
