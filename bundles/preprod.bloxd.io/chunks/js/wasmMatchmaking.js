export const id = 86;
export const ids = [86];
export const modules = {
  40813: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      InGameUi: () => xr.b,
      LobbyLeaderboard: () => Vr.d,
      loadCharacterCustomisationUI: () => mr.loadCharacterCustomisationUI,
      loadCharacterPreview: () => mr.loadCharacterPreview,
      loadGameAheadOfCode: () => mr.loadGameAheadOfCode,
      matchmakeAndPlay: () => mr.matchmakeAndPlay,
      matchmakeForAhead: () => mr.matchmakeForAhead,
      setUpGame: () => mr.setUpGame
    });
    var mr = or(40234),
      xr = or(40291),
      Vr = or(40797)
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);