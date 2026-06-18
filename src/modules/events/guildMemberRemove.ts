import { Client, Events, GuildMember, PartialGuildMember } from "discord.js";
import Event from "../../core/types/Event.ts";
import config from "../../config/bot.ts";

export default <Event>{
  eventName: Events.GuildMemberRemove,
  once: false,
  event: async function (member: GuildMember | PartialGuildMember) {
    const channel = await member.guild.channels.fetch(
      config.channels.lobbyChannel,
    );

    if (channel) channel.send(`Żegnaj <@${member.id}>... Będziemy tęsknić!`);
  },
};
