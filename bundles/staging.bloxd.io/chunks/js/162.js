export const id = 162;
export const ids = [162];
export const modules = {
  8059: (II, JI, iI) => {
    iI.d(JI, {
      d: () => EI,
      g: () => mI
    });
    var pI = iI(1574),
      rI = iI(2066);
    async function mI(II, JI) {
      try {
        return await rI.e.getGame(II, JI, !0)
      } catch (iI) {
        if ((0, rI.i)(iI)) throw iI;
        return console.error("Failed to get game, asking again", iI), await rI.e.getGame(II, JI, !0)
      }
    }
    async function EI(II) {
      const JI = await fetch(`${pI.clientSideServerUrls.s3Url}/${II}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === JI.status || 403 === JI.status) return null;
      if (!JI.ok) throw new Error(`Failed to download the texture pack (${JI.status})`);
      return await JI.json()
    }
  },
  44609: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      gamePackSource: () => rI
    });
    var pI = iI(8059);

    function rI(II) {
      return {
        packKey: async JI => (await (0, pI.g)(II, JI)).customTexturePackKey,
        fetchPack: pI.d
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);