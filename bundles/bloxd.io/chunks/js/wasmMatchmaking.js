export const id = 91;
export const ids = [91];
export const modules = {
  42360: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      InGameUi: () => Dw.d,
      JoinWaitPrewarm: () => uw.d,
      LobbyLeaderboard: () => jw.e,
      loadCharacterCustomisationUI: () => Fw.loadCharacterCustomisationUI,
      loadCharacterPreview: () => Fw.loadCharacterPreview,
      loadGameAheadOfCode: () => Fw.loadGameAheadOfCode,
      matchmakeAndPlay: () => Fw.matchmakeAndPlay,
      matchmakeForAhead: () => Fw.matchmakeForAhead,
      setUpGame: () => Fw.setUpGame
    });
    var Fw = Uw(41725),
      Dw = Uw(41781),
      uw = Uw(42358),
      jw = Uw(42340)
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);