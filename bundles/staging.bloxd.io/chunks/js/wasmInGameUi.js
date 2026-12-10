export const id = 85;
export const ids = [85];
export const modules = {
  40279: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      evaluateInGameUi: () => xr
    });
    const mr = [() => or(40287)];
    async function xr(rr) {
      for (const or of mr) await rr(), or();
      await rr();
      const Wr = or(40291).b;
      return await rr(), {
        InGameUi: Wr,
        LobbyLeaderboard: or(40797).d
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);