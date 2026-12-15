export const id = 88;
export const ids = [88];
export const modules = {
  41880: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      evaluateInGameUi: () => sD
    });
    const kD = [() => FD(41887)];
    async function sD(DD) {
      for (const FD of kD) await DD(), FD();
      await DD();
      const JD = FD(41894).c;
      return await DD(), {
        InGameUi: JD,
        LobbyLeaderboard: FD(42441).b,
        JoinWaitPrewarm: FD(42456).b
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);