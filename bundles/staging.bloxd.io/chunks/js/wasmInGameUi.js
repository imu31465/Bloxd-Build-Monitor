export const id = 90;
export const ids = [90];
export const modules = {
  42230: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      evaluateInGameUi: () => FU
    });
    const nU = [() => eU(42236)];
    async function FU(UU) {
      for (const eU of nU) await UU(), eU();
      await UU();
      const jU = eU(42245).c;
      return await UU(), {
        InGameUi: jU,
        LobbyLeaderboard: eU(42775).c,
        JoinWaitPrewarm: eU(42783).d
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);