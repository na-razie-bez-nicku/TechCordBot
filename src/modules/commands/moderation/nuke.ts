import { Message, TextChannel } from "discord.js";
import Command from "../../../core/types/Command.ts";

export default <Command>{
  name: "nuke",
  aliases: [],
  description: "Tajne...",
  allowedPerms: "ManageChannels",
  execute: async function (message: Message, ...args: string[]) {
    try {
      if(args.join(" ") != "Tak, wiem że to jest w hooj niebezpieczne, zdaję sobie z tego sprawę...")
        return await message.reply("Brak permisji! (musisz wpisać odpowiedni ciąg znaków, ale nie powiem jaki)")
      const channel = message.channel as TextChannel;

      await channel.clone();

      await message.channel.delete();
    } catch (err) {
      await message.reply(
        "Wystąpił błąd podczas wykonywania czynności. Proszę sprawdzić konsolę",
      );
    }
  },
};
