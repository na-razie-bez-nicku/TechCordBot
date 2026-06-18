console.log("Salve, Mundus!");

import { Client } from "discord.js";
import LoadEvents from "./core/loader/events.ts";
import LoadCommands from "./core/loader/commands.ts";
import "dotenv/config";
import LoadEconomyItems from "./core/loader/economyItems.ts";

const client = new Client({
  intents: [
    "GuildBans",
    "GuildEmojisAndStickers",
    "GuildMembers",
    "GuildMessagePolls",
    "GuildMessageTyping",
    "GuildModeration",
    "GuildPresences",
    "Guilds",
    "MessageContent",
    "GuildMessages",
  ],
});

LoadEvents(client);
LoadCommands(client);
LoadEconomyItems(client);

client.login(process.env.TOKEN);
