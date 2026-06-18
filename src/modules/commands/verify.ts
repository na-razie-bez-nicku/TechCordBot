import { Message } from "discord.js";
import Command from "../../core/types/Command.ts";
import config from "../../config/bot.ts";

export const captchaStore = new Map<string, string>();

export default <Command> {
  name: "verify",
  aliases: [],
  description: "Weryfikuje użytkownika",
  execute: async function (message: Message, ...args: string[]) {
    if (message.channelId != config.channels.verifyChannel) {
      return await message.react("❌");
    }

    // const code = randomCaptcha();
    // const image = generateCaptcha(code);

    // await message.channel.send({
    //   content: "Przepisz tekst z obrazka (masz 2 minuty):",
    //   files: [{ attachment: image, name: "captcha.png" }],
    // });

    // // zapis do mapy (prosto w RAM)
    // captchaStore.set(message.author.id, code);

    // setTimeout(
    //   async () => {
    //     captchaStore.delete(message.author.id);
    //   },
    //   2 * 60 * 1000,
    // );

    await message.member.roles.add(config.roles.user);
  },
};
