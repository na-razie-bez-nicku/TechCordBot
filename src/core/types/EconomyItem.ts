import { Message } from "discord.js";

export default interface EconomyItem {
  id: string;
  name: string;
  description: string;
  cost: number;
  saveToInventory: boolean;
  onBuy?: (message: Message) => void;
  onUse?: (message: Message) => void;
}
