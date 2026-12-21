export const id = 90;
export const ids = [90];
export const modules = {
  42011: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      evaluateInGameUi: () => Yk
    });
    const rk = [() => jk(42018)];
    async function Yk(kk) {
      for (const jk of rk) await kk(), jk();
      await kk();
      const Rk = jk(42024).d;
      return await kk(), {
        InGameUi: Rk,
        LobbyLeaderboard: jk(42586).c,
        JoinWaitPrewarm: jk(42590).b
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);