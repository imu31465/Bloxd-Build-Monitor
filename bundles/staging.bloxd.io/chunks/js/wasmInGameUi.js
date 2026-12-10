export const id = 85;
export const ids = [85];
export const modules = {
  40295: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      evaluateInGameUi: () => ef
    });
    const bf = [() => If(40302)];
    async function ef(ff) {
      for (const If of bf) await ff(), If();
      await ff();
      const tf = If(40305).c;
      return await ff(), {
        InGameUi: tf,
        LobbyLeaderboard: If(40795).d
      }
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);