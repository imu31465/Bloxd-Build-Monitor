export const id = 140;
export const ids = [140];
export const modules = {
  7066: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => SP,
      g: () => sP
    });
    var AP = RP(1453),
      fP = RP(1843);
    async function sP(PP, JP) {
      try {
        return await fP.e.getGame(PP, JP, !0)
      } catch (RP) {
        if ((0, fP.f)(RP)) throw RP;
        return console.error("Failed to get game, asking again", RP), await fP.e.getGame(PP, JP, !0)
      }
    }
    async function SP(PP) {
      const JP = await fetch(`${AP.clientSideServerUrls.s3Url}/${PP}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === JP.status || 403 === JP.status) return null;
      if (!JP.ok) throw new Error(`Failed to download the texture pack (${JP.status})`);
      return await JP.json()
    }
  },
  45425: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      gamePackSource: () => fP
    });
    var AP = RP(7066);

    function fP(PP) {
      return {
        packKey: async JP => (await (0, AP.g)(PP, JP)).customTexturePackKey,
        fetchPack: AP.c
      }
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);