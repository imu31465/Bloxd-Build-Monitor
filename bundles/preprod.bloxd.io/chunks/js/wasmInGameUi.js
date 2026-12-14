export const id = 85;
export const ids = [85];
export const modules = {
  40247: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      evaluateInGameUi: () => yT
    });
    const dT = [() => NT(40252)];
    async function yT(TT) {
      for (const NT of dT) await TT(), NT();
      await TT();
      const wT = NT(40255).d;
      return await TT(), {
        InGameUi: wT,
        LobbyLeaderboard: NT(40760).b,
        JoinWaitPrewarm: NT(40765).d
      }
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);