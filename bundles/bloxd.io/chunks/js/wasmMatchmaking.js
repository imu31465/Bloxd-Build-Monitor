export const id = 91;
export const ids = [91];
export const modules = {
  42805: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      InGameUi: () => rI.b,
      JoinWaitPrewarm: () => mI.c,
      LobbyLeaderboard: () => EI.e,
      loadCharacterCustomisationUI: () => pI.loadCharacterCustomisationUI,
      loadCharacterPreview: () => pI.loadCharacterPreview,
      loadGameAheadOfCode: () => pI.loadGameAheadOfCode,
      matchmakeAndPlay: () => pI.matchmakeAndPlay,
      matchmakeForAhead: () => pI.matchmakeForAhead,
      setUpGame: () => pI.setUpGame
    });
    var pI = iI(42177),
      rI = iI(42245),
      mI = iI(42799),
      EI = iI(42790)
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);