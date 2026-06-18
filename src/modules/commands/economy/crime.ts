import { EmbedBuilder, Message } from "discord.js";
import Command from "../../../core/types/Command.ts";
import { AddMoney2Wallet } from "../../services/DB.ts";
import config from "../../../config/bot.ts";

const randomText = (items: string[]) =>
  items[Math.floor(Math.random() * items.length)];

const crimeSuccessTexts = [
  "Masz szczęście, że policja cię nie złapała. Zdobyłeś {amount} <:tux:1497243532942114977>!",
  "Udało się! Gangstrowałeś jak profesjonalista i zarobiłeś {amount} <:tux:1497243532942114977>.",
  "Przestępcza fortuna dziś na twojej stronie. Bonus: {amount} <:tux:1497243532942114977>.",
  "To była szybka akcja! Zgarniasz {amount} <:tux:1497243532942114977> i umykasz niezauważony.",
  "Ukradłeś babci kapcie i sprzedałeś je na Vinted. Zarobiłeś {amount} <:tux:1497243532942114977>!",
  "Odkryłeś exploit w systemie bankowym i wykorzystałeś go, zdobywając {amount} <:tux:1497243532942114977>!",
];

const crimeFailTexts = [
  "No cóż... doigrałeś się. Policja cię ZŁAPAŁA i tracisz {amount} <:tux:1497243532942114977>.",
  "Przestępcza kariera kończy się dziś źle. Tracisz {amount} <:tux:1497243532942114977>.",
  "Chyba za dużo mówiłeś o swoim skoku. Straciłeś {amount} <:tux:1497243532942114977>.",
  "Kradzież _prawie_ się udała, ale w końcu przegrałeś {amount} <:tux:1497243532942114977>.",
  "Zostałeś złapany na gorącym uczynku i straciłeś {amount} <:tux:1497243532942114977>.",
  "Twoja przestępcza działalność została udaremniona, a ty tracisz {amount} <:tux:1497243532942114977>.",
];

const cooldownTexts = [
  "Spokojnie, złodzieju, jeszcze za wcześnie. Spróbuj ponownie <t:{time}:R>.",
  "Twoje przestępcze zakusy muszą poczekać. Wróć <t:{time}:R>.",
  "Nie ryzykuj jeszcze raz. Spróbuj <t:{time}:R>.",
  "Policja ma dziś przerwę; ty nie. Spróbuj ponownie <t:{time}:R>.",
];

export default <Command> {
  name: "crime",
  aliases: [],
  description: "Zarabianie poprzez przestępstwo (ryzyko straty = 70%)",
  execute: function (message: Message, ...args: string[]) {
    const embed = new EmbedBuilder().setTitle("Przestępstwo").setColor("Green");

    const income = Math.round(
      Math.random() *
          (config.economy.crimeIncome.max - config.economy.crimeIncome.min +
            1) +
        config.economy.crimeIncome.min,
    );

    if (Math.random() * 100 <= config.economy.crimeChance) {
      const res = AddMoney2Wallet(message.author.id, income, "crime");

      if (res === 0) {
        embed.setDescription(
          randomText(crimeSuccessTexts).replace("{amount}", String(income)),
        );
      } else if (res === -1) {
        return message.reply("Wystąpił błąd! Proszę spróbować później!");
      } else {
        embed
          .setColor("Red")
          .setDescription(
            randomText(cooldownTexts).replace("{time}", String(res)),
          );
      }
    } else {
      const res = AddMoney2Wallet(message.author.id, -income, "crime");

      if (res === 0) {
        embed
          .setColor("Red")
          .setDescription(
            randomText(crimeFailTexts).replace("{amount}", String(-income)),
          );
      } else if (res === -1) {
        return message.reply("Wystąpił błąd! Proszę spróbować później!");
      } else {
        embed
          .setColor("Red")
          .setDescription(
            randomText(cooldownTexts).replace("{time}", String(res)),
          );
      }
    }

    message.reply({ embeds: [embed] });
  },
};
