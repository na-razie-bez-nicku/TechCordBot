import {
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  ComponentType,
  EmbedBuilder,
  Message,
  PermissionsBitField,
} from "discord.js";
import Command from "../../core/types/Command.ts";
import cmds from "../../core/registry/cmds.ts";
import config from "../../config/bot.ts";

const blacklist: string[] = [
  "nuke",
  "verify",
];

export function commandsToEmbed(
  commands: Command[],
  page: number = 0,
): EmbedBuilder {
  const filtered = commands.filter(
    (cmd) => !blacklist.includes(cmd.name),
  );

  const totalPages = Math.max(
    1,
    Math.ceil(filtered.length / config.commandsPerHelpPage),
  );

  // zabezpieczenie przed złym numerem strony
  const safePage = Math.min(
    Math.max(page, 0),
    totalPages - 1,
  );

  const start = safePage * config.commandsPerHelpPage;
  const end = start + config.commandsPerHelpPage;

  const pageCommands = filtered.slice(start, end);

  const embed = new EmbedBuilder()
    .setTitle("📜 Lista komend")
    .setDescription("Dostępne komendy bota")
    .setFooter({
      text: `Strona ${safePage + 1}/${totalPages}`,
    })
    .setTimestamp();

  for (const cmd of pageCommands) {
    const aliases = cmd.aliases.length > 0
      ? cmd.aliases.map((a) => `\`${a}\``).join(", ")
      : "Brak";

    let perms = "Brak";

    if (cmd.allowedPerms) {
      perms = new PermissionsBitField(cmd.allowedPerms)
        .toArray()
        .map((p) => `\`${p}\``)
        .join(", ");
    }

    embed.addFields({
      name: `sudo ${cmd.name}`,
      value: `**Opis:** ${cmd.description}\n` +
        `**Aliasy:** ${aliases}\n` +
        `**Permisje:** ${perms}`,
      inline: false,
    });
  }

  return embed;
}

export default <Command> {
  name: "help",
  aliases: ["h", "?"],
  description: "Wyświetla wszystkie dostępne komendy",
  execute: async function (message: Message, ...args: string[]) {
    // const embed = new EmbedBuilder()
    //   .setColor("Red")
    //   .setDescription("O to moje komendy")
    //   .setFields(
    //     {
    //       name: "`help` (alias `h`, `?`)",
    //       value: "To co teraz widzisz",
    //       inline: false,
    //     },
    //     { name: "`ping`", value: "Odpowiada `Pong!`", inline: false },
    //     {
    //       name: "`restart` (alias `reboot`)",
    //       value: "Restartuje bota",
    //       inline: false,
    //     },
    //     {
    //       name: "`mute` (alias `zamknij-sie`, `zamilcz`, `niepierdol`, `timeout`)",
    //       value:
    //         "Mutuje (czy tam timeoutuje, jak zwał tak zwał) członka na określony czas",
    //       inline: false,
    //     },
    //     {
    //       name: "`kick` (alias `wypierdalaj`)",
    //       value: "Wyrzuca członka",
    //       inline: false,
    //     },
    //     {
    //       name: "`ban` (alias `nie-wracaj`)",
    //       value: "Banuje członka PERMAMENTNIE",
    //       inline: false,
    //     },
    //     {
    //       name: "`unmute` (alias `untimeout`)",
    //       value: "Odcisza członka",
    //       inline: false,
    //     },
    //     {
    //       name: "`unban` (alias `wracaj-plz`)",
    //       value: "Odbanowywuje członka",
    //       inline: false,
    //     },
    //     {
    //       name: "`clear`",
    //       value: "Usuwa do 32 wiadomości na kanale",
    //       inline: false,
    //     },
    //     {
    //       name: "`reload`",
    //       value:
    //         "Przeładowywuje komendy, configi oraz eventy na gorąco (hot reload)",
    //       inline: false,
    //     },
    //   )
    //   .setTitle("Pomoc");

    const prevBtn = new ButtonBuilder().setCustomId("prev").setLabel("⬅️")
      .setStyle(ButtonStyle.Secondary);
    const nextBtn = new ButtonBuilder().setCustomId("next").setLabel("➡️")
      .setStyle(ButtonStyle.Secondary);

    const row = new ActionRowBuilder().addComponents(prevBtn, nextBtn);

    const msg = await message.reply({
      embeds: [commandsToEmbed(cmds)],
      components: [row],
    });

    let page = 0;

    const collector = msg.createMessageComponentCollector({
      componentType: ComponentType.Button,
      time: 30_000,
    });

    collector.on("collect", async (interaction) => {
      // opcjonalnie blokada tylko dla autora komendy
      if (interaction.user.id !== message.author.id) {
        await interaction.reply({
          content: "To nie jest twój przycisk.",
          ephemeral: true,
        });

        return;
      }

      if (interaction.customId === "prev") {
        if (page > 0) {
          page--;
        }
      }

      if (interaction.customId === "next") {
        if (page <= cmds.length / Math.floor(config.commandsPerHelpPage)) {
          page++;
        }
      }

      await interaction.update({
        embeds: [commandsToEmbed(cmds, page)],
        components: [row],
      });
    });

    collector.on("end", async () => {
      prevBtn.setDisabled(true);
      nextBtn.setDisabled(true);

      const disabledRow = new ActionRowBuilder<ButtonBuilder>().addComponents(
        prevBtn,
        nextBtn,
      );

      await msg.edit({
        components: [disabledRow],
      });
    });
  },
};
