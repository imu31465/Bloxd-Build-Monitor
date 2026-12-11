export const id = 85;
export const ids = [85];
export const modules = {
  40476: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      evaluateInGameUi: () => rx
    });
    const Kx = [() => Hx(40479)];
    async function rx(xx) {
      for (const Hx of Kx) await xx(), Hx();
      await xx();
      const Ex = Hx(40488).d;
      return await xx(), {
        InGameUi: Ex,
        LobbyLeaderboard: Hx(40985).d,
        JoinWaitPrewarm: Hx(40996).e
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);