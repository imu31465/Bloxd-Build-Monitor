export const id = 86;
export const ids = [86];
export const modules = {
  41700: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      InGameUi: () => LO.c,
      JoinWaitPrewarm: () => zO.b,
      LobbyLeaderboard: () => nO.e,
      loadCharacterCustomisationUI: () => kO.loadCharacterCustomisationUI,
      loadCharacterPreview: () => kO.loadCharacterPreview,
      loadGameAheadOfCode: () => kO.loadGameAheadOfCode,
      matchmakeAndPlay: () => kO.matchmakeAndPlay,
      matchmakeForAhead: () => kO.matchmakeForAhead,
      setUpGame: () => kO.setUpGame
    });
    var kO = EO(41109),
      LO = EO(41160),
      zO = EO(41695),
      nO = EO(41682)
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);