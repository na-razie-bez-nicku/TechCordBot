import * as fs from "node:fs";

import { Client } from "discord.js";
import Command from "../types/Command.ts";
import commands from "../registry/cmds.ts";

export default function LoadCommands(client: Client) {
  const path = import.meta.dirname + "/../../modules/commands";

  const categories = fs
    .readdirSync(path)
    .filter((file) => fs.lstatSync(path + "/" + file).isDirectory());

  categories.forEach(async (category) => {
    const cmds = fs
      .readdirSync(path + "/" + category)
      .filter((file) => file.endsWith(".ts"));

    cmds.forEach(async (command) => {
      console.log(`[CMDS] Found "${category}/${command}" file!`);
      const cmd = (
        await import(`${path}/${category}/${command}?t=${Date.now()}`)
      ).default as Command;
      console.log(`[CMDS] Loading ${category}@${cmd.name} command!`);

      commands.push(cmd);

      console.log(`[CMDS] Loaded ${category}@${cmd.name} command!`);
    });
  });

  const cmds = fs.readdirSync(path).filter((file) => file.endsWith(".ts"));

  cmds.forEach(async (command) => {
    console.log(`[CMDS] Found "${command}" file!`);
    const cmd = (await import(`${path}/${command}?t=${Date.now()}`))
      .default as Command;
    console.log(`[CMDS] Loading ${cmd.name} command!`);

    commands.push(cmd);

    console.log(`[CMDS] Loaded ${cmd.name} command!`);
  });
}
