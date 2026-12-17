export const id = 91;
export const ids = [91];
export const modules = {
  42432: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      InGameUi: () => SO.b,
      JoinWaitPrewarm: () => HO.e,
      LobbyLeaderboard: () => IO.d,
      loadCharacterCustomisationUI: () => TO.loadCharacterCustomisationUI,
      loadCharacterPreview: () => TO.loadCharacterPreview,
      loadGameAheadOfCode: () => TO.loadGameAheadOfCode,
      matchmakeAndPlay: () => TO.matchmakeAndPlay,
      matchmakeForAhead: () => TO.matchmakeForAhead,
      setUpGame: () => TO.setUpGame
    });
    var TO = MO(41782),
      SO = MO(41842),
      HO = MO(42427),
      IO = MO(42416)
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);