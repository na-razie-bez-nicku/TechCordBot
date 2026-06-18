import * as fs from "node:fs";

import { Client } from "discord.js";
import Event from "../types/Event.ts";

import eventsRegistry from "../registry/events.ts";

export default function LoadEvents(client: Client) {
  const path = import.meta.dirname + "/../../modules/events";

  const events = fs.readdirSync(path).filter((file) => file.endsWith(".ts"));

  events.forEach(async (event) => {
    console.log(`[EVENTS] Found "${event}" file!`);
    const Event = (await import(`${path}/${event}?t=${Date.now()}`))
      .default as Event;
    console.log(`[EVENTS] Loading ${Event.eventName} event!`);

    if (Event.once) client.once(Event.eventName, Event.event);
    else client.on(Event.eventName, Event.event);

    eventsRegistry.push(Event);

    console.log(`[EVENTS] Loaded ${Event.eventName} event!`);
  });
}
