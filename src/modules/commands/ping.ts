import { Message } from "discord.js";
import Command from "../../core/types/Command.ts";

export default <Command>{
  name: "ping",
  aliases: [],
  description: "Useless komenda która odpowiada `Pong!`",
  execute: function (message: Message, ...args: string[]) {
    message.reply("Pong!");
  },
};
