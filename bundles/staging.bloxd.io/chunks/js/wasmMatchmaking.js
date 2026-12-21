export const id = 91;
export const ids = [91];
export const modules = {
  42596: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      InGameUi: () => Yk.d,
      JoinWaitPrewarm: () => Qk.b,
      LobbyLeaderboard: () => wk.c,
      loadCharacterCustomisationUI: () => rk.loadCharacterCustomisationUI,
      loadCharacterPreview: () => rk.loadCharacterPreview,
      loadGameAheadOfCode: () => rk.loadGameAheadOfCode,
      matchmakeAndPlay: () => rk.matchmakeAndPlay,
      matchmakeForAhead: () => rk.matchmakeForAhead,
      setUpGame: () => rk.setUpGame
    });
    var rk = jk(41966),
      Yk = jk(42024),
      Qk = jk(42590),
      wk = jk(42586)
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);