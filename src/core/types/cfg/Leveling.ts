type LevelingCfg = {
  baseMultiplier: number;
  levelMultiplier: number;
  rolesMultiplier: Map<string, number>;
  cooldown: number;
  maxXPPerMsg: number;
};

export default LevelingCfg;
