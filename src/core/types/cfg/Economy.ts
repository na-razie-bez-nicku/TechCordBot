type EconomyCfg = {
  workCooldown: number;
  workIncome: { min: number; max: number };
  crimeCooldown: number;
  crimeChance: number;
  crimeIncome: { min: number; max: number };
  gambleCooldown: number;
  gambleChance: number;
  gambleIncome: { min: number; max: number };
};

export default EconomyCfg;
