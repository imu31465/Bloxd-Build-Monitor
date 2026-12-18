export const id = 91;
export const ids = [91];
export const modules = {
  42374: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      InGameUi: () => qe.d,
      JoinWaitPrewarm: () => ye.c,
      LobbyLeaderboard: () => Ye.d,
      loadCharacterCustomisationUI: () => Me.loadCharacterCustomisationUI,
      loadCharacterPreview: () => Me.loadCharacterPreview,
      loadGameAheadOfCode: () => Me.loadGameAheadOfCode,
      matchmakeAndPlay: () => Me.matchmakeAndPlay,
      matchmakeForAhead: () => Me.matchmakeForAhead,
      setUpGame: () => Me.setUpGame
    });
    var Me = Ne(41750),
      qe = Ne(41802),
      ye = Ne(42368),
      Ye = Ne(42354)
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);