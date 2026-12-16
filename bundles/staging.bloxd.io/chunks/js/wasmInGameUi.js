export const id = 90;
export const ids = [90];
export const modules = {
  42229: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      evaluateInGameUi: () => rI
    });
    const pI = [() => iI(42238)];
    async function rI(II) {
      for (const iI of pI) await II(), iI();
      await II();
      const JI = iI(42245).b;
      return await II(), {
        InGameUi: JI,
        LobbyLeaderboard: iI(42790).e,
        JoinWaitPrewarm: iI(42799).c
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);