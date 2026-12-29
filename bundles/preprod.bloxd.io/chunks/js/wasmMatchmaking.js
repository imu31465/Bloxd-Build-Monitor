export const id = 89;
export const ids = [89];
export const modules = {
  43426: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      InGameUi: () => Sk.c,
      JoinWaitPrewarm: () => Tk.e,
      LobbyLeaderboard: () => wk.e,
      loadCharacterCustomisationUI: () => Xk.loadCharacterCustomisationUI,
      loadCharacterPreview: () => Xk.loadCharacterPreview,
      loadGameAheadOfCode: () => Xk.loadGameAheadOfCode,
      matchmakeAndPlay: () => Xk.matchmakeAndPlay,
      matchmakeForAhead: () => Xk.matchmakeForAhead,
      setUpGame: () => Xk.setUpGame
    });
    var Xk = Ck(42888),
      Sk = Ck(42963),
      Tk = Ck(43417),
      wk = Ck(43402)
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);