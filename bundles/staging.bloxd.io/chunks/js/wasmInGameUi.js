export const id = 90;
export const ids = [90];
export const modules = {
  41775: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      evaluateInGameUi: () => Dw
    });
    const Fw = [() => Uw(41778)];
    async function Dw(ww) {
      for (const Uw of Fw) await ww(), Uw();
      await ww();
      const Pw = Uw(41781).d;
      return await ww(), {
        InGameUi: Pw,
        LobbyLeaderboard: Uw(42340).e,
        JoinWaitPrewarm: Uw(42358).d
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);