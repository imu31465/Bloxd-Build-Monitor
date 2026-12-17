export const id = 90;
export const ids = [90];
export const modules = {
  41834: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      evaluateInGameUi: () => SO
    });
    const TO = [() => MO(41836)];
    async function SO(OO) {
      for (const MO of TO) await OO(), MO();
      await OO();
      const DO = MO(41842).b;
      return await OO(), {
        InGameUi: DO,
        LobbyLeaderboard: MO(42416).d,
        JoinWaitPrewarm: MO(42427).e
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);