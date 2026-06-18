import { Message, PermissionFlagsBits } from "discord.js";
import Command from "../../../core/types/Command.ts";

export default <Command>{
  name: "clear",
  aliases: [],
  description: "Usuwa do 32 wiadomości na obecnym kanale",
  allowedPerms:
    PermissionFlagsBits.BanMembers | PermissionFlagsBits.Administrator,
  execute: async function (message: Message, ...args: string[]) {
    if (args.length < 1) {
      return await message.reply(
        "Błąd. Nie podano ilości wiadomości do usunięcia!",
      );
    }

    const count = Number(args[0]);
    if (isNaN(count))
      return await message.reply("Błąd. Ilość nie jest liczbą!");

    if (count < 1 || count > 32)
      return await message.reply("Błąd. Ilość musi być w zakresie 1-32!");

    const msgs = await message.channel.messages.fetch({ limit: count });

    for (let m = 0; m < msgs.size; m++) {
      const msg = msgs.at(m);

      await msg?.delete();
    }
  },
};
