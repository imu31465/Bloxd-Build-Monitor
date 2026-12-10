export const id = 86;
export const ids = [86];
export const modules = {
  40803: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      InGameUi: () => ef.c,
      LobbyLeaderboard: () => Lf.d,
      loadCharacterCustomisationUI: () => bf.loadCharacterCustomisationUI,
      loadCharacterPreview: () => bf.loadCharacterPreview,
      loadGameAheadOfCode: () => bf.loadGameAheadOfCode,
      matchmakeAndPlay: () => bf.matchmakeAndPlay,
      matchmakeForAhead: () => bf.matchmakeForAhead,
      setUpGame: () => bf.setUpGame
    });
    var bf = If(40250),
      ef = If(40305),
      Lf = If(40795)
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);