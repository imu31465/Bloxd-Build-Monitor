export const id = 86;
export const ids = [86];
export const modules = {
  41793: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      InGameUi: () => Tp.d,
      JoinWaitPrewarm: () => zp.d,
      LobbyLeaderboard: () => Op.b,
      loadCharacterCustomisationUI: () => Zp.loadCharacterCustomisationUI,
      loadCharacterPreview: () => Zp.loadCharacterPreview,
      loadGameAheadOfCode: () => Zp.loadGameAheadOfCode,
      matchmakeAndPlay: () => Zp.matchmakeAndPlay,
      matchmakeForAhead: () => Zp.matchmakeForAhead,
      setUpGame: () => Zp.setUpGame
    });
    var Zp = gp(41224),
      Tp = gp(41281),
      zp = gp(41789),
      Op = gp(41776)
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);