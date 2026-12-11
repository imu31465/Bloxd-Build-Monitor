export const id = 86;
export const ids = [86];
export const modules = {
  40999: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      InGameUi: () => rx.d,
      JoinWaitPrewarm: () => vx.e,
      LobbyLeaderboard: () => Bx.d,
      loadCharacterCustomisationUI: () => Kx.loadCharacterCustomisationUI,
      loadCharacterPreview: () => Kx.loadCharacterPreview,
      loadGameAheadOfCode: () => Kx.loadGameAheadOfCode,
      matchmakeAndPlay: () => Kx.matchmakeAndPlay,
      matchmakeForAhead: () => Kx.matchmakeForAhead,
      setUpGame: () => Kx.setUpGame
    });
    var Kx = Hx(40429),
      rx = Hx(40488),
      vx = Hx(40996),
      Bx = Hx(40985)
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);