import { Events } from "discord.js"

export default interface Event{
    eventName: Events,
    once: boolean,
    event: (...args: any) => any
}