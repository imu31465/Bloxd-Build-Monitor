export const id = 86;
export const ids = [86];
export const modules = {
  42047: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      InGameUi: () => HY.e,
      JoinWaitPrewarm: () => vY.b,
      LobbyLeaderboard: () => qY.c,
      loadCharacterCustomisationUI: () => lY.loadCharacterCustomisationUI,
      loadCharacterPreview: () => lY.loadCharacterPreview,
      loadGameAheadOfCode: () => lY.loadGameAheadOfCode,
      matchmakeAndPlay: () => lY.matchmakeAndPlay,
      matchmakeForAhead: () => lY.matchmakeForAhead,
      setUpGame: () => lY.setUpGame
    });
    var lY = bY(41427),
      HY = bY(41500),
      vY = bY(42038),
      qY = bY(42030)
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);