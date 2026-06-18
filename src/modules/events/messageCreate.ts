import { Events, Message } from "discord.js";
import Event from "../../core/types/Event.ts";
import handleCommand from "../../core/handler/commands.ts";
import { captchaStore } from "../commands/verify.ts";
import config from "../../config/bot.ts";
import { isGibberish } from "../services/GibberishDetector.ts";
import { AddXP, GetXP } from "../services/DB.ts";
import calculateXP, { xpToLevel } from "../../core/utils/calcLevel.ts";

function getRole(map: Map<number, string>, level: number): string | undefined {
  let result: string | undefined;

  for (const [required, role] of map) {
    if (required > level) {
      break;
    }

    result = role;
  }

  return result;
}

export default <Event>{
  eventName: Events.MessageCreate,
  once: false,
  event: async function (message: Message) {
    if (message.author.bot) return;

    if (
      message.content.toLowerCase().startsWith("sudo ") ||
      message.content.startsWith(",")
    ) {
      await handleCommand(message);
    } else {
      if (!isGibberish(message.content).gibberish) {
        const oldLevel = xpToLevel(
          Number(GetXP(message.author.id)),
          config.leveling.levelMultiplier,
        );
        AddXP(message.author.id, calculateXP(message));
        const newLevel = xpToLevel(
          Number(GetXP(message.author.id)),
          config.leveling.levelMultiplier,
        );
        if (newLevel > oldLevel) {
          const channel = message.client.channels.cache.get(
            config.channels.levelupChannel,
          );
          if (channel)
            await channel.send({
              content: `<@${message.author.id}> zdobył nowy poziom! Teraz ma poziom ${newLevel}. Gratulacje!`,
              allowedMentions: { parse: [] },
            });

          const roleId = getRole(config.roles.levels, newLevel);
          if (roleId) {
            await message.member?.roles.add(roleId);
          }
        }
      }
    }
    if (message.channelId == config.channels.verifyChannel)
      await message.delete();
  },
};
