export const id = 89;
export const ids = [89];
export const modules = {
  42460: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      InGameUi: () => sD.c,
      JoinWaitPrewarm: () => UD.b,
      LobbyLeaderboard: () => xD.b,
      loadCharacterCustomisationUI: () => kD.loadCharacterCustomisationUI,
      loadCharacterPreview: () => kD.loadCharacterPreview,
      loadGameAheadOfCode: () => kD.loadGameAheadOfCode,
      matchmakeAndPlay: () => kD.matchmakeAndPlay,
      matchmakeForAhead: () => kD.matchmakeForAhead,
      setUpGame: () => kD.setUpGame
    });
    var kD = FD(41832),
      sD = FD(41894),
      UD = FD(42456),
      xD = FD(42441)
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);