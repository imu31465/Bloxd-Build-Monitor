export const id = 151;
export const ids = [151];
export const modules = {
  7461: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => nO,
      e: () => zO
    });
    var kO = EO(1363),
      LO = EO(1812);
    async function zO(OO, yO) {
      try {
        return await LO.d.getGame(OO, yO, !0)
      } catch (EO) {
        if ((0, LO.g)(EO)) throw EO;
        return console.error("Failed to get game, asking again", EO), await LO.d.getGame(OO, yO, !0)
      }
    }
    async function nO(OO) {
      const yO = await fetch(`${kO.clientSideServerUrls.s3Url}/${OO}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === yO.status || 403 === yO.status) return null;
      if (!yO.ok) throw new Error(`Failed to download the texture pack (${yO.status})`);
      return await yO.json()
    }
  },
  43223: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      gamePackSource: () => LO
    });
    var kO = EO(7461);

    function LO(OO) {
      return {
        packKey: async yO => (await (0, kO.e)(OO, yO)).customTexturePackKey,
        fetchPack: kO.c
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);