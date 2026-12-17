export const id = 91;
export const ids = [91];
export const modules = {
  42792: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      InGameUi: () => FU.c,
      JoinWaitPrewarm: () => OU.d,
      LobbyLeaderboard: () => pU.c,
      loadCharacterCustomisationUI: () => nU.loadCharacterCustomisationUI,
      loadCharacterPreview: () => nU.loadCharacterPreview,
      loadGameAheadOfCode: () => nU.loadGameAheadOfCode,
      matchmakeAndPlay: () => nU.matchmakeAndPlay,
      matchmakeForAhead: () => nU.matchmakeForAhead,
      setUpGame: () => nU.setUpGame
    });
    var nU = eU(42181),
      FU = eU(42245),
      OU = eU(42783),
      pU = eU(42775)
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);