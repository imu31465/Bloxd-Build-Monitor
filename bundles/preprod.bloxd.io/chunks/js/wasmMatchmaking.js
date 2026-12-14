export const id = 86;
export const ids = [86];
export const modules = {
  40767: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      InGameUi: () => yT.d,
      JoinWaitPrewarm: () => rT.d,
      LobbyLeaderboard: () => xT.b,
      loadCharacterCustomisationUI: () => dT.loadCharacterCustomisationUI,
      loadCharacterPreview: () => dT.loadCharacterPreview,
      loadGameAheadOfCode: () => dT.loadGameAheadOfCode,
      matchmakeAndPlay: () => dT.matchmakeAndPlay,
      matchmakeForAhead: () => dT.matchmakeForAhead,
      setUpGame: () => dT.setUpGame
    });
    var dT = NT(40199),
      yT = NT(40255),
      rT = NT(40765),
      xT = NT(40760)
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);