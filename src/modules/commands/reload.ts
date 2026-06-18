import { Message } from "discord.js";
import Command from "../../core/types/Command.ts";
import cmds from "../../core/registry/cmds.ts";
import LoadCommands from "../../core/loader/commands.ts";
import events from "../../core/registry/events.ts";
import LoadEvents from "../../core/loader/events.ts";
import economyItems from "../../core/registry/economyItem.ts";
import LoadEconomyItems from "../../core/loader/economyItems.ts";

export default <Command>{
  name: "reload",
  aliases: ["refresh"],
  description:
    "Przeładowuje komendy, eventy ~~oraz config~~ na gorąco (bez restartu)",
  allowedUsers: ["801718060305350696", "645231619774480385"],
  execute: async function (message: Message, ...args: string[]) {
    const msg = await message.reply("Reloading in 1 seconds...");

    await new Promise((r) => setTimeout(r, 1000));

    console.log("[INFO] Reloading config, events & commands");

    cmds.length = 0;
    LoadCommands(message.client);

    economyItems.length = 0;
    LoadEconomyItems(message.client);

    for (const ev of events) {
      message.client.off(ev.eventName, ev.event);
    }
    events.length = 0;
    LoadEvents(message.client);

    msg.edit("Reloaded!");
  },
};
