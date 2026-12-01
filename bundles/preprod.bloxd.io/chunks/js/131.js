export const id = 131;
export const ids = [131];
export const modules = {
  6262: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => WF,
      i: () => vF
    });
    var HF = pF(1324),
      oF = pF(1712);
    async function vF(FF, jF) {
      try {
        return await oF.e.getGame(FF, jF, !0)
      } catch (pF) {
        if ((0, oF.g)(pF)) throw pF;
        return console.error("Failed to get game, asking again", pF), await oF.e.getGame(FF, jF, !0)
      }
    }
    async function WF(FF) {
      const jF = await fetch(`${HF.clientSideServerUrls.s3Url}/${FF}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === jF.status || 403 === jF.status) return null;
      if (!jF.ok) throw new Error(`Failed to download the texture pack (${jF.status})`);
      return await jF.json()
    }
  },
  43665: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      gamePackSource: () => oF
    });
    var HF = pF(6262);

    function oF(FF) {
      return {
        packKey: async jF => (await (0, HF.i)(FF, jF)).customTexturePackKey,
        fetchPack: HF.e
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);