import { EmbedBuilder, Message } from "discord.js";
import Command from "../../../core/types/Command.ts";
import { AddMoney2Wallet } from "../../services/DB.ts";
import config from "../../../config/bot.ts";

const randomText = (items: string[]) =>
  items[Math.floor(Math.random() * items.length)];

const gambleWinTexts = [
  "Szczęście sprzyja, hazardzisto! Wygrałeś {amount} <:tux:1497243532942114977>!",
  "Kości poszły po twojej myśli. Masz {amount} <:tux:1497243532942114977> więcej!",
  "Czy ten bokser ma szczęście? Masz {amount} <:tux:1497243532942114977> bonusu.",
  "Ostry strzał! Wpadło {amount} <:tux:1497243532942114977> do kieszeni.",
  "Twoja intuicja była dziś niezawodna. Zyskałeś {amount} <:tux:1497243532942114977>!",
];

const gambleLoseTexts = [
  "No cóż... Hazard jest zły. PRZEGRAŁEŚ i tracisz {amount} <:tux:1497243532942114977>.",
  "Karty nie były po twojej stronie. Straciłeś {amount} <:tux:1497243532942114977>.",
  "Miotałeś jak tornado i przepadło {amount} <:tux:1497243532942114977>.",
  "Hazard dziś cię pokonał. Wypadło {amount} <:tux:1497243532942114977> w plecy.",
  "Nie tym razem, hazardzisto. Straciłeś {amount} <:tux:1497243532942114977>.",
];

const gambleCooldownTexts = [
  "Jeszcze nie czas na kolejny zakład. Spróbuj <t:{time}:R>.",
  "Kasyno musi odetchnąć. Wróć <t:{time}:R>.",
  "Zanim znowu zaryzykujesz, poczekaj <t:{time}:R>.",
  "Twoje szczęście się ładuje. Będziesz gotów <t:{time}:R>.",
];

export default <Command> {
  name: "gamble",
  aliases: ["hazard", "gambling", "hazardzik", "hazarduj"],
  description: "Zarabianie poprzez hazard (ryzyko straty = 55%)",
  execute: function (message: Message, ...args: string[]) {
    const embed = new EmbedBuilder().setTitle("Hazard").setColor("Green");

    const income = Math.round(
      Math.random() *
          (config.economy.gambleIncome.max -
            config.economy.gambleIncome.min +
            1) +
        config.economy.gambleIncome.min,
    );

    if (Math.random() * 100 <= config.economy.gambleChance) {
      const res = AddMoney2Wallet(message.author.id, income, "gamble");

      if (res === 0) {
        embed.setDescription(
          randomText(gambleWinTexts).replace("{amount}", String(income)),
        );
      } else if (res === -1) {
        return message.reply("Wystąpił błąd! Proszę spróbować później!");
      } else {
        embed
          .setColor("Red")
          .setDescription(
            randomText(gambleCooldownTexts).replace("{time}", String(res)),
          );
      }
    } else {
      const res = AddMoney2Wallet(message.author.id, -income, "gamble");

      if (res === 0) {
        embed
          .setColor("Red")
          .setDescription(
            randomText(gambleLoseTexts).replace("{amount}", String(-income)),
          );
      } else if (res === -1) {
        return message.reply("Wystąpił błąd! Proszę spróbować później!");
      } else {
        embed
          .setColor("Red")
          .setDescription(
            randomText(gambleCooldownTexts).replace("{time}", String(res)),
          );
      }
    }

    message.reply({ embeds: [embed] });
  },
};
