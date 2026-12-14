export const id = 85;
export const ids = [85];
export const modules = {
  41488: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      evaluateInGameUi: () => HY
    });
    const lY = [() => bY(41491)];
    async function HY(YY) {
      for (const bY of lY) await YY(), bY();
      await YY();
      const QY = bY(41500).e;
      return await YY(), {
        InGameUi: QY,
        LobbyLeaderboard: bY(42030).c,
        JoinWaitPrewarm: bY(42038).b
      }
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);