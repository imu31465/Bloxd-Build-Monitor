export const id = 85;
export const ids = [85];
export const modules = {
  41270: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      evaluateInGameUi: () => Tp
    });
    const Zp = [() => gp(41279)];
    async function Tp(pp) {
      for (const gp of Zp) await pp(), gp();
      await pp();
      const op = gp(41281).d;
      return await pp(), {
        InGameUi: op,
        LobbyLeaderboard: gp(41776).b,
        JoinWaitPrewarm: gp(41789).d
      }
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);