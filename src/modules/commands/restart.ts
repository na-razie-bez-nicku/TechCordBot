import { Message } from "discord.js";
import Command from "../../core/types/Command.ts";

export default <Command> {
  name: "restart",
  aliases: ["reboot"],
  description: "Restartuj bota",
  allowedUsers: [
    "801718060305350696",
    "645231619774480385",
  ],
  execute: async function (message: Message, ...args: string[]) {
    await message.reply("już siem restartuje plis łejt łejt.");
    process.exit(0);
  },
};
