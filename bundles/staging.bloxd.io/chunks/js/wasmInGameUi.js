export const id = 90;
export const ids = [90];
export const modules = {
  41786: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      evaluateInGameUi: () => qe
    });
    const Me = [() => Ne(41793)];
    async function qe(ee) {
      for (const Ne of Me) await ee(), Ne();
      await ee();
      const Pe = Ne(41802).d;
      return await ee(), {
        InGameUi: Pe,
        LobbyLeaderboard: Ne(42354).d,
        JoinWaitPrewarm: Ne(42368).c
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);