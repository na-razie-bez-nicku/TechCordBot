import { EmbedBuilder, Message } from "discord.js";
import Command from "../../../core/types/Command.ts";
import { AddMoney2Wallet } from "../../services/DB.ts";
import config from "../../../config/bot.ts";

const randomText = (items: string[]) =>
  items[Math.floor(Math.random() * items.length)];

const workSuccessTexts = [
  "Zarobiłeś {amount} <:tux:1497243532942114977>! Świat się kręci dalej.",
  "Kasa wpadła! Dostałeś {amount} <:tux:1497243532942114977> za ciężką pracę.",
  "Twoja praca opłaciła się dziś bardziej, niż oczekiwałeś: {amount} <:tux:1497243532942114977>.",
  "Dobrze Ci idzie! Wynagrodzenie: {amount} <:tux:1497243532942114977>.",
  "Twoja kariera nabiera tempa! Zarobiłeś {amount} <:tux:1497243532942114977>.",
  "Ciężka praca się opłaca! Otrzymałeś {amount} <:tux:1497243532942114977> za dzisiejszy wysiłek.",
];

const workCooldownTexts = [
  "Jesteś jeszcze na przerwie. Spróbuj ponownie <t:{time}:R>.",
  "Kolejna zmiana będzie <t:{time}:R>. Odpocznij chwilę.",
  "Żeby zarobić więcej, poczekaj jeszcze <t:{time}:R>.",
  "Nie jesteś jeszcze gotowy na kolejną pensję. Spróbuj ponownie <t:{time}:R>.",
];

export default <Command>{
  name: "work",
  aliases: ["praca", "pracuj"],
  description: "Zarabianie poprzez pracę (zero ryzyka straty)",
  execute: function (message: Message, ...args: string[]) {
    const embed = new EmbedBuilder().setTitle("Praca").setColor("Green");

    const income = Math.round(
      Math.random() *
        (config.economy.workIncome.max - config.economy.workIncome.min + 1) +
        config.economy.workIncome.min,
    );

    const res = AddMoney2Wallet(message.author.id, income, "work");

    if (res === 0) {
      embed.setDescription(
        randomText(workSuccessTexts).replace("{amount}", String(income)),
      );
    } else if (res === -1) {
      return message.reply("Wystąpił błąd! Proszę spróbować później!");
    } else {
      embed
        .setColor("Red")
        .setDescription(
          randomText(workCooldownTexts).replace("{time}", String(res)),
        );
    }

    message.reply({ embeds: [embed] });
  },
};
