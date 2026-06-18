import Config from "../core/types/cfg/Config.ts";

let config: Config = {
  commandsPerHelpPage: 8,
  channels: {
    lobbyChannel: "1497235737710432428",
    banCounter: "1504545499989020782",
    memberCounter: "1504539393673924638",
    verifyChannel: "1497235651202912276",
    levelupChannel: "1497242085710102578",
  },
  roles: {
    user: "1497235471414067240",
    levels: new Map([
      [1, "1497236728929452052"],
      [5, "1497236796126531614"],
      [10, "1497236728929452052"],
      [15, "1497236728929452052"],
      [20, "1497236728929452052"],
      [25, "1497236728929452052"],
      [30, "1497236728929452052"],
      [40, "1497236728929452052"],
      [50, "1497236728929452052"],
      [60, "1497236728929452052"],
      [70, "1497236728929452052"],
      [80, "1497236728929452052"],
      [90, "1497236728929452052"],
      [100, "1497236728929452052"],
      [125, "1497236728929452052"],
    ]),
    vip: "1506646886658871338",
  },
  guild: "1497221205638381580",
  leveling: {
    baseMultiplier: 0.025,
    rolesMultiplier: new Map([
      ...Object.entries({
        "1497225447442743326": 1.5,
        "1497235453466906775": 1.25,
        "1497235469925089440": 1.15,
        "1497235468985565265": 1.15,
        "1497235470629863545": 1.05,
        "1497235139892351046": 1.25,
      }),
    ]),
    levelMultiplier: 15,
    cooldown: 5,
    maxXPPerMsg: 100,
  },
  economy: {
    workCooldown: 30,
    workIncome: {
      min: 200,
      max: 600,
    },
    crimeCooldown: 900,
    crimeChance: 70,
    crimeIncome: {
      min: 500,
      max: 1500,
    },
    gambleCooldown: 450,
    gambleChance: 55,
    gambleIncome: {
      min: 600,
      max: 2500,
    },
  },
  warnPenalties: new Map([
    [2, { action: "mute", duration: 300 }],
    [4, { action: "mute", duration: 600 }],
    [5, { action: "mute", duration: 1200 }],
    [6, { action: "mute", duration: 3600 }],
    [8, { action: "mute", duration: 43200 }],
    [10, { action: "mute", duration: 86400 }],
    [11, { action: "kick" }],
    [12, { action: "kick" }],
    [13, { action: "kick" }],
    [14, { action: "ban" }],
  ]),
};

export default config;
