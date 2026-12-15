export const id = 85;
export const ids = [85];
export const modules = {
  41151: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      evaluateInGameUi: () => LO
    });
    const kO = [() => EO(41158)];
    async function LO(OO) {
      for (const EO of kO) await OO(), EO();
      await OO();
      const yO = EO(41160).c;
      return await OO(), {
        InGameUi: yO,
        LobbyLeaderboard: EO(41682).e,
        JoinWaitPrewarm: EO(41695).b
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);