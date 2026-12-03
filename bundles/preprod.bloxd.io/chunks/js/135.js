export const id = 135;
export const ids = [135];
export const modules = {
  6645: (II, RI, sI) => {
    sI.d(RI, {
      d: () => eI,
      g: () => TI
    });
    var WI = sI(1475),
      QI = sI(1895);
    async function TI(II, RI) {
      try {
        return await QI.c.getGame(II, RI, !0)
      } catch (sI) {
        if ((0, QI.d)(sI)) throw sI;
        return console.error("Failed to get game, asking again", sI), await QI.c.getGame(II, RI, !0)
      }
    }
    async function eI(II) {
      const RI = await fetch(`${WI.clientSideServerUrls.s3Url}/${II}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === RI.status || 403 === RI.status) return null;
      if (!RI.ok) throw new Error(`Failed to download the texture pack (${RI.status})`);
      return await RI.json()
    }
  },
  44492: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      gamePackSource: () => QI
    });
    var WI = sI(6645);

    function QI(II) {
      return {
        packKey: async RI => (await (0, WI.g)(II, RI)).customTexturePackKey,
        fetchPack: WI.d
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);