import Penalty from "../Penalty.ts";
import ChannelsCfg from "./Channels.ts";
import EconomyCfg from "./Economy.ts";
import LevelingCfg from "./Leveling.ts";
import RolesCfg from "./Roles.ts";

type Config = {
  economy: EconomyCfg;
  channels: ChannelsCfg;
  roles: RolesCfg;
  guild: string;
  leveling: LevelingCfg;
  commandsPerHelpPage: number;
  warnPenalties: Map<number, Penalty>
};

export default Config;
