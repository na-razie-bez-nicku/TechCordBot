import { EmbedBuilder, Message } from "discord.js";
import Command from "../../../core/types/Command.ts";
import { AddMoney2Wallet, GetMoney } from "../../services/DB.ts";
import config from "../../../config/bot.ts";

export default <Command>{
  name: "roulette",
  aliases: ["ruletka"],
  description:
    "Coś w stylu ruletki. stawiasz pieniądze, wybierasz kolor i grasz",
  execute: async function (message: Message, ...args: string[]) {
    const embed = new EmbedBuilder().setTitle("Ruletka");

    if (args.length < 2) {
      return message.reply(
        "Niepoprawna składnia! Poprawna składnia wygląda tak: `sudo roulette <kwota> <black/red/green>`",
      );
    }

    const money = Number(args[0]);
    if (isNaN(money)) {
      return message.reply(
        "Niepoprawna składnia! Poprawna składnia wygląda tak: `sudo roulette <kwota> <black/red/green>`",
      );
    }

    if (money < 0) return message.reply("Błąd! Proszę podać liczbę dodatnią!");

    if (GetMoney(message.author.id).wallet < money) {
      return message.reply("Nie masz tyle pieniędzy w portfelu!");
    }

    if (!(args[1] == "red" || args[1] == "black" || args[1] == "green")) {
      return message.reply(
        "Niepoprawna składnia! Poprawna składnia wygląda tak: `sudo roulette <kwota> <black/red/green>`",
      );
    }

    embed.setDescription("Krupier wprawia koło w ruch...");

    const msg = await message.reply({ embeds: [embed] });

    setTimeout(() => {
      const winningNumber = Math.floor(Math.random() * 37); // 0 do 36

      // Przypisanie koloru
      let winningColor: "red" | "black" | "green";
      if (winningNumber === 0) {
        winningColor = "green";
        embed.setColor("Green");
      } else if (winningNumber % 2 === 0) {
        winningColor = "black";
        embed.setColor("Default");
      } else {
        winningColor = "red";
        embed.setColor("Red");
      }

      if (args[1] == winningColor) {
        embed
          .setTitle("WYGRANA!")
          .setDescription(
            "Gratulacje! wygrałeś właśnie " +
              (winningColor == "green" ? money * 35 : money * 2).toString() +
              " <:tux:1497243532942114977>!",
          );

        AddMoney2Wallet(
          message.author.id,
          winningColor == "green" ? money * 34 : money,
          "other",
        );
      } else {
        embed
          .setTitle("Przegrana")
          .setDescription(
            "Przykro nam, ale właśnie przegrałeś Wypadło " +
              winningNumber +
              " (`" +
              winningColor +
              "`). tracisz " +
              money +
              " <:tux:1497243532942114977>",
          );

        AddMoney2Wallet(message.author.id, -money, "other");
      }
      msg.edit({ embeds: [embed] });
    }, 5000);
  },
};
