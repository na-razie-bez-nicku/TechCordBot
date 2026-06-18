import { Message } from "discord.js";
import Command from "../../../core/types/Command.ts";
import { resetTable } from "../../services/DB.ts";

export default <Command>{
  name: "ecoreset",
  aliases: ["reseteco"],
  description:
    "Resetuje CAŁĄ ekonomię",
  allowedPerms: ["ModerateMembers", "Administrator"],
  execute: async function (message: Message, ...args: string[]) {
    resetTable("economy")

    message.reply("Ekonomia została zresetowana!");
  },
};
